// To add a project, copy one block, paste it at the top and edit it. Nothing else to change.
// kind becomes a filter automatically. icon: folder, phone, bot, globe or mail.
window.PROJECTS = [
  { name: "Aveonix", kind: "Apps", icon: "folder", summary: "An Android file manager with built-in viewers, editors and a private vault.",
    about: "Browse, clean up and edit files without leaving the app. It has no internet permission and no tracking.",
    tools: ["Kotlin", "Jetpack Compose", "Material 3"], link: "https://github.com/bonifacenjuguna/Aveonix" },
  { name: "GitroHub", kind: "Bots", icon: "bot", summary: "GitHub workflows and repository tasks, run from Telegram.",
    about: "A developer assistant for repository operations and diagnostics, with controlled access and careful handling of credentials and permissions.",
    tools: ["Node.js", "GitHub API", "Telegram"], link: "https://github.com/bonifacenjuguna/GitroHub" },
  { name: "SpeedNett", kind: "Web", icon: "globe", summary: "An internet speed test that measures real downloads and uploads.",
    about: "A hands-on study of latency, throughput and browser performance, with its own API endpoints.",
    tools: ["JavaScript", "APIs", "Networking"], link: "https://github.com/bonifacenjuguna/ishownet" },
  { name: "PricePing", kind: "Bots", icon: "bot", summary: "Alerts when a crypto price crosses a milestone you set.",
    about: "Watches public market data and needs no exchange trading permissions.",
    tools: ["Node.js", "Telegram", "REST APIs"], link: "https://t.me/PricePingAlertsBot", action: "Open bot" },
  { name: "Inbrix", kind: "Bots", icon: "mail", summary: "Gmail messages delivered to Telegram.",
    about: "Covers OAuth, secure credential handling and background processing across two services.",
    tools: ["Node.js", "Gmail API", "OAuth", "Redis"], link: "https://github.com/bonifacenjuguna/Inbrix" },
  { name: "Schedora", kind: "Bots", icon: "bot", summary: "Scheduling and automation for Telegram.",
    about: "Runs planned work so it does not depend on someone remembering it.",
    tools: ["Telegram", "Automation"], link: "https://github.com/bonifacenjuguna/Schedora" }
];
