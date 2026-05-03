import { createHmac, timingSafeEqual } from "crypto";

export const SESSION_COOKIE = "client_session";
export const ADMIN_SESSION_COOKIE = "admin_session";

const USER_SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const ADMIN_SESSION_MAX_AGE = 60 * 60 * 12;

function getSecret() {
  return process.env.AUTH_SECRET || "dev-secret-change-me";
}

function encodePayload(value) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function decodePayload(value) {
  return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
}

function signValue(value) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

function createSignedToken(payload, maxAge) {
  const encoded = encodePayload({
    ...payload,
    exp: Date.now() + maxAge * 1000
  });

  return `${encoded}.${signValue(encoded)}`;
}

function verifySignedToken(token) {
  if (!token || typeof token !== "string") {
    return null;
  }

  const [encoded, signature] = token.split(".");

  if (!encoded || !signature) {
    return null;
  }

  const expected = signValue(encoded);

  if (!safeEqual(signature, expected)) {
    return null;
  }

  try {
    const payload = decodePayload(encoded);

    if (typeof payload.exp !== "number" || payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(maxAge = USER_SESSION_MAX_AGE) {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge
  };
}

export function createSessionToken(email) {
  return createSignedToken({ email, kind: "user" }, USER_SESSION_MAX_AGE);
}

export function verifySessionToken(token) {
  const payload = verifySignedToken(token);

  if (!payload || payload.kind !== "user" || !payload.email) {
    return null;
  }

  return payload;
}

export function createAdminSessionToken(username) {
  return createSignedToken({ username, kind: "admin" }, ADMIN_SESSION_MAX_AGE);
}

export function verifyAdminSessionToken(token) {
  const payload = verifySignedToken(token);

  if (!payload || payload.kind !== "admin" || !payload.username) {
    return null;
  }

  return payload;
}

function normalizeUser(user, fallbackDownloadUrl) {
  const rawDownloadUrl = String(user.downloadUrl || "").trim();

  return {
    email: String(user.email || "").trim().toLowerCase(),
    password: String(user.password || ""),
    name: String(user.name || user.email || "Client User"),
    plan: String(user.plan || "1 год"),
    version: String(user.version || "v1.0.0"),
    downloadUrl: rawDownloadUrl || fallbackDownloadUrl,
    expiresAt: String(user.expiresAt || "Без срока")
  };
}

export function getUsers() {
  const fallbackDownloadUrl = String(process.env.NEXT_PUBLIC_DOWNLOAD_FALLBACK_URL || "").trim();

  const demoUsers = [
    normalizeUser(
      {
        email: "demo@baduyclient.app",
        password: "demo12345",
        name: "Demo Access",
        plan: "1 год",
        version: "v1.0.0",
        expiresAt: "Активен"
      },
      fallbackDownloadUrl
    )
  ];

  const rawUsers = process.env.AUTH_USERS_JSON;

  if (!rawUsers) {
    return demoUsers;
  }

  try {
    const parsed = JSON.parse(rawUsers);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return demoUsers;
    }

    return parsed
      .map((user) => normalizeUser(user, fallbackDownloadUrl))
      .filter((user) => user.email && user.password);
  } catch {
    return demoUsers;
  }
}

export function validateCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedPassword = String(password || "");
  const user = getUsers().find((entry) => entry.email === normalizedEmail);

  if (!user || user.password !== normalizedPassword) {
    return null;
  }

  return user;
}

export function findUserByEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  return getUsers().find((entry) => entry.email === normalizedEmail) || null;
}

export function getAdminCredentials() {
  return {
    username: String(process.env.ADMIN_USERNAME || "baduy_operator"),
    password: String(process.env.ADMIN_PASSWORD || "change-this-admin-password"),
    secretKey: String(process.env.ADMIN_SECRET_KEY || "change-this-admin-secret"),
    displayName: String(process.env.ADMIN_DISPLAY_NAME || "Baduy Operator")
  };
}

export function validateAdminCredentials(username, password, secretKey) {
  const credentials = getAdminCredentials();

  if (
    String(username || "") !== credentials.username ||
    String(password || "") !== credentials.password ||
    String(secretKey || "") !== credentials.secretKey
  ) {
    return null;
  }

  return credentials;
}
