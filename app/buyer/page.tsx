"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, formatMoney, getSessionUser, loadRoomData } from "@/lib/crm";
import {
  DEFAULT_CONFIG,
  DEFAULT_STEPS,
  FEATURED_VIDEO_ID,
  activityKey,
  checklistKey,
  configKey,
  lastVisitKey,
  seedActivity,
  uid,
  useLocal,
  watchKey,
  type ActivityEvent,
  type RoomConfig,
} from "@/lib/store";
import type { ContentItem, RoomData } from "@/lib/types";
import { Badge, ContentCard, SectionTitle, TopBar, VideoPlayer } from "@/components/room";

export default function BuyerPage() {
  const router = useRouter();
  const [data, setData] = useState<RoomData | null>(null);
  const [userName, setUserName] = useState("David Park");
  const [previewing, setPreviewing] = useState(false);
  const visitLogged = useRef(false);
  const [accountId, setAccountId] = useState("acc_001");
  const [tab, setTab] = useState<"resources" | "security" | "quotes">("resources");
  const [videoOpen, setVideoOpen] = useState<ContentItem | null>(null);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [config] = useLocal<RoomConfig>(configKey(accountId), DEFAULT_CONFIG);
  const [activity, setActivity] = useLocal<ActivityEvent[]>(activityKey(accountId), []);
  const [checked, setChecked] = useLocal<Record<string, boolean>>(checklistKey(accountId), {});
  const [lastVisit, setLastVisit] = useState<string | null>(null);

  useEffect(() => {
    const u = getSessionUser();
    const isRep = u?.role === "rep";
    const previewId = new URLSearchParams(window.location.search).get("account");
    const id = (isRep ? previewId : u?.accountId) ?? "acc_001";
    if (u) setUserName(u.name);
    setPreviewing(isRep);
    setAccountId(id);
    loadRoomData().then(setData);
    // Only real buyer visits count, once per page load.
    if (!isRep && !visitLogged.current) {
      visitLogged.current = true;
      setLastVisit(window.localStorage.getItem(lastVisitKey(id)));
      window.localStorage.setItem(lastVisitKey(id), new Date().toISOString());
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.localStorage.getItem(activityKey(accountId))) {
      setActivity(seedActivity(accountId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId]);

  const account = data?.accounts.find((a) => a.id === accountId) ?? data?.accounts[0];
  const contacts = useMemo(
    () => (data?.contacts ?? []).filter((c) => c.account_id === account?.id),
    [data, account]
  );
  const opps = useMemo(
    () => (data?.opportunities ?? []).filter((o) => o.account_id === account?.id),
    [data, account]
  );
  const opp = opps[0];
  const champion = contacts.find((c) => c.role === "Champion");
  const firstName = previewing && champion ? champion.first_name : userName.split(" ")[0];
  const rep = account?.account_owner ?? "Sarah Chen";
  const watchMap = useMemo(() => {
    if (typeof window === "undefined") return {} as Record<string, number>;
    try {
      return JSON.parse(window.localStorage.getItem(watchKey(accountId)) ?? "{}");
    } catch {
      return {};
    }
  }, [accountId, videoOpen, activity]);

  if (!data || !account) {
    return (
      <div className="min-h-screen">
        <TopBar />
        <p className="mx-auto max-w-6xl p-8 text-sm text-gray-500">Loading your room…</p>
      </div>
    );
  }

  const record = (text: string, kind: ActivityEvent["kind"]) => {
    const ev: ActivityEvent = { id: uid(), at: new Date().toISOString(), actor: userName, text, kind };
    setActivity((prev) => [ev, ...prev].slice(0, 30));
  };

  const openContent = (item: ContentItem) => {
    if (item.type === "video") {
      setVideoOpen(item);
    } else {
      record(`opened ${item.title}`, "view");
      window.open(item.url, "_blank");
    }
  };

  const onWatch = (item: ContentItem, pct: number) => {
    record(pct >= 100 ? `finished watching ${item.title}` : `watched ${item.title} (${pct}%)`, "watch");
  };

  const moduleOn = (key: string) => config.modules[key] !== false;
  const all = data.content ?? [];
  const featured = all.filter((c) => config.featured.includes(c.id));
  const rest = all.filter((c) => !config.featured.includes(c.id));
  const ordered = [...featured, ...rest];
  const shown = ordered.filter((c) => {
    if (typeFilter !== "all" && c.type !== typeFilter) return false;
    if (query && !(c.title + c.description + c.category).toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
  const newSinceVisit = lastVisit
    ? activity.filter((a) => a.actor !== userName && new Date(a.at).getTime() > new Date(lastVisit).getTime())
    : [];
  const videos = all
    .filter((c) => c.type === "video")
    .sort((a, b) => (a.id === FEATURED_VIDEO_ID ? -1 : b.id === FEATURED_VIDEO_ID ? 1 : 0));

  return (
    <div className="min-h-screen pb-16">
      <TopBar
        onSignOut={() => {
          clearSession();
          router.push("/");
        }}
      />

      {/* Hero, styled on the screenshot: dark navy to green gradient */}
      <div className="room-header text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-6 px-4 py-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold opacity-80">✓ {account.name.toLowerCase()}</p>
            <h1 className="mt-1 font-serif text-4xl font-bold">Welcome, {firstName}</h1>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              We are excited to partner with you on your compliance journey. This digital sales room has
              everything you need to evaluate {account.name === "Meridian Robotics" ? "Secureframe" : "Secureframe"} and
              move forward with {opp ? opp.stage.toLowerCase() : "your evaluation"} — including documents, next steps,
              and a direct line to your team.
            </p>
            {opp && (
              <p className="mt-3 text-sm text-white/85">
                <span className="font-semibold">{opp.name}</span> · {formatMoney(opp.amount)} · close {opp.close_date}
              </p>
            )}
            <button
              onClick={() => setTab("quotes")}
              className="mt-4 rounded-full border border-white/60 px-4 py-1.5 text-xs font-semibold hover:bg-white/10"
            >
              View your proposal →
            </button>
            {newSinceVisit.length > 0 && (
              <p className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs">
                {newSinceVisit.length} update{newSinceVisit.length === 1 ? "" : "s"} since your last visit
              </p>
            )}
          </div>
          <div className="w-64 rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70">Have a question?</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-green-900">
                {rep.split(" ").map((w) => w[0]).join("")}
              </span>
              <div>
                <p className="text-sm font-semibold">{rep}</p>
                <p className="text-xs text-white/75">Senior Account Executive</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-white/75">+1 (415) 555-1234</p>
            <p className="text-xs text-white/75">{rep.toLowerCase().replace(" ", ".")}@salesroom.io</p>
            <button
              onClick={() => alert("Meeting request noted — your rep will confirm a time by email.")}
              className="mt-3 w-full rounded-lg border border-white/50 py-1.5 text-xs font-semibold hover:bg-white/10"
            >
              📅 Book a meeting
            </button>
            <p className="my-2 text-center text-[11px] text-white/60">or</p>
            <button
              onClick={() => alert("Support chat opens in the full product — for this demo, email your rep directly.")}
              className="w-full rounded-lg border border-white/50 py-1.5 text-xs font-semibold hover:bg-white/10"
            >
              💬 Chat with support
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-200 pt-4 text-sm">
          {(
            [
              ["resources", "Resources"],
              ["security", "Security & Trust"],
              ["quotes", "Quotes & Contract"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`pb-2 font-medium ${tab === key ? "border-b-2 border-green-700 text-green-800" : "text-gray-500 hover:text-gray-700"}`}
            >
              {label}
              {key === "quotes" && <span className="ml-1 rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-800">Updated</span>}
            </button>
          ))}
          <span className="ml-auto hidden pb-2 text-xs text-gray-400 sm:block">Our partners</span>
        </div>

        {tab === "resources" && (
          <div className="py-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0b2530]">Resources</h2>
                <p className="text-sm text-gray-500">Everything you need to evaluate and get started with Secureframe.</p>
              </div>
              <div className="flex gap-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setTab("resources");
                    setTypeFilter("video");
                  }}
                  className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs hover:bg-gray-50"
                >
                  View Sandbox environment ↗
                </a>
                <button
                  onClick={() => alert("Integrations list opens in the full product.")}
                  className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs hover:bg-gray-50"
                >
                  View Secureframe&apos;s integrations ↗
                </button>
              </div>
            </div>

            {config.championKit && (
              <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 p-4">
                <p className="text-sm font-semibold text-green-900">📦 Champion kit — built for {firstName} to share internally</p>
                <p className="mt-1 text-xs leading-relaxed text-green-900/80">
                  Forward this room to anyone at {account.name}. The one-page summary below is the fastest way to
                  bring a colleague up to speed — it covers what Secureframe does, what it costs, and what happens next.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => openContent(all.find((c) => c.id === "cnt_016") ?? all[0])}
                    className="rounded-full bg-green-700 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Platform at a Glance (one-pager)
                  </button>
                  <button
                    onClick={() => openContent(all.find((c) => c.id === "cnt_015") ?? all[0])}
                    className="rounded-full border border-green-700 bg-white px-3 py-1.5 text-xs font-semibold text-green-800"
                  >
                    Enterprise Pricing Guide
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href).catch(() => {});
                      alert("Room link copied — share it with your team.");
                      record("shared the room link with the team", "share");
                    }}
                    className="rounded-full border border-green-700 bg-white px-3 py-1.5 text-xs font-semibold text-green-800"
                  >
                    Copy room link to share ↗
                  </button>
                </div>
              </div>
            )}

            {/* Video rail */}
            {moduleOn("content") && videos.length > 0 && (
              <div className="mt-6">
                <SectionTitle title="Product demos" sub="Watch, tailored to your business and the features that matter most to your team." />
                <p className="mb-3 text-xs text-gray-400">Demo videos are placeholder links from the CRM seed data.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  {videos.slice(0, 2).map((v) => (
                    <VideoPlayer key={v.id} item={v} accountId={account.id} actor={firstName} onWatch={onWatch} preview={previewing} />
                  ))}
                </div>
              </div>
            )}

            {/* Filters + grid */}
            {moduleOn("content") && (
              <>
                <div className="mt-8 flex flex-wrap gap-2">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search resources…"
                    className="min-w-48 flex-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm sm:max-w-xs"
                  />
                  {["all", "video", "document", "case_study", "one_pager"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTypeFilter(t)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold ${typeFilter === t ? "bg-green-700 text-white" : "border border-gray-300 bg-white"}`}
                    >
                      {t === "all" ? "All" : t === "case_study" ? "Case studies" : t === "one_pager" ? "One-pagers" : t === "video" ? "Videos" : "Documents"}
                    </button>
                  ))}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {shown.map((c) => (
                    <ContentCard
                      key={c.id}
                      item={c}
                      featured={config.featured.includes(c.id)}
                      watchedPct={watchMap[c.id]}
                      onOpen={openContent}
                    />
                  ))}
                  {shown.length === 0 && <p className="text-sm text-gray-400">No resources match that filter.</p>}
                </div>
              </>
            )}

            {/* Mutual action plan, buyer side */}
            {moduleOn("timeline") && (
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <SectionTitle title="Next steps — our shared plan" sub="Check things off as they happen. Your rep sees the same list." />
                <ul className="space-y-2">
                  {[...DEFAULT_STEPS, ...config.nextSteps].map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!!checked[s]}
                        onChange={() => {
                          const next = { ...checked, [s]: !checked[s] };
                          setChecked(next);
                          record(`${next[s] ? "completed" : "reopened"}: ${s}`, "checklist");
                        }}
                        className="h-4 w-4"
                      />
                      <span className={checked[s] ? "text-gray-400 line-through" : ""}>{s}</span>
                    </li>
                  ))}
                </ul>
                {opp && (
                  <p className="mt-3 text-xs text-gray-500">
                    Current next step from your rep: {opp.next_step} · Close date {opp.close_date}
                  </p>
                )}
              </div>
            )}

            {moduleOn("stakeholders") && champion && (
              <p className="mt-4 text-xs text-gray-400">
                Your team in this room: {contacts.map((c) => `${c.first_name} ${c.last_name} (${c.role})`).join(" · ")}
              </p>
            )}
          </div>
        )}

        {tab === "security" && (
          <div className="py-6">
            <SectionTitle title="Security & Trust" sub="How Secureframe protects your data — the short version." />
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-semibold text-[#0b2530]">SOC 2 Type II</p>
                <p className="mt-1 text-sm text-gray-500">Independently audited controls, reviewed annually. Full report available under NDA.</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-semibold text-[#0b2530]">ISO 27001</p>
                <p className="mt-1 text-sm text-gray-500">Certified information security management, covering the whole platform.</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-semibold text-[#0b2530]">Data controls</p>
                <p className="mt-1 text-sm text-gray-500">Encryption in transit and at rest, SSO/SAML, granular permissions, full audit logs.</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              {account.name} compliance context: {(data.enrichment[account.id]?.compliance_frameworks ?? []).join(", ") || "SOC 2 Type II, ISO 27001"}.
              The Security &amp; Compliance Overview one-pager is in Resources.
            </p>
            <button
              onClick={() => {
                setTab("resources");
                setTypeFilter("one_pager");
              }}
              className="mt-4 rounded-full bg-green-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Open the Security one-pager →
            </button>
          </div>
        )}

        {tab === "quotes" && (
          <div className="py-6">
            <div className="flex items-center gap-2">
              <SectionTitle title="Quotes & Contract" sub="Your proposal, pricing, and contract — in one place." />
              <Badge>Updated</Badge>
            </div>
            {opp && (
              <div className="max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">{opp.name}</p>
                <p className="mt-1 font-serif text-3xl font-bold text-[#0b2530]">{formatMoney(opp.amount)}</p>
                <p className="mt-2 text-sm text-gray-600">
                  {opp.type} · Stage: {opp.stage} · Close date: {opp.close_date}
                </p>
                <p className="mt-1 text-sm text-gray-600">Includes: {opp.products.join(", ")}</p>
                <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-900">
                  Next step: {opp.next_step}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => openContent(all.find((c) => c.id === "cnt_015") ?? all[0])}
                    className="rounded-full bg-green-700 px-4 py-2 text-xs font-semibold text-white"
                  >
                    View pricing guide
                  </button>
                  <button
                    onClick={() => openContent(all.find((c) => c.id === "cnt_003") ?? all[0])}
                    className="rounded-full border border-gray-300 px-4 py-2 text-xs font-semibold"
                  >
                    ROI analysis template
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
          secureframe · © 2026 Secureframe · Privacy policy
        </footer>
      </div>

      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setVideoOpen(null)}>
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <VideoPlayer item={videoOpen} accountId={account.id} actor={firstName} onWatch={onWatch} preview={previewing} />
            <button onClick={() => setVideoOpen(null)} className="mt-3 w-full rounded-full bg-white py-2 text-sm font-semibold text-gray-700">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
