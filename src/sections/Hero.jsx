import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroMetrics, profile } from "../data/portfolioData";

const stackTickerItems = [
  "OpenClaw",
  "Claude API",
  "Gemini",
  "Gumroad",
  "Python",
  "React",
  "Notion",
];

export default function Hero() {
  return (
    <section id="hero" className="relative bg-lena-bg overflow-hidden">
      {/* Desktop Full-Bleed Right-Half Portrait Panel (46% width, edge-to-edge) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[46%] bg-lena-sand overflow-hidden">
        <img
          src={profile.photos?.hero || profile.photo}
          alt={`${profile.name} (${profile.handle}) — ${profile.role}`}
          className="w-full h-full object-cover object-[58%_12%]"
        />
        {/* Left-seam feathered blend into #F5F4F0 */}
        <div
          className="absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-lena-bg via-lena-bg/55 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        {/* Top & bottom warm sand vignettes for crisp micro-header & CTA legibility */}
        <div
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-lena-sand/75 via-lena-sand/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-lena-sand/95 via-lena-sand/60 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Rotated Vertical Right-Edge Micro Text */}
      <div
        className="hidden xl:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-mono text-[11px] tracking-[0.2em] uppercase text-lena-ink/70 select-none"
          style={{ writingMode: "vertical-rl" }}
        >
          EXECUTION IS A SYSTEM DECISION.
        </span>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 pt-8 pb-0 lg:pt-10 lg:pb-14 lg:min-h-[88vh] flex flex-col justify-between">
        {/* Top Micro-Header Row */}
        <div
          className="hero-line-reveal flex flex-wrap items-center justify-between gap-2 pb-6 lg:pb-8"
          style={{ "--stagger-index": 0 }}
        >
          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-lena-muted">
            AI PILOT &middot; VIBE CODER &middot; AUTOMATION BUILDER
          </span>
          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-lena-ink/80 tabular-nums">
            PORTFOLIO &mdash; 2026
          </span>
        </div>

        {/* Display Headline — anchored cleanly left of the portrait face */}
        <div className="relative z-20 mb-8 lg:mb-12 lg:max-w-[54%]">
          <h1
            className="hero-line-reveal text-[60px] sm:text-[88px] lg:text-[116px] xl:text-[132px] leading-[0.92] tracking-[-0.04em] font-extrabold text-lena-ink select-none"
            style={{ "--stagger-index": 1 }}
          >
            {profile.name}
            <span
              className="inline-block w-[12px] h-[12px] sm:w-[17px] sm:h-[17px] lg:w-[22px] lg:h-[22px] bg-lena-cobalt ml-1.5 sm:ml-2.5 align-baseline"
              aria-hidden="true"
            />
          </h1>
        </div>

        {/* Main Asymmetric Content Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Column: Value Proposition, Location & Metrics */}
          <div className="lg:col-span-6 space-y-6 lg:pr-8">
            <div
              className="hero-line-reveal space-y-4"
              style={{ "--stagger-index": 2 }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="font-mono text-xl font-bold text-lena-cobalt leading-none mt-1 shrink-0"
                  aria-hidden="true"
                >
                  +
                </span>
                <p className="text-[22px] sm:text-[26px] lg:text-[28px] leading-[1.28] tracking-[-0.02em] font-semibold text-lena-ink max-w-[520px]">
                  I turn complex workflows into intelligent AI systems that ship.
                </p>
              </div>

              <p className="text-[15px] leading-[1.6] text-lena-muted max-w-[520px] pl-6">
                {profile.summary}
              </p>

              <p className="pl-6 font-mono text-[12px] tracking-[0.08em] uppercase text-lena-muted">
                BASED IN{" "}
                <span className="text-lena-ink font-semibold">{profile.location}</span>{" "}
                &mdash; working everywhere.
              </p>
            </div>

            {/* 4 Clean Tabular-Nums Metrics */}
            <div
              className="hero-line-reveal pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3"
              style={{ "--stagger-index": 3 }}
            >
              {heroMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-control bg-lena-stone/80 border border-lena-border px-3.5 py-3"
                >
                  <div className="text-[17px] sm:text-[18px] font-bold text-lena-ink tabular-nums leading-tight">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-lena-muted">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Mobile Full-Bleed Portrait + Desktop Overlay Controls */}
          <div className="lg:col-span-6 flex flex-col justify-end lg:pl-12 lg:pr-14 pb-8 lg:pb-0">
            {/* Mobile & Tablet Full-Bleed Portrait (hidden on lg+ where full-bleed background panel renders) */}
            <div className="lg:hidden relative -mx-5 sm:mx-0 sm:rounded-panel overflow-hidden bg-lena-sand mb-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profile.photos?.hero || profile.photo}
                  alt={`${profile.name} (${profile.handle}) — ${profile.role}`}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-lena-bg/65 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-lena-sand via-lena-sand/45 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-tag bg-lena-bg/95 backdrop-blur-sm border border-lena-border shadow-sm">
                  <span className="w-[6px] h-[6px] rounded-full bg-lena-emerald shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-lena-ink">
                    Daily AI Ops &middot; Active
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Floating Active Pill + CTA Bar over bottom warm-sand vignette */}
            <div className="hero-line-reveal space-y-4" style={{ "--stagger-index": 4 }}>
              <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-tag bg-lena-bg/92 backdrop-blur-sm border border-lena-border shadow-sm">
                <span className="w-[6px] h-[6px] rounded-full bg-lena-emerald shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-lena-ink">
                  Daily AI Ops &middot; Active
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#work" className="btn-cobalt focus-ring shadow-sm">
                  <span>Explore my work</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[14px] font-semibold text-lena-ink hover:text-lena-cobalt transition-colors duration-150 focus-ring rounded px-1"
                >
                  <span className="border-b border-lena-ink hover:border-lena-cobalt pb-0.5 leading-tight">
                    Have a project in mind?
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lena-Style Horizontal Execution Strip */}
      <div className="relative z-10 border-y border-lena-border bg-lena-bg">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.14em] uppercase font-semibold text-lena-ink">
            AI PILOT. PRACTICAL EXECUTION.
          </span>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-lena-muted">
            {stackTickerItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                <span>{item}</span>
                {idx < stackTickerItems.length - 1 && (
                  <span aria-hidden="true" className="text-lena-border">
                    &middot;
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
