"use client";

import { useEffect, useRef, useState } from "react";
import { formatDuration, youtubeId } from "@/lib/crm";
import type { ContentItem } from "@/lib/types";

/* ---------- shared bits ---------- */

export function TopBar({
  right,
  onSignOut,
}: {
  right?: React.ReactNode;
  onSignOut?: () => void;
}) {
  return (
    <div className="room-header text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="font-serif text-xl font-bold tracking-tight">
          secureframe
        </a>
        <div className="flex items-center gap-2">
          {right}
          <button
            onClick={() => {
              const url = window.location.href;
              navigator.clipboard?.writeText(url).catch(() => {});
              alert("Room link copied to clipboard.");
            }}
            className="rounded-full border border-white/40 px-3 py-1 text-xs hover:bg-white/10"
          >
            Share ↗
          </button>
          {onSignOut && (
            <button
              onClick={onSignOut}
              className="rounded-full border border-white/40 px-3 py-1 text-xs hover:bg-white/10"
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-3">
      <h2 className="font-serif text-xl font-bold text-[#0b2530]">{title}</h2>
      {sub && <p className="text-sm text-gray-500">{sub}</p>}
    </div>
  );
}

export function Badge({ children, tone = "new" }: { children: React.ReactNode; tone?: "new" | "updated" | "muted" }) {
  const cls =
    tone === "new"
      ? "bg-green-100 text-green-800"
      : tone === "updated"
        ? "bg-emerald-100 text-emerald-800"
        : "bg-gray-100 text-gray-600";
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${cls}`}>{children}</span>;
}

export function typeIcon(type: ContentItem["type"]) {
  if (type === "video") return "▶";
  if (type === "case_study") return "❖";
  if (type === "one_pager") return "▤";
  return "▣";
}

export function typeLabel(type: ContentItem["type"]) {
  if (type === "video") return "Video";
  if (type === "case_study") return "Case study";
  if (type === "one_pager") return "One-pager";
  return "Document";
}

/* ---------- video player with watch progress ---------- */

export function VideoPlayer({
  item,
  accountId,
  actor,
  onWatch,
  preview = false,
}: {
  item: ContentItem;
  accountId: string;
  actor: string;
  onWatch?: (item: ContentItem, pct: number) => void;
  preview?: boolean; // the rep is watching, so do not count it as buyer progress
}) {
  const id = youtubeId(item.url);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const pctRef = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`salesroom.watch.${accountId}`);
      const map = raw ? JSON.parse(raw) : {};
      if (map[item.id]) {
        setPct(map[item.id]);
        pctRef.current = map[item.id];
      }
    } catch {}
    return () => {
      // Closing the player mid-video counts as a pause.
      if (timer.current) stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, accountId]);

  const save = (p: number) => {
    pctRef.current = p;
    setPct(p);
    try {
      const raw = window.localStorage.getItem(`salesroom.watch.${accountId}`);
      const map = raw ? JSON.parse(raw) : {};
      map[item.id] = p;
      window.localStorage.setItem(`salesroom.watch.${accountId}`, JSON.stringify(map));
    } catch {}
  };

  const start = () => {
    setPlaying(true);
    if (preview || pctRef.current >= 100) return;
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      const next = Math.min(100, pctRef.current + 2);
      save(next);
      if (next >= 100) stopTimer();
    }, 1000);
  };

  const stopTimer = () => {
    if (!timer.current) return;
    clearInterval(timer.current);
    timer.current = null;
    if (pctRef.current > 0) onWatch?.(item, pctRef.current);
  };

  const stop = () => {
    setPlaying(false);
    stopTimer();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="relative aspect-video w-full bg-black">
        {playing && id ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button onClick={start} className="group relative block h-full w-full text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.thumbnail_url || ""}
              alt={item.title}
              className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-xl text-green-800 shadow-lg">
                ▶
              </span>
            </span>
            <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs text-white">
              {formatDuration(item.duration_seconds)}
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-[#0b2530]">{item.title}</p>
            <p className="text-xs text-gray-500">
              {item.category} · {formatDuration(item.duration_seconds)} · watched by {actor}
            </p>
          </div>
          {playing ? (
            <button onClick={stop} className="rounded-full border border-gray-300 px-3 py-1 text-xs hover:bg-gray-50">
              Pause
            </button>
          ) : (
            <button onClick={start} className="rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white hover:bg-green-800">
              {preview ? "Preview" : pct > 0 && pct < 100 ? `Resume · ${pct}%` : pct >= 100 ? "Watch again" : "Watch"}
            </button>
          )}
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1 text-[11px] text-gray-500">
          {pct >= 100 ? "Finished — progress saved to the seller activity feed." : pct > 0 ? `${pct}% watched — progress is saved automatically.` : "Progress is tracked and shown to your rep."}
        </p>
      </div>
    </div>
  );
}

/* ---------- content card ---------- */

export function ContentCard({
  item,
  featured,
  watchedPct,
  onOpen,
}: {
  item: ContentItem;
  featured?: boolean;
  watchedPct?: number;
  onOpen: (item: ContentItem) => void;
}) {
  const isVideo = item.type === "video";
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-lg text-green-800">
          {typeIcon(item.type)}
        </span>
        <div className="flex gap-1">
          {featured && <Badge tone="updated">Featured</Badge>}
          {item.type === "video" && watchedPct !== undefined && watchedPct >= 100 && <Badge>Watched</Badge>}
        </div>
      </div>
      <h3 className="mt-3 text-sm font-semibold text-[#0b2530]">{item.title}</h3>
      <p className="mt-1 flex-1 text-xs leading-relaxed text-gray-500">{item.description}</p>
      <p className="mt-2 text-[11px] text-gray-400">
        {typeLabel(item.type)} · {item.category}
        {isVideo ? ` · ${formatDuration(item.duration_seconds)}` : ""}
        {isVideo && watchedPct !== undefined && watchedPct > 0 ? ` · ${watchedPct}% watched` : ""}
      </p>
      <button
        onClick={() => onOpen(item)}
        className="mt-3 self-start rounded-full border border-gray-300 px-3 py-1 text-xs font-medium hover:bg-gray-50"
      >
        {isVideo ? "▶ Watch" : "View →"}
      </button>
    </div>
  );
}
