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
    label: "Active AI Ops",
    detail: "Independent & project-based delivery",
  },
  {
    id: "systems-repos",
    value: "7+",
    label: "Systems & Repos",
    detail: "GitHub tools & automation workflows",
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
    id: "edu-assist-ai",
    title: "Edu-Assist-AI",
    category: "GitHub",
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
    id: "ai-architect-operator",
    role: "AI Architect & Automation Operator (Independent)",
    period: "2025 – Present",
    type: "Independent Operations",
    bullets: [
      "Built daily AI-driven execution pipelines: trend research -> product creation -> listing QA -> social promotion -> lead follow-up",
      "Implemented listing quality framework to ensure required fields (title, summary, thumbnail, amount, content) before publish",
      "Created conversion-focused post systems for X, LinkedIn, Reddit, and Pinterest with repeatable copy structures",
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
      "HTML/CSS",
      "React",
      "Vite",
      "Gemini API",
      "Claude API",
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
