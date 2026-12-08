"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GROWTH_TRACKS,
  MOOD_REPLIES,
  PROMPTS,
  type GrowthTrackKey,
  type HeadspaceMoodKey,
} from "@/data/flagship";

interface HeroAndGrowthProps {
  promptIdx: number;
  onCyclePrompt: () => void;
  onHandoffToBooth: () => void;
  onOpenCircle: () => void;
  onOpenWhatsapp: () => void;
  onOpenImpact: () => void;
}

const LIVE_PODS = [
  { title: "Bengaluru Impromptu Jam #14", sub: 'Prompt: "15-min delivery economics"', count: "34 live" },
  { title: "Delhi NCR Case Sprint", sub: "Guesstimate: EV charging density", count: "29 live" },
  { title: "Introvert Safe Circle", sub: "30s low-pressure warmth rounds", count: "31 live" },
  { title: "Late-Night Headspace Reset", sub: "Peer listening & exam decompression", count: "24 live" },
];

export function HeroAndGrowth({
  promptIdx,
  onCyclePrompt,
  onHandoffToBooth,
  onOpenCircle,
  onOpenWhatsapp,
  onOpenImpact,
}: HeroAndGrowthProps) {
  const [podSeconds, setPodSeconds] = useState(134);
  const [speakingNow, setSpeakingNow] = useState(118);
  const [activeTrack, setActiveTrack] = useState<GrowthTrackKey>("pods");
  const [activeMood, setActiveMood] = useState<HeadspaceMoodKey>("jitters");

  useEffect(() => {
    const id = window.setInterval(() => {
      setPodSeconds((prev) => {
        const next = prev > 1 ? prev - 1 : 180;
        if (next % 9 === 0) {
          setSpeakingNow(114 + Math.floor(Math.random() * 14));
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mins = String(Math.floor(podSeconds / 60)).padStart(2, "0");
  const secs = String(podSeconds % 60).padStart(2, "0");
  const track = GROWTH_TRACKS[activeTrack];
  const prompt = PROMPTS[promptIdx] ?? PROMPTS[0];
  const moodReply = MOOD_REPLIES[activeMood].reply;

  return (
    <>
      {/* 1) ASYMMETRIC HERO + LIVE POD PULSE */}
      <section id="hero" className="hero-section">
        <div className="container-od">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow">
                  100% Free · 45+ Colleges
                </span>
                <button
                  type="button"
                  onClick={onOpenImpact}
                  className="eyebrow cursor-pointer hover:border-[var(--border-strong)]"
                >
                  National Impact Report →
                </button>
              </div>

              <h1>
                YOU DON&apos;T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START
                TO BE GREAT.
              </h1>

              <p className="lead max-w-[58ch]">
                A zero-cost student ecosystem for impromptu public speaking,
                consulting case labs, campus leadership, and judgment-free
                emotional wellness — built so first-timers find their voice
                without stage fear or paywalls.
              </p>

              <div className="mt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenCircle}
                  className="btn-od btn-violet"
                >
                  <span>Find Your Circle</span>
                  <span className="btn-circle" aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenWhatsapp}
                  className="btn-od btn-ghost"
                >
                  <span>Join Official WhatsApp</span>
                  <span className="btn-circle" aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L4 20l.9-4.5A8.5 8.5 0 1 1 21 11.5Z" />
                    </svg>
                  </span>
                </button>
              </div>

              <div className="hero-stats" aria-label="Community impact metrics">
                {[
                  ["5,000+", "Active student members"],
                  ["14+", "Student-run initiatives"],
                  ["400+", "Real cases solved"],
                  ["98%", "Reported anxiety drop"],
                ].map(([val, label]) => (
                  <div key={label}>
                    <span className="block font-normal tracking-[-0.025em] text-[var(--fg)] text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.1] tabular-nums">
                      {val}
                    </span>
                    <span className="mt-1 block text-[13px] text-[var(--muted)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Double-Bezel Live Pod Pulse */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="bezel-shell"
            >
              <div className="bezel-core bezel-core--elevated flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="telemetry-dot" aria-hidden="true" />
                    <span className="text-[13px] font-semibold text-[var(--fg)]">
                      Live Pod Pulse
                    </span>
                  </div>
                  <span className="mono text-[11px] text-[var(--cyan)]">
                    {speakingNow} SPEAKING NOW
                  </span>
                </div>

                <p className="text-[13px] text-[var(--muted)]">
                  Drop into a small 6-student peer room. Camera optional, zero
                  cold-calling, timer starts only when you click ready.
                </p>

                <div className="flex flex-col gap-2">
                  {LIVE_PODS.map((pod) => (
                    <div key={pod.title} className="pod-row">
                      <div className="min-w-0">
                        <div className="truncate text-[14px] font-medium text-[var(--fg)]">
                          {pod.title}
                        </div>
                        <div className="truncate text-[12px] text-[var(--muted)]">
                          {pod.sub}
                        </div>
                      </div>
                      <span className="mono shrink-0 text-[12px] text-[var(--cyan)]">
                        {pod.count}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-3">
                  <span className="mono text-[11px] text-[var(--meta)]">
                    NEXT ROTATION IN {mins}:{secs}
                  </span>
                  <a
                    href="#booth"
                    className="btn-od btn-ghost min-h-[36px] py-1 pr-1.5 pl-3.5 text-[12px]"
                  >
                    <span>Warm Up in Booth</span>
                    <span className="btn-circle h-6 w-6" aria-hidden="true">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2) ASYMMETRIC GROWTH PROMISE BENTO */}
      <section id="growth">
        <div className="container-od">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="section-head"
          >
            <div className="flex flex-col gap-3.5">
              <div>
                <span className="eyebrow">Asymmetric Growth Architecture</span>
              </div>
              <h2>
                Built for first-timers who want real reps, not another passive
                webinar.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3">
              <p className="lead text-[15px]">
                Switch tracks to inspect how Peer Pods, Case Labs, and
                Leadership turn anxious campus quietness into articulate
                clarity.
              </p>
              <div
                className="track-tabs"
                role="tablist"
                aria-label="Growth promise tracks"
              >
                {(["pods", "cases", "leadership"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeTrack === key}
                    onClick={() => setActiveTrack(key)}
                    className="track-tab"
                  >
                    {key === "pods"
                      ? "Peer Pods"
                      : key === "cases"
                      ? "Case Labs"
                      : "Leadership"}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="bento-grid-od">
            <div className="bezel-shell bento-span-7">
              <div className="bezel-core flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[12px] text-[var(--accent-hover)]">
                      {track.code}
                    </span>
                    <span className="mono text-[12px] text-[var(--meta)]">
                      {track.cadence}
                    </span>
                  </div>
                  <h3 className="text-[24px]">{track.title}</h3>
                  <p className="text-[15px] leading-[1.65] text-[var(--muted)]">
                    {track.desc}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-soft)] pt-5 sm:grid-cols-3">
                  {track.metrics.map(([val, label]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-[var(--border-soft)] bg-[var(--inset-bg)] px-3.5 py-3"
                    >
                      <span className="mono text-[18px] font-medium text-[var(--fg)]">
                        {val}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-[var(--muted)]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bezel-shell bento-span-5">
              <div className="bezel-core bezel-core--elevated flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[12px] text-[var(--muted)]">
                      IMPROMPTU PROMPT CYCLER
                    </span>
                    <span className="mono text-[11px] text-[var(--fg-2)]">
                      {prompt.cat}
                    </span>
                  </div>
                  <p className="text-[19px] font-medium leading-[1.42] tracking-[-0.015em] text-[var(--fg)]">
                    &ldquo;{prompt.text}&rdquo;
                  </p>
                  <p className="text-[13px] text-[var(--muted)]">{prompt.hint}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onCyclePrompt}
                    className="btn-od btn-ghost btn-od--plain"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                      <path d="M16 16h5v5" />
                    </svg>
                    <span>Next Prompt</span>
                  </button>

                  <button
                    type="button"
                    onClick={onHandoffToBooth}
                    className="btn-od btn-primary"
                  >
                    <span>Practice in Booth</span>
                    <span className="btn-circle" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bezel-shell bento-span-6">
              <div className="bezel-core flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="mono text-[12px] text-[var(--muted)]">
                    WELLNESS HEADSPACE CHECK-IN
                  </span>
                  <span className="mono text-[11px] text-[var(--emerald)]">
                    ZERO CLINICAL JARGON
                  </span>
                </div>
                <h3>How is your headspace before stepping up today?</h3>
                <div
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                  role="group"
                  aria-label="Select current headspace"
                >
                  {(["jitters", "overwhelmed", "quiet", "ready"] as const).map(
                    (moodKey) => (
                      <button
                        key={moodKey}
                        type="button"
                        onClick={() => setActiveMood(moodKey)}
                        className={`mood-btn ${
                          activeMood === moodKey ? "is-active" : ""
                        }`}
                      >
                        {MOOD_REPLIES[moodKey].label}
                      </button>
                    )
                  )}
                </div>
                <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--inset-bg)] px-4 py-3.5">
                  <p className="text-[14px] leading-[1.55] text-[var(--fg-2)]">
                    {moodReply}
                  </p>
                </div>
              </div>
            </div>

            <div className="bezel-shell bento-span-6">
              <div className="bezel-core flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <span className="mono text-[12px] text-[var(--muted)]">
                    COMMUNITY CHARTER
                  </span>
                  <h3>45+ colleges. Zero cohort fees. Zero gatekeeping.</h3>
                  <p className="text-[14px] leading-[1.6] text-[var(--muted)]">
                    From Tier-1 campuses to first-year students in small towns,
                    every pod, case deck, and wellness check-in is free forever
                    — sustained by student alumni mentors and chapter leads.
                  </p>
                </div>
                <div>
                  <a href="#apply" className="btn-od btn-ghost">
                    <span>Apply for a Chapter Role</span>
                    <span className="btn-circle" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
