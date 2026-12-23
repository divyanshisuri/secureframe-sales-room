// Client for the Secureframe CRM API server (local binary on :8080).
// The API is read-only (GET only, except login), so every write in this
// app (room config, notes, checklist, engagement events) lives in
// localStorage instead. See lib/store.ts.
import {
  SEED_ACCOUNTS,
  SEED_CONTACTS,
  SEED_OPPORTUNITIES,
  SEED_CONTENT,
  SEED_ENRICHMENT,
} from "./seed";
import type { RoomData, SessionUser } from "./types";

const API = "/api/crm";
export const WRONG_LOGIN = "Wrong email or password.";
const TOKEN_KEY = "salesroom.token";
const USER_KEY = "salesroom.user";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getSessionUser(): SessionUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function saveSession(token: string, user: SessionUser) {
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

async function get<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`CRM ${res.status} on ${path}`);
  return (await res.json()) as T;
}

/** Log in against the live CRM server. Throws when it is not running. */
export async function loginLive(
  email: string,
  password: string
): Promise<{ token: string; user: SessionUser }> {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (res.status === 401) throw new Error(WRONG_LOGIN);
  if (!res.ok) throw new Error("CRM server not reachable");
  const data = await res.json();
  return {
    token: data.token as string,
    user: {
      email: data.user.email,
      name: data.user.name,
      role: data.user.role,
      accountId: null,
    },
  };
}

/** Fetch everything the room needs. Falls back to the bundled seed data
 *  (copied verbatim from the live API) when the CRM binary is not running,
 *  so the demo works deployed without it. */
export async function loadRoomData(): Promise<RoomData> {
  const token = getToken();
  const seed: RoomData = {
    accounts: SEED_ACCOUNTS,
    contacts: SEED_CONTACTS,
    opportunities: SEED_OPPORTUNITIES,
    content: SEED_CONTENT,
    enrichment: SEED_ENRICHMENT,
    live: false,
  };
  if (!token) return seed;
  try {
    const [accountsRes, contactsRes, oppsRes, contentRes] = await Promise.all([
      get<{ accounts: RoomData["accounts"] }>("/accounts", token),
      get<{ contacts: RoomData["contacts"] }>("/contacts", token),
      get<{ opportunities: RoomData["opportunities"] }>("/opportunities", token),
      get<{ content: RoomData["content"] }>("/content", token),
    ]);
    const enrichment: RoomData["enrichment"] = {};
    for (const a of accountsRes.accounts) {
      try {
        enrichment[a.id] = await get(`/accounts/${a.id}/enrichment`, token);
      } catch {
        if (SEED_ENRICHMENT[a.id]) enrichment[a.id] = SEED_ENRICHMENT[a.id];
      }
    }
    return {
      accounts: accountsRes.accounts,
      contacts: contactsRes.contacts,
      opportunities: oppsRes.opportunities,
      content: contentRes.content,
      enrichment,
      live: true,
    };
  } catch {
    return seed;
  }
}

/** Extract the YouTube video id from a watch URL. */
export function youtubeId(url: string): string | null {
  const m = url.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}

export function formatDuration(seconds: number | null): string {
  if (!seconds) return "";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")} min`;
}

export function formatMoney(amount: number): string {
  return "$" + amount.toLocaleString("en-US");
}

export function daysAgo(iso: string, now = new Date()): number {
  return Math.max(0, Math.floor((now.getTime() - new Date(iso).getTime()) / 86400000));
}
