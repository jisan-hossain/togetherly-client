import { authClient } from "@/lib/auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/** Asks Better Auth for a short-lived JWT signed with the JWKS keys. */
export async function getJwt(): Promise<string> {
  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new Error(error?.message ?? "You need to sign in first");
  }
  return data.token;
}

/**
 * Fetch wrapper for the separate Express API.
 * Pass `auth: true` for protected routes; the Bearer JWT is always taken from
 * Better Auth, never from user input.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  auth = false,
): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }
  if (auth) {
    headers.set("authorization", `Bearer ${await getJwt()}`);
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (res.status === 204) return undefined as T;

  const data = (await res.json().catch(() => ({}))) as { message?: string };
  if (!res.ok) throw new Error(data.message ?? "Something went wrong");
  return data as T;
}
