import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { earlierProjects, projects } from "../data/portfolioData";

const filterOptions = [
  { id: "all", label: "All", count: String(projects.length).padStart(2, "0") },
  {
    id: "Web Platforms",
    label: "Web Platforms",
    count: String(projects.filter((p) => p.category === "Web Platforms").length).padStart(2, "0"),
  },
  {
    id: "AI & Software",
    label: "AI & Software",
    count: String(projects.filter((p) => p.category === "AI & Software").length).padStart(2, "0"),
  },
];

function ProjectMockup({ project }) {
  if (project.screenshot) {
    return (
      <div className="w-full rounded-card overflow-hidden border border-[#D8D6CF] bg-white shadow-sm">
        <div className="h-7 px-3 bg-[#F5F4F0] border-b border-[#D8D6CF] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#D8D6CF]" />
            <span className="w-2 h-2 rounded-full bg-[#D8D6CF]" />
            <span className="w-2 h-2 rounded-full bg-lena-cobalt" />
          </div>
          <span className="font-mono text-[10px] text-lena-muted truncate">
            {project.domainLabel || project.liveUrl}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-lena-emerald">
            Live
          </span>
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden bg-lena-sand/40">
          <img
            src={project.screenshot}
            alt={`${project.title} live website screenshot`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-swiss group-hover:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  switch (project.id) {
    case "ideato-site":
      return (
        <svg viewBox="0 0 420 210" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="404" height="194" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="8" y="8" width="404" height="30" rx="10" fill="#F5F4F0" />
          <circle cx="26" cy="23" r="4" fill="#D8D6CF" />
          <circle cx="40" cy="23" r="4" fill="#D8D6CF" />
          <circle cx="54" cy="23" r="4" fill="#2D4BFF" />
          <text x="74" y="27" fill="#6E6D68" fontSize="10" fontFamily="JetBrains Mono, monospace">
            https://ideato.site — IdeaTo Platform
          </text>
          <rect x="24" y="52" width="176" height="134" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="36" y="72" fill="#2D4BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            IDEA TO REALITY
          </text>
          <text x="36" y="92" fill="#1F1F1F" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">
            AI Build Roadmap
          </text>
          {["01 / Scope & Architecture", "02 / Collaborator Match", "03 / Milestone Ship"].map((step, i) => (
            <g key={step} transform={`translate(36, ${106 + i * 24})`}>
              <rect width="152" height="18" rx="4" fill="#FFFFFF" stroke={i === 0 ? "#2D4BFF" : "#D8D6CF"} strokeOpacity={i === 0 ? "0.45" : "1"} />
              <text x="8" y="12" fill="#1F1F1F" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {step}
              </text>
            </g>
          ))}
          <rect x="212" y="52" width="184" height="134" rx="8" fill="#EAE9E4" fillOpacity="0.55" stroke="#D8D6CF" />
          <text x="226" y="72" fill="#6E6D68" fontSize="9" fontFamily="JetBrains Mono, monospace">
            COMMUNITY COLLABORATORS
          </text>
          {[
            { role: "Full-Stack Builder", status: "Active" },
            { role: "AI Engineer", status: "Matched" },
            { role: "Product Designer", status: "Ready" },
          ].map((item, i) => (
            <g key={item.role} transform={`translate(226, ${84 + i * 32})`}>
              <rect width="156" height="24" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
              <text x="10" y="15" fill="#1F1F1F" fontSize="9" fontWeight="600" fontFamily="Manrope, sans-serif">
                {item.role}
              </text>
              <text x="114" y="15" fill="#10B981" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {item.status}
              </text>
            </g>
          ))}
        </svg>
      );

    case "zuzu-hermes":
      return (
        <svg viewBox="0 0 420 210" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="404" height="194" rx="10" fill="#141416" stroke="#2B2B30" />
          <rect x="24" y="22" width="128" height="20" rx="10" fill="#2D4BFF" fillOpacity="0.18" stroke="#2D4BFF" strokeOpacity="0.5" />
          <circle cx="36" cy="32" r="3.5" fill="#10B981" />
          <text x="46" y="35" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ZUZU · HERMES CORE
          </text>
          <text x="282" y="35" fill="#10B981" fontSize="9" fontFamily="JetBrains Mono, monospace">
            VOICE + CALL READY
          </text>
          <rect x="24" y="54" width="180" height="132" rx="8" fill="#1F1F23" stroke="#2F2F36" />
          <text x="36" y="74" fill="#9E9CA5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            VOICE COMMAND INPUT
          </text>
          {[18, 34, 24, 46, 28, 40, 20, 32, 22, 36, 18].map((h, i) => (
            <rect
              key={i}
              x={38 + i * 13}
              y={114 - h / 2}
              width="6"
              height={h}
              rx="3"
              fill={i % 2 === 0 ? "#2D4BFF" : "#10B981"}
              fillOpacity="0.9"
            />
          ))}
          <rect x="36" y="150" width="156" height="24" rx="5" fill="#141416" stroke="#2F2F36" />
          <text x="44" y="165" fill="#E3DDD3" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            &quot;ZUZU, place call &amp; run task&quot;
          </text>
          <rect x="216" y="54" width="180" height="132" rx="8" fill="#1F1F23" stroke="#2F2F36" />
          <text x="228" y="74" fill="#9E9CA5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            AUTONOMOUS DISPATCH
          </text>
          {["Outbound Voice Call", "Personal Task Ops", "Hermes Model-Routing"].map((row, i) => (
            <g key={row} transform={`translate(228, ${86 + i * 32})`}>
              <rect width="156" height="24" rx="5" fill="#141416" stroke={i === 0 ? "#10B981" : "#2F2F36"} strokeOpacity={i === 0 ? "0.6" : "1"} />
              <circle cx="14" cy="12" r="3" fill={i === 0 ? "#10B981" : "#2D4BFF"} />
              <text x="24" y="15" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {row}
              </text>
            </g>
          ))}
        </svg>
      );

    case "people-os":
      return (
        <svg viewBox="0 0 420 210" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="404" height="194" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="8" y="8" width="404" height="30" rx="10" fill="#F5F4F0" />
          <text x="24" y="27" fill="#1F1F1F" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            PEOPLE OS · WORKSPACE
          </text>
          <rect x="24" y="52" width="118" height="134" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          {["Directory", "Task Owners", "Daily Ops", "Follow-Ups"].map((nav, i) => (
            <g key={nav} transform={`translate(34, ${64 + i * 28})`}>
              <rect width="98" height="22" rx="5" fill={i === 0 ? "#2D4BFF" : "#FFFFFF"} fillOpacity={i === 0 ? "0.12" : "1"} stroke={i === 0 ? "#2D4BFF" : "#D8D6CF"} strokeOpacity={i === 0 ? "0.4" : "1"} />
              <text x="10" y="14" fill={i === 0 ? "#2D4BFF" : "#1F1F1F"} fontSize="9" fontFamily="JetBrains Mono, monospace">
                {nav}
              </text>
            </g>
          ))}
          <rect x="154" y="52" width="242" height="134" rx="8" fill="#EAE9E4" fillOpacity="0.5" stroke="#D8D6CF" />
          {[
            { name: "Operations Track", state: "On Schedule", color: "#10B981" },
            { name: "Coordination Queue", state: "Assigned", color: "#2D4BFF" },
            { name: "Daily Check-In", state: "Verified", color: "#10B981" },
          ].map((card, i) => (
            <g key={card.name} transform={`translate(168, ${66 + i * 38})`}>
              <rect width="214" height="28" rx="6" fill="#FFFFFF" stroke="#D8D6CF" />
              <text x="12" y="18" fill="#1F1F1F" fontSize="9.5" fontWeight="600" fontFamily="Manrope, sans-serif">
                {card.name}
              </text>
              <rect x="142" y="6" width="62" height="16" rx="8" fill={card.color} fillOpacity="0.14" />
              <text x="149" y="17" fill={card.color} fontSize="8" fontFamily="JetBrains Mono, monospace">
                {card.state}
              </text>
            </g>
          ))}
        </svg>
      );

    case "goodmemories":
      return (
        <svg viewBox="0 0 420 210" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="404" height="194" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="8" y="8" width="404" height="30" rx="10" fill="#F5F4F0" />
          <text x="24" y="27" fill="#1F1F1F" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            GOODMEMORIES · ARCHIVE
          </text>
          {[0, 1, 2].map((col) => (
            <g key={col} transform={`translate(${24 + col * 128}, 52)`}>
              <rect width="116" height="134" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
              <rect x="10" y="10" width="96" height="62" rx="6" fill={col === 1 ? "#2D4BFF" : "#E3DDD3"} fillOpacity={col === 1 ? "0.15" : "0.7"} />
              <circle cx="58" cy="41" r="14" fill="#FFFFFF" stroke="#D8D6CF" />
              <rect x="10" y="84" width="74" height="8" rx="4" fill="#1F1F1F" fillOpacity="0.75" />
              <rect x="10" y="98" width="94" height="6" rx="3" fill="#6E6D68" fillOpacity="0.45" />
              <rect x="10" y="110" width="60" height="6" rx="3" fill="#6E6D68" fillOpacity="0.35" />
            </g>
          ))}
        </svg>
      );

    case "edu-assist-ai":
      return (
        <svg viewBox="0 0 420 210" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="404" height="194" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="8" y="8" width="404" height="30" rx="10" fill="#F5F4F0" />
          <circle cx="26" cy="23" r="4" fill="#D8D6CF" />
          <circle cx="40" cy="23" r="4" fill="#D8D6CF" />
          <circle cx="54" cy="23" r="4" fill="#2D4BFF" />
          <text x="74" y="27" fill="#6E6D68" fontSize="10" fontFamily="JetBrains Mono, monospace">
            edu-assist-ai.onrender.com
          </text>
          <rect x="24" y="54" width="126" height="130" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="36" y="76" fill="#1F1F1F" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">
            Study Session
          </text>
          <rect x="36" y="88" width="102" height="22" rx="5" fill="#2D4BFF" fillOpacity="0.12" stroke="#2D4BFF" strokeOpacity="0.35" />
          <text x="45" y="102" fill="#2D4BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Concept Tutor
          </text>
          <rect x="36" y="118" width="102" height="22" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="45" y="132" fill="#6E6D68" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Smart Notes
          </text>
          <rect x="36" y="148" width="102" height="22" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="45" y="162" fill="#6E6D68" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Practice Quiz
          </text>
          <rect x="164" y="54" width="232" height="130" rx="8" fill="#EAE9E4" fillOpacity="0.5" stroke="#D8D6CF" />
          <rect x="178" y="68" width="142" height="22" rx="6" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="188" y="82" fill="#1F1F1F" fontSize="9" fontFamily="Manrope, sans-serif">
            Explain recursion step-by-step
          </text>
          <rect x="178" y="100" width="204" height="52" rx="6" fill="#FFFFFF" stroke="#2D4BFF" strokeOpacity="0.35" />
          <text x="188" y="117" fill="#2D4BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            GEMINI API // RESPONSE
          </text>
          <rect x="188" y="126" width="176" height="6" rx="3" fill="#1F1F1F" fillOpacity="0.18" />
          <rect x="188" y="138" width="140" height="6" rx="3" fill="#1F1F1F" fillOpacity="0.12" />
          <rect x="178" y="160" width="84" height="16" rx="4" fill="#10B981" fillOpacity="0.15" />
          <text x="186" y="171" fill="#047857" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            LIVE · VITE
          </text>
        </svg>
      );
    case "clientreply-ai-wrapper":
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="24" y="24" width="150" height="132" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="36" y="44" fill="#6E6D68" fontSize="9" fontFamily="JetBrains Mono, monospace">
            CLIENT CONTEXT
          </text>
          <rect x="36" y="54" width="126" height="8" rx="3" fill="#1F1F1F" fillOpacity="0.2" />
          <rect x="36" y="68" width="108" height="8" rx="3" fill="#1F1F1F" fillOpacity="0.12" />
          <rect x="36" y="92" width="56" height="20" rx="5" fill="#2D4BFF" />
          <text x="48" y="105" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Bid
          </text>
          <rect x="98" y="92" width="64" height="20" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="108" y="105" fill="#1F1F1F" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Follow-up
          </text>
          <rect x="36" y="122" width="126" height="20" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="46" y="135" fill="#6E6D68" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Gumroad Sync
          </text>
          <path d="M174 90 H202" stroke="#2D4BFF" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="202" y="24" width="154" height="132" rx="8" fill="#F5F4F0" stroke="#2D4BFF" strokeOpacity="0.4" />
          <text x="214" y="44" fill="#2D4BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            GENERATED REPLY
          </text>
          <rect x="214" y="56" width="126" height="7" rx="3" fill="#1F1F1F" fillOpacity="0.24" />
          <rect x="214" y="70" width="114" height="7" rx="3" fill="#1F1F1F" fillOpacity="0.16" />
          <rect x="214" y="84" width="122" height="7" rx="3" fill="#1F1F1F" fillOpacity="0.16" />
          <rect x="214" y="120" width="126" height="22" rx="5" fill="#10B981" fillOpacity="0.16" />
          <text x="234" y="134" fill="#047857" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Ready to Send
          </text>
        </svg>
      );
    case "autotube-creator":
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="24" y="54" width="84" height="72" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="66" y="86" textAnchor="middle" fill="#1F1F1F" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Topic Brief
          </text>
          <text x="66" y="102" textAnchor="middle" fill="#6E6D68" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Stage 01
          </text>
          <path d="M108 90 H144" stroke="#2D4BFF" strokeWidth="1.5" />
          <rect x="144" y="44" width="92" height="92" rx="8" fill="#F5F4F0" stroke="#2D4BFF" strokeOpacity="0.5" />
          <text x="190" y="78" textAnchor="middle" fill="#2D4BFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Python AI
          </text>
          <text x="190" y="94" textAnchor="middle" fill="#1F1F1F" fontSize="9" fontFamily="Manrope, sans-serif">
            Script + Media
          </text>
          <text x="190" y="112" textAnchor="middle" fill="#6E6D68" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Stage 02
          </text>
          <path d="M236 90 H272" stroke="#10B981" strokeWidth="1.5" />
          <rect x="272" y="54" width="84" height="72" rx="8" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeOpacity="0.45" />
          <text x="314" y="86" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Export MP4
          </text>
          <text x="314" y="102" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Stage 03
          </text>
        </svg>
      );
    case "gumroad-growth-engine":
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="26" y="34" fill="#6E6D68" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            5-FIELD LISTING QA GATE // GUMROAD OPS
          </text>
          <rect x="26" y="48" width="156" height="106" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          {["Title verified", "Summary concise", "Slug thumbnail", "Amount + file OK"].map((label, i) => (
            <g key={label} transform={`translate(38, ${62 + i * 22})`}>
              <rect x="0" y="0" width="12" height="12" rx="3" fill="#10B981" />
              <path d="M3 6l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="20" y="9.5" fill="#1F1F1F" fontSize="9" fontFamily="Manrope, sans-serif">
                {label}
              </text>
            </g>
          ))}
          <rect x="198" y="48" width="156" height="106" rx="8" fill="#2D4BFF" fillOpacity="0.06" stroke="#2D4BFF" strokeOpacity="0.35" />
          <text x="212" y="68" fill="#2D4BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            OPENCLAW LOOP
          </text>
          <polyline
            points="214,132 242,114 272,120 302,92 338,78"
            stroke="#2D4BFF"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="338" cy="78" r="4" fill="#10B981" />
          <text x="212" y="144" fill="#6E6D68" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            KPIs + Social Sync
          </text>
        </svg>
      );
    case "thumbnail-factory-workflow":
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="24" y="26" width="110" height="128" rx="8" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="36" y="46" fill="#6E6D68" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            SLUG MANIFEST
          </text>
          <rect x="36" y="58" width="86" height="18" rx="4" fill="#FFFFFF" stroke="#2D4BFF" strokeOpacity="0.45" />
          <text x="42" y="70" fill="#2D4BFF" fontSize="8" fontFamily="JetBrains Mono, monospace">
            /ai-prompt-kit
          </text>
          <rect x="36" y="84" width="86" height="18" rx="4" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="42" y="96" fill="#1F1F1F" fontSize="8" fontFamily="JetBrains Mono, monospace">
            /sop-checklist
          </text>
          <rect x="36" y="110" width="86" height="18" rx="4" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="42" y="122" fill="#1F1F1F" fontSize="8" fontFamily="JetBrains Mono, monospace">
            /notion-crm
          </text>
          <path d="M134 90 H164" stroke="#2D4BFF" strokeWidth="1.5" />
          <rect x="164" y="26" width="192" height="128" rx="8" fill="#EAE9E4" fillOpacity="0.65" stroke="#D8D6CF" />
          <rect x="180" y="42" width="74" height="44" rx="5" fill="#FFFFFF" stroke="#2D4BFF" strokeOpacity="0.5" />
          <rect x="266" y="42" width="74" height="44" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="180" y="96" width="160" height="42" rx="5" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="192" y="121" fill="#047857" fontSize="9" fontFamily="JetBrains Mono, monospace">
            100% slug-matched covers
          </text>
        </svg>
      );
    case "lead-dm-conversion-flow":
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <rect x="24" y="34" width="94" height="36" rx="6" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="71" y="56" textAnchor="middle" fill="#1F1F1F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Inbound DM
          </text>
          <path d="M118 52 H148" stroke="#2D4BFF" strokeWidth="1.5" />
          <rect x="148" y="34" width="98" height="36" rx="6" fill="#2D4BFF" fillOpacity="0.08" stroke="#2D4BFF" strokeOpacity="0.45" />
          <text x="197" y="56" textAnchor="middle" fill="#2D4BFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Stage Script
          </text>
          <path d="M197 70 V106" stroke="#D8D6CF" strokeWidth="1.5" />
          <rect x="148" y="106" width="98" height="38" rx="6" fill="#F5F4F0" stroke="#D8D6CF" />
          <text x="197" y="129" textAnchor="middle" fill="#1F1F1F" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Objection Branch
          </text>
          <path d="M246 52 H274 V125 H246" stroke="#10B981" strokeWidth="1.5" />
          <rect x="274" y="70" width="84" height="40" rx="6" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeOpacity="0.5" />
          <text x="316" y="94" textAnchor="middle" fill="#047857" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Checkout
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 380 180" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="364" height="164" rx="10" fill="#FFFFFF" stroke="#D8D6CF" />
          <text x="26" y="34" fill="#2D4BFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            DAILY US OPPORTUNITY SCAN // TOP 10
          </text>
          {[
            { rank: "01", width: 210, score: "96" },
            { rank: "02", width: 184, score: "91" },
            { rank: "03", width: 162, score: "87" },
            { rank: "04", width: 138, score: "83" },
          ].map((row, i) => (
            <g key={row.rank} transform={`translate(26, ${52 + i * 26})`}>
              <text x="0" y="12" fill="#6E6D68" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                #{row.rank}
              </text>
              <rect x="30" y="2" width="246" height="14" rx="4" fill="#F5F4F0" />
              <rect
                x="30"
                y="2"
                width={row.width}
                height="14"
                rx="4"
                fill={i === 0 ? "#2D4BFF" : "#1F1F1F"}
                fillOpacity={i === 0 ? "0.85" : "0.22"}
              />
              <text x="292" y="12" fill="#1F1F1F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                {row.score} pts
              </text>
            </g>
          ))}
        </svg>
      );
  }
}

export default function ShowcaseSection() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [inspectedProject, setInspectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const items = root.querySelectorAll(".reveal-up");
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && inspectedProject) {
        setInspectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedProject]);

  useEffect(() => {
    document.body.style.overflow = inspectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [inspectedProject]);

  return (
    <section id="work" ref={sectionRef} className="bg-lena-bg border-b border-lena-border">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
        {/* Section Header + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="reveal-up">
            <div className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-lena-cobalt mb-3">
              01 / SELECTED WORK
            </div>
            <h2 className="text-[34px] md:text-[48px] leading-[1.08] tracking-[-0.03em] font-bold text-lena-ink">
              Ideas made tangible.
            </h2>
            <p className="text-[15px] md:text-[16px] text-lena-muted mt-3 max-w-[560px]">
              Flagship websites, personal AI systems, and software builds — inspect the architecture, problem framing, and live platforms.
            </p>
          </div>

          <div
            className="reveal-up flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {filterOptions.map((opt) => {
              const selected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-control border text-[13px] font-medium inline-flex items-center gap-2 transition-colors duration-150 focus-ring ${
                    selected
                      ? "bg-lena-cobalt text-white border-lena-cobalt"
                      : "bg-lena-stone/70 text-lena-ink border-lena-border hover:bg-lena-stone hover:border-lena-ink/40"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      selected ? "text-white/85" : "text-lena-muted"
                    }`}
                  >
                    ({opt.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const isHeroFeature = activeFilter === "all" && idx === 0;

            return (
              <article
                key={project.id}
                className={`reveal-up rounded-panel border border-lena-border bg-lena-stone/75 overflow-hidden transition-colors duration-200 hover:border-lena-ink/35 ${
                  isHeroFeature
                    ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12"
                    : "flex flex-col justify-between"
                }`}
              >
                {/* Warm Stone / Sand Mockup Frame */}
                <div
                  className={`${
                    isHeroFeature ? "lg:col-span-6" : ""
                  } bg-lena-sand/75 p-5 sm:p-6 border-b ${
                    isHeroFeature ? "lg:border-b-0 lg:border-r" : ""
                  } border-lena-border flex items-center justify-center`}
                >
                  <button
                    type="button"
                    onClick={() => setInspectedProject(project)}
                    className="group w-full text-left focus-ring rounded-card transition-transform duration-300 ease-swiss hover:-translate-y-0.5"
                    aria-label={`Inspect architecture for ${project.title}`}
                  >
                    <ProjectMockup project={project} />
                  </button>
                </div>

                {/* Editorial Details */}
                <div
                  className={`${
                    isHeroFeature ? "lg:col-span-6" : ""
                  } p-6 sm:p-7 flex flex-col justify-between gap-6 bg-lena-bg/65`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        {project.logo && (
                          <img
                            src={project.logo}
                            alt=""
                            aria-hidden="true"
                            className="w-7 h-7 rounded-lg bg-white border border-lena-border p-1 object-contain shrink-0"
                          />
                        )}
                        <span className="font-mono text-xs text-lena-muted tabular-nums">
                          /0{idx + 1}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-tag bg-lena-stone border border-lena-border text-lena-ink">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-lena-ink leading-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-lena-muted">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Working Action Row */}
                  <div className="pt-4 border-t border-lena-border flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-cobalt text-[13px] px-4 focus-ring"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-editorial-outline text-[13px] px-4 focus-ring"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectedProject(project)}
                      className="min-h-[44px] px-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-lena-ink hover:text-lena-cobalt transition-colors duration-150 focus-ring rounded"
                    >
                      <span className="border-b border-lena-ink/50 hover:border-lena-cobalt pb-0.5">
                        Inspect Architecture
                      </span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Earlier / Previously Listed Systems & Workflows ("See More" Point-Wise Drawer) */}
        <div className="mt-10 pt-8 border-t border-lena-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-lena-muted">
                Archive / Earlier Automation &amp; Tools ({String(earlierProjects.length).padStart(2, "0")})
              </p>
              <p className="text-sm text-lena-ink/80 mt-1">
                Previously featured websites, GitHub utilities, and repeatable SOP workflows.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowMoreProjects((prev) => !prev)}
              aria-expanded={showMoreProjects}
              aria-controls="earlier-projects-list"
              className="btn-editorial-outline text-[13px] px-4 shrink-0 self-start sm:self-auto focus-ring"
            >
              <span>{showMoreProjects ? "Hide Earlier Work" : `See More (${String(earlierProjects.length).padStart(2, "0")})`}</span>
              {showMoreProjects ? (
                <ChevronUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>

          {showMoreProjects && (
            <div
              id="earlier-projects-list"
              className="mt-6 rounded-panel border border-lena-border bg-lena-stone/55 divide-y divide-lena-border"
            >
              <ol className="divide-y divide-lena-border">
                {earlierProjects.map((item, idx) => (
                  <li
                    key={item.id}
                    className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="font-mono text-xs text-lena-cobalt pt-1 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[15px] font-bold text-lena-ink">
                            {item.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-pill border border-lena-border bg-lena-bg text-lena-muted">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[13.5px] leading-relaxed text-lena-muted">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-7 md:pl-0 shrink-0">
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] px-3 inline-flex items-center gap-1 rounded-control border border-lena-border bg-white text-[12px] font-medium text-lena-ink hover:border-lena-ink transition-colors focus-ring"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setInspectedProject(item)}
                        className="min-h-[40px] px-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-lena-ink hover:text-lena-cobalt transition-colors focus-ring rounded"
                      >
                        <span className="border-b border-lena-ink/40 hover:border-lena-cobalt pb-0.5">
                          Details
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Light-Mode Architecture Inspector Modal */}
      {inspectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="arch-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-end"
        >
          <div
            className="absolute inset-0 bg-lena-ink/45 backdrop-blur-sm"
            onClick={() => setInspectedProject(null)}
            aria-hidden="true"
          />

          <aside className="relative z-10 w-full max-w-[580px] h-full bg-lena-bg border-l border-lena-border flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-5 border-b border-lena-border bg-lena-stone flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lena-cobalt">
                  System Architecture &middot; {inspectedProject.category}
                </div>
                <div className="flex items-center gap-2.5 mt-1 min-w-0">
                  {inspectedProject.logo && (
                    <img
                      src={inspectedProject.logo}
                      alt=""
                      aria-hidden="true"
                      className="w-7 h-7 rounded-lg bg-white border border-lena-border p-1 object-contain shrink-0"
                    />
                  )}
                  <h3
                    id="arch-modal-title"
                    className="text-[20px] font-bold text-lena-ink truncate"
                  >
                    {inspectedProject.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="touch-target rounded-control border border-lena-border bg-lena-bg text-lena-ink hover:bg-lena-sand focus-ring shrink-0"
                aria-label="Close architecture inspector"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="rounded-card bg-lena-sand/70 border border-lena-border p-4">
                <ProjectMockup project={inspectedProject} />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="rounded-card bg-lena-stone/80 border border-lena-border p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lena-muted mb-1.5">
                    Problem Statement
                  </div>
                  <p className="text-[14px] leading-[1.6] text-lena-ink">
                    {inspectedProject.problem}
                  </p>
                </div>

                <div className="rounded-card bg-lena-stone/80 border border-lena-border p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lena-cobalt mb-1.5">
                    Engineered Solution
                  </div>
                  <p className="text-[14px] leading-[1.6] text-lena-ink">
                    {inspectedProject.solution}
                  </p>
                </div>
              </div>

              {inspectedProject.architecture && (
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-lena-muted mb-3">
                    <Layers className="w-3.5 h-3.5 text-lena-cobalt" strokeWidth={1.5} aria-hidden="true" />
                    <span>Architecture Breakdown</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-control bg-white border border-lena-border p-3.5">
                      <div className="font-mono text-[11px] text-lena-muted">Trigger</div>
                      <div className="text-[13px] font-medium text-lena-ink mt-1 leading-snug">
                        {inspectedProject.architecture.trigger}
                      </div>
                    </div>
                    <div className="rounded-control bg-white border border-lena-border p-3.5">
                      <div className="font-mono text-[11px] text-lena-muted">Stack</div>
                      <div className="text-[13px] font-medium text-lena-ink mt-1 leading-snug">
                        {inspectedProject.architecture.stack}
                      </div>
                    </div>
                    <div className="sm:col-span-2 rounded-control bg-white border border-lena-border p-3.5">
                      <div className="font-mono text-[11px] text-lena-muted">Core Execution Loop</div>
                      <div className="text-[13px] font-medium text-lena-ink mt-1 leading-snug">
                        {inspectedProject.architecture.coreLoop}
                      </div>
                    </div>
                    <div className="sm:col-span-2 rounded-control bg-lena-stone/80 border border-lena-border p-3.5 flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-lena-emerald shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                      <div>
                        <div className="font-mono text-[11px] text-lena-muted">SOP Safeguard</div>
                        <div className="text-[13px] font-medium text-lena-ink mt-0.5 leading-snug">
                          {inspectedProject.architecture.safeguard}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {inspectedProject.highlights && (
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lena-muted mb-2.5">
                    Key Highlights
                  </div>
                  <ul className="space-y-2">
                    {inspectedProject.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-[14px] text-lena-ink">
                        <CheckCircle2
                          className="w-4 h-4 text-lena-cobalt shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lena-muted mb-2.5">
                  Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {inspectedProject.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-lena-border bg-lena-stone flex flex-wrap items-center gap-3">
              {inspectedProject.liveUrl && (
                <a
                  href={inspectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cobalt text-[13px] focus-ring"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {inspectedProject.githubUrl && (
                <a
                  href={inspectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-outline text-[13px] focus-ring"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {!inspectedProject.liveUrl && !inspectedProject.githubUrl && (
                <a
                  href="#contact"
                  onClick={() => setInspectedProject(null)}
                  className="btn-cobalt text-[13px] focus-ring"
                >
                  <span>Request System Walkthrough</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
