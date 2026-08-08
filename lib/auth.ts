"use client";

const USERS_KEY = "money-tracker:users";
const SESSION_KEY = "money-tracker:session";

export interface StoredUser {
  email: string;
  passwordHash: string;
  createdAt: string;
}

type UsersMap = Record<string, StoredUser>;

// Not real cryptographic security — this app has no server, so there's nothing
// a "real" hash would protect against that a determined person with devtools
// couldn't already see. This just avoids storing the plaintext password as-is.
async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getUsers(): UsersMap {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveUsers(users: UsersMap) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function signUp(
  email: string,
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const normalized = normalizeEmail(email);
  const users = getUsers();
  if (users[normalized]) {
    return { ok: false, error: "An account with this email already exists." };
  }
  const passwordHash = await hashPassword(password);
  users[normalized] = { email: normalized, passwordHash, createdAt: new Date().toISOString() };
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, normalized);
  return { ok: true };
}

export async function logIn(
  email: string,
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const normalized = normalizeEmail(email);
  const users = getUsers();
  const user = users[normalized];
  if (!user) {
    return { ok: false, error: "No account found with this email." };
  }
  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) {
    return { ok: false, error: "Incorrect password." };
  }
  localStorage.setItem(SESSION_KEY, normalized);
  return { ok: true };
}

export function logOut() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function transactionsKeyFor(email: string): string {
  return `money-tracker:transactions:${email}`;
}
