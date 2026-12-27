// To add a project, copy one block, paste it at the top and edit it. Nothing else to change.
// kind becomes a filter automatically. icon: folder, phone, bot, globe or mail.
// languages, tools, build, features, status and screenshots are kept per project.
// Empty values mean the public repository did not provide enough evidence to fill them.
window.PROJECTS = [
  {
    name: "Avoenix", kind: "Apps", icon: "phone", type: "app",
    summary: "The public release channel for Avoenix, an Android automation application.",
    about: "This public repository distributes Avoenix releases. The Android source repository is private, so implementation languages, frameworks and build instructions are intentionally left empty rather than guessed.",
    languages: [], tools: [], build: "",
    features: ["Latest signed APK distribution", "Versioned release notes", "SHA-256 checksum for download verification", "Version manifest for update checks"],
    status: "active", repo: "https://github.com/bonifacenjuguna/Avoenix-Releases", link: "https://github.com/bonifacenjuguna/Avoenix-Releases",
    live: "https://github.com/bonifacenjuguna/Avoenix-Releases/releases/download/current/Avoenix_v0.0.5.apk", liveLabel: "Latest APK",
    links: [
      { label: "Release notes", url: "https://github.com/bonifacenjuguna/Avoenix-Releases/releases/tag/current" },
      { label: "Update manifest", url: "https://raw.githubusercontent.com/bonifacenjuguna/Avoenix-Releases/main/version.json" }
    ],
    screenshots: []
  },
  {
    name: "GitPlay", kind: "Apps", icon: "phone", type: "app",
    summary: "A native Android Git client for browsing, editing and managing repositories.",
    about: "GitPlay is a Kotlin Android application with a Next.js sign-in and feedback website. It supports GitHub and repository workflows for GitLab, Bitbucket and Azure DevOps, with local/offline repository work on the device.",
    languages: ["Kotlin", "TypeScript", "HTML", "CSS"],
    tools: ["Jetpack Compose", "Material 3", "Gradle 9.9.1", "Android SDK 36", "Next.js 15", "React 19", "Tailwind CSS 4", "Neon", "Vercel"],
    build: "Android: JDK 17 and Android SDK 36; run ./gradlew assembleDebug (tests: ./gradlew testDebugUnitTest). Website: cd web && npm install && npm run build. The web app deploys to Vercel.",
    features: ["Browse, search, edit and upload repository files", "Branches, commits, diffs, blame and history operations", "Pull requests, issues, labels and reviews", "GitHub Actions workflow monitoring and controls", "Local repositories and offline commits", "Code Studio, gists, projects and organisation spaces", "App lock, widgets and light, dark and pure-black themes"],
    status: "active", repo: "https://github.com/bonifacenjuguna/GitPlay", link: "https://github.com/bonifacenjuguna/GitPlay",
    live: "https://gitplay-mobile.vercel.app", liveLabel: "Website",
    links: [{ label: "Feedback board", url: "https://gitplay-mobile.vercel.app/feedback" }],
    screenshots: []
  },
  {
    name: "Savah Assistant", kind: "Apps", icon: "phone", type: "app",
    summary: "A private Android assistant that understands voice and text commands and acts through on-device tools.",
    about: "An offline-first Android application with a replaceable, currently rule-based command brain. Phone actions pass through validation and risk gates; high-risk actions require confirmation. The app has no internet permission.",
    languages: ["Kotlin", "Python", "PowerShell", "Shell"],
    tools: ["Jetpack Compose", "Android SDK", "Gradle", "Room", "KSP", "ML Kit", "Rhino JavaScript engine", "Shizuku (optional)"],
    build: "Use JDK 17 and the Android SDK. Run .\\gradlew.bat installDebug on Windows or ./gradlew installDebug on macOS/Linux. Then run scripts/setup_adb.ps1 or scripts/setup_adb.sh to configure supported phone permissions over ADB.",
    features: ["Offline voice input with an imported speech model and spoken replies", "Planner for tasks, notes, reminders, calendar events and lists", "On-device phone control and screen text recognition", "Automation flows using steps, canvas or JavaScript", "Debugger with breakpoints, watches and variable inspection", "166 permission-checked tools with risk levels and confirmation gates", "Encrypted backups, history and replay"],
    status: "active", repo: "https://github.com/bonifacenjuguna/savah-assistant", link: "https://github.com/bonifacenjuguna/savah-assistant",
    live: "", links: [], screenshots: []
  },
  {
    name: "Aveonix", kind: "Apps", icon: "folder", type: "app",
    summary: "A private Android file manager with built-in media players, editors and a secure vault.",
    about: "A Kotlin Android application split into an Android app module and a plain-Kotlin core module. It focuses on local file management and media tools without internet permission, analytics or ads.",
    languages: ["Kotlin"],
    tools: ["Jetpack Compose", "Material 3", "Gradle", "Android SDK", "Media3", "PDFBox Android", "CMake (conditional native build)"],
    build: "Use JDK 17 and the Android SDK. Run ./gradlew projectChecks :core:test :app:lintDebug :app:assembleDebug.",
    features: ["Browse, copy, move, rename, compare and search files", "Batch rename and trash with undo", "Storage analysis, cleanup, duplicate detection and Downloads organisation", "Password-protected file vault", "Audio player with playlists and equalizer", "Video player with subtitles", "Photo, audio, video and text editing tools", "Image conversion, PDF creation and photo metadata removal"],
    status: "active", repo: "https://github.com/bonifacenjuguna/Aveonix", link: "https://github.com/bonifacenjuguna/Aveonix",
    live: "", links: [], screenshots: []
  },
  {
    name: "DROID ADB", kind: "Apps", icon: "phone", type: "app",
    summary: "A local Windows control center for mirroring, recording and managing an Android phone.",
    about: "A Windows desktop utility with an HTML dashboard and a PowerShell/.NET backend. The backend runs locally and uses ADB and scrcpy for device operations; it does not require Node.js, Python or an internet connection.",
    languages: ["HTML", "CSS", "JavaScript", "PowerShell", "Batch", "VBScript"],
    tools: ["Windows PowerShell 5.1", ".NET", "ADB", "scrcpy", "Windows HttpListener"],
    build: "No compile step is documented. Extract the application to a writable Windows folder and double-click Launch.bat. It starts the local backend and opens the dashboard at http://127.0.0.1:47821/ (the port is configurable).",
    features: ["Android screen mirroring and recording", "Screenshots and a separate stretch viewer", "Device information and monitoring", "ADB-backed phone, app and file controls", "Local dashboard with background workers and backend supervision"],
    status: "active", repo: "https://github.com/bonifacenjuguna/DROID-ADB", link: "https://github.com/bonifacenjuguna/DROID-ADB",
    live: "", links: [], screenshots: []
  },
  {
    name: "SavahBot", kind: "Bots", icon: "bot", type: "bot",
    summary: "An owner-operated YouTube Live moderation and management system with an Android chat overlay.",
    about: "A multi-part project: Python backend, TypeScript dashboard and SavahLive Android companion. Moderation uses explainable, weighted rules and detectors rather than an AI service. The repository's handoff notes state that active feature development is closed.",
    languages: ["Python", "TypeScript", "Kotlin", "HTML", "CSS"],
    tools: ["Starlette", "Uvicorn", "PostgreSQL", "SQLite", "Vite", "Android platform APIs", "Railway", "Vercel"],
    build: "Backend: install backend/requirements-dev.txt and run uvicorn app.main:create_app --factory --reload --port 8000 from backend/. Dashboard: cd frontend && npm install && npm run build. Android: cd android && gradle clean assembleDebug. Backend deploys to Railway and dashboard to Vercel.",
    features: ["Explainable YouTube Live chat moderation with weighted signals", "Knowledge packs and configurable detectors", "Demo mode with simulated chat scenarios", "Telegram owner commands and alerts", "Dashboard with history, charts, authentication and encrypted backups", "PWA support, notifications, weather and chat reader", "SavahLive Android overlay for chat, viewers and likes"],
    status: "finished", repo: "https://github.com/bonifacenjuguna/SavahBot", link: "https://github.com/bonifacenjuguna/SavahBot",
    live: "https://savahbot.vercel.app", liveLabel: "Dashboard",
    links: [], screenshots: []
  },
  {
    name: "Website Downloader", kind: "Bots", icon: "bot", type: "bot",
    summary: "A Telegram bot that packages websites into downloadable offline ZIP archives.",
    about: "A Node.js bot that crawls a site, fetches ordinary pages directly and uses Playwright/Chromium when browser rendering is required. It rewrites saved links for local browsing and checks that the generated archive contains the expected local resources.",
    languages: ["JavaScript"],
    tools: ["Node.js 20.6+", "Telegraf", "Playwright", "Chromium", "Cheerio", "PostgreSQL (optional)", "Redis (optional)", "Railway"],
    build: "Run npm install, install the browser with npx playwright install chromium, then run npm start. Run npm test for the Node test suite. The documented deployment uses Railway; PostgreSQL and Redis are optional.",
    features: ["Website and sitemap crawling", "Plain-fetch first with Chromium rendering fallback", "Local link and asset rewriting", "ZIP archive creation and image optimisation", "Freshness checks and cached archive reuse", "Retry, resumable jobs, health checks and admin controls"],
    status: "active", repo: "https://github.com/bonifacenjuguna/WebsiteDownloader", link: "https://github.com/bonifacenjuguna/WebsiteDownloader",
    live: "https://t.me/WebsiteDownloaderBot", liveLabel: "Telegram bot",
    links: [], screenshots: []
  },
  {
    name: "GitroHub", kind: "Bots", icon: "bot", type: "bot",
    summary: "Manage GitHub repositories and development workflows directly from Telegram.",
    about: "A multi-user Node.js Telegram bot. Each user connects their own GitHub account through OAuth; the service combines a Telegraf bot, Express endpoints, a GitHub API layer, PostgreSQL and Redis.",
    languages: ["JavaScript", "HTML", "CSS"],
    tools: ["Node.js 18+", "Telegraf", "Octokit", "Express", "PostgreSQL", "Redis", "Railway"],
    build: "Run npm install and npm start with Node.js 18 or newer. The documented Railway deployment uses one service with PostgreSQL and Redis; database migrations and bot setup are handled during startup.",
    features: ["Create, search, browse, edit and upload repositories and files", "Pull requests, issues, branches, commits, releases and GitHub Actions", "Repository tags, pins, saved views and bulk operations", "Scheduling, automation rules and webhook notifications", "Trash, backups, undo and restore workflows", "Multi-account support and role-based admin dashboard"],
    status: "active", repo: "https://github.com/bonifacenjuguna/GitroHub", link: "https://github.com/bonifacenjuguna/GitroHub",
    live: "", links: [], screenshots: []
  },
  {
    name: "Schedora", kind: "Bots", icon: "bot", type: "bot",
    summary: "An owner-only Telegram assistant for composing, scheduling and publishing channel posts.",
    about: "A Node.js service split into separate bot, worker, watchdog and optional view-count monitor processes. The processes share PostgreSQL and Redis and can be deployed as separate Railway services.",
    languages: ["JavaScript"],
    tools: ["Node.js 20+", "Telegraf", "Express", "PostgreSQL", "Redis", "BullMQ", "GramJS", "Railway"],
    build: "Run npm install and npm run migrate. Deploy separate Railway services from the same repository: node src/index.js, node src/queue/worker.js, node src/watchdog/index.js, and optionally node src/gramjs-monitor/index.js.",
    features: ["Compose and publish channel posts", "Schedule queued sends", "Automatic post deletion and reposting jobs", "Watchdog health monitoring and recovery", "Optional exact Telegram view-count monitoring"],
    status: "active", repo: "https://github.com/bonifacenjuguna/Schedora", link: "https://github.com/bonifacenjuguna/Schedora",
    live: "https://t.me/SchedoraBot", liveLabel: "Telegram bot",
    links: [], screenshots: []
  },
  {
    name: "Inbrix", kind: "Bots", icon: "mail", type: "bot",
    summary: "An owner-only Telegram bot that forwards Gmail messages using polling and push notifications.",
    about: "A Node.js integration that checks Gmail history on a polling schedule and can also receive Gmail Pub/Sub push events. Both delivery paths use PostgreSQL message deduplication before forwarding updates to Telegram.",
    languages: ["JavaScript"],
    tools: ["Node.js 18+", "Telegraf", "Gmail API", "Google OAuth 2.0", "Google Cloud Pub/Sub", "Express", "PostgreSQL", "Redis", "Railway"],
    build: "Run npm install, configure the Gmail OAuth application and refresh token, then run npm start. The documented Railway setup uses PostgreSQL and Redis; Gmail push delivery additionally requires Google Cloud Pub/Sub and a configured Gmail watch.",
    features: ["Gmail history polling", "Optional real-time Gmail push through Pub/Sub", "PostgreSQL deduplication to prevent duplicate forwards", "Owner-only Telegram access", "Gmail authentication and watch-renewal jobs"],
    status: "active", repo: "https://github.com/bonifacenjuguna/Inbrix", link: "https://github.com/bonifacenjuguna/Inbrix",
    live: "https://t.me/InbrixBot", liveLabel: "Telegram bot",
    links: [], screenshots: []
  },
  {
    name: "Cryptomium", kind: "Web", icon: "globe", type: "web",
    summary: "A cryptocurrency market website with coin data, market tools and Telegram milestone alerts.",
    about: "A static HTML/CSS/JavaScript frontend paired with a Node.js Telegram bot and API backend. The frontend build script prepares the deployable site; the backend generates alert images and serves market-related data.",
    languages: ["JavaScript", "HTML", "CSS"],
    tools: ["Node.js 18.18+", "Telegraf", "@napi-rs/canvas", "PostgreSQL", "Redis", "Vercel", "Railway"],
    build: "Frontend: cd frontend && npm install && npm run build (runs node build.js; deploy the generated dist folder to Vercel). Backend: cd backend && npm install && npm run build && npm start; the documented Railway deployment uses PostgreSQL and Redis.",
    features: ["Live cryptocurrency market overview and price changes", "Coin detail pages and charts", "Market, compare, converter, screener and portfolio pages", "News and market information pages", "Telegram price-milestone alerts with generated image banners"],
    status: "active", repo: "https://github.com/bonifacenjuguna/Cryptomium", link: "https://github.com/bonifacenjuguna/Cryptomium",
    live: "https://cryptomium.vercel.app", liveLabel: "Live website",
    links: [], screenshots: []
  },
  {
    name: "iShowNet", kind: "Web", icon: "globe", type: "web",
    summary: "A browser-based internet speed and connection-quality testing application.",
    about: "A Next.js and React application that runs Cloudflare's official speed-test engine in the browser. Test results and history remain in browser storage; no account or environment variables are required.",
    languages: ["TypeScript", "TSX", "CSS", "HTML"],
    tools: ["Next.js 14", "React 18", "@cloudflare/speedtest", "Vercel", "Progressive Web App"],
    build: "Run npm install and npm run dev for local development. For production, run npm run build then npm start. The repository is connected to Vercel for deployment from main.",
    features: ["Ping and jitter measurement", "Download and upload throughput tests", "Loaded-latency measurement", "Connection and network context", "Browser-local test history and history charts", "Installable PWA experience"],
    status: "active", repo: "https://github.com/bonifacenjuguna/ishownet", link: "https://github.com/bonifacenjuguna/ishownet",
    live: "https://ishownet.vercel.app", liveLabel: "Live website",
    links: [], screenshots: []
  },
  {
    name: "SavahPhx", kind: "Web", icon: "globe", type: "web",
    summary: "A configurable personal bio page with a full administration dashboard.",
    about: "A Next.js application backed by Neon Postgres and Vercel Blob. The admin dashboard manages profile content, cards, photos, banners and presentation settings; database schema setup is handled by the application and build scripts.",
    languages: ["TypeScript", "TSX", "CSS", "HTML"],
    tools: ["Next.js 15", "React 19", "Drizzle ORM", "Neon Postgres", "Vercel Blob", "dnd-kit", "qrcode", "Vercel"],
    build: "Run npm install and npm run dev for local development. Production uses npm run build followed by npm start; connect Neon and a Vercel Blob store before deploying to Vercel.",
    features: ["Editable personal profile and bio", "Reorderable social links and custom cards", "Photo and banner uploads with image adjustments", "Crypto wallet cards and QR codes", "Visit and click statistics", "Admin settings, theme controls and recent-change history"],
    status: "active", repo: "https://github.com/bonifacenjuguna/savahphx", link: "https://github.com/bonifacenjuguna/savahphx",
    live: "https://savahphx.vercel.app", liveLabel: "Live website",
    links: [], screenshots: []
  },
  {
    name: "PricePing", kind: "Bots", icon: "bot", type: "bot",
    summary: "A Telegram bot entry for cryptocurrency price alerts.",
    about: "This entry was already present in the portfolio, but no matching public GitHub repository or source README was found during this audit. Implementation languages, tools, build process, features and status are therefore left unspecified.",
    languages: [], tools: [], build: "", features: [], status: "",
    repo: "", link: "", live: "https://t.me/PricePingAlertsBot", liveLabel: "Telegram bot",
    links: [], screenshots: []
  }
];
