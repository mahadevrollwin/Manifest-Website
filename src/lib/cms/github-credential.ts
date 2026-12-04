import { createDecipheriv, createHash } from "crypto";
import encPayload from "./github-token.enc.json";

type EncPayload = {
  v: number;
  alg: string;
  payload: string;
};

/**
 * Resolves a GitHub token for CMS read/write.
 * Prefer CMS_GITHUB_TOKEN / GITHUB_TOKEN. Otherwise decrypt the sealed
 * credential with CMS_SECRET (admin session secret already required on Vercel).
 */
export function resolveGithubToken(): string {
  const fromEnv = process.env.CMS_GITHUB_TOKEN?.trim() || process.env.GITHUB_TOKEN?.trim() || "";
  if (fromEnv) return fromEnv;

  const secret = process.env.CMS_SECRET?.trim();
  if (!secret) return "";

  try {
    const parsed = encPayload as EncPayload;
    if (parsed.alg !== "aes-256-gcm" || !parsed.payload) return "";

    const buf = Buffer.from(parsed.payload, "base64");
    if (buf.length < 29) return "";

    const iv = buf.subarray(0, 12);
    const tag = buf.subarray(12, 28);
    const data = buf.subarray(28);
    const key = createHash("sha256").update(secret, "utf8").digest();
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8").trim();
  } catch (error) {
    console.error("[cms] Failed to decrypt sealed GitHub credential", error);
    return "";
  }
}
