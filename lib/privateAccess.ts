import { createHash, timingSafeEqual } from "node:crypto";

// Private mode: visiting any page with ?=<PRIVATE_ACCESS_KEY> (for example
// /?=employer) unlocks content marked as sensitive (see proxy.ts and
// Sensitive.tsx). ?=off turns it off again.
export const ACCESS_PARAM = "access";
export const ACCESS_COOKIE = "private_access";

// The cookie holds a hash of the key, never the key itself.
const hash = (value: string) => createHash("sha256").update(value).digest();

export const accessToken = (key: string) => hash(key).toString("hex");

const secretKey = () => process.env.PRIVATE_ACCESS_KEY ?? "";

/** True when `key` is the secret key from .env.local. */
export function isAccessKey(key: string | null | undefined) {
  const secret = secretKey();
  if (!secret || !key) return false;
  return timingSafeEqual(hash(key), hash(secret));
}

/** True when the access cookie was set by a valid secret link. */
export function isAccessToken(token: string | undefined) {
  const secret = secretKey();
  if (!secret || !token) return false;
  const expected = Buffer.from(accessToken(secret));
  const given = Buffer.from(token);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
