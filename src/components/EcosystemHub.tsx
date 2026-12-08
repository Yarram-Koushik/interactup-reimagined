"use client";

import { useState } from "react";
import { ECOSYSTEM_PROGRAMS, type EcosystemTabKey } from "@/data/flagship";

interface EcosystemHubProps {
  onSelectTrackAndApply: (trackIdx: number) => void;
  onOpenImpact: () => void;
}

const TAB_KEYS: EcosystemTabKey[] = [
  "immersion",
  "startup",
  "nutrients",
  "committee",
];

export function EcosystemHub({
  onSelectTrackAndApply,
  onOpenImpact,
}: EcosystemHubProps) {
  const [activeKey, setActiveKey] = useState<EcosystemTabKey>("immersion");
  const program = ECOSYSTEM_PROGRAMS[activeKey];

  return (
    <section id="ecosystem">
      <div className="container-od">
        <div className="section-head">
          <div className="flex flex-col gap-3.5">
            <div>
              <span className="eyebrow">
                National Ecosystem · 4 Flagship Chapters
              </span>
            </div>
            <h2>
              From New Delhi immersion sprints to co-founder pods and national
              stewardship.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="lead text-[15px]">
              Explore InteractUp&apos;s institutional and peer-led tracks built
              for university cohorts, early founders, and student leaders.
            </p>
            <button
              type="button"
              onClick={onOpenImpact}
              className="btn-od btn-ghost"
            >
              <span>Explore Impact &amp; Legacy</span>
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

        {/* Selector Tabs */}
        <div
          className="track-tabs mb-6"
          role="tablist"
          aria-label="InteractUp ecosystem flagship programs"
        >
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeKey === key}
              onClick={() => setActiveKey(key)}
              className="track-tab"
            >
              {ECOSYSTEM_PROGRAMS[key].label}
            </button>
          ))}
        </div>

        <div className="bezel-shell">
          <div className="bezel-core bezel-core--elevated grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <span className="mono text-[12px] text-[var(--accent-hover)]">
                  {program.code}
                </span>
                <h3 className="text-[26px] leading-[1.2] text-[var(--fg)]">
                  {program.title}
                </h3>
                <span className="mono text-[12px] text-[var(--cyan)]">
                  {program.subtitle}
                </span>
                <p className="text-[15px] leading-[1.65] text-[var(--muted)]">
                  {program.desc}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectTrackAndApply(program.trackIdx)}
                  className="btn-od btn-violet"
                >
                  <span>{program.ctaLabel}</span>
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
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              {program.highlights.map(([title, detail], idx) => (
                <div key={title} className="pod-row items-start p-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2.5">
                      <span className="mono text-[11px] text-[var(--meta)]">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] font-semibold text-[var(--fg)]">
                        {title}
                      </span>
                    </div>
                    <span className="text-[13px] leading-relaxed text-[var(--muted)]">
                      {detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
