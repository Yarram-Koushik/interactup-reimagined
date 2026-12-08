"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROMPTS } from "@/data/flagship";
import { ScrollProgressRail } from "./ScrollProgressRail";
import { FluidIslandNav } from "./FluidIslandNav";
import { HeroAndGrowth } from "./HeroAndGrowth";
import { SpeakerBoothSection, type BoothSummary } from "./SpeakerBoothSection";
import { StreakVaultSection, getRankInfo } from "./StreakVaultSection";
import { EcosystemHub } from "./EcosystemHub";
import { CommunityAndPortal } from "./CommunityAndPortal";
import { FlagshipModals, type FlagshipModal } from "./FlagshipModals";

export function InteractUpFlagship() {
  const [themeMode, setThemeMode] = useState<"midnight" | "daylight">("midnight");
  const [promptIdx, setPromptIdx] = useState(0);
  const [streakDays, setStreakDays] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [lastBoothSummary, setLastBoothSummary] = useState<BoothSummary>({
    wpm: 138,
    fillers: 1,
    score: 92,
  });
  const [syncToken, setSyncToken] = useState(0);
  const [savedAnnIds, setSavedAnnIds] = useState<string[]>([]);
  const [rsvpIds, setRsvpIds] = useState<string[]>([]);
  const [selectedTrackIdx, setSelectedTrackIdx] = useState(0);
  const [prefilledSpecific, setPrefilledSpecific] = useState("");
  const [loggedUser, setLoggedUser] = useState<string | null>(null);
  const [modal, setModal] = useState<FlagshipModal>({ type: "none" });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const sDays = window.localStorage.getItem("interactup_streakDays");
      if (sDays) setStreakDays(JSON.parse(sDays));
      const sPaused = window.localStorage.getItem("interactup_isPaused");
      if (sPaused) setIsPaused(JSON.parse(sPaused));
      const sSum = window.localStorage.getItem("interactup_lastBoothSummary");
      if (sSum) setLastBoothSummary(JSON.parse(sSum));
      const sAnn = window.localStorage.getItem("interactup_savedAnnIds");
      if (sAnn) setSavedAnnIds(JSON.parse(sAnn));
      const sRsvp = window.localStorage.getItem("interactup_rsvpIds");
      if (sRsvp) setRsvpIds(JSON.parse(sRsvp));
      const sUser = window.localStorage.getItem("interactup_teamUser");
      if (sUser) setLoggedUser(JSON.parse(sUser));
      const sTheme = window.localStorage.getItem("interactup_theme");
      if (sTheme === '"daylight"') {
        setThemeMode("daylight");
        document.documentElement.classList.add("daylight");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const jumpTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setModal((prev) =>
          prev.type === "cmd" ? { type: "none" } : { type: "cmd" }
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const safePersist = (key: string, val: unknown) => {
    try {
      window.localStorage.setItem(`interactup_${key}`, JSON.stringify(val));
    } catch {
      // ignore
    }
  };

  const handleToggleTheme = () => {
    setThemeMode((prev) => {
      const next = prev === "midnight" ? "daylight" : "midnight";
      document.documentElement.classList.toggle("daylight", next === "daylight");
      safePersist("theme", next);
      showToast(
        next === "daylight"
          ? "Switched to Daylight Editorial Mode"
          : "Switched to Midnight Neon Mode"
      );
      return next;
    });
  };

  const handleCompleteBooth = (summary: BoothSummary) => {
    setLastBoothSummary(summary);
    safePersist("lastBoothSummary", summary);
    setStreakDays((prev) => {
      const next = prev + 1;
      safePersist("streakDays", next);
      return next;
    });
    setIsPaused(false);
    safePersist("isPaused", false);
    showToast("30s Booth Complete · +1 Streak Day earned!");
  };

  const handleWinMatch = () => {
    setIsPaused(false);
    safePersist("isPaused", false);
    setStreakDays((prev) => {
      const next = Math.min(35, prev + 3);
      safePersist("streakDays", next);
      showToast(`Victory logged! Rank: ${getRankInfo(next).name}`);
      return next;
    });
  };

  const handleTogglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      safePersist("isPaused", next);
      showToast(
        next
          ? "Pause Day active — rank preserved without reset"
          : "Streak resumed"
      );
      return next;
    });
  };

  const handleResetStreak = () => {
    setIsPaused(false);
    setStreakDays(0);
    safePersist("isPaused", false);
    safePersist("streakDays", 0);
    showToast("Streak simulator reset to Day 0");
  };

  const handleToggleSaveAnn = (id: string) => {
    setSavedAnnIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      safePersist("savedAnnIds", next);
      showToast(
        exists ? "Removed from saved announcements" : "Announcement bookmarked"
      );
      return next;
    });
  };

  const handleToggleRsvp = (id: string, city: string) => {
    setRsvpIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      safePersist("rsvpIds", next);
      showToast(
        exists
          ? `Cancelled RSVP for ${city}`
          : `RSVP confirmed for ${city} meetup`
      );
      return next;
    });
  };

  const nextRankName = getRankInfo(streakDays).nextName;

  return (
    <>
      <ScrollProgressRail />

      <FluidIslandNav
        loggedUser={loggedUser}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onOpenCommand={() => setModal({ type: "cmd" })}
        onOpenCircle={() => setModal({ type: "circle" })}
        onOpenLogin={() => setModal({ type: "login" })}
      />

      <main>
        <HeroAndGrowth
          promptIdx={promptIdx}
          onCyclePrompt={() =>
            setPromptIdx((prev) => (prev + 1) % PROMPTS.length)
          }
          onHandoffToBooth={() => {
            jumpTo("booth");
            showToast("Prompt loaded into Speaker Booth");
          }}
          onOpenCircle={() => setModal({ type: "circle" })}
          onOpenWhatsapp={() => setModal({ type: "whatsapp" })}
          onOpenImpact={() => setModal({ type: "impact" })}
        />

        <SpeakerBoothSection
          promptIdx={promptIdx}
          nextRankName={nextRankName}
          lastSummary={lastBoothSummary}
          onShufflePrompt={() =>
            setPromptIdx((prev) => (prev + 1) % PROMPTS.length)
          }
          onCompleteRun={handleCompleteBooth}
          onSendToLinkedIn={() => {
            setSyncToken((prev) => prev + 1);
            jumpTo("streak-vault");
            showToast("Booth telemetry synced to LinkedIn Post Builder");
          }}
          onToast={showToast}
        />

        <StreakVaultSection
          streakDays={streakDays}
          isPaused={isPaused}
          lastBoothSummary={lastBoothSummary}
          syncToken={syncToken}
          onWinMatch={handleWinMatch}
          onTogglePause={handleTogglePause}
          onResetStreak={handleResetStreak}
          onOpenPlaybook={(playbook) => setModal({ type: "playbook", playbook })}
          onToast={showToast}
        />

        <EcosystemHub
          onSelectTrackAndApply={(trackIdx) => {
            setSelectedTrackIdx(trackIdx);
            jumpTo("apply");
            showToast("Track pre-selected in Application Portal");
          }}
          onOpenImpact={() => setModal({ type: "impact" })}
        />

        <CommunityAndPortal
          savedAnnIds={savedAnnIds}
          rsvpIds={rsvpIds}
          selectedTrackIdx={selectedTrackIdx}
          prefilledSpecific={prefilledSpecific}
          onToggleSaveAnn={handleToggleSaveAnn}
          onToggleRsvp={handleToggleRsvp}
          onSelectTrack={setSelectedTrackIdx}
          onInspectArchive={(entry) => setModal({ type: "archive", entry })}
          onToast={showToast}
        />
      </main>

      <FlagshipModals
        modal={modal}
        loggedUser={loggedUser}
        onClose={() => setModal({ type: "none" })}
        onJump={jumpTo}
        onOpenCircle={() => setModal({ type: "circle" })}
        onOpenWhatsapp={() => setModal({ type: "whatsapp" })}
        onOpenImpact={() => setModal({ type: "impact" })}
        onApplyFromMatch={(trackIdx, specific) => {
          setSelectedTrackIdx(trackIdx);
          setPrefilledSpecific(specific);
        }}
        onSignIn={(email) => {
          setLoggedUser(email);
          safePersist("teamUser", email);
          showToast("Chapter Lead preview signed in");
        }}
        onSignOut={() => {
          setLoggedUser(null);
          safePersist("teamUser", null);
          showToast("Signed out");
        }}
        onToast={showToast}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed right-6 bottom-6 z-80 rounded-full border border-[var(--border-strong)] bg-[var(--panel-elev)] px-4.5 py-3 text-[13px] font-medium text-[var(--fg)] shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-all duration-300 ${
          toastMsg
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toastMsg}
      </div>
    </>
  );
}
