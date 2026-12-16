import {
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

const SESSION_COOKIE = "ditto_admin_session";
const SESSION_LIFETIME_SECONDS = 8 * 60 * 60;

export class LeadConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadConfigurationError";
  }
}

export function getLeadSecurityConfig() {
  const username = process.env.CONTACT_ADMIN_USERNAME?.trim();
  const password = process.env.CONTACT_ADMIN_PASSWORD;
  const secret = process.env.CONTACT_SESSION_SECRET;

  if (!username || !password || !secret || secret.length < 32) {
    throw new LeadConfigurationError(
      "Contact management requires CONTACT_ADMIN_USERNAME, CONTACT_ADMIN_PASSWORD, and a CONTACT_SESSION_SECRET of at least 32 characters."
    );
  }

  return { username, password, secret };
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftDigest = createHmac("sha256", "ditto-contact-compare")
    .update(left)
    .digest();
  const rightDigest = createHmac("sha256", "ditto-contact-compare")
    .update(right)
    .digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyAdminCredentials(username: string, password: string) {
  const config = getLeadSecurityConfig();
  const usernameMatches = constantTimeEqual(username, config.username);
  const passwordMatches = constantTimeEqual(password, config.password);
  return usernameMatches && passwordMatches;
}

export function createAdminSession(): string {
  const { secret } = getLeadSecurityConfig();
  const payload = Buffer.from(
    JSON.stringify({
      expiresAt: Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS,
      nonce: randomBytes(16).toString("base64url"),
    })
  ).toString("base64url");

  return `${payload}.${sign(payload, secret)}`;
}

export function verifyAdminSession(token: string | undefined): boolean {
  if (!token) return false;

  try {
    const { secret } = getLeadSecurityConfig();
    const [payload, signature, extra] = token.split(".");
    if (!payload || !signature || extra) return false;
    if (!constantTimeEqual(signature, sign(payload, secret))) return false;

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { expiresAt?: unknown; nonce?: unknown };

    return (
      typeof session.expiresAt === "number" &&
      session.expiresAt > Math.floor(Date.now() / 1000) &&
      typeof session.nonce === "string"
    );
  } catch (error) {
    if (error instanceof LeadConfigurationError) throw error;
    return false;
  }
}

export function getAdminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_LIFETIME_SECONDS,
  };
}

export function getRateLimitKey(identifier: string, bucket: number): string {
  const { secret } = getLeadSecurityConfig();
  return createHmac("sha256", secret)
    .update(`${identifier}:${bucket}`)
    .digest("hex");
}

export function getClientIdentifier(request: Request): string {
  return request.headers.get("x-real-ip")?.trim() || "unknown-client";
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}
