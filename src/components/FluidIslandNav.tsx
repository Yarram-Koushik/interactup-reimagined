"use client";

import { useEffect, useState } from "react";

interface FluidIslandNavProps {
  loggedUser: string | null;
  themeMode: "midnight" | "daylight";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenCircle: () => void;
  onOpenLogin: () => void;
}

const LINKS = [
  { href: "#growth", label: "Growth" },
  { href: "#booth", label: "Booth" },
  { href: "#streak-vault", label: "Streak" },
  { href: "#ecosystem", label: "Ecosystem" },
  { href: "#community", label: "Gallery" },
  { href: "#apply", label: "Apply" },
];

export function FluidIslandNav({
  loggedUser,
  themeMode,
  onToggleTheme,
  onOpenCommand,
  onOpenCircle,
  onOpenLogin,
}: FluidIslandNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shortcutHint, setShortcutHint] = useState("⌘K");

  useEffect(() => {
    if (
      typeof navigator !== "undefined" &&
      navigator.platform &&
      !navigator.platform.toUpperCase().includes("MAC")
    ) {
      setShortcutHint("Ctrl+K");
    }
  }, []);

  return (
    <>
      <div className="island-wrap">
        <nav className="island-nav" aria-label="Primary navigation">
          <a href="#hero" className="island-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="1.5"
                y="1.5"
                width="21"
                height="21"
                rx="6.5"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              <path
                d="M7.5 15.5V9.5M12 16.5V7.5M16.5 14.5V10.5"
                stroke="#7B61FF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>InteractUp</span>
          </a>

          <div className="island-links">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="island-link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="island-actions">
            <button
              type="button"
              onClick={onToggleTheme}
              className="island-cmd"
              aria-label={`Switch to ${
                themeMode === "midnight" ? "Daylight" : "Midnight Neon"
              } mode`}
              title={`Theme: ${
                themeMode === "midnight" ? "Midnight Neon" : "Daylight"
              }`}
            >
              {themeMode === "midnight" ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
              <span className="hidden xl:inline">
                {themeMode === "midnight" ? "Daylight" : "Midnight"}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="island-cmd"
              aria-label="Open Quick Jump command palette"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span>Jump</span>
              <kbd>{shortcutHint}</kbd>
            </button>

            <button type="button" onClick={onOpenLogin} className="island-login">
              {loggedUser ? "Lead Active" : "Team Login"}
            </button>

            <button
              type="button"
              onClick={onOpenCircle}
              className="btn-od btn-violet island-cta"
            >
              <span>Find Your Circle</span>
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

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-overlay"
              className="hamburger-btn"
            >
              <span className="hamburger-line hamburger-line--top" />
              <span className="hamburger-line hamburger-line--mid" />
              <span className="hamburger-line hamburger-line--bot" />
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div id="mobile-overlay" className="mobile-overlay">
          <div className="mb-8 flex flex-col gap-2.5">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[28px] font-medium tracking-[-0.02em] text-[var(--fg)] no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCircle();
              }}
              className="btn-od btn-violet w-full justify-between"
            >
              <span>Find Your Circle</span>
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

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="btn-od btn-ghost btn-od--plain w-full"
            >
              {loggedUser ? "Lead Active" : "Team Login"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
