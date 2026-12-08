"use client";

import { useEffect, useState } from "react";
import { PLAYBOOKS, STREAK_RANKS, type PlaybookItem } from "@/data/flagship";
import type { BoothSummary } from "./SpeakerBoothSection";
import { ThreeStreakCrest } from "./ThreeStreakCrest";

interface StreakVaultSectionProps {
  streakDays: number;
  isPaused: boolean;
  lastBoothSummary: BoothSummary;
  syncToken: number;
  onWinMatch: () => void;
  onTogglePause: () => void;
  onResetStreak: () => void;
  onOpenPlaybook: (pb: PlaybookItem) => void;
  onToast: (msg: string) => void;
}

const VAULT_CATEGORIES = [
  "All",
  "Speaking",
  "Case & Consulting",
  "Wellness",
  "Leadership",
] as const;

export function getRankInfo(days: number) {
  let current: (typeof STREAK_RANKS)[number] = STREAK_RANKS[0];
  for (const r of STREAK_RANKS) {
    if (days >= r.min) current = r;
  }
  return current;
}

function buildLinkedInDraft(
  angle: string,
  tone: string,
  college: string,
  includeStats: boolean,
  streakDays: number,
  summary: BoothSummary
) {
  const rank = getRankInfo(streakDays).name;
  const campus = college.trim() || "my campus";

  const openers: Record<string, Record<string, string>> = {
    first: {
      reflective: `Six months ago at ${campus}, I used to rehearse a single class introduction ten times and still stay silent.`,
      analytical: `Public speaking anxiety isn’t a talent gap — it’s a repetition deficit. Here’s what changed for me at ${campus}:`,
      momentum: `I just finished a 30-second impromptu sprint with zero script — something I avoided all of first year at ${campus}.`,
    },
    case: {
      reflective: `Most college case decks look polished until someone asks a 20-second follow-up question live.`,
      analytical: `Three shifts from solving live consulting & product cases this week with peers across 45+ Indian colleges:`,
      momentum: `Sunday Case Lab inside InteractUp pushed our 4-student squad to strip fluff and defend unit economics in 180 seconds.`,
    },
    streak: {
      reflective: `Consistency in college breaks when one exam week wipes out your streak. Pause-on-Loss changed how I practice.`,
      analytical: `Why low-pressure 30-second daily reps beat 3-hour weekend bootcamps for placement readiness:`,
      momentum: `Reached ${rank} (${streakDays} practice days) in the InteractUp Speaker Booth without paying a single rupee for coaching.`,
    },
  };

  const body =
    tone === "analytical"
      ? `\n\n1. Open with a stance in 5 seconds instead of clearing your throat.\n2. Anchor every argument in one real Indian campus or market example.\n3. Replace filler pauses with deliberate 0.5-second silence.`
      : `\n\nStepping into a 6-student InteractUp peer pod taught me that confidence isn’t about sounding perfect — it’s about refusing to stay invisible when you have a point worth sharing.`;

  const statsLine = includeStats
    ? `\n\nToday’s Booth check: ${summary.wpm} WPM cadence · ${summary.fillers} filler(s) · ${rank} rank (ID: IU-2026-${String(streakDays * 137 + 402).padStart(5, "0")}).`
    : "";

  const closing = `\n\nIf you’re a student putting off your first mic check, start with 30 seconds today. Nobody gets great before starting.\n\n#InteractUp #PublicSpeaking #IndianStudents #CasePrep`;

  return (
    (openers[angle]?.[tone] ?? openers.first.reflective) +
    body +
    statsLine +
    closing
  );
}

export function StreakVaultSection({
  streakDays,
  isPaused,
  lastBoothSummary,
  syncToken,
  onWinMatch,
  onTogglePause,
  onResetStreak,
  onOpenPlaybook,
  onToast,
}: StreakVaultSectionProps) {
  const [angle, setAngle] = useState("first");
  const [tone, setTone] = useState("reflective");
  const [college, setCollege] = useState("RVCE Bengaluru");
  const [includeStats, setIncludeStats] = useState(true);
  const [draft, setDraft] = useState(() =>
    buildLinkedInDraft(
      "first",
      "reflective",
      "RVCE Bengaluru",
      true,
      streakDays,
      lastBoothSummary
    )
  );

  const [vaultCat, setVaultCat] =
    useState<(typeof VAULT_CATEGORIES)[number]>("All");
  const [vaultSearch, setVaultSearch] = useState("");

  useEffect(() => {
    setDraft(
      buildLinkedInDraft(
        angle,
        tone,
        college,
        includeStats,
        streakDays,
        lastBoothSummary
      )
    );
  }, [
    angle,
    tone,
    college,
    includeStats,
    streakDays,
    lastBoothSummary,
    syncToken,
  ]);

  const rankInfo = getRankInfo(streakDays);
  const isGold = rankInfo.name === "Gold 1";
  const progressPct = isGold
    ? 1
    : Math.min(
        1,
        Math.max(
          0.08,
          (streakDays - rankInfo.min) / (rankInfo.next - rankInfo.min)
        )
      );

  const query = vaultSearch.trim().toLowerCase();
  const filteredPlaybooks = PLAYBOOKS.filter((p) => {
    const catOk = vaultCat === "All" || p.category === vaultCat;
    const qOk =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.summary.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return catOk && qOk;
  });

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      onToast("LinkedIn draft copied to clipboard");
    } catch {
      onToast("Copy blocked by browser — select text above to copy");
    }
  };

  return (
    <section id="streak-vault">
      <div className="container-od">
        <div className="section-head">
          <div className="flex flex-col gap-3.5">
            <div>
              <span className="eyebrow">
                Consistency &amp; Career Arsenal · Interactive 3D Crest
              </span>
            </div>
            <h2>
              Pause-on-Loss momentum, LinkedIn proof, and curated playbooks.
            </h2>
          </div>
          <p className="lead text-[15px]">
            Exams happen. Missing a day pauses your climb instead of wiping your
            rank back to zero. Watch your 3D metallic crest evolve from Bronze to
            Sovereign Gold as you log wins.
          </p>
        </div>

        <div className="bento-grid-od">
          {/* Pause-on-Loss Streak Ladder + 3D Crest */}
          <div className="bezel-shell bento-span-5">
            <div className="bezel-core flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="mono text-[12px] text-[var(--muted)]">
                  PAUSE-ON-LOSS STREAK LADDER
                </span>
                <span className="mono text-[12px] text-[var(--fg)]">
                  {streakDays} {streakDays === 1 ? "DAY" : "DAYS"}
                </span>
              </div>

              {/* 3D Crest + Current Rank Telemetry */}
              <div className="grid grid-cols-[96px_1fr] items-center gap-4 rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] p-3.5">
                <div className="h-[96px] w-[96px] overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[#07090e]">
                  <ThreeStreakCrest tier={rankInfo.tier} paused={isPaused} />
                </div>

                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`text-[22px] font-semibold ${
                        isGold ? "text-[#f59e0b]" : "text-[var(--fg)]"
                      }`}
                    >
                      {rankInfo.name}
                    </span>
                    <span
                      className="mono text-[10.5px]"
                      style={{
                        color: isPaused ? "var(--warn)" : "var(--emerald)",
                      }}
                    >
                      {isPaused ? "PAUSED" : "SHIELD ACTIVE"}
                    </span>
                  </div>
                  <div className="meter-track mt-2.5">
                    <div
                      className="h-full w-full origin-left transition-transform duration-300"
                      style={{
                        transform: `scaleX(${progressPct.toFixed(2)})`,
                        backgroundColor: isGold
                          ? "var(--gold)"
                          : "var(--accent-neon)",
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11.5px] leading-snug text-[var(--muted)]">
                    {isGold
                      ? "Gold 1 — Stage Architect unlocked."
                      : `${rankInfo.next - streakDays}d to ${
                          rankInfo.nextName
                        }. Losing pauses — never resets.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {STREAK_RANKS.map((r) => {
                  const current = r.name === rankInfo.name;
                  return (
                    <div
                      key={r.name}
                      className={`ladder-row ${
                        r.name === "Gold 1" ? "is-gold" : ""
                      } ${current ? "is-current" : ""}`}
                    >
                      <span>
                        {r.name} · {r.subtitle}
                      </span>
                      <span className="mono">{r.range}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={onWinMatch}
                    className="btn-od btn-primary btn-od--plain min-h-[36px] px-3 text-[12px]"
                  >
                    Win Match (+3d)
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePause}
                    className="btn-od btn-ghost btn-od--plain min-h-[36px] px-3 text-[12px]"
                  >
                    {isPaused ? "Resume" : "Lose (Pause)"}
                  </button>
                  <button
                    type="button"
                    onClick={onResetStreak}
                    className="btn-od btn-ghost btn-od--plain min-h-[36px] px-3 text-[12px]"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Viral LinkedIn Post Builder */}
          <div className="bezel-shell bento-span-7">
            <div className="bezel-core bezel-core--elevated flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="mono text-[12px] text-[var(--muted)]">
                  VIRAL LINKEDIN POST BUILDER
                </span>
                <span className="mono text-[11px] text-[var(--accent-hover)]">
                  ANTI-CRINGE · VERIFIED ID
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="li-angle"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                  >
                    Story Angle
                  </label>
                  <select
                    id="li-angle"
                    value={angle}
                    onChange={(e) => setAngle(e.target.value)}
                    className="select-ctrl"
                  >
                    <option value="first">First 30s Speech</option>
                    <option value="case">Case Lab Breakdown</option>
                    <option value="streak">Consistency Milestone</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="li-tone"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                  >
                    Voice Tone
                  </label>
                  <select
                    id="li-tone"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="select-ctrl"
                  >
                    <option value="reflective">Reflective &amp; Honest</option>
                    <option value="analytical">Sharp &amp; Analytical</option>
                    <option value="momentum">High-Momentum</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="li-college"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                  >
                    Your Campus
                  </label>
                  <input
                    id="li-college"
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    maxLength={48}
                    className="input-ctrl"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[var(--fg-2)]">
                <input
                  type="checkbox"
                  checked={includeStats}
                  onChange={(e) => setIncludeStats(e.target.checked)}
                />
                <span>
                  Include my latest Speaker Booth telemetry &amp; Verification ID
                </span>
              </label>

              <div>
                <label
                  htmlFor="li-preview"
                  className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                >
                  Generated Post Draft (editable)
                </label>
                <textarea
                  id="li-preview"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="textarea-ctrl min-h-[175px] text-[13.5px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="mono text-[12px] text-[var(--meta)]">
                  {draft.length} chars · optimal 600–1,100
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft(
                        buildLinkedInDraft(
                          angle,
                          tone,
                          college,
                          includeStats,
                          streakDays,
                          lastBoothSummary
                        )
                      )
                    }
                    className="btn-od btn-ghost btn-od--plain"
                  >
                    Regenerate Draft
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="btn-od btn-violet"
                  >
                    <span>Copy Post</span>
                    <span className="btn-circle" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Searchable Career Vault */}
          <div className="bezel-shell bento-span-12">
            <div className="bezel-core flex flex-col gap-4.5">
              <div className="flex flex-wrap items-center justify-between gap-3.5">
                <div>
                  <span className="mono mb-1 block text-[12px] text-[var(--muted)]">
                    SEARCHABLE CAREER VAULT
                  </span>
                  <h3>
                    Tactical playbooks written by Indian student leads &amp;
                    placement mentors.
                  </h3>
                </div>
                <input
                  type="search"
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  placeholder="Search playbooks (e.g., PREP, guesstimate, stage)..."
                  aria-label="Search Career Vault playbooks"
                  className="input-ctrl max-w-[300px]"
                />
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter playbooks by category"
              >
                {VAULT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setVaultCat(cat)}
                    className={`chip-btn ${vaultCat === cat ? "is-active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredPlaybooks.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredPlaybooks.map((p) => (
                    <article key={p.id} className="bezel-shell rounded-[20px]">
                      <div className="bezel-core flex flex-col justify-between gap-2.5 rounded-[15px] p-5">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="mono text-[11px] text-[var(--accent-hover)]">
                              {p.category.toUpperCase()}
                            </span>
                            <span className="mono text-[11px] text-[var(--meta)]">
                              {p.readTime}
                            </span>
                          </div>
                          <h4 className="text-[16px] leading-[1.35] text-[var(--fg)]">
                            {p.title}
                          </h4>
                          <p className="text-[13.5px] text-[var(--muted)]">
                            {p.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenPlaybook(p)}
                          className="btn-od btn-ghost btn-od--plain mt-1.5 min-h-[38px] w-full justify-between text-[13px]"
                        >
                          <span>Read Playbook</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-[var(--border)] p-5 text-[14px] text-[var(--muted)]">
                  No playbooks match that query. Clear the search or switch back
                  to &ldquo;All&rdquo; to browse all 6 playbooks.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
