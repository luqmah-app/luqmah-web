export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

let onUnauthorized: (status: number) => void = () => {};

export function setUnauthorizedHandler(fn: (status: number) => void): void {
  onUnauthorized = fn;
}

type Query = Record<string, string | boolean | undefined>;

export async function apiFetch<T>(
  path: string,
  opts: {
    token: string;
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    query?: Query;
    body?: unknown;
  },
): Promise<T> {
  const base = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "https://luqmah-backend.onrender.com"
  ).replace(/\/+$/, "");
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined) params.set(k, String(v));
  }
  const qs = params.toString();

  const headers: Record<string, string> = {
    Authorization: `Bearer ${opts.token}`,
  };
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";

  const res = await fetch(`${base}${path}${qs ? `?${qs}` : ""}`, {
    method: opts.method ?? "GET",
    headers,
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });

  const text = await res.text();
  let parsed: unknown = text;
  try {
    parsed = JSON.parse(text);
  } catch {
    // plain-text body (e.g. "Reply rejected"): keep the raw text
  }

  if (res.status === 401 || res.status === 403) onUnauthorized(res.status);

  if (!res.ok) {
    const msg =
      parsed && typeof parsed === "object" && "error" in parsed
        ? String((parsed as { error: unknown }).error)
        : typeof parsed === "string" && parsed
          ? parsed
          : `Request failed (${res.status})`;
    throw new ApiError(res.status, msg);
  }
  return parsed as T;
}
