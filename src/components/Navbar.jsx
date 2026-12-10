import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { profile, projects } from "../data/portfolioData";

const navItems = [
  { label: "WORK", count: String(projects.length).padStart(2, "0"), href: "#work" },
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CERTIFICATES", href: "#certifications" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      doc.style.setProperty("--scroll-progress", progress.toFixed(4));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="sticky top-0 z-40 bg-[#F5F4F0]/90 backdrop-blur-md border-b border-lena-border">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            className="inline-flex items-center gap-2 min-h-[44px] pr-2 focus-ring rounded-control shrink-0 group"
            aria-label={`${profile.name} (${profile.handle}) Home`}
          >
            <span
              className="font-mono text-xl font-bold text-lena-cobalt leading-none select-none"
              aria-hidden="true"
            >
              *
            </span>
            <span className="font-sans text-[14px] font-bold tracking-[0.14em] uppercase text-lena-ink">
              DEEPAK
            </span>
          </a>

          {/* Center Editorial Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="min-h-[44px] inline-flex items-center font-mono text-[12px] font-medium tracking-[0.1em] uppercase text-lena-ink/80 hover:text-lena-cobalt transition-colors duration-150 whitespace-nowrap focus-ring rounded"
              >
                <span>{item.label}</span>
                {item.count && (
                  <sup className="ml-1 text-[10px] font-semibold text-lena-cobalt tabular-nums">
                    {item.count}
                  </sup>
                )}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hidden sm:inline-flex items-center gap-2 px-3 min-h-[38px] rounded-control border border-lena-border bg-lena-stone/70 hover:bg-lena-stone hover:border-lena-ink/40 text-[12px] font-mono text-lena-ink transition-colors duration-150 focus-ring"
              aria-label={`Copy email ${profile.email}`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-lena-emerald shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-lena-emerald font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-lena-muted shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1 min-h-[44px] text-[14px] font-semibold text-lena-ink hover:text-lena-cobalt transition-colors duration-150 focus-ring rounded"
            >
              <span className="border-b border-lena-ink hover:border-lena-cobalt pb-0.5 leading-tight">
                Let&apos;s talk
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden touch-target rounded-control border border-lena-border bg-lena-stone/60 text-lena-ink hover:bg-lena-stone transition-colors duration-150 focus-ring"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-lena-ink/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-lena-bg border-l border-lena-border p-6 flex flex-col justify-between transition-transform duration-200 ease-swiss ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-lena-border">
              <div className="inline-flex items-center gap-2">
                <span className="font-mono text-lg font-bold text-lena-cobalt" aria-hidden="true">
                  *
                </span>
                <span className="text-[13px] font-bold tracking-[0.14em] uppercase text-lena-ink">
                  MENU
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="touch-target rounded-control border border-lena-border bg-lena-stone/70 text-lena-ink hover:bg-lena-stone focus-ring"
                aria-label="Close navigation menu"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile Navigation Links">
              {[...navItems, { label: "CONTACT", href: "#contact" }].map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 min-h-[48px] flex items-center justify-between rounded-control font-mono text-[13px] tracking-[0.1em] uppercase font-medium text-lena-ink hover:bg-lena-stone transition-colors duration-150 focus-ring"
                >
                  <span>
                    {item.label}
                    {item.count && (
                      <sup className="ml-1 text-[10px] text-lena-cobalt tabular-nums">
                        {item.count}
                      </sup>
                    )}
                  </span>
                  <span className="text-xs text-lena-muted tabular-nums">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-lena-border space-y-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full btn-editorial-outline text-[12px] font-mono focus-ring"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-lena-emerald" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-lena-emerald">Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-lena-muted" strokeWidth={1.5} aria-hidden="true" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full btn-cobalt focus-ring"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Copy Email Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-5 z-50 rounded-control bg-lena-ink text-white px-4 py-2.5 shadow-lg flex items-center gap-2.5 transition-all duration-200 ${
          copied
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-lena-emerald shrink-0" aria-hidden="true" />
        <span className="text-[13px] font-medium">Copied {profile.email} to clipboard</span>
      </div>
    </>
  );
}
