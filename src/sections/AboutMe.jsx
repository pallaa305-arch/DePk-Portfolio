import { ArrowDownRight, ArrowUpRight, GraduationCap, Mail, CheckCircle2 } from "lucide-react";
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

export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 md:py-28 bg-[#141416] border-t border-white/10 text-[#F5F4F0]"
    >
      {/* Blurred Background Portrait (~60% visibility, rich dark tone — no white haze) */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={profile.photos.editorial}
          alt=""
          className="w-full h-full object-cover object-[center_18%] opacity-60 blur-[2.5px] scale-105 grayscale contrast-115"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141416]/75 via-[#141416]/40 to-[#141416]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141416]/45 via-transparent to-[#141416]/65" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 reveal-up">
          <p className="font-mono text-xs uppercase tracking-widest text-[#6B85FF] mb-2">
            02 / A Little About Me
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F4F0]">
            Execution by design.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: B&W Editorial Portrait merged via pure alpha mask (no whiteness) */}
          <div className="lg:col-span-5 reveal-up">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-transparent">
                  <img
                    src={profile.photos.about}
                    alt="Black and white editorial portrait of Deepak"
                    className="w-full h-full object-cover object-top"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 84% 88% at 50% 45%, black 52%, transparent 96%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 84% 88% at 50% 45%, black 52%, transparent 96%)",
                    }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F4F0]/90">
                    Deepak, away from the terminal.
                  </span>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    {profile.location}
                  </span>
                </div>
              </div>

              <div
                className="hidden sm:flex items-center justify-center pt-2 shrink-0 select-none"
                aria-hidden="true"
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA] whitespace-nowrap"
                  style={{ writingMode: "vertical-rl" }}
                >
                  A BUILDER, NOT JUST A RESUME.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Statement, Objective, MDCA, Strengths */}
          <div className="lg:col-span-7 space-y-6 reveal-up reveal-delay-1">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-[#6B85FF]">
                <ArrowDownRight className="w-5 h-5" strokeWidth={1.75} />
              </div>

              <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F4F0] leading-snug">
                I&apos;m Deepak — an AI Pilot &amp; Automation Builder turning manual digital workflows into reliable, SOP-driven execution systems.
              </p>

              <p className="text-base text-[#E4E4E7] leading-relaxed">
                {profile.summary}
              </p>
            </div>

            {/* Career Objective & MDCA Education */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-card bg-[#141416]/75 backdrop-blur-md border border-white/12 space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#6B85FF]">
                  Career Objective
                </div>
                <p className="text-sm text-[#F5F4F0]/95 leading-relaxed">
                  {profile.objective}
                </p>
              </div>

              <div className="p-5 rounded-card bg-[#141416]/75 backdrop-blur-md border border-white/12 space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6B85FF]">
                  <GraduationCap className="w-4 h-4" strokeWidth={1.5} />
                  <span>Education</span>
                </div>
                <div className="text-sm font-semibold text-[#F5F4F0]">
                  {profile.education.degree}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {profile.education.coreAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center rounded-tag bg-white/10 border border-white/15 px-2.5 py-1 text-[11px] font-mono text-[#E4E4E7]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="p-5 rounded-card bg-[#141416]/75 backdrop-blur-md border border-white/12 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                Core Operating Strengths
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {profile.strengths.map((strength) => (
                  <div
                    key={strength}
                    className="p-3 rounded-control bg-white/5 border border-white/10 flex items-start gap-2"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#6B85FF] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span className="text-xs sm:text-sm font-medium text-[#F5F4F0] leading-snug">
                      {strength}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Social Links Bar */}
            <div className="p-4 sm:px-5 sm:py-4 rounded-card border border-white/12 bg-[#141416]/75 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#A1A1AA]">
                CONNECT DIRECTLY
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 py-2 rounded-control border border-white/15 bg-white/5 hover:border-white/40 text-xs font-mono text-[#F5F4F0] inline-flex items-center gap-1.5 transition-colors focus-ring"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 py-2 rounded-control border border-white/15 bg-white/5 hover:border-white/40 text-xs font-mono text-[#F5F4F0] inline-flex items-center gap-1.5 transition-colors focus-ring"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="min-h-[44px] px-3.5 py-2 rounded-control border border-white/15 bg-white/5 hover:border-white/40 text-xs font-mono text-[#F5F4F0] inline-flex items-center gap-1.5 transition-colors focus-ring"
                >
                  <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Email</span>
                </a>
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 py-2 rounded-control bg-lena-cobalt text-white hover:bg-lena-cobaltDark text-xs font-mono inline-flex items-center gap-1.5 transition-colors focus-ring"
                >
                  <span>Ideato.site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
