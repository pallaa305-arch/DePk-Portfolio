import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { profile } from "../data/portfolioData";

function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setTermsOpen(false);
      }
    }
    if (termsOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [termsOpen]);

  return (
    <footer className="bg-lena-bg border-t border-lena-border text-lena-ink pt-12 pb-24 md:pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-lena-border">
          {/* Col 1: Brand Thesis */}
          <div className="md:col-span-5 space-y-2">
            <div className="font-mono text-xs uppercase tracking-widest text-lena-cobalt">
              Independent by Execution
            </div>
            <p className="text-lg font-semibold text-lena-ink">
              Practical AI workflows. Measurable outcomes.
            </p>
            <p className="text-sm text-lena-muted">
              &copy; 2026 {profile.name} ({profile.handle}). All rights reserved.
            </p>
          </div>

          {/* Col 2: Quick Section Links */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-widest text-lena-muted">
              Navigate
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a
                href="#work"
                className="inline-flex items-center gap-1 text-lena-ink hover:text-lena-cobalt transition-colors"
              >
                <span>Selected work</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-1 text-lena-ink hover:text-lena-cobalt transition-colors"
              >
                <span>About Deepak</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#certifications"
                className="inline-flex items-center gap-1 text-lena-ink hover:text-lena-cobalt transition-colors"
              >
                <span>Certifications</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-1 text-lena-ink hover:text-lena-cobalt transition-colors"
              >
                <span>Experience</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Col 3: Location, Socials & Terms */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-lena-muted">
              Based In
            </div>
            <p className="text-sm text-lena-ink">
              {profile.location} · Working with teams everywhere.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="touch-target rounded-control border border-lena-border bg-lena-stone hover:border-lena-ink text-lena-ink transition-colors focus-ring"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="touch-target rounded-control border border-lena-border bg-lena-stone hover:border-lena-ink text-lena-ink transition-colors focus-ring"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="touch-target rounded-control border border-lena-border bg-lena-stone hover:border-lena-ink text-lena-ink transition-colors focus-ring"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="min-h-[44px] px-3 py-2 rounded-control border border-lena-border bg-lena-stone hover:border-lena-ink font-mono text-xs text-lena-ink transition-colors focus-ring"
              >
                Terms
              </button>
            </div>
          </div>
        </div>

        {/* Giant Outlined Watermark */}
        <div
          className="pt-8 select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="text-outline-subtle font-extrabold tracking-tight leading-[0.85] text-[4.5rem] sm:text-[8.5rem] lg:text-[11.5rem] text-center">
            Deepak.
          </div>
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {termsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTermsOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-panel bg-lena-bg border border-lena-border overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-lena-border bg-lena-stone">
              <h3 id="terms-modal-title" className="text-lg font-bold text-lena-ink">
                Terms &amp; Conditions
              </h3>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close terms modal"
                className="touch-target rounded-control border border-lena-border bg-lena-bg text-lena-ink hover:border-lena-ink focus-ring"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm text-lena-muted leading-relaxed">
              <p>
                This portfolio presents verified automation systems, open-source repositories, and credentials built by {profile.name} ({profile.handle}).
              </p>
              <p>
                Repositories linked on GitHub follow their respective open-source licenses. Messages sent via the contact composer launch your local email client to {profile.email}.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
