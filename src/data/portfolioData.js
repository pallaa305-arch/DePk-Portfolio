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
    title: "IdeaTo (www.ideato.site)",
    domainLabel: "ideato.site",
    logo: "/images/projects/logos/ideato.svg",
    screenshot: "/images/projects/ideato.png",
    category: "Web Platforms",
    summary:
      "Social & Build Network for Developers — share project ideas, generate AI architecture roadmaps, match by tech stack, and ship together in real-time Build Rooms.",
    problem:
      "GitHub starts only after code exists, Discord pitches get buried in chat noise, and LinkedIn focuses on job hunting rather than matching developers to validate ideas and ship MVPs.",
    solution:
      "Built IdeaTo (www.ideato.site) as the pre-repo build layer: developers publish blueprints, generate AI sprint roadmaps, explore starter templates, and co-build inside a live Yjs CRDT collaborative workspace.",
    tags: ["React", "Firebase", "WebSockets / Yjs", "AI Roadmaps", "Build Rooms"],
    liveUrl: "https://www.ideato.site/",
    githubUrl: null,
    architecture: {
      trigger: "Developer posts an idea blueprint or enters an active Build Room on ideato.site",
      coreLoop: "Idea post -> AI architecture roadmap -> stack-matched collaborators -> real-time Yjs CRDT Build Room",
      stack: "React, Firebase / Firestore, WebSockets (Yjs 13.6 CRDT sync), AI Roadmap Engine",
      safeguard: "Structured blueprints, security rules, and sub-20ms cursor/state sync keep remote co-building organized",
    },
    highlights: [
      "Pre-repo Social & Build Network featuring Blueprints, Developer Profiles, Starter Templates, and Live Rooms",
      "Realtime Collaborative Workspace powered by Yjs CRDT WebSocket sync (~12ms latency) and live cursor presence",
      "AI architecture roadmap generator pairs raw project concepts with stack-matched co-builders",
    ],
  },
  {
    id: "people-os",
    title: "PeopleOS — HR Operations",
    domainLabel: "peopleos-hr.onrender.com",
    logo: "/images/projects/logos/peopleos.svg",
    screenshot: "/images/projects/peopleos.png",
    category: "AI & Software",
    summary:
      "Indian HR & People Ops platform uniting verified employee dossiers, multilingual KYC document OCR, attendance-linked statutory India payroll, and strict role-based privacy in one ledger.",
    problem:
      "Modern Indian HR teams juggle scattered spreadsheets for onboarding, manual Aadhaar/PAN verification, complex PF/ESI/PT/TDS compliance, and leaky salary permissions.",
    solution:
      "Built PeopleOS (peopleos-hr.onrender.com) with automated multilingual document OCR, statutory FY 2025-26 India payroll, Kanban ATS hiring workflows, Employee Self-Service, and isolated Sandbox Demo accounts.",
    tags: ["Document OCR", "India Statutory Payroll", "Kanban ATS", "RBAC & Vault", "HR AI Assistant"],
    liveUrl: "https://peopleos-hr.onrender.com/",
    githubUrl: null,
    architecture: {
      trigger: "KYC document packet upload, attendance check-in, or monthly payroll run inside tenant workspace",
      coreLoop: "Multilingual OCR + SHA-256 dedupe -> attendance & leave calc -> EPF/ESI/PT/TDS payroll & payslip PDFs",
      stack: "Multi-tenant Web App, Document OCR Pipeline, AES-256-GCM PII Vault, SMTP & WhatsApp Workflows",
      safeguard: "Strict tenant RBAC, salary privacy scoping, shortfall review guards, and immutable audit logs",
    },
    highlights: [
      "Multilingual Document OCR ingests Aadhaar, PAN, bank proofs, and resumes with SHA-256 deduplication",
      "Automated India Statutory Payroll covering EPF, ESI, state PT, FY 2025-26 New Regime TDS (87A rebate), and payslip PDFs",
      "Includes Sandbox Demo Mode (HR Admin & Manager sample views), biometric/GPS ESS portal, and policy-grounded HR AI Q&A",
    ],
  },
  {
    id: "edu-assist-ai",
    title: "EduAssist AI (Academic Scholar 2.0)",
    domainLabel: "edu-assist-ai.onrender.com",
    logo: "/images/projects/logos/eduassist.svg",
    screenshot: "/images/projects/eduassist.png",
    category: "Web Platforms",
    summary:
      "The Digital Atheneum — an academic AI workspace for searching scholarly concepts, turning messy notes into structured drafts, generating quizzes/flashcards, and running PDF & Knockout AI paper tools.",
    problem:
      "Students and researchers waste hours switching between disconnected search tabs, PDF splitters, flashcard makers, and generic chatbots while studying dense scholarly material.",
    solution:
      "Built EduAssist AI (edu-assist-ai.onrender.com) — bringing Academic Search, File Creator, Tests & Quizzes, PDF Tools, and Knockout AI deep reasoning together in one focused study workspace.",
    tags: ["React", "Vite", "Academic Search", "PDF Tools", "Knockout AI"],
    liveUrl: "https://edu-assist-ai.onrender.com/",
    githubUrl: "https://github.com/pallaa305-arch/Edu-Assist-AI",
    architecture: {
      trigger: "Student query, uploaded notes, or dense scholarly PDF inside EduAssist AI workspace",
      coreLoop: "Academic search / PDF ingestion -> Gemini & Knockout AI processing -> summaries, outlines, flashcards & quizzes",
      stack: "React, Vite, AI Reasoning Engine, PDF Processing Tools, Render Deployment",
      safeguard: "Ad-free authenticated workspace, account workflows, and structured outline verification",
    },
    highlights: [
      "Academic Search filters scholarly concepts through a clean, student-first AI interface",
      "File Creator & Tests/Quizzes turn raw lecture notes into Thesis Outlines, summaries, flashcards, and practice sheets",
      "Built-in PDF Tools (split, unlock, summarize, restructure) paired with Knockout AI for dense research papers",
    ],
  },
  {
    id: "goodmemories",
    title: "GoodMemories — Event Decorators",
    domainLabel: "goodmemories-ufjj.onrender.com",
    logo: "/images/projects/logos/goodmemories.png",
    screenshot: "/images/projects/goodmemories.png",
    category: "Web Platforms",
    summary:
      "Event decoration & party planning website for Bahadurgarh & Delhi NCR (160+ events, 4.9★ rated) — showcasing custom balloon & floral setups, transparent ₹3,499+ packages, and express 3–4 hr booking.",
    problem:
      "Local event decoration customers face opaque pricing, slow manual quotes, and scattered gallery inspiration across WhatsApp chats.",
    solution:
      "Built the GoodMemories web platform (goodmemories-ufjj.onrender.com) with categorized decor catalogs (Birthday, Anniversary, Wedding, Baby Shower, Proposal, Corporate), upfront pricing, 4-step booking flow, and instant Call/WhatsApp leads.",
    tags: ["Event Booking UI", "Package Catalog", "WhatsApp Leads", "Responsive Web"],
    liveUrl: "https://goodmemories-ufjj.onrender.com/",
    githubUrl: null,
    architecture: {
      trigger: "Customer browses occasion category (Birthday, Anniversary, Wedding) or selects a curated decor package",
      coreLoop: "Choose Theme -> Share Venue & Date -> Express 3–4hr Setup Dispatch -> Pay on Completion",
      stack: "Full-Stack Web Platform, Filterable Package Catalog, Direct WhatsApp & Call Lead Funnel",
      safeguard: "Upfront transparent ₹ pricing and guided 4-step booking prevent drop-offs and quote confusion",
    },
    highlights: [
      "Live production site serving Bahadurgarh & Delhi NCR with 160+ delivered events and a 4.9★ rating",
      "Filterable service catalog covering Birthday, Anniversary, Wedding, Baby Shower, Proposal & Corporate setups",
      "Same-day 3–4 hour express booking workflow with transparent pricing (starting at ₹3,499) and instant WhatsApp integration",
    ],
  },
  {
    id: "zuzu-hermes",
    title: "ZUZU — Personal AI Assistant (via Hermes)",
    domainLabel: "hermes-agent · zuzu",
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
      "Shipped live web platforms including IdeaTo (www.ideato.site), PeopleOS HR & Statutory Payroll, EduAssist AI, and GoodMemories Event Decorators",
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
