import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "dabasdev_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return process.env.AUTH_SECRET || "dabasdev-portfolio-fallback-secret";
}

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

function getAdminPasswordHash(): string {
  if (process.env.ADMIN_PASSWORD_HASH_B64) {
    return Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64, "base64").toString(
      "utf8"
    );
  }
  return process.env.ADMIN_PASSWORD_HASH || "";
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const expectedEmail = getAdminEmail();
  const passwordHash = getAdminPasswordHash();

  if (!expectedEmail || !passwordHash) {
    return false;
  }

  if (email.trim().toLowerCase() !== expectedEmail) {
    return false;
  }

  if (!password) {
    return false;
  }

  return bcrypt.compare(password, passwordHash);
}

export function createSessionToken(email: string): string {
  const payload = `${email.trim().toLowerCase()}|${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;

  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);

  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  const parts = payload.split("|");
  if (parts.length !== 2) return false;

  const [tokenEmail, issuedAtStr] = parts;
  const issuedAt = Number(issuedAtStr);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > SESSION_TTL_MS) {
    return false;
  }

  const expectedEmail = getAdminEmail();
  if (expectedEmail && tokenEmail !== expectedEmail) {
    return false;
  }

  return true;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
