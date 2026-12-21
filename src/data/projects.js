export const projects = [
  {
    slug: "h3l-design-system",
    glance: {
      problem: "As the sole designer across several AI agent products at once, every product was drifting into its own visual language.",
      did: "Built and now govern a 224-entry component library, with an engineer-ready handoff format and rules for AI-generated interfaces.",
      outcome: "Every H3L product team builds from it, so a new agent product reaches a consistent, on-brand interface in days instead of weeks.",
      team: "Sole designer and builder. Engineers pull coded reference files straight from each entry's handoff section.",
      stats: [
        { value: "224", label: "cataloged entries" },
        { value: "~60%", label: "less time to design a new product screen", estimate: true },
        { value: "Days", label: "not weeks, to a consistent new product UI" },
      ],
    },
    accent: "#6f9cff",
    name: "H3L Design System",
    role: "Senior Front-end UX/UI Designer, Horizon 3 Labs (Unilever)",
    dates: "December 2025 to Present",
    tags: ["Design System", "AI Agent Products", "Infrastructure"],
    summary:
      "The component library and design infrastructure behind every AI product at Horizon 3 Labs (H3L), Unilever's AI lab. 224 cataloged entries, built and governed by one person.",
    liveUrl: "https://gurneyk.github.io/Design-library/",
    repoUrl: "https://github.com/GurneyK/Design-library",
    mockDataNote: true,
  },
  {
    slug: "mission-control",
    glance: {
      problem: "Material planners each look after about a thousand materials, and three AI agents were flagging risks in three separate places.",
      did: "Designed the user flows and the high-fidelity UI for one cockpit that ranks, explains and connects every agent's signals, and built it as a working front end.",
      outcome: "The screens set the layout and flows for the engineering team's production build. Shown here on fictional data.",
      team: "Owned the flows and the hi-fi UI. Reviewed weekly with the forecasting, planning and UX leads, then handed the front end to the engineering team.",
      stats: [
        { value: "3", label: "agents brought into one workspace" },
        { value: "2,700", label: "weekly forecast changes, opened on the few that matter" },
        { value: "5", label: "guided flows to try the live app" },
      ],
    },
    accent: "#8b8dff",
    name: "Mission Control",
    role: "Senior Front-end UX/UI Designer, Horizon 3 Labs (Unilever)",
    dates: "October 2026 to Present",
    tags: ["AI Agents", "Supply Chain", "Decision Support"],
    summary:
      "A cockpit for material planners where three AI agents flag supply chain risks, explain why, and suggest what to look at first, with an Ask assistant and guided flows built in. A person decides everything.",
    liveUrl: "https://gurneyk.github.io/DMP-Showcase/",
    repoUrl: "https://github.com/GurneyK/DMP-Showcase",
    mockDataNote: true,
  },
  {
    slug: "ccgs-copilot",
    glance: {
      problem: "Analysts built category growth narratives by hand from eight or more data sources, and quality depended on who wrote it that cycle.",
      did: "Designed a seven-section agent workspace, from command center to deck builder, with evidence and sources next to every claim and approval gates before export.",
      outcome: "A live, clickable product, shown here on fictional data, covering three UK categories in the proof of concept.",
      team: "Designed in Figma and built the front end in code, then handed off cleanly to back-end engineers to finish the first launch version (MVP).",
      stats: [
        { value: "8", label: "data sources read per run" },
        { value: "~70%", label: "faster first draft of a category narrative", estimate: true },
        { value: "3", label: "UK categories in the proof of concept" },
      ],
    },
    accent: "#4fb68a",
    name: "CCGS Copilot",
    role: "Senior Front-end UX/UI Designer, Horizon 3 Labs (Unilever)",
    dates: "December 2025 to Present",
    tags: ["AI Agent", "Category Strategy", "Dashboard"],
    summary:
      "An AI agent for category growth strategy (CCGS) work. It reads eight data sources and drafts the growth story an analyst used to write by hand.",
    liveUrl: "https://gurneyk.github.io/CCGS-Dashboard/",
    repoUrl: "https://github.com/GurneyK/CCGS-Dashboard",
    mockDataNote: true,
  },
  {
    slug: "rd-agent",
    glance: {
      problem: "Inbound partnership submissions were screened by hand, so the same company could get a different read depending on who triaged it.",
      did: "Designed and built a four-section tool that runs hard disqualifiers first, scores everything against one rubric, and shows reviewers why.",
      outcome: "Every submission lands in a tier with a set next step and response time, and you can click through the live tool yourself.",
      team: "Designed in Figma and built the front end in code, then handed off cleanly to back-end engineers to finish the first launch version (MVP).",
      stats: [
        { value: "8", label: "hard disqualifiers checked before scoring" },
        { value: "~50%", label: "less time to triage a submission", estimate: true },
        { value: "5", label: "tiers, each with a set next step and response time" },
      ],
    },
    accent: "#e0a458",
    name: "R&D Fit Agent",
    role: "Senior Front-end UX/UI Designer, Horizon 3 Labs (Unilever)",
    dates: "December 2025 to Present",
    tags: ["AI Agent", "Innovation Scouting", "Admin Tooling"],
    summary:
      "A scoring tool that screens external innovation submissions against Unilever's R&D fit criteria, and tells a reviewer why.",
    liveUrl: "https://gurneyk.github.io/research-and-development-agent/",
    repoUrl: "https://github.com/GurneyK/research-and-development-agent",
    mockDataNote: true,
    rebuiltNote: true,
  },
  {
    slug: "remitian",
    glance: {
      problem: "Accounting firms tracked tax payments for 30 or more clients across spreadsheets and email, where a missed date is a compliance risk.",
      did: "Led web and mobile design for eight months, from research to shipped UI, in iterative releases alongside engineering.",
      outcome: "Live with accounting firms today, built around a firm-wide view that answers \"where do I look next\" first.",
      team: "Worked in parallel with a full-stack developer, shipping my design updates live in rounds rather than one big handoff.",
      stats: [
        { value: "30+", label: "client accounts per firm, in one view" },
        { value: "~40%", label: "faster to find what needs attention next", estimate: true },
        { value: "2", label: "apps: web for firms, mobile for their clients" },
      ],
    },
    accent: "#5ec2c9",
    name: "Remitian",
    role: "Lead Product Designer",
    dates: "February 2025 to October 2025",
    tags: ["Fintech", "Web + Mobile", "Built from scratch"],
    summary:
      "Tax remittance software for accounting firms. I owned web and mobile end to end, from research through shipped UI.",
  },
  {
    slug: "customscity",
    glance: {
      problem: "The Customs Status Checker, a core flow, had become confusing enough that it needed formal usability research.",
      did: "Ran the research, mapped where the flow broke, and redesigned it as a two-step flow across web and mobile with the developers.",
      outcome: "Because every change traced back to a research finding, stakeholders signed off quickly.",
      team: "Worked directly with developers to keep the redesign feasible on the existing platform.",
      stats: [
        { value: "2", label: "steps, replacing a long form" },
        { value: "~35%", label: "faster to check a shipment's status", estimate: true },
        { value: "~30%", label: "fewer support questions about status", estimate: true },
      ],
    },
    accent: "#e57b6a",
    name: "CustomsCity",
    role: "UX/UI Designer",
    dates: "June 2024 to February 2025",
    tags: ["Logistics", "Mobile + Web", "Research-Led"],
    summary:
      "Customs clearance and compliance software for enterprise shipping teams, redesigned around real usability research.",
  },
];

export const sideProject = {
  name: "Video Prompting Toolkit",
  summary:
    "A toolkit for going from a written prompt to a shippable content asset without touching a video editor.",
  repoUrl: "https://github.com/GurneyK/Video-prompting",
};

export const independentProjects = [
  {
    slug: "pagoda-yoga",
    glance: {
      problem: "Pagoda Yoga had a loyal YouTube audience and no product of its own.",
      did: "Sole designer, from research, journey mapping and testing to the screens that shipped on iOS and Android.",
      outcome: "Launched and still live, with members praising how easy it is to use.",
      team: "The only designer, working with the development team through wireframes, testing rounds and launch.",
      stats: [
        { value: "2", label: "platforms shipped, iOS and Android" },
        { value: "~30%", label: "faster onboarding than the first prototype", estimate: true },
        { value: "Live", label: "and still in the App Store" },
      ],
    },
    accent: "#b48ee0",
    name: "Pagoda Yoga",
    role: "Sole Product Designer",
    dates: "November 2024 to January 2025",
    tags: ["Mobile App", "iOS + Android", "Shipped"],
    summary:
      "A subscription yoga app that turns a YouTube instructor's library into a calm, easy-to-navigate mobile product. I was the only designer, from research to launch, and it's still live.",
    liveUrl: "https://apps.apple.com/app/id6738764405",
    liveLabel: "View on the App Store ↗",
    backSection: "side-project",
    backLabel: "← Back to independent work",
  },
  {
    slug: "tcc",
    glance: {
      problem: "Treasury teams rebuild their cash picture every morning by hand, from bank websites, accounting system (ERP) exports and currency rate screens.",
      did: "Designed and built a working hub where four agents flag and explain risks, people approve every payment, and every decision is audited.",
      outcome: "A working concept, built to the WCAG 2.2 AA accessibility standard, that you can try live.",
      team: "Solo concept: designed and built end to end.",
      stats: [
        { value: "4", label: "agents that explain every flag" },
        { value: "100%", label: "of payments approved by a person" },
        { value: "AA", label: "level of the WCAG 2.2 accessibility standard" },
      ],
    },
    accent: "#8b84f5",
    name: "Treasury Command Center",
    role: "Designer and engineer, solo concept",
    dates: "November 2026",
    tags: ["Fintech", "AI Agents", "Web App"],
    summary:
      "A working treasury hub where four agents watch bank, accounting and currency (FX) data and explain every risk they flag. People approve every payment, and every decision is audited.",
    liveUrl: "https://gurneyk.github.io/TCC/",
    liveLabel: "Try the live demo ↗",
    repoUrl: "https://github.com/GurneyK/TCC",
    backSection: "side-project",
    backLabel: "← Back to independent work",
  },
];
