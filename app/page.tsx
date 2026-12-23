"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DEMO_PASSWORD, DEMO_USERS } from "@/lib/seed";
import { WRONG_LOGIN, clearSession, loginLive, saveSession } from "@/lib/crm";
import { TopBar } from "@/components/room";
import type { SessionUser } from "@/lib/types";

const PRESETS = [
  {
    label: "Seller / Sales Rep",
    email: "sarah.chen@salesroom.io",
    name: "Sarah Chen",
    role: "rep" as const,
    blurb: "Build and configure the Meridian Robotics room, then watch how the buyer engages with it.",
  },
  {
    label: "Buyer",
    email: "d.park@meridianrobotics.com",
    name: "David Park",
    role: "buyer" as const,
    blurb: "VP of Engineering at Meridian Robotics. See the room your rep built for you.",
  },
  {
    label: "Buyer",
    email: "p.sharma@velorahealth.com",
    name: "Priya Sharma",
    role: "buyer" as const,
    blurb: "VP of Operations at Velora Health. A second buyer room on the same platform.",
  },
];

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState(PRESETS[0].email);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function enter(e: string) {
    setBusy(true);
    setNote("");
    const demo = DEMO_USERS.find((u) => u.email === e);
    const user: SessionUser = {
      email: e,
      name: demo?.name ?? e,
      role: (demo?.role ?? "buyer") as SessionUser["role"],
      accountId: demo?.accountId ?? null,
    };
    try {
      const live = await loginLive(e, password);
      saveSession(live.token, { ...user, name: live.user.name });
      setNote("Signed in against the live CRM server.");
    } catch (err) {
      const rejected = err instanceof Error && err.message === WRONG_LOGIN;
      if (rejected || !demo || password !== DEMO_PASSWORD) {
        setNote(WRONG_LOGIN);
        setBusy(false);
        return;
      }
      // CRM binary not running: fall back to the bundled seed data.
      saveSession("seed-demo", user);
      setNote("CRM server not reachable — running on the bundled seed data (identical to the live API).");
    }
    setBusy(false);
    router.push(user.role === "rep" ? "/seller" : "/buyer");
  }

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-green-700">Secureframe · Digital Sales Room</p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-tight text-[#0b2530]">
              One room per deal.
              <br />
              No more scattered email threads.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600">
              The rep curates everything the buyer needs — videos, documents, case studies, proposals,
              timelines — in a single branded destination. And for the first time, the rep can see what
              actually got consumed, by whom, and what mattered.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <p><span className="font-semibold">Seller:</span> configure the room, map stakeholders, track engagement.</p>
              <p><span className="font-semibold">Buyer:</span> evaluate in one place, forward what matters internally.</p>
              <p><span className="font-semibold">Demo story:</span> Meridian Robotics, a $380,000 Platform License in Proposal.</p>
            </div>
            <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              Demo password for every account is <code className="font-bold">demo1234</code>. The CRM API server
              runs locally on port 8080; when it is not running, the app falls back to seed data copied
              verbatim from that API.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#0b2530]">Sign in to the sales room</h2>
            <p className="mt-1 text-sm text-gray-500">Pick a demo login, or type any demo email below.</p>

            <div className="mt-4 space-y-2">
              {PRESETS.map((p) => (
                <button
                  key={p.email}
                  disabled={busy}
                  onClick={() => {
                    setEmail(p.email);
                    enter(p.email);
                  }}
                  className="w-full rounded-xl border border-gray-200 p-3 text-left hover:border-green-600 hover:bg-green-50/50 disabled:opacity-50"
                >
                  <span className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0b2530]">{p.name}</span>
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-800">{p.label}</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-gray-500">{p.email}</span>
                  <span className="mt-1 block text-xs text-gray-500">{p.blurb}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              <label className="text-xs font-semibold text-gray-500">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <label className="mt-3 block text-xs font-semibold text-gray-500">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <button
                disabled={busy}
                onClick={() => enter(email)}
                className="mt-4 w-full rounded-full bg-green-700 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
              >
                {busy ? "Signing in…" : "Sign in"}
              </button>
              <button
                onClick={() => {
                  clearSession();
                  setNote("Signed out. Pick a demo login above.");
                }}
                className="mt-2 w-full text-center text-xs text-gray-400 hover:text-gray-600"
              >
                Clear saved session
              </button>
              {note && <p className="mt-3 text-xs text-gray-500">{note}</p>}
            </div>
          </div>
        </div>
        <footer className="mt-12 border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
          secureframe · Digital Sales Room demo · Built on the Secureframe CRM API server
        </footer>
      </main>
    </div>
  );
}
