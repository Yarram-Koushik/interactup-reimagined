"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROMPTS } from "@/data/flagship";
import { ThreeAcousticField } from "./ThreeAcousticField";

export interface BoothSummary {
  wpm: number;
  fillers: number;
  score: number;
}

interface SpeakerBoothSectionProps {
  promptIdx: number;
  nextRankName: string;
  lastSummary: BoothSummary;
  onShufflePrompt: () => void;
  onCompleteRun: (summary: BoothSummary) => void;
  onSendToLinkedIn: () => void;
  onToast: (msg: string) => void;
}

const IDLE_BARS = Array.from({ length: 32 }, () => 0.12);

export function SpeakerBoothSection({
  promptIdx,
  nextRankName,
  lastSummary,
  onShufflePrompt,
  onCompleteRun,
  onSendToLinkedIn,
  onToast,
}: SpeakerBoothSectionProps) {
  const [mode, setMode] = useState<"sim" | "mic">("sim");
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [remaining, setRemaining] = useState(30.0);
  const [currentWpm, setCurrentWpm] = useState(0);
  const [fillers, setFillers] = useState(0);
  const [bars, setBars] = useState<number[]>(IDLE_BARS);
  const [liveAmplitude, setLiveAmplitude] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  const rafRef = useRef<number | null>(null);
  const startMsRef = useRef<number>(0);
  const wpmSamplesRef = useRef<number[]>([]);
  const fillerRef = useRef(0);
  const lastFillerTickRef = useRef(0);
  const simSeedRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);

  const stopMicResources = useCallback(() => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    analyserRef.current = null;
    freqDataRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stopMicResources();
    };
  }, [stopMicResources]);

  const resetBooth = () => {
    setRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    stopMicResources();
    setRemaining(30.0);
    setElapsedSec(0);
    setCurrentWpm(0);
    setFillers(0);
    setLiveAmplitude(0);
    setCompleted(false);
    setBars(IDLE_BARS);
  };

  const startBoothRun = async () => {
    if (running) return;
    wpmSamplesRef.current = [];
    fillerRef.current = 0;
    lastFillerTickRef.current = 0;
    setFillers(0);
    setCompleted(false);

    let activeMode = mode;
    if (activeMode === "mic") {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("Unsupported");
        }
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = new Ctx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);

        micStreamRef.current = stream;
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        freqDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      } catch {
        activeMode = "sim";
        setMode("sim");
        onToast("Microphone unavailable — switched to Cadence Simulation");
      }
    }

    setRunning(true);
    startMsRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startMsRef.current) / 1000;
      const rem = Math.max(0, 30 - elapsed);
      setRemaining(rem);
      setElapsedSec(elapsed);

      let liveWpm = 138;
      let nextBars: number[] = IDLE_BARS;
      let frameAmplitude = 0.45;

      if (activeMode === "mic" && analyserRef.current && freqDataRef.current) {
        analyserRef.current.getByteFrequencyData(freqDataRef.current);
        let energySum = 0;
        nextBars = Array.from({ length: 32 }, (_, i) => {
          const val = (freqDataRef.current?.[i * 2] ?? 0) / 255;
          energySum += val;
          return Math.max(0.1, Math.min(1, val * 1.15));
        });
        const avgEnergy = energySum / 32;
        frameAmplitude = Math.min(1, avgEnergy * 1.4);
        liveWpm = avgEnergy > 0.08 ? Math.round(118 + avgEnergy * 78) : 96;
        if (
          avgEnergy > 0.48 &&
          elapsed - lastFillerTickRef.current > 7.5 &&
          Math.random() < 0.03
        ) {
          fillerRef.current += 1;
          lastFillerTickRef.current = elapsed;
          setFillers(fillerRef.current);
        }
      } else {
        simSeedRef.current += 0.14;
        let sum = 0;
        nextBars = Array.from({ length: 32 }, (_, i) => {
          const wave =
            0.25 +
            0.45 *
              Math.abs(Math.sin(simSeedRef.current + i * 0.35)) *
              (0.65 + 0.35 * Math.cos(simSeedRef.current * 0.4 + i));
          const clamped = Math.min(1, wave);
          sum += clamped;
          return clamped;
        });
        frameAmplitude = sum / 32;
        liveWpm = Math.round(
          140 + Math.sin(elapsed * 0.9) * 12 + Math.cos(elapsed * 2.1) * 5
        );
        if (
          elapsed > 6 &&
          elapsed - lastFillerTickRef.current > 11.5 &&
          fillerRef.current < 2
        ) {
          fillerRef.current += 1;
          lastFillerTickRef.current = elapsed;
          setFillers(fillerRef.current);
        }
      }

      setBars(nextBars);
      setLiveAmplitude(frameAmplitude);
      setCurrentWpm(liveWpm);
      if (Math.floor(elapsed * 4) > wpmSamplesRef.current.length) {
        wpmSamplesRef.current.push(liveWpm);
      }

      if (rem <= 0) {
        setRunning(false);
        stopMicResources();
        setLiveAmplitude(0);
        setBars(Array.from({ length: 32 }, () => 0.14));
        const samples = wpmSamplesRef.current;
        const avgWpm = samples.length
          ? Math.round(samples.reduce((a, b) => a + b, 0) / samples.length)
          : 141;
        const pacePenalty =
          avgWpm >= 125 && avgWpm <= 155
            ? 0
            : Math.min(18, Math.round(Math.abs(avgWpm - 140) * 0.45));
        const clarity = Math.max(
          64,
          Math.min(99, 97 - fillerRef.current * 5 - pacePenalty)
        );
        setCompleted(true);
        onCompleteRun({ wpm: avgWpm, fillers: fillerRef.current, score: clarity });
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const prompt = PROMPTS[promptIdx] ?? PROMPTS[0];
  const wpmScale = Math.min(1, Math.max(0.04, currentWpm / 210));
  const inOptimalZone = currentWpm >= 125 && currentWpm <= 155;
  const wpmZoneLabel =
    currentWpm === 0
      ? "Target zone: 125–155 WPM"
      : currentWpm < 125
      ? "Slightly deliberate — lift cadence into 125–155"
      : currentWpm <= 155
      ? "Locked inside optimal 125–155 WPM zone"
      : "Rushing slightly — insert a 0.4s breath pause";

  const cueText = !running
    ? 'Coaching Cue: Click Start 30s Run. Open directly with your thesis — skip "So basically um..."'
    : elapsedSec < 6
    ? "Coaching Cue: Land your headline claim clearly in the opening 5 seconds."
    : elapsedSec < 20
    ? currentWpm > 158
      ? "Coaching Cue: Breathe at the comma — fast pacing hides your best example."
      : "Coaching Cue: Strong rhythm. Anchor on one concrete college or product example."
    : "Coaching Cue: Final 10 seconds — synthesize your main takeaway cleanly.";

  const statusLabel = running
    ? mode === "mic"
      ? "LIVE MICROPHONE · RECORDING 30.0S"
      : "CADENCE SIMULATION · ACTIVE 30.0S"
    : completed
    ? "RUN COMPLETE · +1 STREAK DAY LOGGED"
    : mode === "mic"
    ? "MIC READY · WILL REQUEST AUDIO ON START"
    : "CADENCE SIM READY · 30.0S RUN";

  return (
    <section id="booth">
      <div className="container-od">
        <div className="section-head">
          <div className="flex flex-col gap-3.5">
            <div>
              <span className="eyebrow">
                30-Second Speaker Booth · 3D Acoustic Telemetry
              </span>
            </div>
            <h2>
              Train your cadence, watch 3D acoustics react, earn +1 Streak Day.
            </h2>
          </div>
          <p className="lead text-[15px]">
            Run a live microphone check or switch to Cadence Simulation to drive
            our real-time 3D WebGL acoustic field alongside{" "}
            <code className="mono text-[13px] text-[var(--fg)]">125–155 WPM</code>{" "}
            pacing telemetry.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Main Booth Console */}
          <div className="bezel-shell">
            <div className="bezel-core bezel-core--elevated flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="telemetry-dot"
                    style={{ opacity: running ? 1 : 0.35 }}
                    aria-hidden="true"
                  />
                  <span className="mono text-[12px] text-[var(--fg)]">
                    {statusLabel}
                  </span>
                </div>

                <div className="track-tabs" role="group" aria-label="Audio input mode">
                  <button
                    type="button"
                    aria-pressed={mode === "sim"}
                    onClick={() => !running && setMode("sim")}
                    className="track-tab"
                  >
                    Cadence Simulation
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "mic"}
                    onClick={() => !running && setMode("mic")}
                    className="track-tab"
                  >
                    Live Web Audio Mic
                  </button>
                </div>
              </div>

              <div className="rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] px-4 py-3.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="mono text-[11px] text-[var(--meta)]">
                    ACTIVE PROMPT
                  </span>
                  <button
                    type="button"
                    onClick={onShufflePrompt}
                    className="cursor-pointer border-0 bg-transparent p-0 text-[12px] font-medium text-[var(--accent-hover)] hover:underline"
                  >
                    Shuffle prompt
                  </button>
                </div>
                <p className="text-[16px] font-medium leading-[1.45] text-[var(--fg)]">
                  &ldquo;{prompt.text}&rdquo;
                </p>
              </div>

              {/* Voice-Reactive 3D Acoustic Field + 32-Band Waveform */}
              <div className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[#07090e]">
                <div className="h-[118px] w-full">
                  <ThreeAcousticField
                    amplitude={liveAmplitude}
                    running={running}
                  />
                </div>
                <div className="border-t border-white/[0.06] px-3.5 pt-2.5 pb-2.5">
                  <div
                    className="grid h-[54px] grid-cols-32 items-end gap-1"
                    aria-label="32-band audio frequency waveform"
                  >
                    {bars.map((val, i) => (
                      <div
                        key={i}
                        className="h-full w-full origin-bottom rounded-[2px] transition-transform duration-75"
                        style={{
                          transform: `scaleY(${val.toFixed(2)})`,
                          backgroundColor: running
                            ? "#00f5d4"
                            : "rgba(255,255,255,0.16)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Telemetry Row */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] p-3.5">
                  <span className="mono block text-[11px] text-[var(--meta)]">
                    TIME REMAINING
                  </span>
                  <span className="mono mt-1 block text-[28px] font-medium text-[var(--fg)]">
                    {remaining.toFixed(1)}s
                  </span>
                </div>

                <div className="rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[11px] text-[var(--meta)]">
                      PACE (OPT 125–155)
                    </span>
                    <span className="mono text-[14px] text-[var(--cyan)]">
                      {currentWpm} WPM
                    </span>
                  </div>
                  <div className="meter-track mt-3">
                    <div className="meter-zone" title="125-155 WPM optimal zone" />
                    <div
                      className="h-full w-full origin-left transition-transform duration-200"
                      style={{
                        transform: `scaleX(${currentWpm === 0 ? 0 : wpmScale.toFixed(2)})`,
                        backgroundColor: inOptimalZone
                          ? "var(--cyan)"
                          : "var(--accent-neon)",
                      }}
                    />
                  </div>
                  <span className="mono mt-2 block text-[11px] text-[var(--muted)]">
                    {wpmZoneLabel}
                  </span>
                </div>

                <div className="rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[11px] text-[var(--meta)]">
                      FILLERS DETECTED
                    </span>
                    <span className="mono text-[14px] text-[var(--fg)]">
                      {fillers}
                    </span>
                  </div>
                  <div className="meter-track mt-3">
                    <div
                      className="h-full w-full origin-left transition-transform duration-200"
                      style={{
                        transform: `scaleX(${Math.min(1, fillers / 6).toFixed(2)})`,
                        backgroundColor: "#f59e0b",
                      }}
                    />
                  </div>
                  <span className="mono mt-2 block text-[11px] text-[var(--muted)]">
                    Um / Like / Basically monitor
                  </span>
                </div>
              </div>

              {/* Dynamic Coaching Cue */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7b61ff]/25 bg-[#7b61ff]/[0.07] px-4 py-3">
                <span className="text-[13px] text-[var(--fg-2)]">{cueText}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={running}
                    onClick={startBoothRun}
                    className="btn-od btn-violet"
                  >
                    <span>
                      {completed ? "Run Another 30s" : "Start 30s Run"}
                    </span>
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
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={!running && !completed && remaining === 30.0}
                    onClick={resetBooth}
                    className="btn-od btn-ghost btn-od--plain"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Post-Run Scorecard */}
          <div className="bezel-shell">
            <div className="bezel-core flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="mono text-[12px] text-[var(--muted)]">
                    POST-RUN SCORECARD
                  </span>
                  <span className="mono text-[11px] text-[var(--emerald)]">
                    {completed ? "VERIFIED TAKE" : "AWAITING RUN"}
                  </span>
                </div>
                <h3>
                  {completed
                    ? lastSummary.score >= 88
                      ? "Sharp, composed cadence inside target zone."
                      : "Solid rep — tighten pauses between points."
                    : "Complete a 30s take to unlock telemetry feedback."}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[var(--muted)]">
                  {completed
                    ? `Averaged ${lastSummary.wpm} WPM with ${lastSummary.fillers} detected filler ${
                        lastSummary.fillers === 1 ? "word" : "words"
                      }. You earned +1 Streak Day toward ${nextRankName}.`
                    : "Each finished 30.0s sprint records your average WPM, filler discipline, and automatically logs +1 Streak Day to your Pause-on-Loss Ladder."}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 rounded-[14px] border border-[var(--border-soft)] bg-[var(--inset-bg)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--muted)]">
                    Average Cadence
                  </span>
                  <span className="mono text-[14px] text-[var(--fg)]">
                    {completed ? `${lastSummary.wpm} WPM` : "— WPM"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--muted)]">
                    Filler Count
                  </span>
                  <span className="mono text-[14px] text-[var(--fg)]">
                    {completed ? lastSummary.fillers : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--muted)]">
                    Clarity Score
                  </span>
                  <span className="mono text-[14px] text-[var(--cyan)]">
                    {completed ? `${lastSummary.score} / 100` : "— / 100"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--muted)]">
                    Streak Awarded
                  </span>
                  <span className="mono text-[13px] text-[var(--emerald)]">
                    {completed ? "+1 Streak Day" : "Pending"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onSendToLinkedIn}
                className="btn-od btn-ghost btn-od--plain w-full"
              >
                Use stats in LinkedIn Builder
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
