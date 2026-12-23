"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, formatMoney, getSessionUser, loadRoomData } from "@/lib/crm";
import {
  DEFAULT_CONFIG,
  FEATURED_VIDEO_ID,
  activityKey,
  checklistKey,
  configKey,
  notesKey,
  seedActivity,
  seedNotes,
  uid,
  useLocal,
  watchKey,
  type ActivityEvent,
  type Note,
  type RoomConfig,
} from "@/lib/store";
import type { ContentItem, RoomData } from "@/lib/types";
import { Badge, ContentCard, SectionTitle, TopBar, VideoPlayer, typeIcon } from "@/components/room";

const STAGES = ["Discovery", "Technical Evaluation", "Proposal", "Negotiation"];
const DEFAULT_STEPS = [
  "Send revised pricing proposal",
  "Champion shares room with Economic Buyer",
  "Technical deep-dive with the evaluation team",
  "Security review sign-off",
  "Contract and legal review",
  "Close and kickoff",
];

export default function SellerPage() {
  const router = useRouter();
  const [data, setData] = useState<RoomData | null>(null);
  const [accountId, setAccountId] = useState("acc_001");
  const [config, setConfig] = useLocal<RoomConfig>(configKey(accountId), DEFAULT_CONFIG);
  const [notes, setNotes] = useLocal<Note[]>(notesKey(accountId), []);
  const [activity, setActivity] = useLocal<ActivityEvent[]>(activityKey(accountId), []);
  const [checked, setChecked] = useLocal<Record<string, boolean>>(checklistKey(accountId), {});
  const [steps, setSteps] = useState<string[]>(DEFAULT_STEPS);
  const [newStep, setNewStep] = useState("");
  const [newNote, setNewNote] = useState("");
  const [newNoteTag, setNewNoteTag] = useState<Note["tag"]>("Strategy");
  const [videoOpen, setVideoOpen] = useState<ContentItem | null>(null);
  const [userName, setUserName] = useState("Sarah Chen");

  useEffect(() => {
    const u = getSessionUser();
    if (u) setUserName(u.name);
    loadRoomData().then(setData);
  }, []);

  // Seed per-account local state on first visit to an account.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(activityKey(accountId))) {
      setActivity(seedActivity(accountId));
    }
    if (!window.localStorage.getItem(notesKey(accountId))) {
      setNotes(seedNotes(accountId));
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
  const enrichment = account ? data?.enrichment[account.id] : undefined;
  const featured = (data?.content ?? []).filter((c) => config.featured.includes(c.id));
  const rest = (data?.content ?? []).filter((c) => !config.featured.includes(c.id));
  const featuredVideos = featured.filter((c) => c.type === "video");
  const featuredVideo = featuredVideos.find((c) => c.id === FEATURED_VIDEO_ID) ?? featuredVideos[0];
  const champion = contacts.find((c) => c.role === "Champion");
  const econBuyer = contacts.find((c) => c.role === "Economic Buyer");
  const watchMap = useMemo(() => {
    if (typeof window === "undefined") return {} as Record<string, number>;
    try {
      return JSON.parse(window.localStorage.getItem(watchKey(accountId)) ?? "{}");
    } catch {
      return {};
    }
  }, [accountId, videoOpen, activity]);

  const engagement = useMemo(() => {
    if (!contacts.length) return { avg: 0, engaged: 0, disengaged: [] as string[] };
    const avg = Math.round(contacts.reduce((s, c) => s + c.engagement_score, 0) / contacts.length);
    return {
      avg,
      engaged: contacts.filter((c) => c.engagement_score >= 70).length,
      disengaged: contacts.filter((c) => c.engagement_score < 50).map((c) => `${c.first_name} ${c.last_name}`),
    };
  }, [contacts]);

  if (!data || !account) {
    return (
      <div className="min-h-screen">
        <TopBar />
        <p className="mx-auto max-w-6xl p-8 text-sm text-gray-500">Loading the room…</p>
      </div>
    );
  }

  const toggleModule = (key: string) =>
    setConfig({ ...config, modules: { ...config.modules, [key]: !config.modules[key] } });

  const record = (text: string, kind: ActivityEvent["kind"], actor = userName) => {
    const ev: ActivityEvent = { id: uid(), at: new Date().toISOString(), actor, text, kind };
    setActivity([ev, ...activity].slice(0, 30));
  };

  const openContent = (item: ContentItem) => {
    if (item.type === "video") {
      setVideoOpen(item);
    } else {
      record(`${userName} shared ${item.title} with the buyer`, "view");
      window.open(item.url, "_blank");
    }
  };

  const onWatch = (item: ContentItem, pct: number) => {
    if (pct >= 100) record(`${champion?.first_name ?? "Buyer"} finished watching ${item.title}`, "watch", champion ? `${champion.first_name} ${champion.last_name}` : "Buyer");
    else record(`${champion?.first_name ?? "Buyer"} watched ${item.title} (${pct}%)`, "watch", champion ? `${champion.first_name} ${champion.last_name}` : "Buyer");
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([{ id: uid(), at: new Date().toISOString(), author: userName, tag: newNoteTag, text: newNote.trim() }, ...notes]);
    record(`${userName} added an internal ${newNoteTag.toLowerCase()} note`, "note");
    setNewNote("");
  };

  const moduleOn = (key: string) => config.modules[key] !== false;

  return (
    <div className="min-h-screen pb-16">
      <TopBar
        onSignOut={() => {
          clearSession();
          router.push("/");
        }}
        right={
          <>
            <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${data.live ? "bg-green-500/30" : "bg-white/20"}`}>
              {data.live ? "● Live CRM" : "● Seed data"}
            </span>
            <button
              onClick={() => router.push("/buyer")}
              className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-900 hover:bg-green-50"
            >
              Preview as buyer →
            </button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-green-700">Seller Portal · {userName}</p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-[#0b2530]">Mission control for {account.name}</h1>
            <p className="text-sm text-gray-500">
              Configure the buyer room, then watch engagement in real time. What is off here is a module you can toggle, not a guess.
            </p>
          </div>
          <div className="flex gap-2">
            {data.accounts.map((a) => (
              <button
                key={a.id}
                onClick={() => setAccountId(a.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  a.id === account.id ? "bg-green-700 text-white" : "border border-gray-300 bg-white hover:bg-gray-50"
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>
        </div>

        {/* ---- Room configuration ---- */}
        <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <SectionTitle title="Configure this room" sub="Toggles apply to the buyer view instantly (saved in this browser)." />
          <div className="flex flex-wrap gap-2">
            {[
              ["snapshot", "A · Account Snapshot"],
              ["stakeholders", "B · Stakeholder Map"],
              ["content", "C · Content Hub"],
              ["timeline", "D · Timeline"],
              ["activity", "E · Activity Feed"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => toggleModule(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  moduleOn(key) ? "bg-green-700 text-white" : "border border-gray-300 bg-white text-gray-500"
                }`}
              >
                {moduleOn(key) ? "✓ " : ""}{label}
              </button>
            ))}
            <button
              onClick={() => setConfig({ ...config, championKit: !config.championKit })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${config.championKit ? "bg-green-700 text-white" : "border border-gray-300 bg-white text-gray-500"}`}
            >
              {config.championKit ? "✓ " : ""}Champion kit (forwardable one-pager)
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500">Featured content (shown first in the buyer Resources grid):</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(data.content ?? []).map((c) => {
              const on = config.featured.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() =>
                    setConfig({
                      ...config,
                      featured: on ? config.featured.filter((x) => x !== c.id) : [...config.featured, c.id],
                    })
                  }
                  className={`rounded-full px-2.5 py-1 text-[11px] ${on ? "bg-emerald-100 text-emerald-900" : "bg-gray-100 text-gray-500"}`}
                >
                  {typeIcon(c.type)} {c.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* ---- A. Account Snapshot ---- */}
          {moduleOn("snapshot") && (
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <SectionTitle title="A · Account Snapshot" sub="Who they are, what they care about, where the deal stands." />
                <Badge tone="muted">ICP fit {account.icp_fit_score}</Badge>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-xs text-gray-400">Revenue</dt><dd className="font-semibold">{account.annual_revenue}</dd></div>
                <div><dt className="text-xs text-gray-400">Employees</dt><dd className="font-semibold">{account.employee_count.toLocaleString()}</dd></div>
                <div><dt className="text-xs text-gray-400">Headquarters</dt><dd className="font-semibold">{account.hq_location}</dd></div>
                <div><dt className="text-xs text-gray-400">Industry</dt><dd className="font-semibold">{account.industry}</dd></div>
                <div><dt className="text-xs text-gray-400">Stage</dt><dd className="font-semibold">{account.account_stage}</dd></div>
                <div><dt className="text-xs text-gray-400">Owner</dt><dd className="font-semibold">{account.account_owner}</dd></div>
              </dl>
              <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-900">
                <span className="font-semibold">Recent news: </span>{account.recent_news}
              </p>
              <p className="mt-3 text-xs font-semibold text-gray-500">Tech stack</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {account.tech_stack.map((t) => (
                  <span key={t} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs">{t}</span>
                ))}
              </div>
              {enrichment && (
                <>
                  <p className="mt-3 text-xs font-semibold text-gray-500">Enrichment</p>
                  <p className="text-xs leading-relaxed text-gray-600">
                    {enrichment.funding_stage} · Traffic {enrichment.web_traffic_trend.toLowerCase()} · LinkedIn {enrichment.social_presence.linkedin.toLocaleString()} followers
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    Compliance: {enrichment.compliance_frameworks.join(", ")}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    Hiring: {enrichment.hiring_signals.join(" · ")}
                  </p>
                </>
              )}
            </section>
          )}

          {/* ---- B. Stakeholder Map ---- */}
          {moduleOn("stakeholders") && (
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <SectionTitle title="B · Stakeholder Map" sub="Who is involved, how senior, how engaged. The champion is the path in." />
              <div className="space-y-3">
                {contacts.map((c) => {
                  const low = c.engagement_score < 50;
                  return (
                    <div key={c.id} className={`rounded-xl border p-3 ${c.role === "Champion" ? "border-green-600 bg-green-50/50" : "border-gray-200"}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#0b2530]">
                            {c.first_name} {c.last_name}
                            {c.role === "Champion" && <span className="ml-2 rounded-full bg-green-700 px-2 py-0.5 text-[10px] font-bold text-white">★ CHAMPION</span>}
                            {c.is_primary && <span className="ml-1 text-[11px] text-gray-400">· primary</span>}
                          </p>
                          <p className="text-xs text-gray-500">{c.title} · {c.role} · {c.seniority}</p>
                        </div>
                        <span className="text-sm font-bold text-[#0b2530]">{c.engagement_score}</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                        <div className={`h-full rounded-full ${low ? "bg-amber-500" : c.engagement_score >= 70 ? "bg-green-600" : "bg-emerald-400"}`} style={{ width: `${c.engagement_score}%` }} />
                      </div>
                      <p className="mt-1 text-[11px] text-gray-500">
                        Last active {new Date(c.last_activity_date).toLocaleDateString()} · {c.email}
                        {low && <span className="ml-1 font-semibold text-amber-700">— disengaged, flag for a nudge</span>}
                      </p>
                    </div>
                  );
                })}
              </div>
              {econBuyer && econBuyer.engagement_score < 70 && (
                <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                  Gap: Economic Buyer {econBuyer.first_name} {econBuyer.last_name} is at {econBuyer.engagement_score}.
                  The deal cannot close without them — ask {champion?.first_name} to forward the pricing one-pager.
                </p>
              )}
            </section>
          )}

          {/* ---- C. Content Hub ---- */}
          {moduleOn("content") && (
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
              <SectionTitle title="C · Content Hub" sub="What the buyer sees, in the order you featured it. Watch progress lands in the activity feed." />
              {featuredVideo && (
                <div className="mb-4 max-w-xl">
                  <VideoPlayer
                    item={featuredVideo}
                    accountId={account.id}
                    actor={champion ? `${champion.first_name} ${champion.last_name}` : "Buyer"}
                    onWatch={onWatch}
                  />
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[...featured, ...rest].map((c) => (
                  <ContentCard key={c.id} item={c} featured={config.featured.includes(c.id)} watchedPct={watchMap[c.id]} onOpen={openContent} />
                ))}
              </div>
            </section>
          )}

          {/* ---- D. Deal Overview and Timeline ---- */}
          {moduleOn("timeline") && opp && (
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <SectionTitle title="D · Deal Overview and Timeline" sub="Where the deal is, what happens next, who owns it." />
              <div className="flex flex-wrap gap-4 text-sm">
                <div><p className="text-xs text-gray-400">Amount</p><p className="font-serif text-2xl font-bold text-[#0b2530]">{formatMoney(opp.amount)}</p></div>
                <div><p className="text-xs text-gray-400">Stage</p><p className="font-semibold">{opp.stage}</p></div>
                <div><p className="text-xs text-gray-400">Close date</p><p className="font-semibold">{opp.close_date}</p></div>
                <div><p className="text-xs text-gray-400">Days in stage</p><p className="font-semibold">{opp.days_in_stage} days</p></div>
              </div>
              <div className="mt-4 flex gap-1">
                {STAGES.map((s, i) => {
                  const cur = STAGES.indexOf(opp.stage);
                  return (
                    <div key={s} className={`h-2 flex-1 rounded-full ${i <= cur ? "bg-green-600" : "bg-gray-200"}`} title={s} />
                  );
                })}
              </div>
              <p className="mt-1 text-[11px] text-gray-400">{STAGES.join(" → ")}</p>
              <p className="mt-3 text-sm"><span className="font-semibold">Next step: </span>{opp.next_step}</p>
              <p className="text-sm text-gray-600">Products: {opp.products.join(" · ")}</p>
              <p className="text-sm text-gray-600">Competitors: {opp.competitors.length ? opp.competitors.join(", ") : "None named"}</p>
              {opps[1] && (
                <p className="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">
                  Also in play: {opps[1].name} — {formatMoney(opps[1].amount)}, {opps[1].stage}. Next: {opps[1].next_step}
                </p>
              )}
              <h3 className="mt-4 text-sm font-semibold text-[#0b2530]">Mutual action plan — both sides check this off</h3>
              <ul className="mt-2 space-y-2">
                {steps.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!!checked[s]}
                      onChange={() => {
                        const next = { ...checked, [s]: !checked[s] };
                        setChecked(next);
                        record(`${userName} ${next[s] ? "completed" : "reopened"}: ${s}`, "checklist");
                      }}
                      className="h-4 w-4"
                    />
                    <span className={checked[s] ? "text-gray-400 line-through" : ""}>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex gap-2">
                <input
                  value={newStep}
                  onChange={(e) => setNewStep(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newStep.trim()) {
                      setSteps([...steps, newStep.trim()]);
                      setNewStep("");
                    }
                  }}
                  placeholder="Add a next step…"
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
                />
                <button
                  onClick={() => {
                    if (!newStep.trim()) return;
                    setSteps([...steps, newStep.trim()]);
                    setNewStep("");
                  }}
                  className="rounded-full bg-green-700 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Add
                </button>
              </div>
            </section>
          )}

          {/* ---- E. Activity and Engagement Feed ---- */}
          {moduleOn("activity") && (
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <SectionTitle title="E · Activity and Engagement Feed" sub="What the buyer is actually doing between calls." />
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-green-50 p-2"><p className="font-serif text-xl font-bold">{engagement.avg}</p><p className="text-[11px] text-gray-500">avg engagement</p></div>
                <div className="rounded-lg bg-green-50 p-2"><p className="font-serif text-xl font-bold">{engagement.engaged}/{contacts.length}</p><p className="text-[11px] text-gray-500">stakeholders engaged (70+)</p></div>
                <div className="rounded-lg bg-amber-50 p-2"><p className="font-serif text-xl font-bold">{engagement.disengaged.length}</p><p className="text-[11px] text-gray-500">disengaged (&lt;50)</p></div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-600">
                Breadth, depth, recency: {engagement.engaged} of {contacts.length} stakeholders are engaged, but
                depth is concentrated in {champion?.first_name ?? "the champion"}. {engagement.disengaged.length > 0
                  ? ` ${engagement.disengaged.join(" and ")} ${engagement.disengaged.length === 1 ? "has" : "have"} gone quiet — that is the stall risk, not the proposal itself.`
                  : " Nobody has gone quiet."}
              </p>
              <ul className="mt-4 space-y-3">
                {activity.map((ev) => (
                  <li key={ev.id} className="flex gap-3 border-b border-gray-100 pb-3 text-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs">
                      {ev.kind === "watch" ? "▶" : ev.kind === "share" ? "↗" : ev.kind === "note" ? "✎" : ev.kind === "checklist" ? "✓" : "•"}
                    </span>
                    <div>
                      <p className="text-gray-700"><span className="font-semibold">{ev.actor}</span> {ev.text}</p>
                      <p className="text-[11px] text-gray-400">{new Date(ev.at).toLocaleString()}</p>
                    </div>
                  </li>
                ))}
                {activity.length === 0 && <li className="text-sm text-gray-400">No activity yet.</li>}
              </ul>
            </section>
          )}

          {/* ---- F. Internal Notes ---- */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm lg:col-span-2">
            <SectionTitle title="F · Internal Notes — seller only" sub="Strategy, competitive intel, risks. Never shown in the buyer view." />
            <div className="flex gap-2">
              <select value={newNoteTag} onChange={(e) => setNewNoteTag(e.target.value as Note["tag"])} className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm">
                {(["Strategy", "Competitive intel", "Next step", "Risk", "General"] as const).map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addNote();
                }}
                placeholder="Add an internal note…"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              />
              <button onClick={addNote} className="rounded-full bg-green-700 px-4 py-2 text-xs font-semibold text-white">Add note</button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {notes.map((n) => (
                <div key={n.id} className="rounded-xl border border-gray-200 bg-white p-3">
                  <div className="flex items-center justify-between">
                    <Badge tone={n.tag === "Risk" ? "new" : "muted"}>{n.tag}</Badge>
                    <button
                      onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}
                      className="text-xs text-gray-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{n.text}</p>
                  <p className="mt-2 text-[11px] text-gray-400">{n.author} · {new Date(n.at).toLocaleString()}</p>
                </div>
              ))}
              {notes.length === 0 && <p className="text-sm text-gray-400">No internal notes yet.</p>}
            </div>
          </section>
        </div>

        <footer className="mt-10 border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
          secureframe · © 2026 Secureframe · Privacy policy · Room data from the CRM API server{data.live ? " (live)" : " (seed fallback)"}
        </footer>
      </div>

      {/* video modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setVideoOpen(null)}>
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <VideoPlayer
              item={videoOpen}
              accountId={account.id}
              actor={champion ? `${champion.first_name} ${champion.last_name}` : "Buyer"}
              onWatch={onWatch}
            />
            <button onClick={() => setVideoOpen(null)} className="mt-3 w-full rounded-full bg-white py-2 text-sm font-semibold text-gray-700">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
