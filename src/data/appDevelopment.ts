export interface AppPlanSummary {
  id: "build-launch" | "management-evolution";
  badge: string;
  name: string;
  tagline: string;
  startingPrice: string;
  billingCycle: string;
  timelineOrCadence: string;
  audience: string;
  summary: string;
  platformNote: string;
  highlights: string[];
  commercialNotes: string[];
  ctaLabel: string;
}

export interface CommercialCondition {
  title: string;
  detail: string;
  note?: string;
}

export interface BuildLifecycleStage {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  keyActivities: string[];
  toolsAndStack?: string[];
  technicalNote?: string;
}

export interface ManagementSection {
  number: string;
  title: string;
  summary: string;
  items: string[];
  boundaryNote?: string;
}

export interface ReleaseCycleStep {
  step: string;
  title: string;
  description: string;
}

export interface MonthlyReportField {
  section: string;
  metricsIncluded: string[];
}

export interface ClientJourneyStep {
  step: string;
  phase: "Pre-Build" | "Design & Build" | "Testing & Release" | "Post-Launch";
  title: string;
  clientAction: string;
  cloverScaleAction: string;
}

export interface ProjectDocumentItem {
  number: string;
  name: string;
  category: "Planning" | "Design & Tech" | "QA & Release" | "Handover & Support";
  purpose: string;
  checklist: string[];
}

export interface GlossaryTerm {
  term: string;
  category: "Cross-Platform" | "Architecture & Backend" | "Stores & Release" | "Security & Ops";
  plainMeaning: string;
  whyItMatters: string;
}

export interface TroubleshootingItem {
  issue: string;
  likelyCause: string;
  resolutionPath: string;
}

export const APP_DEV_PLANS: AppPlanSummary[] = [
  {
    id: "build-launch",
    badge: "Plan 01",
    name: "Build & Launch Plan",
    tagline: "From idea & architecture to store-ready release.",
    startingPrice: "₹20,000 onwards",
    billingCycle: "Project-based milestone billing",
    timelineOrCadence: "25–27 working days (typical MVP scope)",
    audience: "Businesses, startups, founders, and organizations launching a new mobile application from scratch.",
    summary:
      "End-to-end application development using Flutter as our default cross-platform framework for Android and iOS—covering discovery, Figma UI/UX, backend/API integration, QA testing, store submission preparation, and source handover.",
    platformNote:
      "Android and iOS share a core Flutter codebase, while platform-specific native configuration, testing, and macOS/Xcode iOS archiving are handled explicitly per platform. Native Kotlin/Swift remains appropriate for specialized hardware or OS-level workloads.",
    highlights: [
      "15 structured lifecycle stages from Discovery to Final Handover",
      "Flutter & Dart cross-platform UI + state management (Riverpod / Bloc)",
      "Secure backend architecture (REST APIs, auth, DB, and server-side AI proxy when required)",
      "Google Play (.aab) & Apple App Store / TestFlight release preparation",
      "Proposed 30-day post-launch scope-defect warranty",
    ],
    commercialNotes: [
      "Final quote depends on screens, user roles, backend complexity, AI features, and third-party integrations.",
      "Milestone schedule is configurable per agreement (e.g., 40% / 30% / 30% or 30% / 50% / 20%).",
      "First-client advance waiver may be offered as an intentional trust-building exception on agreed terms.",
    ],
    ctaLabel: "Discuss Build & Launch",
  },
  {
    id: "management-evolution",
    badge: "Plan 02",
    name: "App Management & Evolution Plan",
    tagline: "Ongoing technical stewardship, updates, and store compliance.",
    startingPrice: "₹5,999 / month",
    billingCycle: "Monthly retainer (after initial technical audit)",
    timelineOrCadence: "10-step release cycle & monthly health reporting",
    audience: "Teams with an existing mobile app seeking structured maintenance, OS/SDK updates, monitoring, and controlled improvements.",
    summary:
      "Dedicated post-launch technical management starting with a codebase and infrastructure audit. Covers dependency & SDK maintenance, target API compliance, crash/error triage, backend health, security hygiene, and minor iterative releases.",
    platformNote:
      "Onboarding begins with a technical audit of your existing repository, signing keys, store accounts, and backend dependencies before recurring SLA expectations are finalized.",
    highlights: [
      "Pre-onboarding technical audit & repository health assessment",
      "Flutter, Dart, Android targetSdk, and Xcode SDK compatibility updates",
      "Crash, ANR, and API failure triage with structured hotfix workflow",
      "Google Play Console & App Store Connect compliance & privacy updates",
      "Minor UI/copy/workflow refinements within agreed monthly capacity",
    ],
    commercialNotes: [
      "Monthly retainer covers maintenance, monitoring, compliance updates, and minor enhancements.",
      "Major new feature modules, full UI redesigns, or new backend services are scoped separately.",
      "Third-party cloud hosting, Firebase/AWS usage, AI token fees, and store developer fees are billed directly to the client's accounts.",
    ],
    ctaLabel: "Request App Audit",
  },
];

export const COMMERCIAL_CONDITIONS: CommercialCondition[] = [
  {
    title: "Currency & Transparent Scoping",
    detail: "All plans are quoted in INR. Starting prices (₹20,000 onwards for Build & Launch; ₹5,999/month for Management) apply to baseline MVP or standard maintenance scopes.",
  },
  {
    title: "Configurable Milestone Schedules",
    detail: "Build & Launch engagements follow clear milestone gates documented before kickoff—configurable between 40% / 30% / 30% or 30% / 50% / 20% across kickoff, beta/UAT, and final handover.",
    note: "First-client advance waiver is an intentional trust-building exception evaluated case by case.",
  },
  {
    title: "Third-Party Accounts & Infrastructure",
    detail: "Google Play Console, Apple Developer Program, cloud servers, databases, SMS/OTP, payment gateways, and AI API usage remain under client-owned accounts and direct billing.",
  },
  {
    title: "30-Day Scope-Defect Warranty",
    detail: "Build & Launch includes a proposed 30-day post-handover warranty covering reproducible bugs within the approved Requirement Specification Document.",
    note: "New features or post-approval scope changes are estimated separately.",
  },
];

export const BUILD_LIFECYCLE_STAGES: BuildLifecycleStage[] = [
  {
    number: "01",
    title: "Discovery & Requirement Analysis",
    summary: "Aligning on business goals, target users, platform priorities, and MVP boundaries before any design or code begins.",
    deliverable: "Requirement Specification Document",
    keyActivities: [
      "Define business objectives, target audience, and core problem solved",
      "Confirm target platforms (Android, iOS, or both) and user roles",
      "Map core features, admin workflows, user journeys, and offline needs",
      "Identify third-party integrations, security/privacy constraints, budget, and MVP vs. Phase 2 features",
    ],
  },
  {
    number: "02",
    title: "Feasibility & Project Scope",
    summary: "Validating technical, platform, and commercial feasibility to lock an unambiguous MVP scope.",
    deliverable: "Approved Project Scope & Feature Breakdown",
    keyActivities: [
      "Prioritize features into MVP vs. future backlog",
      "Assess platform limitations, OS permissions, and integration dependencies",
      "Estimate development effort, delivery risks, and external account prerequisites",
      "Document explicit scope boundaries, assumptions, and exclusions",
    ],
  },
  {
    number: "03",
    title: "UI/UX Design & Prototyping",
    summary: "Designing intuitive, accessible mobile flows and interactive Figma prototypes for client sign-off.",
    deliverable: "Approved UI/UX Design & Interactive Prototype",
    keyActivities: [
      "Create user-flow diagrams and low-to-high fidelity screen wireframes",
      "Establish navigation patterns, typography, color tokens, and reusable components",
      "Design responsive layouts across compact and large mobile viewports with accessibility contrast",
      "Review interactive Figma prototype with client before major implementation begins",
    ],
    toolsAndStack: ["Figma", "Design Tokens", "Interactive Prototypes"],
  },
  {
    number: "04",
    title: "Technical Architecture & Planning",
    summary: "Selecting the right frontend, state, backend, and storage architecture tailored to the app's requirements.",
    deliverable: "Technical Architecture & Implementation Plan",
    keyActivities: [
      "Choose state management (Riverpod, Bloc, or justified alternative) and routing (go_router)",
      "Design REST/API contracts, database schema, auth/RBAC, and local vs. cloud storage",
      "Plan push notifications, payment webhooks, file uploads, and server-side AI orchestration",
      "Define dev, staging, and production environment separation",
    ],
    toolsAndStack: ["Flutter & Dart", "Riverpod / Bloc", "go_router", "Dio", "FastAPI / Node.js", "PostgreSQL / Firebase"],
    technicalNote: "Architecture is chosen per project complexity rather than forcing one identical stack on every app.",
  },
  {
    number: "05",
    title: "Development Environment & Project Setup",
    summary: "Configuring reproducible tooling, repositories, package IDs, and secure credential boundaries.",
    deliverable: "Configured Development Project",
    keyActivities: [
      "Set up Flutter/Dart SDKs, Android Studio, VS Code, emulators, and macOS/Xcode for iOS",
      "Initialize Git/GitHub repository, lint rules, formatting, and modular folder structure",
      "Configure application IDs, Bundle IDs, environment variables, and API base URLs",
      "Enforce strict separation so private API keys and secrets are never embedded in the mobile binary",
    ],
    toolsAndStack: ["Flutter SDK", "Android Studio", "Xcode (macOS)", "Git & GitHub"],
  },
  {
    number: "06",
    title: "Frontend Application Development",
    summary: "Building responsive, smooth Flutter interfaces covering every approved user journey and edge state.",
    deliverable: "Functional Flutter Application Interface",
    keyActivities: [
      "Implement splash screen, onboarding, auth screens, home, navigation, search, and detail views",
      "Build validated forms, user profiles, settings, and platform-adaptive interactions",
      "Handle loading, empty, offline, and error states cleanly across screen sizes",
      "Integrate subtle animations and accessible touch targets strictly within approved scope",
    ],
  },
  {
    number: "07",
    title: "Backend & Database Development",
    summary: "Implementing server-side APIs, data models, and persistent storage when the app requires multi-user or cloud sync.",
    deliverable: "Working Backend & Database Integrations",
    keyActivities: [
      "Determine whether local-only storage suffices or a dedicated backend server is required",
      "Build REST APIs, database schemas, indexing, CRUD workflows, and file storage",
      "Implement input validation, structured error responses, backups, and HTTPS transport",
      "Document API endpoints for clean Flutter client integration via Dio/http",
    ],
    technicalNote: "Purely local utility apps can skip server infrastructure, while multi-user/auth/payment apps require a backend.",
  },
  {
    number: "08",
    title: "Authentication & User Management",
    summary: "Securing user identity, sessions, and server-enforced permissions.",
    deliverable: "Verified Auth & Role Enforcement",
    keyActivities: [
      "Support email/password, Phone OTP, Google Sign-In, and Apple Sign-In where required",
      "Implement password reset, email verification, token refresh, logout, and account deletion",
      "Enforce role-based permissions and ownership checks on the backend—never relying solely on hidden UI screens",
    ],
  },
  {
    number: "09",
    title: "Third-Party Integrations",
    summary: "Connecting external services cleanly while keeping third-party account approvals transparent.",
    deliverable: "Integrated External Services",
    keyActivities: [
      "Integrate payment gateways, maps/location, transactional email, SMS/OTP, and WhatsApp APIs",
      "Configure push notifications (FCM/APNs), cloud object storage, analytics, and social sign-in",
      "Validate webhook signatures and failure fallbacks on the backend",
    ],
    technicalNote: "External merchant approvals, KYC, subscriptions, and usage charges are separate client dependencies.",
  },
  {
    number: "10",
    title: "AI Integration (When Required)",
    summary: "Adding practical AI features routed securely through a backend proxy with usage controls.",
    deliverable: "Secure Backend-Proxied AI Features",
    keyActivities: [
      "Support AI chatbots, voice assistants, document Q&A / RAG, search, summarization, and workflow automation",
      "Route all requests: Flutter App -> Secure Backend -> AI Provider -> Backend Validation -> Flutter App",
      "Enforce authentication, rate limits, user quotas, output validation, and cost monitoring—zero AI keys in client code",
    ],
  },
  {
    number: "11",
    title: "Application Testing & Quality Assurance",
    summary: "Verifying stability, security, and usability across devices, OS versions, and network conditions.",
    deliverable: "Tested Release Candidate & QA Checklist",
    keyActivities: [
      "Run unit, widget, integration, API, database, authentication, and payment sandbox tests",
      "Test on real Android and iOS screen sizes, OS versions, permission prompts, and offline/flaky networks",
      "Log, prioritize, fix, and regression-test issues followed by client User Acceptance Testing (UAT)",
    ],
  },
  {
    number: "12",
    title: "Release Preparation",
    summary: "Packaging compliant store builds, signing identities, and privacy declarations for Android and iOS.",
    deliverable: "Signed Release Builds & Store Assets",
    keyActivities: [
      "Finalize app icon, splash screen, display name, Application ID / Bundle ID, and version codes",
      "Build signed Android App Bundle (.aab) targeting required Google Play API levels",
      "Archive iOS release build via macOS & Xcode (`flutter build ios --release`) with PrivacyInfo.xcprivacy",
      "Prepare store screenshots, feature graphics, privacy policy URL, and Data Safety / App Privacy Nutrition Labels",
    ],
    technicalNote: "Google Play requires .aab format and current target API compliance; iOS release archiving requires macOS + Xcode.",
  },
  {
    number: "13",
    title: "Store Submission & Testing Tracks",
    summary: "Managing internal testing tracks and formal store review submissions without overpromising approval timelines.",
    deliverable: "Submitted Store Builds & Testing Links",
    keyActivities: [
      "Distribute internal/closed testing builds via Google Play Console and Apple TestFlight",
      "Provide review test credentials, demo instructions, and required declarations",
      "Monitor store review feedback and address policy or metadata clarifications promptly",
    ],
    technicalNote: "Final app approval and review duration are governed solely by Google Play and Apple App Review.",
  },
  {
    number: "14",
    title: "Launch & Post-Launch Monitoring",
    summary: "Coordinating production rollout and verifying real-world stability immediately after release.",
    deliverable: "Live Production Release & Initial Health Check",
    keyActivities: [
      "Verify production API endpoints, push notifications, and payment callbacks",
      "Monitor initial crash reports, ANRs, and authentication flows",
      "Deliver post-launch stabilization during the proposed 30-day scope-defect warranty",
    ],
  },
  {
    number: "15",
    title: "Final Handover",
    summary: "Transferring full source code, documentation, and operational ownership cleanly to the client.",
    deliverable: "Complete Source Code & Handover Package",
    keyActivities: [
      "Transfer Git repository access, technical documentation, and environment variable templates",
      "Hand over signing keystores / App Store Connect & Play Console operational notes",
      "Conduct walkthrough session and transition into optional App Management & Evolution Plan",
    ],
  },
];

export const MANAGEMENT_SECTIONS: ManagementSection[] = [
  {
    number: "01",
    title: "Pre-Onboarding Technical Audit",
    summary: "Every existing app begins with a structured codebase, dependency, and infrastructure audit before monthly management starts.",
    items: [
      "Inspect Flutter/Dart SDK version, package health, and build reproducibility",
      "Review Android Gradle/targetSdk, iOS Xcode/Podfile setup, and PrivacyInfo.xcprivacy",
      "Verify Git history, backend API health, signing key access, and store console ownership",
    ],
  },
  {
    number: "02",
    title: "Structured Onboarding",
    summary: "Establishing safe repository workflows, staging parity, and communication channels.",
    items: [
      "Set up protected branches, release tagging, and environment variable documentation",
      "Confirm access to Google Play Console, App Store Connect, and crash/analytics tools",
      "Establish baseline issue tracker and monthly release calendar",
    ],
  },
  {
    number: "03",
    title: "Crash, Error & Uptime Triage",
    summary: "Tracking application stability signals configured during onboarding.",
    items: [
      "Review crash-free session trends, fatal exceptions, and Android ANR spikes",
      "Investigate API timeout patterns and failed authentication or payment callbacks",
      "Prioritize critical regressions for targeted hotfix releases",
    ],
    boundaryNote: "Monitoring depends on configured telemetry (e.g., Firebase Crashlytics, backend logs); we do not claim unconfigured 24/7 NOC coverage.",
  },
  {
    number: "04",
    title: "Bug Fixing & Regression Prevention",
    summary: "Systematic reproduction, patching, and verification of production defects.",
    items: [
      "Reproduce reported UI, state, or API bugs across affected OS versions",
      "Apply clean fixes with regression checks before shipping updates",
      "Maintain changelog notes for every patch released",
    ],
  },
  {
    number: "05",
    title: "OS, Flutter SDK & Dependency Updates",
    summary: "Keeping the app compatible as Android, iOS, and Flutter evolve.",
    items: [
      "Upgrade Flutter/Dart SDK and third-party pub.dev packages safely",
      "Update Android targetSdk/compileSdk to meet Google Play annual API deadlines",
      "Update Xcode SDK targets and iOS privacy manifests for App Store compliance",
    ],
  },
  {
    number: "06",
    title: "Backend & API Maintenance",
    summary: "Keeping server endpoints, webhooks, and integrations reliable.",
    items: [
      "Monitor API error rates, slow queries, and third-party SDK deprecations",
      "Maintain authentication token flows, push notification keys, and webhook handlers",
      "Apply security patches to backend dependencies",
    ],
  },
  {
    number: "07",
    title: "Database Hygiene & Backup Verification",
    summary: "Protecting data integrity as usage grows.",
    items: [
      "Verify scheduled database backups and schema migration safety",
      "Review query performance and add indexes where bottlenecks appear",
      "Ensure clean handling of user account deletion requests",
    ],
  },
  {
    number: "08",
    title: "Security & Privacy Hygiene",
    summary: "Ongoing protection of user data, credentials, and store compliance.",
    items: [
      "Audit dependencies for known vulnerabilities and rotate expired certificates/keys",
      "Enforce server-side authorization checks and secure storage practices",
      "Keep Data Safety and App Privacy Nutrition Labels aligned with actual SDK usage",
    ],
  },
  {
    number: "09",
    title: "Store Listing & Console Management",
    summary: "Handling store metadata updates, policy notices, and testing tracks.",
    items: [
      "Respond to Google Play and App Store Connect policy or SDK notices",
      "Manage TestFlight and Play internal/closed testing builds",
      "Update release notes, screenshots, and version metadata",
    ],
  },
  {
    number: "10",
    title: "Performance Optimization",
    summary: "Refining startup time, frame smoothness, and payload size.",
    items: [
      "Profile widget rebuilds, image caching, and list scrolling jank",
      "Optimize API payload sizes and reduce unnecessary network calls",
      "Monitor app bundle size and cold-start responsiveness",
    ],
  },
  {
    number: "11",
    title: "Minor Updates & UX Refinements",
    summary: "Controlled iterative improvements within the monthly retainer.",
    items: [
      "Small UI adjustments, copy updates, and layout polish",
      "Minor workflow tweaks and configuration updates",
      "Feature scoping advice when planning larger Phase 2 additions",
    ],
  },
  {
    number: "12",
    title: "10-Step Controlled Release Cycle",
    summary: "Every update follows a disciplined pipeline from ticket triage to store rollout.",
    items: [
      "Triage & prioritize -> Branch & implement -> Code review -> Staging QA -> Regression check",
      "Bump version -> Build .aab / iOS archive -> Internal test -> Production rollout -> Post-release check",
    ],
  },
  {
    number: "13",
    title: "Monthly Health & Activity Report",
    summary: "Clear, factual monthly reporting without inflated vanity metrics.",
    items: [
      "Releases shipped, bugs resolved, and dependency/OS updates applied",
      "Observed crash/error trends, API health notes, and upcoming store deadlines",
      "Recommended next priorities for the following month",
    ],
  },
  {
    number: "14",
    title: "Included vs. Excluded Scope Boundaries",
    summary: "Clear separation so retainers stay predictable and fair for both sides.",
    items: [
      "Included: technical audit follow-ups, bug fixes, OS/SDK updates, store compliance, minor UI tweaks, monthly report",
      "Excluded: major new feature modules, full redesigns, new backend platforms, paid marketing, and third-party hosting/API bills",
    ],
  },
];

export const RELEASE_CYCLE_STEPS: ReleaseCycleStep[] = [
  { step: "01", title: "Issue & Request Triage", description: "Log bugs, OS notices, and minor update requests into the monthly queue." },
  { step: "02", title: "Branch & Implementation", description: "Develop fixes or updates on isolated feature/fix branches." },
  { step: "03", title: "Dependency & Security Check", description: "Verify package compatibility, lint rules, and secret hygiene." },
  { step: "04", title: "Staging Verification", description: "Test changes against staging APIs and test accounts." },
  { step: "05", title: "Cross-Device Regression", description: "Validate core user flows on Android and iOS screen sizes." },
  { step: "06", title: "Version & Changelog Bump", description: "Increment semantic version and build numbers in pubspec.yaml." },
  { step: "07", title: "Signed Store Packaging", description: "Generate signed .aab for Google Play and Xcode archive for iOS." },
  { step: "08", title: "Internal / TestFlight Track", description: "Distribute release candidate to internal testers for sign-off." },
  { step: "09", title: "Staged Store Rollout", description: "Submit or roll out to production tracks in Play Console & App Store Connect." },
  { step: "10", title: "Post-Release Observation", description: "Verify production crash logs and include summary in the monthly report." },
];

export const MONTHLY_REPORT_TEMPLATE: MonthlyReportField[] = [
  {
    section: "Release & Maintenance Summary",
    metricsIncluded: ["App versions shipped (Android / iOS)", "Bugs fixed & root causes", "OS / Flutter / SDK updates completed"],
  },
  {
    section: "Stability & Backend Health",
    metricsIncluded: ["Configured crash-free & error observations", "API & database backup status notes", "Security & dependency patch status"],
  },
  {
    section: "Store Compliance & Roadmap",
    metricsIncluded: ["Upcoming Google Play / Apple policy deadlines", "Minor enhancements delivered", "Recommended priorities for next cycle"],
  },
];

export const CLIENT_JOURNEY_STEPS: ClientJourneyStep[] = [
  { step: "01", phase: "Pre-Build", title: "Initial Enquiry", clientAction: "Share app idea, goals, and timeline via Contact page.", cloverScaleAction: "Review brief and schedule discovery conversation." },
  { step: "02", phase: "Pre-Build", title: "Discovery Call", clientAction: "Walk through target users, roles, and must-have features.", cloverScaleAction: "Capture functional, platform, and integration requirements." },
  { step: "03", phase: "Pre-Build", title: "Requirement & Scope Sign-Off", clientAction: "Review and approve Requirement Specification & MVP scope.", cloverScaleAction: "Lock milestone plan, timeline (25–27 working days baseline), and exclusions." },
  { step: "04", phase: "Pre-Build", title: "Kickoff & Account Prep", clientAction: "Complete kickoff milestone and prepare domain/store accounts.", cloverScaleAction: "Set up project workspace, repo, and design kickoff." },
  { step: "05", phase: "Design & Build", title: "Wireframes & User Flows", clientAction: "Validate screen navigation and core user journeys.", cloverScaleAction: "Produce flow diagrams and structural wireframes." },
  { step: "06", phase: "Design & Build", title: "Figma Prototype Approval", clientAction: "Test interactive prototype and approve visual direction.", cloverScaleAction: "Finalize UI system, typography, colors, and component states." },
  { step: "07", phase: "Design & Build", title: "Architecture & Environment Setup", clientAction: "Confirm third-party service keys/accounts where needed.", cloverScaleAction: "Configure Flutter project, backend schema, and dev/staging environments." },
  { step: "08", phase: "Design & Build", title: "Core App & Backend Build", clientAction: "Review milestone progress builds on test devices.", cloverScaleAction: "Implement Flutter screens, APIs, auth, database, and integrations." },
  { step: "09", phase: "Design & Build", title: "AI & Integration Wiring", clientAction: "Verify AI workflows, payments, or OTP flows in sandbox.", cloverScaleAction: "Connect secure backend AI proxy, webhooks, and push notifications." },
  { step: "10", phase: "Testing & Release", title: "Internal QA & Bug Fixing", clientAction: "Share edge-case business rules if needed.", cloverScaleAction: "Execute unit, widget, API, device, and network testing." },
  { step: "11", phase: "Testing & Release", title: "Client UAT (Beta Testing)", clientAction: "Test release candidate via APK/TestFlight and report feedback.", cloverScaleAction: "Resolve UAT items and finalize release candidate." },
  { step: "12", phase: "Testing & Release", title: "Store Assets & Privacy Prep", clientAction: "Provide legal entity details, privacy URL, and store screenshots review.", cloverScaleAction: "Prepare .aab, iOS archive, Data Safety, and Privacy Nutrition Labels." },
  { step: "13", phase: "Testing & Release", title: "Store Submission", clientAction: "Approve final listing and review credentials.", cloverScaleAction: "Submit builds to Google Play Console and App Store Connect." },
  { step: "14", phase: "Post-Launch", title: "Production Launch Check", clientAction: "Confirm live app behavior on production accounts.", cloverScaleAction: "Verify live APIs, notifications, and initial crash telemetry." },
  { step: "15", phase: "Post-Launch", title: "Final Handover & Warranty", clientAction: "Receive source repo, docs, and keys; complete final milestone.", cloverScaleAction: "Deliver handover package and start 30-day scope-defect warranty." },
  { step: "16", phase: "Post-Launch", title: "Optional Management Plan", clientAction: "Opt into ₹5,999/month Management & Evolution Plan if desired.", cloverScaleAction: "Run technical transition into ongoing monthly release & maintenance cadence." },
];

export const PROJECT_DOCUMENTS: ProjectDocumentItem[] = [
  {
    number: "01",
    name: "Requirement Specification Document (RSD)",
    category: "Planning",
    purpose: "Records exact user roles, features, platforms, integrations, and MVP vs. Phase 2 boundaries.",
    checklist: ["Business goals & target users", "Android / iOS / both", "User roles & permissions", "Offline & security notes"],
  },
  {
    number: "02",
    name: "Approved Project Scope & Exclusions",
    category: "Planning",
    purpose: "Defines what is included in the fixed/milestone quote and what falls outside MVP scope.",
    checklist: ["In-scope deliverables", "Explicit exclusions", "Assumptions & client dependencies", "Milestone schedule"],
  },
  {
    number: "03",
    name: "User-Flow & Information Architecture Map",
    category: "Design & Tech",
    purpose: "Visualizes every screen transition, auth gate, and error/empty branch before UI design.",
    checklist: ["Onboarding & auth flows", "Primary navigation tree", "Role-based screens", "Edge-state branches"],
  },
  {
    number: "04",
    name: "Figma Design System & Prototype",
    category: "Design & Tech",
    purpose: "Provides clickable screens, typography, color tokens, and component states for client approval.",
    checklist: ["Typography & color tokens", "Reusable UI components", "Responsive mobile frames", "Client sign-off"],
  },
  {
    number: "05",
    name: "Technical Architecture Blueprint",
    category: "Design & Tech",
    purpose: "Documents Flutter state management, routing, backend stack, database schema, and AI proxy design.",
    checklist: ["State management choice", "API & DB structure", "Auth & RBAC model", "Staging vs. prod separation"],
  },
  {
    number: "06",
    name: "API & Integration Contract",
    category: "Design & Tech",
    purpose: "Lists REST endpoints, request/response schemas, error codes, and third-party webhook flows.",
    checklist: ["Endpoint list & payloads", "Auth header & refresh flow", "Validation & error codes", "Sandbox vs. live keys"],
  },
  {
    number: "07",
    name: "Environment & Secret Inventory",
    category: "Design & Tech",
    purpose: "Tracks required `.env` keys and ensures private credentials remain strictly server-side.",
    checklist: ["Client-safe build flags", "Server-only API secrets", "Firebase config files", "Key rotation notes"],
  },
  {
    number: "08",
    name: "QA Test Plan & Device Matrix",
    category: "QA & Release",
    purpose: "Structured test cases across unit, widget, API, auth, payment, and physical/emulator devices.",
    checklist: ["Functional & form checks", "Auth & permission checks", "Network drop & offline checks", "Android & iOS screen sizes"],
  },
  {
    number: "09",
    name: "UAT Sign-Off Sheet",
    category: "QA & Release",
    purpose: "Captures client beta-test feedback and formal approval before store submission.",
    checklist: ["Test build version", "Reported UAT issues", "Resolution verification", "Client release approval"],
  },
  {
    number: "10",
    name: "Store Asset & Metadata Checklist",
    category: "QA & Release",
    purpose: "Collects app name, descriptions, icons, screenshots, support URL, and privacy policy links.",
    checklist: ["App icon & splash assets", "Store screenshots", "Short & full descriptions", "Support & privacy URLs"],
  },
  {
    number: "11",
    name: "Privacy & Compliance Declaration",
    category: "QA & Release",
    purpose: "Maps collected data and SDKs for Google Play Data Safety and Apple PrivacyInfo.xcprivacy.",
    checklist: ["Data collection inventory", "Required Reason APIs (iOS)", "Account deletion path", "Third-party SDK disclosures"],
  },
  {
    number: "12",
    name: "Release & Signing Key Record",
    category: "Handover & Support",
    purpose: "Documents Android keystore / Play App Signing and Apple Bundle ID / provisioning setup.",
    checklist: ["Application ID & Bundle ID", "Keystore storage notes", "Version code history", "Store console roles"],
  },
  {
    number: "13",
    name: "Source Code & Handover Guide",
    category: "Handover & Support",
    purpose: "Explains repository structure, local setup commands, build steps, and deployment workflow.",
    checklist: ["Git repository access", "Build & run commands", "Backend deployment notes", "Admin credentials transfer"],
  },
  {
    number: "14",
    name: "Pre-Onboarding Technical Audit Report",
    category: "Handover & Support",
    purpose: "Used for Plan 02 to evaluate an existing app's codebase, SDKs, and risks before retainer start.",
    checklist: ["Flutter/SDK version status", "Store compliance gaps", "Backend & DB health", "Recommended remediation"],
  },
  {
    number: "15",
    name: "Monthly Management Report",
    category: "Handover & Support",
    purpose: "Monthly summary of releases, fixes, SDK updates, stability notes, and upcoming store deadlines.",
    checklist: ["Shipped versions", "Fixed defects", "Compliance updates", "Next month priorities"],
  },
];

export const TECHNICAL_GLOSSARY: GlossaryTerm[] = [
  { term: "Flutter", category: "Cross-Platform", plainMeaning: "Google's UI toolkit for building natively compiled mobile apps from a single Dart codebase.", whyItMatters: "Enables consistent Android & iOS interfaces while keeping shared business logic maintainable." },
  { term: "Dart", category: "Cross-Platform", plainMeaning: "The strongly typed programming language used to write Flutter applications.", whyItMatters: "Catches many type errors at compile time and compiles to fast native ARM machine code." },
  { term: "Cross-Platform vs. Native", category: "Cross-Platform", plainMeaning: "Cross-platform shares one codebase across Android & iOS; native uses Kotlin/Java and Swift separately.", whyItMatters: "Flutter accelerates most business apps, while specialized hardware or OS-deep apps may still need native modules." },
  { term: "State Management (Riverpod / Bloc)", category: "Cross-Platform", plainMeaning: "Structured patterns that control how app data updates screens predictably.", whyItMatters: "Prevents messy UI bugs, stale data, and hard-to-debug rebuild loops as apps grow." },
  { term: "go_router", category: "Cross-Platform", plainMeaning: "Declarative routing package for Flutter supporting deep links and auth redirects.", whyItMatters: "Keeps navigation, back-button behavior, and protected routes clean and predictable." },
  { term: "Widget Tree", category: "Cross-Platform", plainMeaning: "The nested hierarchy of UI elements Flutter renders on screen.", whyItMatters: "Well-structured widgets keep animations smooth and code modular." },
  { term: "Platform Channels", category: "Cross-Platform", plainMeaning: "Bridge allowing Flutter/Dart code to talk to native Android (Kotlin) or iOS (Swift) APIs.", whyItMatters: "Lets cross-platform apps use native device features when no standard plugin fits." },
  { term: "REST API", category: "Architecture & Backend", plainMeaning: "Standard HTTP interface for sending and receiving structured JSON data between app and server.", whyItMatters: "Decouples mobile UI from database logic so updates and security stay centralized." },
  { term: "Dio / http", category: "Architecture & Backend", plainMeaning: "Flutter networking clients used to call backend APIs with interceptors and timeouts.", whyItMatters: "Handles auth headers, token refresh, and network error handling reliably." },
  { term: "RBAC (Role-Based Access Control)", category: "Architecture & Backend", plainMeaning: "Enforcing what each user role (e.g., customer, staff, admin) can view or modify.", whyItMatters: "Must be enforced on the backend server—hiding a button in Flutter is never enough." },
  { term: "JWT & Token Refresh", category: "Architecture & Backend", plainMeaning: "Signed session tokens that prove who the user is without re-entering a password on every screen.", whyItMatters: "Keeps sessions secure while allowing smooth silent renewal when short-lived tokens expire." },
  { term: "Local Storage vs. Cloud DB", category: "Architecture & Backend", plainMeaning: "Saving data on the user's phone versus a central database like PostgreSQL or Firestore.", whyItMatters: "Local storage supports offline caching; cloud databases enable multi-device sync and admin dashboards." },
  { term: "AI Backend Proxy & RAG", category: "Architecture & Backend", plainMeaning: "Routing AI requests through your own backend server (and retrieving relevant docs) instead of calling AI APIs directly from the phone.", whyItMatters: "Protects secret AI API keys, enforces rate limits, and validates AI outputs." },
  { term: "Webhook", category: "Architecture & Backend", plainMeaning: "An automated server-to-server notification sent by services like payment gateways when an event completes.", whyItMatters: "Prevents missed payments if a user closes the app right after paying." },
  { term: "Application ID / Bundle ID", category: "Stores & Release", plainMeaning: "Unique reverse-domain identifier (e.g., com.company.app) registered on Google Play and Apple.", whyItMatters: "Cannot be changed easily after publishing; identifies your app across updates and push notifications." },
  { term: "AAB (Android App Bundle)", category: "Stores & Release", plainMeaning: "Google Play's required publishing format (`.aab`) that generates optimized APKs per device.", whyItMatters: "Google Play requires `.aab` for new apps and updates, reducing download size for users." },
  { term: "APK", category: "Stores & Release", plainMeaning: "Installable Android package file useful for direct internal testing on physical Android devices.", whyItMatters: "Great for quick QA sharing, though Play Store production releases use `.aab`." },
  { term: "targetSdk / compileSdk", category: "Stores & Release", plainMeaning: "Android API levels your app compiles against and targets for OS behavior.", whyItMatters: "Google Play enforces annual target API deadlines; outdated apps lose visibility for newer Android devices." },
  { term: "macOS & Xcode Requirement", category: "Stores & Release", plainMeaning: "Apple's build environment required to compile, sign, and archive iOS release builds.", whyItMatters: "Even when building with Flutter, iOS App Store & TestFlight uploads require macOS and Xcode." },
  { term: "TestFlight", category: "Stores & Release", plainMeaning: "Apple's official beta distribution platform for testing iOS builds before App Store release.", whyItMatters: "Allows clients and QA testers to install pre-release iOS builds cleanly." },
  { term: "PrivacyInfo.xcprivacy", category: "Stores & Release", plainMeaning: "Apple's privacy manifest file declaring data collection and Required Reason APIs across app & SDKs.", whyItMatters: "Missing or incomplete manifests trigger App Store Connect warnings or rejections." },
  { term: "Data Safety & Nutrition Labels", category: "Stores & Release", plainMeaning: "Mandatory Google Play and Apple disclosures explaining what user data the app and its SDKs collect.", whyItMatters: "Inaccurate disclosures can block store updates or cause policy rejections." },
  { term: "FlutterFire CLI", category: "Stores & Release", plainMeaning: "Official CLI tool (`flutterfire configure`) generating `lib/firebase_options.dart` for Firebase projects.", whyItMatters: "Standardizes Android and iOS Firebase setup without manual config mismatches." },
  { term: "Keystore & Play App Signing", category: "Security & Ops", plainMeaning: "Cryptographic signing keys proving an Android update comes from the legitimate app owner.", whyItMatters: "Losing an unmanaged keystore can prevent future updates; Play App Signing helps safeguard release keys." },
  { term: "Secure Storage (Keychain / Keystore)", category: "Security & Ops", plainMeaning: "OS-encrypted storage on iOS and Android for sensitive session tokens.", whyItMatters: "Protects auth tokens far better than plain shared preferences." },
  { term: "ANR (Application Not Responding)", category: "Security & Ops", plainMeaning: "Android system freeze dialog triggered when the main UI thread is blocked too long.", whyItMatters: "High ANR rates hurt user retention and Google Play store vitals." },
  { term: "Regression Testing", category: "Security & Ops", plainMeaning: "Re-checking existing features after a bug fix or SDK update to ensure nothing else broke.", whyItMatters: "Keeps monthly maintenance releases reliable as the codebase evolves." },
];

export const TROUBLESHOOTING_ITEMS: TroubleshootingItem[] = [
  {
    issue: "iOS build fails or cannot upload to App Store Connect",
    likelyCause: "Xcode version mismatch, expired provisioning/certificates, missing macOS build host, or missing `PrivacyInfo.xcprivacy` in an SDK.",
    resolutionPath: "Verify Xcode & Flutter compatibility on macOS, inspect Signing & Capabilities in `ios/Runner.xcworkspace`, and generate an Xcode Privacy Report from the archive.",
  },
  {
    issue: "Google Play Console warns about Target API level",
    likelyCause: "`targetSdk` in `android/app/build.gradle` is below Google Play's current annual requirement.",
    resolutionPath: "Update `compileSdk` and `targetSdk` to the required API level, test runtime permissions and foreground services, and upload a fresh `.aab`.",
  },
  {
    issue: "Users see blank screens or timeouts on slow mobile networks",
    likelyCause: "Missing loading/error/retry states, uncached images, or overly strict API timeouts.",
    resolutionPath: "Add explicit loading, empty, and retry UI states, configure Dio timeouts/retries carefully, and paginate large API lists.",
  },
  {
    issue: "Payment succeeds in gateway but order status does not update in app",
    likelyCause: "Relying only on client-side redirect instead of verified server-side payment webhooks.",
    resolutionPath: "Verify payment status via signed backend webhooks and let the Flutter app poll or fetch confirmed order state from your API.",
  },
];
