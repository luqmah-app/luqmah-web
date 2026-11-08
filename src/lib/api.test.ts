import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiFetch, setUnauthorizedHandler } from "./api";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.test/");
  setUnauthorizedHandler(() => {});
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

describe("apiFetch", () => {
  it("sends bearer token and builds URL, skipping undefined query values", async () => {
    fetchMock.mockResolvedValue(json({ ok: true }));
    const res = await apiFetch("/admin/x", {
      token: "t",
      query: { a: "1", b: true, c: undefined },
    });
    expect(res).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.test/admin/x?a=1&b=true");
    expect(init.headers.Authorization).toBe("Bearer t");
  });

  it("sends JSON body", async () => {
    fetchMock.mockResolvedValue(json({}));
    await apiFetch("/x", { token: "t", method: "POST", body: { k: 1 } });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe("POST");
    expect(init.body).toBe('{"k":1}');
    expect(init.headers["Content-Type"]).toBe("application/json");
  });

  it("falls back to the default base URL", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");
    fetchMock.mockResolvedValue(json({}));
    await apiFetch("/x", { token: "t" });
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://luqmah-backend.onrender.com/x",
    );
  });

  it("throws ApiError with the backend error message", async () => {
    fetchMock.mockResolvedValue(json({ error: "Product not found" }, 404));
    const err = await apiFetch<never>("/x", { token: "t" }).catch((e: ApiError) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(404);
    expect(err.message).toBe("Product not found");
  });

  it("uses a plain-text error body as the message", async () => {
    fetchMock.mockResolvedValue(new Response("Reply already handled", { status: 409 }));
    const err = await apiFetch<never>("/x", { token: "t" }).catch((e: ApiError) => e);
    expect(err.status).toBe(409);
    expect(err.message).toBe("Reply already handled");
  });

  it("uses a generic message for an empty error body", async () => {
    fetchMock.mockResolvedValue(new Response("", { status: 500 }));
    const err = await apiFetch<never>("/x", { token: "t" }).catch((e: ApiError) => e);
    expect(err.message).toBe("Request failed (500)");
  });

  it("calls the unauthorized handler once on 403", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    fetchMock.mockResolvedValue(new Response(null, { status: 403 }));
    const err = await apiFetch<never>("/x", { token: "t" }).catch((e: ApiError) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(403);
    expect(err.message).toBe("Request failed (403)");
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("calls the unauthorized handler on 401", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    fetchMock.mockResolvedValue(json({ error: "no" }, 401));
    await apiFetch("/x", { token: "t" }).catch(() => {});
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("returns text for a non-JSON 200 body", async () => {
    fetchMock.mockResolvedValue(new Response("Reply rejected", { status: 200 }));
    expect(await apiFetch("/x", { token: "t", method: "POST" })).toBe(
      "Reply rejected",
    );
  });
});
