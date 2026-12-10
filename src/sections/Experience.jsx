import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { experiences, pipelineSteps, skillGroups } from "../data/portfolioData";

const SKILL_META = {
  "core-skills": {
    icon: Cpu,
    desc: "Operational disciplines covering AI execution, browser automation, SOP design, and buyer conversion.",
  },
  "tools-platforms": {
    icon: Wrench,
    desc: "Daily production platforms for automation runs, catalog publishing, distribution, and tracking.",
  },
  "code-ai-stack": {
    icon: Code2,
    desc: "Languages, frontend tooling, and frontier LLM APIs powering custom tools and wrappers.",
  },
};

export default function Experience() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [activeSkillGroupId, setActiveSkillGroupId] = useState(skillGroups[0].id);
  const [tabIndicator, setTabIndicator] = useState({ width: 0, left: 0 });
  const tabRefs = useRef({});

  const activeStep = pipelineSteps[activeStepIdx] || pipelineSteps[0];
  const activeSkillGroup =
    skillGroups.find((g) => g.id === activeSkillGroupId) || skillGroups[0];
  const activeSkillMeta = SKILL_META[activeSkillGroup.id] || SKILL_META["core-skills"];
  const ActiveSkillIcon = activeSkillMeta.icon;

  useEffect(() => {
    if (!isAutoRunning) return undefined;
    const timer = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % pipelineSteps.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [isAutoRunning]);

  useEffect(() => {
    function measureTab() {
      const el = tabRefs.current[activeSkillGroupId];
      if (el) {
        setTabIndicator({ width: el.offsetWidth, left: el.offsetLeft });
      }
    }
    measureTab();
    window.addEventListener("resize", measureTab);
    return () => window.removeEventListener("resize", measureTab);
  }, [activeSkillGroupId]);

  return (
    <section id="experience" className="py-20 md:py-28 bg-lena-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part A: Interactive 5-Stage AI Execution & SOP Pipeline */}
        <div id="pipeline" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal-up">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-lena-emerald mb-2">
                03 / Experience &amp; Systems
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                From signal to production.
              </h2>
              <p className="text-white/70 text-base mt-3 max-w-2xl">
                Interactive 5-stage AI execution &amp; SOP pipeline powering daily research, build, QA gating, distribution, and KPI reporting.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoRunning((prev) => !prev)}
              className={`min-h-[44px] px-5 py-2.5 rounded-control font-mono text-xs font-medium inline-flex items-center gap-2 transition-colors self-start lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lena-cobalt ${
                isAutoRunning
                  ? "bg-lena-emerald text-lena-dark"
                  : "bg-lena-cobalt text-white hover:bg-lena-cobaltDark"
              }`}
            >
              {isAutoRunning ? (
                <>
                  <Pause className="w-4 h-4" strokeWidth={1.75} />
                  <span>Pause Pipeline</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" strokeWidth={1.75} />
                  <span>Auto-Run Pipeline</span>
                </>
              )}
            </button>
          </div>

          {/* Stage Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 reveal-up">
            {pipelineSteps.map((step, index) => {
              const isActive = index === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setIsAutoRunning(false);
                    setActiveStepIdx(index);
                  }}
                  className={`min-h-[88px] p-4 rounded-card border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lena-cobalt ${
                    isActive
                      ? "bg-lena-darkCard border-lena-cobalt shadow-lg"
                      : "bg-[#242424] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? "text-lena-emerald" : "text-white/50"
                      }`}
                    >
                      STEP {step.step}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? "bg-lena-emerald" : "bg-white/20"
                      }`}
                    />
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    {step.title}
                  </div>
                  <div className="font-mono text-[11px] text-white/55 mt-1 truncate">
                    {step.telemetry.latency}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Telemetry Detail Panel */}
          <div className="rounded-panel bg-lena-darkCard border border-white/10 p-6 sm:p-8 reveal-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-tag bg-lena-cobalt/20 text-[#93A8FF] border border-lena-cobalt/40">
                    STAGE {activeStep.step}
                  </span>
                  <span className="font-mono text-xs text-white/60">
                    {activeStep.system}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mt-2">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-base text-white/75 mt-1.5 max-w-3xl">
                  {activeStep.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 shrink-0">
                <div className="px-3.5 py-2.5 rounded-control bg-lena-dark border border-white/10">
                  <div className="font-mono text-[10px] uppercase text-white/50">
                    Cadence
                  </div>
                  <div className="font-mono text-xs text-white mt-0.5 tabular-nums">
                    {activeStep.telemetry.latency}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-control bg-lena-dark border border-white/10">
                  <div className="font-mono text-[10px] uppercase text-white/50">
                    Output
                  </div>
                  <div className="font-mono text-xs text-white mt-0.5">
                    {activeStep.telemetry.output}
                  </div>
                </div>
                <div className="px-3.5 py-2.5 rounded-control bg-lena-dark border border-white/10">
                  <div className="font-mono text-[10px] uppercase text-white/50">
                    Status
                  </div>
                  <div className="font-mono text-xs text-lena-emerald mt-0.5 inline-flex items-center gap-1">
                    <Activity className="w-3 h-3" strokeWidth={1.75} />
                    <span>{activeStep.telemetry.status}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Stage Inputs
                </div>
                <ul className="space-y-2">
                  {activeStep.inputs.map((inp) => (
                    <li
                      key={inp}
                      className="px-3.5 py-2.5 rounded-control bg-lena-dark border border-white/10 text-xs sm:text-sm text-white/85 font-mono"
                    >
                      {inp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Execution Actions
                </div>
                <ul className="space-y-2.5">
                  {activeStep.actions.map((action) => (
                    <li
                      key={action}
                      className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-lena-emerald shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <div className="h-full p-4 rounded-control bg-lena-dark border border-lena-emerald/30 space-y-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lena-emerald">
                    <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                    <span>SOP Safeguard</span>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeStep.safeguard}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Real Resume Roles */}
        <div className="space-y-8 pt-6 border-t border-white/10">
          <div className="reveal-up">
            <p className="font-mono text-xs uppercase tracking-widest text-lena-emerald mb-2">
              Work History
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Operational Experience
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {experiences.map((exp, idx) => {
              const Icon = exp.current ? Briefcase : idx === 1 ? Terminal : Layers;
              return (
                <article
                  key={exp.id}
                  className={`rounded-card bg-lena-darkCard border p-6 sm:p-7 space-y-5 reveal-up reveal-delay-${
                    idx + 1
                  } ${
                    exp.current
                      ? "lg:col-span-2 border-lena-emerald/35"
                      : "border-white/10"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/10">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-control bg-lena-dark border border-white/10 flex items-center justify-center text-lena-cobalt shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-lg font-semibold text-white leading-snug">
                            {exp.role}
                          </h4>
                          {exp.current && (
                            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-tag bg-lena-emerald/15 text-lena-emerald border border-lena-emerald/30">
                              Active
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs text-white/55">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-tag bg-lena-dark border border-white/10 font-mono text-xs text-lena-emerald tabular-nums self-start shrink-0 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{exp.period}</span>
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-lena-emerald shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Part C: Interactive Tabbed Skills & Tools Matrix */}
        <div id="skills" className="space-y-8 pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal-up">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-lena-emerald mb-2">
                Capabilities &amp; Tooling
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Skills &amp; Tools Matrix
              </h3>
            </div>

            <div
              className="relative inline-flex flex-wrap sm:flex-nowrap border-b border-white/15 self-start lg:self-auto"
              role="tablist"
              aria-label="Skill categories"
            >
              {skillGroups.map((group) => {
                const isActive = group.id === activeSkillGroupId;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      tabRefs.current[group.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSkillGroupId(group.id)}
                    className={`min-h-[44px] px-4 py-2.5 font-mono text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lena-cobalt ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-white/55 hover:text-white/85"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute bottom-0 h-0.5 bg-lena-cobalt transition-all duration-300 ease-swiss"
                style={{
                  width: `${tabIndicator.width}px`,
                  transform: `translateX(${tabIndicator.left}px)`,
                }}
              />
            </div>
          </div>

          <div className="rounded-panel bg-lena-darkCard border border-white/10 p-6 sm:p-8 reveal-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-control bg-lena-dark border border-white/10 flex items-center justify-center text-[#93A8FF] shrink-0">
                  <ActiveSkillIcon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {activeSkillGroup.label}
                  </h4>
                  <p className="text-sm text-white/65 mt-0.5">
                    {activeSkillMeta.desc}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded-tag bg-lena-dark border border-white/10 text-white/75 tabular-nums self-start sm:self-auto">
                {activeSkillGroup.items.length} Capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {activeSkillGroup.items.map((item, idx) => (
                <div
                  key={item}
                  className="p-4 rounded-control bg-lena-dark border border-white/10 hover:border-white/25 transition-colors flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-medium text-white">{item}</span>
                  <span className="font-mono text-[11px] text-white/40 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
