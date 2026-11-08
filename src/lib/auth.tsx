"use client";

import type { Session } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ApiError, apiFetch, setUnauthorizedHandler } from "./api";
import { getSupabase, supabaseConfigured } from "./supabase";
import type { Me } from "./types";

export type AuthStatus = "loading" | "signedOut" | "signedIn";

export interface AuthValue {
  status: AuthStatus;
  token: string | null;
  me: Me | null;
  /** Why the last sign-in could not finish (e.g. backend unreachable). */
  error: string | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

export const isAdmin = (me: Me | null) => me?.role === "ADMIN";
export const canReview = (me: Me | null) => me?.role === "ADMIN" || me?.role === "SCHOLAR";

const isAuthFailure = (e: unknown) =>
  e instanceof ApiError && (e.status === 401 || e.status === 403);

/**
 * The backend answers 403 both for a bad token and for a role check. It also treats an expired
 * token as anonymous (403), so a 403 first gets a fresh token from Supabase, then re-checks
 * GET /api/auth/me with it. It signs out only when there is no session or that re-check also
 * fails with 401/403. A 401 always signs out. One re-check runs at a time.
 */
export function createUnauthorizedHandler(opts: {
  getFreshToken: () => Promise<string | null>;
  onRecheck: (token: string, me: Me) => void;
  signOut: () => void;
}): (status: number) => void {
  let rechecking = false;
  return (status) => {
    // Also swallows the re-check's own 401/403; its catch below decides.
    if (rechecking) return;
    if (status === 401) {
      opts.signOut();
      return;
    }
    rechecking = true;
    opts
      .getFreshToken()
      .then(async (token) => {
        if (!token) {
          opts.signOut();
          return;
        }
        try {
          opts.onRecheck(token, await apiFetch<Me>("/api/auth/me", { token }));
        } catch (e) {
          if (isAuthFailure(e)) opts.signOut();
        }
      })
      .catch(() => {}) // getSession failed (network): keep the session, the next call retries
      .finally(() => {
        rechecking = false;
      });
  };
}

type State = Pick<AuthValue, "status" | "token" | "me" | "error">;

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<State>({
    status: supabaseConfigured ? "loading" : "signedOut",
    token: null,
    me: null,
    error: null,
  });
  const tokenRef = useRef<string | null>(null);
  const userIdRef = useRef<string | null>(null);

  const signOut = useCallback(async () => {
    tokenRef.current = null;
    userIdRef.current = null;
    setState((s) => ({ status: "signedOut", token: null, me: null, error: s.error }));
    // Local only: admin accounts are shared with the mobile app, a global sign-out would end it too.
    await getSupabase()?.auth.signOut({ scope: "local" });
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const supabase = getSupabase();
    if (!supabase) throw new Error("Supabase is not configured.");
    setState((s) => ({ ...s, error: null }));
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }, []);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    async function load(session: Session) {
      const token = session.access_token;
      setState((s) => ({ ...s, status: "loading", token }));
      try {
        await apiFetch("/api/auth/sync", { token, method: "POST" });
        const me = await apiFetch<Me>("/api/auth/me", { token });
        if (userIdRef.current !== session.user.id) return; // signed out meanwhile
        setState({ status: "signedIn", token: tokenRef.current, me, error: null });
      } catch (e) {
        if (isAuthFailure(e)) {
          await signOut();
          return;
        }
        // Backend blip: keep the Supabase session (a recovery session must survive it).
        // Clearing the user id lets the next sign-in or auth event retry the load.
        userIdRef.current = null;
        setState({
          status: "signedOut",
          token: null,
          me: null,
          error: "Could not reach the server. Try again.",
        });
      }
    }

    // No awaits on Supabase inside this callback: it runs while the auth lock is held.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        tokenRef.current = null;
        userIdRef.current = null;
        setState((s) => ({ status: "signedOut", token: null, me: null, error: s.error }));
        return;
      }
      tokenRef.current = session.access_token;
      if (userIdRef.current === session.user.id) {
        setState((s) => ({ ...s, token: session.access_token })); // token refresh
        return;
      }
      userIdRef.current = session.user.id;
      void load(session);
    });
    return () => data.subscription.unsubscribe();
  }, [signOut]);

  useEffect(() => {
    setUnauthorizedHandler(
      createUnauthorizedHandler({
        // Runs outside onAuthStateChange, so awaiting Supabase here is safe. Refreshes an expired token.
        getFreshToken: async () =>
          (await getSupabase()?.auth.getSession())?.data.session?.access_token ?? null,
        onRecheck: (token, me) => {
          tokenRef.current = token;
          setState((s) => (s.status === "signedIn" ? { ...s, token, me } : s));
        },
        signOut: () => {
          void signOut();
          router.replace("/admin/login");
        },
      }),
    );
    return () => setUnauthorizedHandler(() => {});
  }, [router, signOut]);

  const value = useMemo(() => ({ ...state, signIn, signOut }), [state, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
