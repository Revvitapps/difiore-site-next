import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { editorSettings } from "./settings";

/**
 * Passwordless sign-in for the page editor. An allowed person enters their email, gets a
 * one-time link, and the link sets a signed session cookie. No database: links and sessions
 * are HMAC-signed, and who may edit is the EDITOR_EMAILS env list.
 *
 * The signing key is EDITOR_SECRET when set. Otherwise it is derived from the Blob store's
 * token, which Vercel generates and nobody types in; rotating that token signs everyone out.
 */

const LINK_MINUTES = 20;
const SESSION_DAYS = 30;

function secret(): string | null {
  if (process.env.EDITOR_SECRET) return process.env.EDITOR_SECRET;
  const blob = process.env.BLOB_READ_WRITE_TOKEN;
  return blob ? createHash("sha256").update(`site-editor-session:${blob}`).digest("hex") : null;
}

export function editorEmails(): string[] {
  return (process.env.EDITOR_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedEmail(email: string): boolean {
  return editorEmails().includes(email.trim().toLowerCase());
}

export function authConfigured(): boolean {
  return Boolean(secret()) && editorEmails().length > 0;
}

type Payload = { email: string; exp: number; kind: "link" | "session" };

function sign(payload: Payload): string {
  const key = secret();
  if (!key) throw new Error("No signing key: set EDITOR_SECRET or connect a Blob store");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = createHmac("sha256", key).update(body).digest("base64url");
  return `${body}.${mac}`;
}

function verify(token: string | undefined, kind: Payload["kind"]): Payload | null {
  const key = secret();
  if (!key || !token) return null;
  const [body, mac] = token.split(".");
  if (!body || !mac) return null;
  const expected = createHmac("sha256", key).update(body).digest();
  const given = Buffer.from(mac, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as Payload;
    if (payload.kind !== kind || payload.exp < Date.now()) return null;
    // Removing someone from EDITOR_EMAILS ends their access straight away.
    if (!isAllowedEmail(payload.email)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function createSignInToken(email: string): string {
  return sign({ email: email.trim().toLowerCase(), exp: Date.now() + LINK_MINUTES * 60_000, kind: "link" });
}

export function readSignInToken(token: string | undefined): string | null {
  return verify(token, "link")?.email ?? null;
}

export async function startSession(email: string): Promise<void> {
  const jar = await cookies();
  jar.set(editorSettings.cookie, sign({ email, exp: Date.now() + SESSION_DAYS * 86_400_000, kind: "session" }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
}

export async function endSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(editorSettings.cookie);
}

/** The signed-in editor's email, or null. */
export async function currentEditor(): Promise<string | null> {
  const jar = await cookies();
  return verify(jar.get(editorSettings.cookie)?.value, "session")?.email ?? null;
}
