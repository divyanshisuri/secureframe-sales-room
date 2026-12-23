// Client-side store. The CRM API is read-only, so everything the seller
// configures or records lives here in localStorage, per account.
// Nothing in this file ever leaves the browser.
import { useEffect, useState } from "react";

export interface ActivityEvent {
  id: string;
  at: string; // ISO timestamp
  actor: string;
  text: string;
  kind: "view" | "watch" | "note" | "checklist" | "share" | "system";
}

export interface RoomConfig {
  modules: Record<string, boolean>;
  featured: string[]; // content ids featured in the buyer room
  nextSteps: string[]; // steps the rep added to the shared plan
  championKit: boolean;
}

export interface Note {
  id: string;
  at: string;
  author: string;
  tag: "Strategy" | "Competitive intel" | "Next step" | "Risk" | "General";
  text: string;
}

export const FEATURED_VIDEO_ID = "cnt_011"; // Analytics Dashboard Walkthrough

export const DEFAULT_STEPS = [
  "Send revised pricing proposal",
  "Champion shares room with Economic Buyer",
  "Technical deep-dive with the evaluation team",
  "Security review sign-off",
  "Contract and legal review",
  "Close and kickoff",
];

export const DEFAULT_CONFIG: RoomConfig = {
  modules: {
    snapshot: true,
    stakeholders: true,
    content: true,
    timeline: true,
    activity: true,
    notes: false, // internal notes are seller-only by default
  },
  featured: ["cnt_001", "cnt_002", "cnt_011", "cnt_015", "cnt_004", "cnt_013"],
  nextSteps: [],
  championKit: true,
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable; the in-memory state still works
  }
}

export function useLocal<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    setValue(read(key, fallback));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  // Pick up changes made in another tab (seller and buyer side by side).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(read(key, fallback));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = (v: T | ((prev: T) => T)) => {
    // Updaters get the saved value, so a late callback cannot drop newer entries.
    const next = typeof v === "function" ? (v as (prev: T) => T)(read(key, fallback)) : v;
    setValue(next);
    write(key, next);
  };
  return [value, set];
}

export function configKey(accountId: string) {
  return `salesroom.config.${accountId}`;
}
export function notesKey(accountId: string) {
  return `salesroom.notes.${accountId}`;
}
export function activityKey(accountId: string) {
  return `salesroom.activity.${accountId}`;
}
export function checklistKey(accountId: string) {
  return `salesroom.checklist.${accountId}`;
}
export function watchKey(accountId: string) {
  return `salesroom.watch.${accountId}`;
}
export function lastVisitKey(accountId: string) {
  return `salesroom.lastvisit.${accountId}`;
}

export function seedActivity(accountId: string): ActivityEvent[] {
  const now = Date.now();
  const h = (hours: number) => new Date(now - hours * 3600_000).toISOString();
  if (accountId === "acc_001") {
    return [
      { id: "a1", at: h(2), actor: "David Park", text: "watched Platform Overview Demo (5:40) twice", kind: "watch" },
      { id: "a2", at: h(5), actor: "David Park", text: "opened Custom Proposal / Enterprise Pricing Guide", kind: "view" },
      { id: "a3", at: h(26), actor: "Tom Brennan", text: "opened Technical Architecture Deep Dive", kind: "view" },
      { id: "a4", at: h(30), actor: "David Park", text: "shared the room with Lisa Nakamura (Economic Buyer)", kind: "share" },
      { id: "a5", at: h(49), actor: "Aisha Williams", text: "opened Analytics Dashboard Walkthrough", kind: "view" },
      { id: "a6", at: h(72), actor: "System", text: "Proposal stage reached 45 days — nudge sent to champion", kind: "system" },
    ];
  }
  return [
    { id: "a1", at: h(4), actor: "Priya Sharma", text: "watched HIPAA Compliance and Data Security Demo", kind: "watch" },
    { id: "a2", at: h(28), actor: "Elena Rodriguez", text: "opened Technical Architecture Deep Dive", kind: "view" },
  ];
}

export function seedNotes(accountId: string): Note[] {
  if (accountId === "acc_001") {
    return [
      {
        id: "n1",
        at: new Date(Date.now() - 26 * 3600_000).toISOString(),
        author: "Sarah Chen",
        tag: "Strategy",
        text: "David is a true champion — he shared the room with Lisa without being asked. Arm him with the one-page CFO summary before the pricing call, not after.",
      },
      {
        id: "n2",
        at: new Date(Date.now() - 50 * 3600_000).toISOString(),
        author: "Sarah Chen",
        tag: "Competitive intel",
        text: "Dataloop is in the deal. Their pitch is cheaper per seat; our counter is the Analytics Module and the Austin facility timeline, which needs our API access.",
      },
      {
        id: "n3",
        at: new Date(Date.now() - 74 * 3600_000).toISOString(),
        author: "Sarah Chen",
        tag: "Risk",
        text: "Robert Kim (Executive Sponsor, engagement 30) has not opened anything since Nov 11. If he stays dark, the proposal stalls in legal review. Get David to book 15 minutes with him.",
      },
    ];
  }
  return [
    {
      id: "n1",
      at: new Date(Date.now() - 30 * 3600_000).toISOString(),
      author: "Marcus Thompson",
      tag: "Strategy",
      text: "Priya is highly engaged (91). Keep the security story front and centre — HIPAA and HITRUST are the decision criteria, not price.",
    },
  ];
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
