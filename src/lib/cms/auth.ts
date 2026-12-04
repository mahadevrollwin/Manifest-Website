import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "manifest_cms_session";
const MAX_AGE = 60 * 60 * 24 * 14; // 14 days

function secretKey() {
  const secret = process.env.CMS_SECRET?.trim() || process.env.CMS_PASSWORD?.trim();
  if (!secret) return null;
  return new TextEncoder().encode(secret.padEnd(32, "0").slice(0, 64));
}

export function cmsPasswordConfigured() {
  return Boolean(process.env.CMS_PASSWORD?.trim());
}

export async function createCmsSession() {
  const key = secretKey();
  if (!key) throw new Error("CMS_SECRET or CMS_PASSWORD is required");
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key);
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearCmsSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function isCmsAuthenticated() {
  const key = secretKey();
  if (!key) return false;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, key);
    return true;
  } catch {
    return false;
  }
}

export function verifyCmsPassword(password: string) {
  const expected = process.env.CMS_PASSWORD?.trim() ?? "";
  if (!expected) return false;
  return password === expected;
}
