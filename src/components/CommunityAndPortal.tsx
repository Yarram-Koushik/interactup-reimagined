"use client";

import { useEffect, useState } from "react";
import {
  ANNOUNCEMENTS,
  APPLICATION_TRACKS,
  ARCHIVE_ENTRIES,
  CHAPTERS,
  STUDENT_VOICES,
  type ArchiveEntry,
} from "@/data/flagship";

interface CommunityAndPortalProps {
  savedAnnIds: string[];
  rsvpIds: string[];
  selectedTrackIdx: number;
  prefilledSpecific: string;
  onToggleSaveAnn: (id: string) => void;
  onToggleRsvp: (id: string, city: string) => void;
  onSelectTrack: (idx: number) => void;
  onInspectArchive: (entry: ArchiveEntry) => void;
  onToast: (msg: string) => void;
}

const ARCHIVE_FILTERS = [
  "All",
  "Leader Talks",
  "Debates & Battles",
  "Reels & Clips",
  "Workshops & Meetups",
] as const;

export function CommunityAndPortal({
  savedAnnIds,
  rsvpIds,
  selectedTrackIdx,
  prefilledSpecific,
  onToggleSaveAnn,
  onToggleRsvp,
  onSelectTrack,
  onInspectArchive,
  onToast,
}: CommunityAndPortalProps) {
  const [archiveCat, setArchiveCat] =
    useState<(typeof ARCHIVE_FILTERS)[number]>("All");
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [appName, setAppName] = useState("");
  const [appCollege, setAppCollege] = useState("");
  const [appEmail, setAppEmail] = useState("");
  const [appWhatsapp, setAppWhatsapp] = useState("");
  const [appYear, setAppYear] = useState("");
  const [appSpecific, setAppSpecific] = useState("");
  const [appNote, setAppNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    trackName: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledSpecific) {
      setAppSpecific(prefilledSpecific);
    }
  }, [prefilledSpecific]);

  useEffect(() => {
    setSubmittedRef(null);
    setErrors({});
  }, [selectedTrackIdx]);

  const filteredArchive = ARCHIVE_ENTRIES.filter(
    (item) => archiveCat === "All" || item.cat === archiveCat
  );

  const visibleAnnouncements = showSavedOnly
    ? ANNOUNCEMENTS.filter((a) => savedAnnIds.includes(a.id))
    : ANNOUNCEMENTS;

  const track = APPLICATION_TRACKS[selectedTrackIdx] ?? APPLICATION_TRACKS[0];

  const validateSingle = (field: string, value: string): string => {
    const val = value.trim();
    if (!val) return "This field is required.";
    if (field === "appEmail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return "Enter a valid email address (e.g., name@college.edu.in).";
    }
    if (field === "appWhatsapp" && !/^\d{10}$/.test(val.replace(/\D/g, ""))) {
      return "Enter a valid 10-digit WhatsApp number.";
    }
    if (field === "appNote" && val.length < 12) {
      return "Share at least 12 characters so chapter leads can place you accurately.";
    }
    return "";
  };

  const handleBlur = (field: string, value: string) => {
    const err = validateSingle(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = () => {
    const values: Record<string, string> = {
      appName,
      appCollege,
      appEmail,
      appWhatsapp,
      appYear,
      appSpecific,
      appNote,
    };
    const nextErrors: Record<string, string> = {};
    for (const [k, v] of Object.entries(values)) {
      const msg = validateSingle(k, v);
      if (msg) nextErrors[k] = msg;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refId = `IU-${track.num}-${String(Math.floor(1000 + Math.random() * 8999))}`;
    setSubmittedRef({
      refId,
      trackName: track.name,
      summary: `${appName.trim()} (${appCollege.trim()}) — your WhatsApp invite and pod onboarding slot will be sent within 48 hours.`,
    });
    onToast(`Application submitted · ${refId}`);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <>
      {/* 5) LIVE EXPERIENCE GALLERY + STUDENT VOICES + ANNOUNCEMENTS + CITY CHAPTERS */}
      <section id="community">
        <div className="container-od flex flex-col gap-14">
          {/* Live Experience Gallery */}
          <div>
            <div className="section-head mb-7">
              <div className="flex flex-col gap-3">
                <div>
                  <span className="eyebrow">
                    Live Experience Gallery · Masterclasses &amp; Mock Press
                  </span>
                </div>
                <h2>
                  Real leader talks, debate battles, and Mock Press simulations.
                </h2>
              </div>
              <div
                className="flex flex-wrap gap-2 lg:justify-end"
                role="group"
                aria-label="Filter experience gallery"
              >
                {ARCHIVE_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setArchiveCat(cat)}
                    className={`chip-btn ${archiveCat === cat ? "is-active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredArchive.map((item) => (
                <article key={item.id} className="bezel-shell rounded-[22px]">
                  <div className="bezel-core flex flex-col justify-between gap-3 rounded-[17px] p-5.5">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="mono text-[11px] text-[var(--accent-hover)]">
                          {item.cat.toUpperCase()}
                        </span>
                        <span className="mono text-[11px] text-[var(--meta)]">
                          {item.duration}
                        </span>
                      </div>
                      <h4 className="text-[16px] leading-[1.35] text-[var(--fg)]">
                        {item.title}
                      </h4>
                      <p className="text-[13.5px] leading-[1.55] text-[var(--muted)]">
                        {item.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--border-soft)] pt-3">
                      <span className="mono text-[11px] text-[var(--fg-2)]">
                        {item.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() => onInspectArchive(item)}
                        className="shrink-0 whitespace-nowrap cursor-pointer border-0 bg-transparent p-0 text-[12px] font-medium text-[var(--accent-hover)] hover:underline"
                      >
                        Inspect Notes →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Student Transformation Strip */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {STUDENT_VOICES.map((v) => (
                <div
                  key={v.name}
                  className="rounded-2xl border border-[var(--border-soft)] bg-[var(--inset-bg)] p-5"
                >
                  <p className="text-[14px] leading-[1.6] text-[var(--fg-2)]">
                    &ldquo;{v.quote}&rdquo;
                  </p>
                  <div className="mt-3 border-t border-[var(--border-soft)] pt-3">
                    <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                      {v.name}
                    </div>
                    <div className="text-[12px] text-[var(--muted)]">
                      {v.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Announcements & City Chapter Meetups */}
          <div className="bento-grid-od">
            <div className="bezel-shell bento-span-5">
              <div className="bezel-core flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="mono block text-[12px] text-[var(--muted)]">
                      LIVE ANNOUNCEMENTS
                    </span>
                    <h3 className="mt-0.5">Campus Radar</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSavedOnly((prev) => !prev)}
                    className={`chip-btn ${showSavedOnly ? "is-active" : ""}`}
                  >
                    Saved ({savedAnnIds.length})
                  </button>
                </div>

                {visibleAnnouncements.length > 0 ? (
                  <div className="flex flex-col gap-2.5">
                    {visibleAnnouncements.map((a) => {
                      const saved = savedAnnIds.includes(a.id);
                      return (
                        <div key={a.id} className="pod-row items-start">
                          <div className="flex flex-col gap-1">
                            <span className="mono text-[10.5px] text-[var(--cyan)]">
                              {a.date}
                            </span>
                            <span className="text-[14px] font-medium text-[var(--fg)]">
                              {a.title}
                            </span>
                            <span className="text-[12px] text-[var(--muted)]">
                              {a.detail}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleSaveAnn(a.id)}
                            aria-label={
                              saved
                                ? "Remove bookmark"
                                : "Bookmark announcement"
                            }
                            aria-pressed={saved}
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-[var(--inset-bg)] transition-colors"
                            style={{
                              borderColor: saved
                                ? "var(--accent-neon)"
                                : "var(--border)",
                              color: saved
                                ? "var(--accent-hover)"
                                : "var(--muted)",
                            }}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill={saved ? "currentColor" : "none"}
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-[10px] border border-dashed border-[var(--border)] p-3 text-[13px] text-[var(--muted)]">
                    No bookmarked announcements yet. Tap the bookmark icon on
                    any announcement to save it here.
                  </p>
                )}
              </div>
            </div>

            <div className="bezel-shell bento-span-7">
              <div className="bezel-core bezel-core--elevated flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="mono block text-[12px] text-[var(--muted)]">
                      CITY CHAPTER MEETUPS
                    </span>
                    <h3 className="mt-0.5">
                      RSVP to an upcoming in-person or global table
                    </h3>
                  </div>
                  <span className="mono text-[12px] text-[var(--emerald)]">
                    {rsvpIds.length} RSVP{rsvpIds.length === 1 ? "" : "s"} active
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CHAPTERS.map((c) => {
                    const joined = rsvpIds.includes(c.id);
                    const left = joined ? Math.max(0, c.seats - 1) : c.seats;
                    return (
                      <div
                        key={c.id}
                        className="flex flex-col justify-between gap-3 rounded-[14px] border bg-[var(--inset-bg)] p-4"
                        style={{
                          borderColor: joined
                            ? "rgba(16, 185, 129, 0.45)"
                            : "var(--border-soft)",
                        }}
                      >
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[16px] font-semibold text-[var(--fg)]">
                              {c.city}
                            </span>
                            <span
                              className="mono text-[11px]"
                              style={{
                                color: joined
                                  ? "var(--emerald)"
                                  : "var(--muted)",
                              }}
                            >
                              {left} spots left
                            </span>
                          </div>
                          <span className="text-[13px] text-[var(--fg-2)]">
                            {c.venue}
                          </span>
                          <span className="mono text-[11.5px] text-[var(--meta)]">
                            {c.schedule}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleRsvp(c.id, c.city)}
                          className={`btn-od ${
                            joined ? "btn-primary" : "btn-ghost"
                          } btn-od--plain min-h-[38px] w-full text-[12.5px]`}
                        >
                          {joined
                            ? "✓ Spot Reserved (Tap to Cancel)"
                            : "RSVP Free Seat"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6) 9-FORM APPLICATION PORTAL */}
      <section id="apply">
        <div className="container-od">
          <div className="section-head">
            <div className="flex flex-col gap-3.5">
              <div>
                <span className="eyebrow">9-Track Application Portal</span>
              </div>
              <h2>Pick your entry point. One unified, zero-fee application.</h2>
            </div>
            <p className="lead text-[15px]">
              Whether you want to join your first Connect Circle or lead an
              entire city chapter, pick one of the 9 tracks below. Track-specific
              questions adapt automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bezel-shell">
              <div
                className="bezel-core flex flex-col gap-2"
                role="listbox"
                aria-label="Select application track"
              >
                {APPLICATION_TRACKS.map((t, idx) => {
                  const selected = idx === selectedTrackIdx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => onSelectTrack(idx)}
                      className={`track-list-btn ${selected ? "is-selected" : ""}`}
                    >
                      <span className="text-[14px]">
                        <span className="mono mr-2 text-[11px] text-[var(--meta)]">
                          {t.num}
                        </span>
                        {t.name}
                      </span>
                      <span
                        className="mono shrink-0 text-[11px]"
                        style={{
                          color: selected
                            ? "var(--accent-hover)"
                            : "var(--muted)",
                        }}
                      >
                        {t.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bezel-shell">
              <div className="bezel-core bezel-core--elevated flex flex-col gap-4.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="mono block text-[11px] text-[var(--accent-hover)]">
                      TRACK {track.num} OF 09
                    </span>
                    <h3 className="mt-0.5">{track.name}</h3>
                  </div>
                  <span className="mono text-[11px] text-[var(--muted)]">
                    ~2 MIN · FREE
                  </span>
                </div>

                <p className="text-[14px] text-[var(--muted)]">{track.desc}</p>

                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="rounded-[10px] border border-[#ef4444]/35 bg-[#ef4444]/10 px-3.5 py-3 text-[13px] text-[#ef4444]"
                  >
                    Please fix {errorCount} highlighted{" "}
                    {errorCount === 1 ? "field" : "fields"} before submitting.
                  </div>
                )}

                {!submittedRef ? (
                  <form className="flex flex-col gap-3.5" noValidate>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="app-name"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="app-name"
                          type="text"
                          value={appName}
                          onChange={(e) => setAppName(e.target.value)}
                          onBlur={(e) => handleBlur("appName", e.target.value)}
                          placeholder="e.g., Aarav Sharma"
                          className={`input-ctrl ${
                            errors.appName ? "is-invalid" : ""
                          }`}
                        />
                        {errors.appName && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="app-college"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          College / University *
                        </label>
                        <input
                          id="app-college"
                          type="text"
                          value={appCollege}
                          onChange={(e) => setAppCollege(e.target.value)}
                          onBlur={(e) =>
                            handleBlur("appCollege", e.target.value)
                          }
                          placeholder="e.g., NIT Trichy / DU"
                          className={`input-ctrl ${
                            errors.appCollege ? "is-invalid" : ""
                          }`}
                        />
                        {errors.appCollege && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appCollege}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="app-email"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          College or Personal Email *
                        </label>
                        <input
                          id="app-email"
                          type="email"
                          value={appEmail}
                          onChange={(e) => setAppEmail(e.target.value)}
                          onBlur={(e) => handleBlur("appEmail", e.target.value)}
                          placeholder="you@college.edu.in"
                          className={`input-ctrl ${
                            errors.appEmail ? "is-invalid" : ""
                          }`}
                        />
                        {errors.appEmail && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="app-wa"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          WhatsApp Number (10-digit) *
                        </label>
                        <input
                          id="app-wa"
                          type="tel"
                          value={appWhatsapp}
                          onChange={(e) => setAppWhatsapp(e.target.value)}
                          onBlur={(e) =>
                            handleBlur("appWhatsapp", e.target.value)
                          }
                          placeholder="9876543210"
                          className={`input-ctrl ${
                            errors.appWhatsapp ? "is-invalid" : ""
                          }`}
                        />
                        {errors.appWhatsapp && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appWhatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="app-year"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          Year of Study *
                        </label>
                        <select
                          id="app-year"
                          value={appYear}
                          onChange={(e) => setAppYear(e.target.value)}
                          onBlur={(e) => handleBlur("appYear", e.target.value)}
                          className={`select-ctrl ${
                            errors.appYear ? "is-invalid" : ""
                          }`}
                        >
                          <option value="">Select year</option>
                          <option value="1st Year UG">1st Year UG</option>
                          <option value="2nd Year UG">2nd Year UG</option>
                          <option value="3rd / 4th Year UG">
                            3rd / 4th Year UG
                          </option>
                          <option value="Postgraduate">Postgraduate</option>
                        </select>
                        {errors.appYear && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appYear}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="app-specific"
                          className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                        >
                          {track.specificLabel}
                        </label>
                        <input
                          id="app-specific"
                          type="text"
                          value={appSpecific}
                          onChange={(e) => setAppSpecific(e.target.value)}
                          onBlur={(e) =>
                            handleBlur("appSpecific", e.target.value)
                          }
                          placeholder={track.specificPlaceholder}
                          className={`input-ctrl ${
                            errors.appSpecific ? "is-invalid" : ""
                          }`}
                        />
                        {errors.appSpecific && (
                          <p className="mt-1 text-[12px] text-[#ef4444]">
                            {errors.appSpecific}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="app-note"
                        className="mb-1.5 block text-[13px] font-medium text-[var(--fg-2)]"
                      >
                        {track.noteLabel}
                      </label>
                      <textarea
                        id="app-note"
                        value={appNote}
                        onChange={(e) => setAppNote(e.target.value)}
                        onBlur={(e) => handleBlur("appNote", e.target.value)}
                        placeholder="Be real — 2 honest sentences are better than buzzwords."
                        className={`textarea-ctrl ${
                          errors.appNote ? "is-invalid" : ""
                        }`}
                      />
                      {errors.appNote && (
                        <p className="mt-1 text-[12px] text-[#ef4444]">
                          {errors.appNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] text-[var(--meta)]">
                        100% free · Reviewed by student chapter leads within 48h
                      </span>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="btn-od btn-violet"
                      >
                        <span>Submit Application</span>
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
                  </form>
                ) : (
                  <div className="rounded-[14px] border border-[#10b981]/35 bg-[#10b981]/[0.08] p-5">
                    <div className="flex flex-col gap-2">
                      <span className="mono text-[11px] text-[var(--emerald)]">
                        APPLICATION LOGGED · {submittedRef.refId}
                      </span>
                      <h3>Received for {submittedRef.trackName}</h3>
                      <p className="text-[14px] text-[var(--fg-2)]">
                        {submittedRef.summary}
                      </p>
                      <div className="mt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRef(null);
                            setAppName("");
                            setAppCollege("");
                            setAppEmail("");
                            setAppWhatsapp("");
                            setAppYear("");
                            setAppSpecific("");
                            setAppNote("");
                          }}
                          className="btn-od btn-ghost btn-od--plain"
                        >
                          Apply to another track
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-soft)] py-12">
        <div className="container-od flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-semibold text-[var(--fg)]">
              InteractUp India · Accelerating Potential
            </span>
            <span className="text-[13px] text-[var(--muted)]">
              100% free student leadership, public speaking, case-solving &amp;
              emotional wellness across 45+ colleges.
            </span>
          </div>
          <div className="flex flex-wrap gap-4 text-[13px] text-[var(--muted)]">
            <a href="#growth" className="no-underline hover:text-[var(--fg)]">
              Growth
            </a>
            <a href="#booth" className="no-underline hover:text-[var(--fg)]">
              Speaker Booth
            </a>
            <a
              href="#streak-vault"
              className="no-underline hover:text-[var(--fg)]"
            >
              Career Vault
            </a>
            <a
              href="#ecosystem"
              className="no-underline hover:text-[var(--fg)]"
            >
              Ecosystem
            </a>
            <a
              href="#community"
              className="no-underline hover:text-[var(--fg)]"
            >
              Gallery
            </a>
            <a href="#apply" className="no-underline hover:text-[var(--fg)]">
              9-Track Portal
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
