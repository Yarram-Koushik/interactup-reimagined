"use client";

import { useEffect, useState } from "react";
import {
  IMPACT_LEGACY,
  MATCH_MAP,
  STUDENT_VOICES,
  type ArchiveEntry,
  type PlaybookItem,
} from "@/data/flagship";

export type FlagshipModal =
  | { type: "none" }
  | { type: "cmd" }
  | { type: "circle" }
  | { type: "login" }
  | { type: "whatsapp" }
  | { type: "impact" }
  | { type: "archive"; entry: ArchiveEntry }
  | { type: "playbook"; playbook: PlaybookItem };

interface FlagshipModalsProps {
  modal: FlagshipModal;
  loggedUser: string | null;
  onClose: () => void;
  onJump: (id: string) => void;
  onOpenCircle: () => void;
  onOpenWhatsapp: () => void;
  onOpenImpact: () => void;
  onApplyFromMatch: (trackIdx: number, specificText: string) => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onToast: (msg: string) => void;
}

const WHATSAPP_CHANNELS = [
  {
    title: "InteractUp National Lobby (5,000+ students)",
    sub: "Daily 1-min prompt + Sunday Case Sprint alerts",
    url: "https://chat.whatsapp.com/interactup-national-lobby",
  },
  {
    title: "Case Labs & Guesstimate Guild",
    sub: "Weekly consulting & PM decks + teardown threads",
    url: "https://chat.whatsapp.com/interactup-case-labs",
  },
  {
    title: "Headspace & Peer Support Circle",
    sub: "Safe late-night check-ins moderated by trained peers",
    url: "https://chat.whatsapp.com/interactup-headspace",
  },
];

const PROFILE_OPTIONS = [
  "College / University Student",
  "MBA Student, CA, or Finance Professional",
  "Early Stage Founder or Entrepreneur",
  "General Corporate Working Professional",
  "Creative Writer, Actor, or Artist",
];

export function FlagshipModals({
  modal,
  loggedUser,
  onClose,
  onJump,
  onOpenCircle,
  onOpenWhatsapp,
  onOpenImpact,
  onApplyFromMatch,
  onSignIn,
  onSignOut,
  onToast,
}: FlagshipModalsProps) {
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdIdx, setCmdIdx] = useState(0);

  // 3-Step Circle Matchmaker state
  const [quizStep, setQuizStep] = useState<1 | 2 | 3>(1);
  const [profileRole, setProfileRole] = useState(PROFILE_OPTIONS[0]);
  const [matchGoal, setMatchGoal] = useState("speaking");
  const [matchCity, setMatchCity] = useState("Bengaluru");
  const [matchTiming, setMatchTiming] = useState("Weekday Evenings (8–9 PM IST)");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginCode, setLoginCode] = useState("");
  const [loginErr, setLoginErr] = useState<{ email?: string; code?: string }>({});

  useEffect(() => {
    if (modal.type === "cmd") {
      setCmdQuery("");
      setCmdIdx(0);
    }
    if (modal.type === "circle") {
      setQuizStep(1);
    }
    if (modal.type === "login") {
      setLoginErr({});
    }
  }, [modal.type]);

  useEffect(() => {
    if (modal.type === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal.type, onClose]);

  if (modal.type === "none") return null;

  const cmdActions = [
    { label: "Jump to Hero & Live Pod Pulse", hint: "Section 01", run: () => { onClose(); onJump("hero"); } },
    { label: "Jump to Growth Promise & Impromptu Cycler", hint: "Section 02", run: () => { onClose(); onJump("growth"); } },
    { label: "Open 30-Second Speaker Booth (3D Acoustics)", hint: "Practice", run: () => { onClose(); onJump("booth"); } },
    { label: "Open 3D Streak Crest & LinkedIn Builder", hint: "Tools", run: () => { onClose(); onJump("streak-vault"); } },
    { label: "Explore Immersion, Startup Launchpad & Committee", hint: "Ecosystem", run: () => { onClose(); onJump("ecosystem"); } },
    { label: "Browse Experience Gallery & City Chapters", hint: "Chapters", run: () => { onClose(); onJump("community"); } },
    { label: "Open 9-Track Application Portal", hint: "Apply", run: () => { onClose(); onJump("apply"); } },
    { label: "Open National Impact & Brand Legacy Report", hint: "Modal", run: () => onOpenImpact() },
    { label: "Launch 3-Step Circle Matchmaker", hint: "Modal", run: () => onOpenCircle() },
    { label: "Join Official WhatsApp Channels", hint: "Modal", run: () => onOpenWhatsapp() },
  ];

  const q = cmdQuery.trim().toLowerCase();
  const filteredCmds = cmdActions.filter(
    (a) => !q || a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
  );

  const match = MATCH_MAP[matchGoal] ?? MATCH_MAP.speaking;

  const handleLoginSubmit = () => {
    const e = loginEmail.trim();
    const c = loginCode.trim();
    const nextErr: { email?: string; code?: string } = {};
    if (!e || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      nextErr.email = "Enter a valid lead email.";
    }
    if (c.length < 6) {
      nextErr.code = "Passcode must be at least 6 characters.";
    }
    setLoginErr(nextErr);
    if (Object.keys(nextErr).length > 0) return;
    onSignIn(e);
  };

  const CloseBtn = ({ label }: { label: string }) => (
    <button
      type="button"
      onClick={onClose}
      aria-label={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--inset-bg)] text-[var(--fg-2)] hover:bg-[var(--inset-hover)]"
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[680px] max-h-[calc(100dvh-32px)] overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--panel)] text-[var(--fg-2)] shadow-[0_28px_80px_rgba(0,0,0,0.72)]">
        {/* 1) Command Palette */}
        {modal.type === "cmd" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div className="flex flex-1 items-center gap-2.5">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[var(--muted)]"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  autoFocus
                  type="text"
                  value={cmdQuery}
                  onChange={(e) => {
                    setCmdQuery(e.target.value);
                    setCmdIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (!filteredCmds.length) return;
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setCmdIdx((prev) => (prev + 1) % filteredCmds.length);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setCmdIdx(
                        (prev) =>
                          (prev - 1 + filteredCmds.length) % filteredCmds.length
                      );
                    } else if (e.key === "Enter") {
                      e.preventDefault();
                      filteredCmds[cmdIdx]?.run();
                    }
                  }}
                  placeholder="Jump to section, Speaker Booth, Ecosystem, or Impact..."
                  aria-label="Command palette search"
                  className="w-full border-0 bg-transparent text-[15px] text-[var(--fg)] outline-none"
                />
              </div>
              <CloseBtn label="Close Quick Jump" />
            </div>
            <div className="flex max-h-[65vh] flex-col gap-1 overflow-y-auto p-3">
              {filteredCmds.length > 0 ? (
                filteredCmds.map((item, i) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.run}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] border px-3.5 py-2.5 text-left text-[14px] ${
                      i === cmdIdx
                        ? "border-[var(--border)] bg-[var(--inset-hover)] text-[var(--fg)]"
                        : "border-transparent bg-transparent text-[var(--fg-2)] hover:bg-[var(--inset-bg)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="mono text-[11px] text-[var(--meta)]">
                      {item.hint}
                    </span>
                  </button>
                ))
              ) : (
                <p className="p-3.5 text-[13px] text-[var(--muted)]">
                  No matching destinations.
                </p>
              )}
            </div>
          </>
        )}

        {/* 2) 3-Step Circle Matchmaker Quiz */}
        {modal.type === "circle" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--accent-hover)]">
                  STEP 0{quizStep} OF 03 · CIRCLE MATCHER
                </span>
                <h3>Find Your Perfect Circle</h3>
              </div>
              <CloseBtn label="Close Find Your Circle" />
            </div>
            <div className="flex flex-col gap-4 p-5.5">
              {/* Step progress bar */}
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className="h-1.5 rounded-full transition-colors"
                    style={{
                      backgroundColor:
                        step <= quizStep
                          ? "var(--accent-neon)"
                          : "var(--inset-hover)",
                    }}
                  />
                ))}
              </div>

              {quizStep === 1 && (
                <div className="flex flex-col gap-2.5">
                  <span className="text-[14px] font-semibold text-[var(--fg)]">
                    1. What is your current profile?
                  </span>
                  {PROFILE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setProfileRole(opt);
                        setQuizStep(2);
                      }}
                      className={`mood-btn flex items-center justify-between ${
                        profileRole === opt ? "is-active" : ""
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="mono text-[11px]">→</span>
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 2 && (
                <div className="flex flex-col gap-3">
                  <span className="text-[14px] font-semibold text-[var(--fg)]">
                    2. Pick your immediate growth focus
                  </span>
                  {[
                    ["speaking", "Overcome stage fear & speak impromptu"],
                    ["cases", "Solve consulting & product cases"],
                    ["leadership", "Lead a campus initiative or chapter"],
                    ["wellness", "Safe peer circle & emotional reset"],
                  ].map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setMatchGoal(val);
                        setQuizStep(3);
                      }}
                      className={`mood-btn flex items-center justify-between ${
                        matchGoal === val ? "is-active" : ""
                      }`}
                    >
                      <span>{label}</span>
                      <span className="mono text-[11px]">→</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setQuizStep(1)}
                    className="mt-1 w-fit cursor-pointer border-0 bg-transparent p-0 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    ← Back to Step 1
                  </button>
                </div>
              )}

              {quizStep === 3 && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="match-city"
                        className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                      >
                        Preferred Chapter
                      </label>
                      <select
                        id="match-city"
                        value={matchCity}
                        onChange={(e) => setMatchCity(e.target.value)}
                        className="select-ctrl"
                      >
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Online Global">Online Global</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="match-timing"
                        className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                      >
                        Best Pod Window
                      </label>
                      <select
                        id="match-timing"
                        value={matchTiming}
                        onChange={(e) => setMatchTiming(e.target.value)}
                        className="select-ctrl"
                      >
                        <option value="Weekday Evenings (8–9 PM IST)">
                          Weekday Evenings (8–9 PM IST)
                        </option>
                        <option value="Weekend Mornings (11 AM IST)">
                          Weekend Mornings (11 AM IST)
                        </option>
                        <option value="Late Night Reset (10:30 PM IST)">
                          Late Night Reset (10:30 PM IST)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="rounded-[14px] border border-[#7b61ff]/30 bg-[#7b61ff]/[0.09] p-4">
                    <span className="mono block text-[11px] text-[var(--cyan)]">
                      MATCHED FOR {profileRole.toUpperCase()}
                    </span>
                    <h4 className="mt-1 text-[17px] text-[var(--fg)]">
                      {match.title} · {matchCity}
                    </h4>
                    <p className="mt-1.5 text-[13.5px] text-[var(--fg-2)]">
                      {match.desc} · Meets {matchTiming}.
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setQuizStep(2)}
                      className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyFromMatch(
                          match.trackIdx,
                          `${profileRole} · ${matchCity} · ${matchTiming}`
                        );
                        onClose();
                        onJump("apply");
                        onToast("Matched circle pre-filled in Application Portal");
                      }}
                      className="btn-od btn-violet"
                    >
                      <span>Pre-fill Track Application</span>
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
              )}
            </div>
          </>
        )}

        {/* 3) National Impact & Brand Legacy Modal */}
        {modal.type === "impact" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--gold)]">
                  PAN-INDIA MOVEMENT · VERIFIABLE SCALE
                </span>
                <h3>InteractUp National Impact &amp; Brand Legacy</h3>
              </div>
              <CloseBtn label="Close Impact Modal" />
            </div>
            <div className="flex max-h-[74vh] flex-col gap-5 overflow-y-auto p-5.5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {IMPACT_LEGACY.metrics.map(([val, label, sub]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[var(--border-soft)] bg-[var(--inset-bg)] p-3"
                  >
                    <div className="mono text-lg font-semibold text-[var(--cyan)]">
                      {val}
                    </div>
                    <div className="text-xs font-semibold text-[var(--fg)]">
                      {label}
                    </div>
                    <div className="text-[11px] text-[var(--muted)]">{sub}</div>
                  </div>
                ))}
              </div>

              <div>
                <span className="mono mb-2.5 block text-[11px] text-[var(--accent-hover)]">
                  THE GOODWILL FOUNDATIONS OF INTERACTUP
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {IMPACT_LEGACY.foundations.map((f) => (
                    <div key={f.title} className="pod-row items-start">
                      <div>
                        <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                          {f.title}
                        </div>
                        <div className="mt-0.5 text-[12px] text-[var(--muted)]">
                          {f.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="mono mb-2.5 block text-[11px] text-[var(--emerald)]">
                  LANDMARK MILESTONES &amp; HALL OF FAME
                </span>
                <div className="flex flex-col gap-2">
                  {IMPACT_LEGACY.milestones.map((m) => (
                    <div key={m.title} className="pod-row items-start">
                      <div>
                        <span className="mono text-[10.5px] text-[var(--gold)]">
                          {m.tag.toUpperCase()}
                        </span>
                        <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                          {m.title}
                        </div>
                        <div className="mt-0.5 text-[12px] text-[var(--muted)]">
                          {m.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-3">
                <span className="text-xs text-[var(--muted)]">
                  {STUDENT_VOICES.length} featured student stories live below
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenWhatsapp()}
                    className="btn-od btn-ghost btn-od--plain text-xs"
                  >
                    Join WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJump("apply");
                    }}
                    className="btn-od btn-violet btn-od--plain text-xs"
                  >
                    Partner / Start Chapter
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 4) Archive Session Modal */}
        {modal.type === "archive" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--accent-hover)]">
                  {modal.entry.cat.toUpperCase()} · {modal.entry.duration}
                </span>
                <h3>{modal.entry.title}</h3>
              </div>
              <CloseBtn label="Close Archive Preview" />
            </div>
            <div className="flex flex-col gap-4 p-5.5">
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--inset-bg)] p-4">
                <span className="mono text-[11px] text-[var(--cyan)]">
                  SPEAKER / FORMAT
                </span>
                <div className="mt-1 text-[15px] font-semibold text-[var(--fg)]">
                  {modal.entry.speaker}
                </div>
                <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">
                  {modal.entry.summary}
                </p>
              </div>
              <div>
                <span className="mono mb-2 block text-[11px] text-[var(--muted)]">
                  KEY SESSION TAKEAWAYS
                </span>
                <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[13.5px] text-[var(--fg-2)]">
                  {modal.entry.takeaways.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenWhatsapp()}
                className="btn-od btn-violet btn-od--plain w-full"
              >
                Request Full Replay in Official WhatsApp
              </button>
            </div>
          </>
        )}

        {/* 5) Team Login */}
        {modal.type === "login" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--muted)]">
                  CORE TEAM &amp; CHAPTER LEADS
                </span>
                <h3>Team Login</h3>
              </div>
              <CloseBtn label="Close Team Login" />
            </div>
            <div className="p-5.5">
              {!loggedUser ? (
                <div className="flex flex-col gap-3.5">
                  <p className="text-[14px] text-[var(--muted)]">
                    Sign in with your chapter lead email and invite code to
                    preview moderation &amp; pod telemetry controls.
                  </p>
                  <div>
                    <label
                      htmlFor="login-email"
                      className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                    >
                      Chapter Lead Email *
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="lead@interactup.in"
                      className={`input-ctrl ${
                        loginErr.email ? "is-invalid" : ""
                      }`}
                    />
                    {loginErr.email && (
                      <p className="mt-1 text-[12px] text-[#ef4444]">
                        {loginErr.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="login-code"
                      className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                    >
                      Chapter Passcode *
                    </label>
                    <input
                      id="login-code"
                      type="password"
                      value={loginCode}
                      onChange={(e) => setLoginCode(e.target.value)}
                      placeholder="Enter 6+ character passkey"
                      className={`input-ctrl ${
                        loginErr.code ? "is-invalid" : ""
                      }`}
                    />
                    {loginErr.code && (
                      <p className="mt-1 text-[12px] text-[#ef4444]">
                        {loginErr.code}
                      </p>
                    )}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleLoginSubmit}
                      className="btn-od btn-primary"
                    >
                      <span>Sign In</span>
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
              ) : (
                <div className="flex flex-col gap-3">
                  <span className="mono text-[11px] text-[var(--emerald)]">
                    SESSION ACTIVE
                  </span>
                  <h4 className="text-[18px] text-[var(--fg)]">
                    Signed in: {loggedUser}
                  </h4>
                  <p className="text-[14px] text-[var(--muted)]">
                    Chapter moderation preview is active in this browser
                    session.
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={onSignOut}
                      className="btn-od btn-ghost btn-od--plain"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* 6) Official WhatsApp Hub */}
        {modal.type === "whatsapp" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--emerald)]">
                  OFFICIAL WHATSAPP CHANNELS
                </span>
                <h3>Join Official InteractUp WhatsApp</h3>
              </div>
              <CloseBtn label="Close WhatsApp dialog" />
            </div>
            <div className="flex flex-col gap-3.5 p-5.5">
              <p className="text-[14px] text-[var(--muted)]">
                Zero spam, admin-curated daily impromptu prompts, and city
                chapter meetup invites.
              </p>
              <div className="flex flex-col gap-2.5">
                {WHATSAPP_CHANNELS.map((ch) => (
                  <div key={ch.url} className="pod-row">
                    <div>
                      <div className="text-[14px] font-medium text-[var(--fg)]">
                        {ch.title}
                      </div>
                      <div className="text-[12px] text-[var(--muted)]">
                        {ch.sub}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(ch.url);
                        } catch {
                          // ignore
                        }
                        onToast(`Official invite link copied: ${ch.url}`);
                      }}
                      className="btn-od btn-ghost btn-od--plain min-h-[36px] text-[12px]"
                    >
                      Copy Link
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 7) Career Vault Playbook Reader */}
        {modal.type === "playbook" && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5.5 py-4.5">
              <div>
                <span className="mono block text-[11px] text-[var(--accent-hover)]">
                  {modal.playbook.category.toUpperCase()} ·{" "}
                  {modal.playbook.readTime.toUpperCase()}
                </span>
                <h3>{modal.playbook.title}</h3>
              </div>
              <CloseBtn label="Close playbook reader" />
            </div>
            <div className="flex flex-col gap-3.5 p-5.5">
              <p className="text-[15px] text-[var(--fg-2)]">
                {modal.playbook.summary}
              </p>
              <ol className="m-0 flex list-decimal flex-col gap-2.5 pl-5 text-[14px] text-[var(--muted)]">
                {modal.playbook.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
