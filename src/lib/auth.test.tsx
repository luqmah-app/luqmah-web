import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiFetch, setUnauthorizedHandler } from "./api";
import { AuthProvider, createUnauthorizedHandler, useAuth } from "./auth";

const fetchMock = vi.fn();
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  setUnauthorizedHandler(() => {});
});

describe("createUnauthorizedHandler", () => {
  const setup = () => {
    const signOut = vi.fn();
    const onMe = vi.fn();
    const handle = createUnauthorizedHandler({ getToken: () => "t", onMe, signOut });
    return { signOut, onMe, handle };
  };

  it("signs out on 401 without a re-check", () => {
    const { signOut, handle } = setup();
    handle(401);
    expect(signOut).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps the session on 403 when /api/auth/me still works (role check)", async () => {
    const { signOut, onMe, handle } = setup();
    fetchMock.mockResolvedValue(json({ email: "s@x.com", role: "SCHOLAR" }));
    handle(403);
    await waitFor(() => expect(onMe).toHaveBeenCalledWith({ email: "s@x.com", role: "SCHOLAR" }));
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/api\/auth\/me$/);
    expect(signOut).not.toHaveBeenCalled();
  });

  it("signs out on 403 when /api/auth/me also fails, re-checking only once at a time", async () => {
    const { signOut, handle } = setup();
    let respond!: (r: Response) => void;
    fetchMock.mockReturnValue(new Promise((r) => (respond = r)));
    handle(403);
    handle(403);
    handle(401);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    respond(new Response(null, { status: 403 }));
    await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
  });

  it("works through apiFetch: a 403 call triggers one re-check and keeps the session", async () => {
    const { signOut, onMe, handle } = setup();
    setUnauthorizedHandler(handle);
    fetchMock
      .mockResolvedValueOnce(json({ error: "Forbidden" }, 403))
      .mockResolvedValueOnce(json({ email: "s@x.com", role: "SCHOLAR" }));
    await expect(apiFetch("/api/admin/users", { token: "t" })).rejects.toMatchObject({
      status: 403,
    });
    await waitFor(() => expect(onMe).toHaveBeenCalled());
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(signOut).not.toHaveBeenCalled();
  });
});

// Fake Supabase client: emits INITIAL_SESSION with a session on subscribe.
const sbSignOut = vi.fn(async () => ({ error: null }));
vi.mock("./supabase", () => ({
  supabaseConfigured: true,
  getSupabase: () => ({
    auth: {
      onAuthStateChange: (cb: (e: string, s: unknown) => void) => {
        queueMicrotask(() => cb("INITIAL_SESSION", { access_token: "tok", user: { id: "u1" } }));
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
      signOut: sbSignOut,
    },
  }),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace: vi.fn() }) }));

function Probe() {
  const { status, me, error } = useAuth();
  return (
    <p>
      {status}:{me?.role ?? "-"}:{error ?? "-"}
    </p>
  );
}

describe("AuthProvider", () => {
  afterEach(() => sbSignOut.mockClear());

  it("calls sync then me and becomes signedIn", async () => {
    fetchMock
      .mockResolvedValueOnce(json({ email: "a@x.com", role: "ADMIN" }))
      .mockResolvedValueOnce(json({ email: "a@x.com", role: "ADMIN" }));
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    expect(await screen.findByText("signedIn:ADMIN:-")).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/api\/auth\/sync$/);
    expect(fetchMock.mock.calls[0][1].method).toBe("POST");
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("Bearer tok");
    expect(fetchMock.mock.calls[1][0]).toMatch(/\/api\/auth\/me$/);
  });

  it("signs out when sync returns 401", async () => {
    fetchMock.mockResolvedValueOnce(json({ error: "Invalid or expired token" }, 401));
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    expect(await screen.findByText("signedOut:-:-")).toBeInTheDocument();
    expect(sbSignOut).toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["a network error", () => Promise.reject(new TypeError("Failed to fetch"))],
    ["a 500", () => Promise.resolve(json({ error: "An unexpected error occurred" }, 500))],
  ])("keeps the Supabase session when sync fails with %s", async (_name, sync) => {
    fetchMock.mockImplementationOnce(sync);
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    expect(
      await screen.findByText("signedOut:-:Could not reach the server. Try again."),
    ).toBeInTheDocument();
    expect(sbSignOut).not.toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
