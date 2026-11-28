import { cookies } from "next/headers";

// Sessão do painel: cookie httpOnly com payload assinado via HMAC-SHA256.
// Formato do token: base64url(JSON do payload) + "." + base64url(assinatura)

export const SESSION_COOKIE = "nzd_session";
const DURACAO_SEGUNDOS = 60 * 60 * 8; // 8 horas

export type SessionPayload = {
  userId: string;
  exp: number; // timestamp em segundos
};

const encoder = new TextEncoder();

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET ausente ou com menos de 32 caracteres.");
  }
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array<ArrayBuffer> {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (str.length % 4)) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function encrypt(payload: SessionPayload): Promise<string> {
  const data = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const assinatura = await crypto.subtle.sign("HMAC", await getKey(), encoder.encode(data));
  return `${data}.${toBase64Url(new Uint8Array(assinatura))}`;
}

export async function decrypt(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  const [data, assinatura] = token.split(".");
  if (!data || !assinatura) return null;

  try {
    // crypto.subtle.verify faz a comparação em tempo constante
    const valido = await crypto.subtle.verify(
      "HMAC",
      await getKey(),
      fromBase64Url(assinatura),
      encoder.encode(data)
    );
    if (!valido) return null;

    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(data))) as SessionPayload;
    if (typeof payload.userId !== "string" || typeof payload.exp !== "number") return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function createSession(userId: string): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + DURACAO_SEGUNDOS;
  const token = await encrypt({ userId, exp });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(exp * 1000),
  });
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

// Para Server Components, Server Actions e Route Handlers
export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  return decrypt(cookieStore.get(SESSION_COOKIE)?.value);
}
