// Authentic portfolio data sourced from Deepak's 2-page PDF Resume & verified certificates

export const profile = {
  name: "Deepak",
  handle: "DePk KaTaRia",
  role: "AI Pilot | Vibe Coding Specialist | Automation Builder",
  location: "Delhi, India",
  email: "Depk00035@gmail.com",
  phone: "+91-9987942605",
  whatsapp: "919987942605",
  github: "https://github.com/pallaa305-arch",
  linkedin: "https://linkedin.com/in/depk-kataria",
  website: "https://Ideato.site",
  photo: "/images/deepak-hero.jpg",
  photos: {
    hero: "/images/deepak-hero.jpg",
    about: "/images/deepak-about.jpg",
    editorial: "/images/deepak-editorial.jpg",
  },
  availability: "Open to AI Pilot & Automation Roles",
  objective:
    "To contribute as an AI Pilot / Vibe Coding Specialist in a fast-moving team where I can build practical automation workflows, improve operational speed, and drive measurable business outcomes through AI-assisted execution.",
  summary:
    "Execution-focused AI automation specialist with hands-on experience in creating and operating end-to-end workflows: market research, digital product operations, listing QA, social distribution, and lead conversion. Skilled at handling real-world tool instability while maintaining delivery speed and quality through structured SOPs.",
  strengths: [
    "Fast learner with strong execution discipline",
    "Comfortable with high-volume repetitive workflows",
    "Clear communicator with result-oriented approach",
  ],
  education: {
    degree: "Master Diploma in Computer Applications (MDCA)",
    coreAreas: [
      "Computer applications",
      "Productivity tools",
      "Internet systems",
      "Practical digital operations",
    ],
  },
};

export const heroMetrics = [
  {
    id: "active-ops",
    value: "2024–Present",
    label: "Active AI & Ops",
    detail: "Build My Insurance Advisors & builds",
  },
  {
    id: "systems-repos",
    value: "11+",
    label: "Apps & Systems",
    detail: "5 flagship builds + 6 workflows",
  },
  {
    id: "verified-certs",
    value: "7",
    label: "Verified Certs",
    detail: "Anthropic, be10x & operations",
  },
  {
    id: "sop-qa",
    value: "100%",
    label: "SOP-Driven QA",
    detail: "Pre-publish field & recovery gates",
  },
];

export const pipelineSteps = [
  {
    id: "trend-research",
    step: "01",
    title: "Trend Research",
    system: "Daily US Product Research Pipeline",
    summary:
      "Runs a structured top-10 opportunity scan each cycle to isolate high-demand digital product niches for same-day execution.",
    inputs: ["US market signals", "Reddit & X demand threads", "Gumroad category velocity"],
    actions: [
      "Score top-10 daily candidates by buyer intent",
      "Extract problem framing and deliverable format",
      "Queue validated briefs into Notion / workspace",
    ],
    safeguard: "Filter out saturated topics and unverified claims before asset build starts.",
    telemetry: {
      latency: "18m / batch",
      output: "10 ranked briefs",
      status: "Active",
    },
  },
  {
    id: "product-asset-creation",
    step: "02",
    title: "Product & Asset Creation",
    system: "Vibe Coding + Thumbnail Factory Workflow",
    summary:
      "Builds functional micro-tools, prompt assets, and slug-mapped visual thumbnails for rapid bulk catalog publishing.",
    inputs: ["Validated product brief", "Claude / Gemini API specs", "Product slug naming rule"],
    actions: [
      "Generate and test core tool or digital asset via AI-assisted coding",
      "Render slug-mapped thumbnails in Thumbnail Factory Workflow",
      "Package documentation, usage instructions, and deliverable files",
    ],
    safeguard: "Strict slug mapping prevents mismatched cover assets during bulk uploads.",
    telemetry: {
      latency: "45m / SKU",
      output: "Packaged SKU + cover",
      status: "Active",
    },
  },
  {
    id: "listing-qa-gate",
    step: "03",
    title: "Listing QA Gate",
    system: "Pre-Publish Listing Quality Framework",
    summary:
      "Enforces a zero-defect checklist across every required Gumroad field before any listing transitions to live status.",
    inputs: ["Draft product listing", "Slug-matched thumbnail", "Pricing & deliverable payload"],
    actions: [
      "Verify required fields: title, summary, thumbnail, amount, content",
      "Check file attachment integrity and checkout preview rendering",
      "Run browser tab hygiene and gateway recovery check before publish",
    ],
    safeguard: "Hard publish gate blocks incomplete drafts; gateway recovery SOP handles session drops.",
    telemetry: {
      latency: "4m / listing",
      output: "5/5 fields verified",
      status: "Verified",
    },
  },
  {
    id: "social-distribution",
    step: "04",
    title: "Social Distribution",
    system: "Multi-Platform Conversion Copy System",
    summary:
      "Publishes repeatable, platform-native posts across X, LinkedIn, Reddit, and Pinterest tailored to buyer intent.",
    inputs: ["Verified listing URL", "Problem/outcome hooks", "Platform formatting rules"],
    actions: [
      "Generate conversion-focused post variants for X, LinkedIn, Reddit, and Pinterest",
      "Schedule or dispatch via OpenClaw browser automation",
      "Isolate tabs and recover sessions automatically on UI timeouts",
    ],
    safeguard: "Browser tab hygiene SOP prevents cross-session bleed during high-volume runs.",
    telemetry: {
      latency: "4 channels",
      output: "Repeatable post loops",
      status: "Running",
    },
  },
  {
    id: "lead-conversion-kpis",
    step: "05",
    title: "Lead Conversion & KPIs",
    system: "Lead DM Conversion Flow + KPI Reporting",
    summary:
      "Handles inbound buyer questions with stage-wise objection scripts and compiles daily/weekly bottleneck diagnostics.",
    inputs: ["Inbound DMs & replies", "Listing click/conversion logs", "Daily run error counts"],
    actions: [
      "Respond via stage-wise DM scripts and clientreply-ai-wrapper",
      "Log daily/weekly analytics summaries in spreadsheets",
      "Diagnose funnel bottlenecks and define next-step action plans",
    ],
    safeguard: "Every outage or drop-off is logged with a concrete remediation action for the next cycle.",
    telemetry: {
      latency: "Daily cadence",
      output: "KPI & action log",
      status: "Tracked",
    },
  },
];

export const projects = [
  {
    id: "ideato-site",
    title: "IdeaTo (ideato.site)",
    category: "Web Platforms",
    summary:
      "Developer collaboration platform that turns project ideas into reality with AI-powered roadmaps and builder discovery.",
    problem:
      "Builders and solo developers often have promising software ideas but lack structured execution roadmaps and aligned collaborators.",
    solution:
      "Built IdeaTo (ideato.site) — a dedicated web platform where creators post ideas, generate AI-powered build roadmaps, find collaborators, and ship together.",
    tags: ["ideato.site", "AI Roadmaps", "Developer Community", "Web Platform"],
    liveUrl: "https://ideato.site/",
    githubUrl: null,
    architecture: {
      trigger: "Creator submits a project idea or explores open builds on ideato.site",
      coreLoop: "Idea framing -> AI-powered roadmap generation -> collaborator matching & build workspace",
      stack: "Full-Stack Web Platform, AI Roadmap Engine, Live Custom Domain (ideato.site)",
      safeguard: "Structured project briefs keep scopes actionable so teams move cleanly from idea to ship",
    },
    highlights: [
      "Live web platform at ideato.site connecting builders from idea to reality",
      "Generates AI-powered execution roadmaps tailored to project goals",
      "Built for posting project concepts, finding collaborators, and building together",
    ],
  },
  {
    id: "zuzu-hermes",
    title: "ZUZU — Personal AI Assistant (via Hermes)",
    category: "AI & Software",
    summary:
      "My personal AI assistant built through Hermes — places calls, executes every daily task autonomously, and responds to hands-free voice commands.",
    problem:
      "Standard chat assistants stop at text replies and cannot take real-world action, handle live phone calls, or run multi-step personal workflows hands-free.",
    solution:
      "Built ZUZU on top of Hermes as an always-on personal AI assistant with voice-command control, autonomous calling capabilities, and end-to-end task execution backed by smart LLM routing.",
    tags: ["Hermes Agent", "ZUZU AI", "Voice Commands", "Autonomous Calling", "Model-Routing"],
    liveUrl: null,
    githubUrl: "https://github.com/pallaa305-arch/Model-Routing",
    architecture: {
      trigger: "Voice command, live trigger, or scheduled task dispatched to ZUZU via Hermes",
      coreLoop: "Voice & intent parsing -> Hermes agent orchestration -> autonomous call / tool execution -> confirmation",
      stack: "Hermes Agent, Voice Command Interface, Calling Pipeline, Python Model-Routing Plugin",
      safeguard: "Capability-based Model-Routing discovers free/resilient LLMs across providers with 429 failover",
    },
    highlights: [
      "Powered by Hermes to handle real-world tasks end-to-end on my behalf",
      "Supports natural voice commands for fast hands-free control and delegation",
      "Autonomous calling workflow handles phone outreach and coordination tasks",
      "Paired with open-source Hermes Model-Routing plugin for resilient multi-provider inference",
    ],
  },
  {
    id: "people-os",
    title: "People OS",
    category: "AI & Software",
    summary:
      "Custom people and operations software built to organize workflows, team coordination, and daily execution tracking in one unified system.",
    problem:
      "Managing people workflows, responsibilities, and operational updates across scattered chats and sheets creates delays and missed follow-ups.",
    solution:
      "Created People OS as a structured operating interface that centralizes people records, task ownership, and operational clarity.",
    tags: ["People OS", "Operations Software", "Workflow Tracking", "System Design"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Role assignment, check-in, or workflow status update inside People OS",
      coreLoop: "Structured people directory -> active task routing -> status & accountability view",
      stack: "Custom Web Software, Modular Workflow Architecture",
      safeguard: "Clear ownership boundaries and structured records prevent operational blind spots",
    },
    highlights: [
      "Centralizes people coordination, active workflows, and accountability",
      "Designed for clean day-to-day operational visibility without tool clutter",
      "Built to mirror real execution rhythms instead of rigid legacy HR forms",
    ],
  },
  {
    id: "edu-assist-ai",
    title: "Edu-Assist-AI",
    category: "Web Platforms",
    summary: "AI-powered education assistant with Gemini integration built with React and Vite.",
    problem:
      "Students needed fast, structured academic assistance, concept explanations, and study support outside classroom hours.",
    solution:
      "Built an interactive React + Vite education assistant integrated with the Gemini API to deliver guided explanations and study workflows.",
    tags: ["React", "Vite", "Gemini API", "JavaScript"],
    liveUrl: "https://edu-assist-ai.onrender.com/",
    githubUrl: "https://github.com/pallaa305-arch/Edu-Assist-AI",
    architecture: {
      trigger: "Student query / topic prompt in React interface",
      coreLoop: "Structured prompt assembly -> Gemini API inference -> formatted study response",
      stack: "React, Vite, Gemini API, Render deployment",
      safeguard: "Input validation and clean fallback handling on API latency",
    },
    highlights: [
      "Live production deployment accessible via Render",
      "Gemini API integration for responsive educational Q&A",
      "Lightweight React + Vite frontend architecture",
    ],
  },
  {
    id: "goodmemories",
    title: "Goodmemories",
    category: "Web Platforms",
    summary:
      "Dedicated memory-keeping software built to capture, organize, and revisit meaningful moments in a calm, distraction-free experience.",
    problem:
      "Meaningful personal moments get buried across noisy camera rolls, messaging threads, and fragmented folders.",
    solution:
      "Built Goodmemories as a focused digital space to store, curate, and revisit memories with clean structure and intent.",
    tags: ["Goodmemories", "Web App", "Personal Software", "UX Design"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Saving a memory entry, note, or milestone snapshot",
      coreLoop: "Capture & tag -> chronological memory organization -> curated recall view",
      stack: "Web Application, Structured Memory Store, Clean Editorial UI",
      safeguard: "Minimalist structure keeps personal archives fast to browse and clutter-free",
    },
    highlights: [
      "Purpose-built around calm, intentional personal memory archiving",
      "Clean organization makes past moments easy to revisit without social feed noise",
      "Crafted as lightweight, everyday personal software",
    ],
  },
];

// Earlier websites, GitHub tools & automation workflows shown point-wise in the "See More" drawer
export const earlierProjects = [
  {
    id: "clientreply-ai-wrapper",
    title: "clientreply-ai-wrapper",
    category: "GitHub",
    summary: "AI tool for generating client replies, emails, bids, and follow-ups with Gumroad integration.",
    problem:
      "Freelancers and digital operators lose hours drafting repetitive client responses, project bids, and follow-up sequences.",
    solution:
      "Created a focused AI wrapper that produces context-aware client replies, emails, proposals, and follow-ups integrated with Gumroad workflows.",
    tags: ["AI Wrapper", "Prompt Engineering", "Gumroad", "Automation"],
    liveUrl: null,
    githubUrl: "https://github.com/pallaa305-arch/clientreply-ai-wrapper",
    architecture: {
      trigger: "Client message context + reply intent selection (bid / email / follow-up)",
      coreLoop: "Tone & stage prompt template -> LLM generation -> ready-to-send draft",
      stack: "JavaScript / Web UI, AI APIs, Gumroad integration",
      safeguard: "Structured output templates keep messaging concise and conversion-focused",
    },
    highlights: [
      "Covers client replies, cold/warm emails, bids, and follow-ups",
      "Built-in Gumroad integration for digital product operations",
      "Reduces manual response turnaround while preserving tone",
    ],
  },
  {
    id: "autotube-creator",
    title: "autotube-creator",
    category: "GitHub",
    summary: "Automated YouTube content creation pipeline for repeatable video production workflows.",
    problem:
      "Producing consistent YouTube content involves repetitive scripting, asset prep, and packaging steps that slow down output.",
    solution:
      "Built an automated content creation pipeline that structures topic-to-output generation in repeatable programmatic stages.",
    tags: ["Python", "Automation", "YouTube Pipeline", "AI Workflows"],
    liveUrl: null,
    githubUrl: "https://github.com/pallaa305-arch/autotube-creator",
    architecture: {
      trigger: "Topic / content brief input",
      coreLoop: "Script generation -> media/asset assembly -> export-ready package",
      stack: "Python, AI Scripting, Media Automation",
      safeguard: "Stage-based execution isolates errors without restarting the entire run",
    },
    highlights: [
      "End-to-end automated YouTube content generation pipeline",
      "Modular stage structure for repeatable production",
      "Eliminates manual formatting bottlenecks",
    ],
  },
  {
    id: "gumroad-growth-engine",
    title: "Gumroad Growth Engine",
    category: "Automation",
    summary: "Complete operating system for digital product operations, listing QA, and conversion tracking.",
    problem:
      "High-volume digital product publishing breaks down when listings miss required fields, lack distribution cadence, or lack KPI tracking.",
    solution:
      "Engineered a complete operating system unifying research, product creation, 5-field listing QA, multi-channel promotion, and conversion tracking.",
    tags: ["Gumroad Ops", "OpenClaw", "SOP Design", "KPI Reporting"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Daily research output & product backlog",
      coreLoop: "Build -> 5-field QA Gate -> Gumroad publish -> Social loop -> KPI sheet",
      stack: "Gumroad, OpenClaw, Notion, Google Workspace",
      safeguard: "Mandatory pre-publish check on title, summary, thumbnail, amount, and content",
    },
    highlights: [
      "End-to-end operating system from research to buyer conversion",
      "Enforces 5-field listing quality framework before publish",
      "Integrates daily/weekly KPI reporting and bottleneck diagnosis",
    ],
  },
  {
    id: "thumbnail-factory-workflow",
    title: "Thumbnail Factory Workflow",
    category: "Automation",
    summary: "Fast visual asset generation mapped by product slug for bulk listing support.",
    problem:
      "Manual thumbnail creation and file matching become a major bottleneck during bulk digital product launches.",
    solution:
      "Built a reusable thumbnail generation workflow that ties every visual asset strictly to its product slug for fast bulk listing.",
    tags: ["Asset Automation", "Slug Mapping", "Bulk Ops", "Skill Modules"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Product slug + title metadata batch",
      coreLoop: "Template parameterization -> visual export -> slug-indexed asset folder",
      stack: "Reusable Skill Modules, Browser/Script Automation",
      safeguard: "Deterministic slug naming eliminates wrong-cover attachment errors",
    },
    highlights: [
      "Reusable skill module built for high-volume catalog runs",
      "Deterministic product-slug file mapping",
      "Supports rapid bulk listing turnaround",
    ],
  },
  {
    id: "lead-dm-conversion-flow",
    title: "Lead DM Conversion Flow",
    category: "Automation",
    summary: "Stage-wise scripts and objection handling system for improved buyer closure.",
    problem:
      "Social traffic drops off when inbound DMs receive inconsistent replies or unaddressed pricing/scope objections.",
    solution:
      "Designed a structured stage-wise DM workflow with repeatable copy frameworks and objection-handling branches.",
    tags: ["Lead Conversion", "Copy Systems", "X / LinkedIn / Reddit", "SOPs"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Inbound buyer DM or social comment lead",
      coreLoop: "Intent qualification -> stage-matched script -> objection branch -> checkout link",
      stack: "X, LinkedIn, Reddit, Telegram, Structured Scripts",
      safeguard: "Stage tracking prevents missed follow-ups across parallel buyer threads",
    },
    highlights: [
      "Stage-wise DM progression from inquiry to checkout",
      "Built-in objection handling for common buyer hesitations",
      "Pairs directly with social distribution post systems",
    ],
  },
  {
    id: "daily-us-product-research-pipeline",
    title: "Daily US Product Research Pipeline",
    category: "Automation",
    summary: "Structured top-10 opportunity scan built for rapid same-day product execution.",
    problem:
      "Ad-hoc niche research wastes build cycles on low-demand ideas with no clear path to same-day launch.",
    solution:
      "Created a daily US-market opportunity scanning workflow that outputs a ranked top-10 shortlist ready for immediate execution.",
    tags: ["Market Research", "OpenClaw Ops", "Opportunity Scan", "Execution"],
    liveUrl: null,
    githubUrl: null,
    architecture: {
      trigger: "Scheduled daily research cycle",
      coreLoop: "Signal scan -> demand scoring -> top-10 shortlist -> same-day build queue",
      stack: "OpenClaw, Reddit, X, Pinterest, Google Workspace",
      safeguard: "Consistent scoring criteria prevent scope creep and keep builds same-day",
    },
    highlights: [
      "Produces a structured top-10 US opportunity scan every cycle",
      "Designed specifically for same-day build-to-publish speed",
      "Feeds directly into Product Creation and Thumbnail Factory",
    ],
  },
];

export const experiences = [
  {
    id: "build-my-insurance-advisors",
    role: "Build My Insurance Advisors",
    period: "Present",
    type: "Current Company",
    current: true,
    bullets: [
      "Currently working for Build My Insurance Advisors, building and supporting practical software systems and AI-powered operational workflows",
      "Streamlining advisory workflows, internal coordination, and day-to-day execution through automation and clean tooling",
      "Applying SOP-driven QA and rapid iteration to keep team operations fast and dependable",
    ],
  },
  {
    id: "ai-architect-operator",
    role: "AI Architect & Automation Operator (Independent)",
    period: "2025 – Present",
    type: "Independent Operations",
    bullets: [
      "Built ZUZU via Hermes — a voice-command personal AI assistant that places calls and executes end-to-end daily tasks",
      "Shipped web & software systems including IdeaTo (ideato.site), People OS, Edu-Assist-AI, and Goodmemories",
      "Implemented listing quality framework and automated execution pipelines across digital operations",
      "Reduced breakdown during long runs using browser tab hygiene and gateway recovery SOPs",
    ],
  },
  {
    id: "automation-systems-builder",
    role: "Automation & Systems Builder (Project-based)",
    period: "2024 – 2025",
    type: "Project-Based",
    bullets: [
      "Developed reusable skill modules for research, listing QA, thumbnail generation, reporting, and lead handling",
      "Delivered daily/weekly analytics summaries with bottleneck diagnosis and next-step action plans",
      "Maintained high execution consistency under constraints (tool outages, UI failures, session instability)",
    ],
  },
];

export const skillGroups = [
  {
    id: "core-skills",
    label: "Core Skills",
    items: [
      "AI Workflow Automation",
      "Voice AI & Calling Agents",
      "Prompt Engineering",
      "Vibe Coding",
      "Browser Automation",
      "OpenClaw Ops",
      "Gumroad Operations",
      "Lead Conversion",
      "SOP Design",
      "KPI Reporting",
      "No-Code/Low-Code Execution",
    ],
  },
  {
    id: "tools-platforms",
    label: "Tools & Platforms",
    items: [
      "Hermes Agent",
      "OpenClaw",
      "Gumroad",
      "Telegram",
      "Reddit",
      "X (Twitter)",
      "LinkedIn",
      "Pinterest",
      "Notion",
      "Google Workspace",
    ],
  },
  {
    id: "code-ai-stack",
    label: "Code & AI Stack",
    items: [
      "Python",
      "React",
      "Vite",
      "HTML/CSS",
      "Gemini API",
      "Claude API",
      "Model Routing",
    ],
  },
];

export const certifications = [
  {
    id: "be10x-ai-tools",
    title: "be10x AI Tools & Claude Workshop",
    issuer: "be10x",
    date: "August 23, 2026",
    featured: true,
    image: "/images/cert-be10x.jpg",
    highlights: [
      "Create presentations using AI in under 5 min",
      "Analyse data using AI in under 30 min",
      "Code and Debug using AI in under 10 min",
    ],
  },
  {
    id: "claude-anthropic-api",
    title: "Claude with the Anthropic API",
    issuer: "Anthropic",
    date: "March 18, 2026",
    credentialId: "uc8ruw3xpkyn",
    verifyUrl: "https://verify.skilljar.com/c/uc8ruw3xpkyn",
    featured: false,
    image: "/images/cert-claude-api.png",
    highlights: ["Structured API prompting, tool use, and production model workflows"],
  },
  {
    id: "claude-code-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "March 18, 2026",
    credentialId: "dewujp3vvwtf",
    verifyUrl: "https://verify.skilljar.com/c/dewujp3vvwtf",
    featured: false,
    image: "/images/cert-claude-code.png",
    highlights: ["Agentic terminal coding, repository refactoring, and automated verification"],
  },
  {
    id: "ai-prompt-engineering",
    title: "AI Prompt Engineering & Applied Automation",
    issuer: "Applied AI Operations",
    date: "Verified",
    featured: false,
    image: null,
    highlights: ["Repeatable prompt systems and multi-step execution chains"],
  },
  {
    id: "digital-marketing-social",
    title: "Digital Marketing & Social Media Strategy",
    issuer: "Growth & Distribution",
    date: "Verified",
    featured: false,
    image: null,
    highlights: ["Conversion copy structures across X, LinkedIn, Reddit, and Pinterest"],
  },
  {
    id: "ms-office-google-workspace",
    title: "Advanced MS Office & Google Workspace Productivity",
    issuer: "Business Operations",
    date: "Verified",
    featured: false,
    image: null,
    highlights: ["Document systems, operational templates, and high-speed workflow execution"],
  },
  {
    id: "spreadsheet-reporting",
    title: "Spreadsheet Reporting & Data Handling for Business",
    issuer: "Analytics & Operations",
    date: "Verified",
    featured: false,
    image: null,
    highlights: ["KPI tracking, bottleneck diagnostics, and structured data reporting"],
  },
];
