export interface WebPlanSummary {
  id: "build-launch" | "management-maintenance";
  badge: string;
  name: string;
  tagline: string;
  price: string;
  billingCycle: string;
  timelineOrCadence: string;
  audience: string;
  problemSolved: string;
  summary: string;
  highlights: string[];
  commercialNotes: string[];
  ctaLabel: string;
}

export interface WebWorkflowStage {
  number: string;
  title: string;
  summary: string;
  points: string[];
  clarification?: string;
}

export interface WebCommercialCondition {
  title: string;
  detail: string;
  note?: string;
}

export interface WebTechItem {
  name: string;
  category:
    | "Frontend"
    | "Backend"
    | "Database"
    | "Hosting & Infrastructure"
    | "Storage"
    | "Tools";
  whatItIs: string;
  problemSolved: string;
  howItWorks: string;
  whenToUse: string;
  whenNotToUse: string;
  prosAndLimits: string;
  pricingAndClientCost: string;
}

export interface DomainExtensionInfo {
  ext: string;
  typicalUse: string;
}

export interface DnsRecordInfo {
  type: string;
  purpose: string;
}

export interface HostingProviderComparison {
  provider: string;
  purpose: string;
  pricingSummary: string;
  commercialUseNote: string;
}

export interface WebConceptItem {
  question: string;
  answer: string;
}

export interface WebCustomerFaq {
  question: string;
  answer: string;
}

export const WEB_DEV_PLANS: WebPlanSummary[] = [
  {
    id: "build-launch",
    badge: "Plan 01",
    name: "Website Build & Launch",
    tagline: "Custom business websites designed, built, and deployed end to end.",
    price: "₹9,999",
    billingCycle: "One-time project milestones (50% / 30% / 20%)",
    timelineOrCadence: "12 working days (standard 5-page scope)",
    audience:
      "Startups, small businesses, service providers, and companies that need a professionally designed and developed website.",
    problemSolved:
      "Replaces outdated or missing online presence with a fast, responsive, credible website built around your business goals.",
    summary:
      "A complete 12-stage build covering discovery, architecture, UI/UX approval, responsive frontend development, basic technical SEO, performance optimization, QA, hosting deployment, and source-code handover.",
    highlights: [
      "Custom-designed business website (up to 5 agreed pages)",
      "Responsive desktop, tablet, and mobile layouts with navigation & footer",
      "Contact/enquiry form, business contact info, WhatsApp button & social links",
      "Basic animations, technical SEO setup, and loading performance optimization",
      "Hosting deployment, SSL/HTTPS, GitHub repository setup & source-code handover",
    ],
    commercialNotes: [
      "Standard ₹9,999 price applies to the defined informational/business website scope (up to 5 pages).",
      "Custom backend, database architecture, payment gateways, and complex integrations are quoted separately.",
      "Proposed payment schedule: 50% at confirmation, 30% at milestone review, 20% at final approval and handover.",
    ],
    ctaLabel: "Start Website Build",
  },
  {
    id: "management-maintenance",
    badge: "Plan 02",
    name: "Website Management & Maintenance",
    tagline: "Ongoing technical stewardship, minor updates, and troubleshooting.",
    price: "₹1,999 / month",
    billingCycle: "Ongoing monthly service (optional)",
    timelineOrCadence: "9-stage structured maintenance workflow",
    audience:
      "Businesses that already have a developed and deployed website and need ongoing technical maintenance and support.",
    problemSolved:
      "Keeps an existing live website healthy, updated, and supported without needing to hire a full-time developer for routine issues.",
    summary:
      "Structured post-launch care starting with an existing website audit and technical onboarding—covering availability/form checks, minor bug fixes, dependency/security update reviews, and minor content updates.",
    highlights: [
      "Basic website health checks, navigation & contact form verification",
      "Minor bug fixes and basic technical troubleshooting within existing scope",
      "Minor text corrections, small image replacements & contact info updates",
      "Basic dependency update review & security configuration review",
      "Technical assistance and deployment verification for minor approved changes",
    ],
    commercialNotes: [
      "Not a website redevelopment package; covers only the defined maintenance activities.",
      "New pages, major features, full redesigns, and unlimited support hours are not included.",
      "Hosting, domain renewals, and third-party subscriptions remain separate client expenses.",
    ],
    ctaLabel: "Request Maintenance Audit",
  },
];

export const BUILD_LAUNCH_STAGES: WebWorkflowStage[] = [
  {
    number: "01",
    title: "Discovery & Requirement Analysis",
    summary: "Aligning on business objectives, audience, references, and exact page scope before design begins.",
    points: [
      "Understand the client's business, objectives, and target audience",
      "Identify required website functionality, pages, and features",
      "Collect website references and design preferences, then finalize project scope",
    ],
  },
  {
    number: "02",
    title: "Website Architecture & Planning",
    summary: "Structuring navigation, page hierarchy, and technical requirements.",
    points: [
      "Define website structure, navigation, and page hierarchy",
      "Map user journeys and decide required pages and sections",
      "Identify technical requirements and select the appropriate technology stack",
    ],
  },
  {
    number: "03",
    title: "UI/UX Design",
    summary: "Establishing visual direction, typography, responsive layouts, and client approval.",
    points: [
      "Plan layouts, page sections, typography, colors, and spacing",
      "Design responsive layouts across desktop, tablet, and mobile",
      "Create prototypes or design references where required and obtain client approval before implementation",
    ],
  },
  {
    number: "04",
    title: "Frontend Development",
    summary: "Building responsive interfaces and interactions using modern web technologies tailored to scope.",
    points: [
      "HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, and Tailwind CSS",
      "Reusable components, responsive layouts, navigation, and interactive elements",
      "GSAP animations where required and Three.js 3D elements when included in approved scope",
    ],
    clarification:
      "Technologies are chosen according to project requirements—not every website needs every tool.",
  },
  {
    number: "05",
    title: "Backend Development (When Required)",
    summary: "Server-side APIs, authentication, and business logic when a project goes beyond a static/informational site.",
    points: [
      "API development, business logic, form processing, and user/admin functionality",
      "Authentication, authorization, and secure handling of application data",
      "Stack options include Node.js, Express.js, NestJS, Python FastAPI, Django, Laravel, or Spring Boot",
    ],
    clarification:
      "A custom backend is not automatically included in the ₹9,999 standard website package.",
  },
  {
    number: "06",
    title: "Database Integration (When Required)",
    summary: "Persistent data modeling and storage for dynamic web applications.",
    points: [
      "Options include PostgreSQL, MySQL, MongoDB, Supabase, Neon, and MongoDB Atlas",
      "Data modeling, CRUD operations, relationships, access permissions, and backups",
    ],
  },
  {
    number: "07",
    title: "Third-Party Integrations",
    summary: "Connecting approved external services cleanly without hidden subscription surprises.",
    points: [
      "Razorpay/payment gateways, Google Maps, Google Analytics, Google Search Console",
      "WhatsApp services, email services, CRM APIs, Google OAuth, Firebase, and cloud storage",
    ],
    clarification:
      "Complex integrations and third-party subscription charges are scoped and charged separately.",
  },
  {
    number: "08",
    title: "Security Implementation",
    summary: "Practical security hygiene across transport, inputs, environment variables, and access.",
    points: [
      "HTTPS/SSL, input validation, password hashing, and secure environment variables",
      "Authentication/authorization, API security, rate limiting, CORS configuration, and dependency checks",
    ],
    clarification:
      "Security measures reduce risk, but no developer can promise complete or absolute security.",
  },
  {
    number: "09",
    title: "SEO & Performance Configuration",
    summary: "Setting technical foundations for search indexing and fast page loads.",
    points: [
      "Technical SEO: page titles, meta descriptions, heading structure, sitemap, robots.txt, mobile responsiveness",
      "Performance: image optimization/compression, lazy loading, caching, CDN, font/code optimization, Core Web Vitals checks",
    ],
    clarification:
      "Basic technical SEO is not a complete SEO campaign and does not guarantee Google rankings.",
  },
  {
    number: "10",
    title: "Testing & Quality Assurance",
    summary: "Verifying functionality, responsiveness, and cross-browser behavior before launch.",
    points: [
      "Navigation, form submission, button, and link testing across browsers",
      "Responsive layout, performance, and security-configuration checks with bug fixes",
    ],
  },
  {
    number: "11",
    title: "Hosting & Deployment",
    summary: "Connecting Git, configuring builds, domains, DNS, and SSL for live launch.",
    points: [
      "Git/GitHub setup, build configuration, environment variables, domain & DNS setup, SSL/HTTPS",
      "Hosting options selected per fit: Vercel, Netlify, Cloudflare Pages, Render, AWS, or other suitable providers",
    ],
    clarification: "Projects are not forced onto one hosting provider regardless of workload.",
  },
  {
    number: "12",
    title: "Final Handover",
    summary: "Delivering the live site, repository access, documentation, and client acceptance.",
    points: [
      "Live website verification, agreed source code, and GitHub repository access",
      "Deployment documentation, basic technical handover, and client review/acceptance",
    ],
  },
];

export const BUILD_STANDARD_DELIVERABLES: string[] = [
  "Custom-designed business website (up to 5 agreed pages, e.g., Home, About, Services, Contact)",
  "Responsive desktop, tablet, and mobile layouts with navigation menu and footer",
  "Contact and enquiry form, business contact information, WhatsApp button (where agreed), and social links",
  "Basic animations, interactions, basic technical SEO configuration, and loading optimization",
  "Hosting deployment, domain connection assistance, SSL/HTTPS setup, GitHub repo, source-code handover, and basic deployment docs",
];

export const BUILD_STANDARD_EXCLUSIONS: string[] = [
  "Custom web application development or SaaS platform development",
  "Advanced admin dashboards, complex CMS development, or e-commerce functionality",
  "Custom backend & database architecture, authentication, or advanced role-based access control",
  "Payment gateway integration, complex CRM/ERP integrations, WhatsApp Business API automation, or complex booking systems",
  "Large-scale content writing, complete SEO campaigns, digital ads management, or professional photo/video shoots",
  "Domain registration, hosting subscriptions, and premium third-party software charges",
];

export const MAINTENANCE_STAGES: WebWorkflowStage[] = [
  {
    number: "01",
    title: "Existing Website Audit",
    summary: "Reviewing your current site's codebase, stack, hosting, and visible technical issues.",
    points: [
      "Inspect frontend/backend technologies, hosting, domain, database, and existing APIs",
      "Identify visible errors, technical issues, and current deployment workflow",
    ],
  },
  {
    number: "02",
    title: "Technical Onboarding",
    summary: "Securing delegated repository, hosting, and environment access for safe maintenance.",
    points: [
      "Review GitHub repository (where available), hosting configuration, and environment setup securely",
      "Understand existing database/API setup and establish a safe maintenance workflow",
    ],
  },
  {
    number: "03",
    title: "Website Health Checks",
    summary: "Routine checks on availability, navigation, forms, and visible errors.",
    points: [
      "Basic availability, navigation, loading, and contact form checks",
      "Review website errors and flag obvious technical problems",
    ],
  },
  {
    number: "04",
    title: "Bug Fixing & Troubleshooting",
    summary: "Reproducing and fixing minor bugs within the existing website scope.",
    points: [
      "Investigate reported bugs, reproduce issues, identify root causes, and apply minor fixes",
      "Test affected functionality to ensure fixes do not break existing features",
    ],
    clarification:
      "A bug is an unintended failure in existing functionality; a new feature adds capabilities not previously built.",
  },
  {
    number: "05",
    title: "Technical Updates",
    summary: "Reviewing dependency compatibility and applying safe minor updates.",
    points: [
      "Review dependencies, framework/package compatibility, and basic security updates",
      "Avoid risky production changes without appropriate testing",
    ],
  },
  {
    number: "06",
    title: "Website Content Updates",
    summary: "Small updates to keep existing pages accurate.",
    points: [
      "Minor text corrections, small image replacements, and basic contact-information updates",
    ],
    clarification: "Major page redesigns, new sections, and substantial content writing are not included.",
  },
  {
    number: "07",
    title: "Performance & Security Review",
    summary: "Periodic checks on loading behavior, HTTPS, and configuration hygiene.",
    points: [
      "Basic loading-performance, image optimization, HTTPS, and dependency update reviews",
    ],
    clarification:
      "Does not promise continuous 24/7 security monitoring or guaranteed Lighthouse/performance scores.",
  },
  {
    number: "08",
    title: "Deployment & Technical Assistance",
    summary: "Verifying deployments and resolving basic deployment hiccups for agreed updates.",
    points: [
      "Assist with minor approved changes, verify live deployments, and check existing functionality afterward",
    ],
  },
  {
    number: "09",
    title: "Ongoing Support",
    summary: "Receiving reported issues, handling included minor tasks, and flagging out-of-scope work.",
    points: [
      "Assess reported issues, complete included minor technical tasks, and communicate when separate development is needed",
    ],
  },
];

export const MAINTENANCE_INCLUDED: string[] = [
  "Basic website health checks",
  "Minor bug fixes",
  "Basic technical troubleshooting",
  "Minor content updates",
  "Basic dependency update review",
  "Basic security update review",
  "Website functionality checks",
  "Technical assistance related to the delivered website",
];

export const MAINTENANCE_EXCLUDED: string[] = [
  "New website pages or major new features",
  "Complete website redesign or major UI/UX modifications",
  "Advanced backend development, new third-party integrations, or major database modifications",
  "Extensive SEO campaigns or paid hosting and domain expenses",
  "Unlimited development or support hours",
  "Major infrastructure migration or large-scale performance optimization",
];

export const WEB_COMMERCIAL_CONDITIONS: WebCommercialCondition[] = [
  {
    title: "Build & Launch — ₹9,999 (12 Working Days)",
    detail:
      "Standard implementation price for an informational/business website up to 5 agreed pages. Additional pages, custom backend/database, and complex integrations are quoted separately.",
  },
  {
    title: "Proposed Web Payment Schedule",
    detail:
      "50% at project confirmation, 30% at development milestone and review, and 20% at final approval and handover.",
    note: "Final payment terms are confirmed before project commencement.",
  },
  {
    title: "Maintenance — ₹1,999 / Month",
    detail:
      "Optional ongoing plan covering listed maintenance activities only. Does not include unlimited hours, guaranteed response SLAs, or hosting/domain expenses.",
  },
  {
    title: "Proposed 30-Day Bug-Fix Warranty",
    detail:
      "Covers reproducible bugs against approved specifications for 30 days after final handover. Excludes new features, new pages, major edits, third-party outages, and external hosting failures.",
  },
];

export const CLIENT_RESPONSIBILITIES = {
  businessAndContent: [
    "Business name, description, company profile, and products/services details",
    "Target audience, website objectives, and business contact details",
    "Logo, brand assets, brand colors, and design references",
    "Images, videos, website copy, and required legal policies (Privacy, Terms)",
  ],
  technicalRequirements: [
    "Delegated domain and hosting access (never share passwords in ordinary chat)",
    "GitHub repository access where required, or existing site access for maintenance",
    "API credentials for agreed integrations, Google account (Analytics/Search Console), and payment gateway access where applicable",
    "Maintenance note: existing sites must be technically accessible; severely broken/inaccessible sites may require a separate audit or repair quote",
  ],
};

export const WEB_TECH_STACK: WebTechItem[] = [
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    whatItIs: "Core markup and styling standards of the web.",
    problemSolved: "Structures semantic content, accessibility landmarks, and responsive visual presentation.",
    howItWorks: "Browsers parse HTML into the DOM and apply CSS rules for layout, typography, and media queries.",
    whenToUse: "Every web project directly or via React/Next.js output.",
    whenNotToUse: "N/A—fundamental to all web pages.",
    prosAndLimits: "Universal browser support; raw CSS alone can get verbose on large apps without Tailwind or modules.",
    pricingAndClientCost: "Open web standards — free, zero licensing cost.",
  },
  {
    name: "JavaScript & TypeScript",
    category: "Frontend",
    whatItIs: "The browser's scripting language (JS) and its statically typed superset (TS).",
    problemSolved: "Adds interactivity while TypeScript catches type mismatches before production.",
    howItWorks: "TypeScript compiles to standard JavaScript during build time.",
    whenToUse: "All modern interactive sites and full-stack web apps.",
    whenNotToUse: "Purely static single-page HTML flyers rarely need heavy TS overhead.",
    prosAndLimits: "Strong tooling and maintainability; TypeScript requires build step and type discipline.",
    pricingAndClientCost: "Open-source — free.",
  },
  {
    name: "React.js & Next.js",
    category: "Frontend",
    whatItIs: "Component-based UI library (React) and full-stack React framework (Next.js).",
    problemSolved: "Builds reusable UIs, fast server-rendered pages, clean routing, and SEO-friendly HTML.",
    howItWorks: "Next.js App Router combines Server Components, static generation, and client interactivity.",
    whenToUse: "Business sites needing strong SEO, dashboards, and scalable web apps.",
    whenNotToUse: "Ultra-simple 1-page static sites where plain HTML suffices.",
    prosAndLimits: "Excellent performance and ecosystem; requires Node/edge-capable hosting for dynamic features.",
    pricingAndClientCost: "MIT open-source — free; hosting depends on provider tier.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    whatItIs: "Utility-first CSS framework.",
    problemSolved: "Speeds up consistent responsive styling without bloated unused CSS.",
    howItWorks: "Scans source files at build time and emits only the CSS classes used.",
    whenToUse: "Custom-designed websites and component libraries.",
    whenNotToUse: "Projects locked into legacy CSS frameworks like Bootstrap.",
    prosAndLimits: "Fast iteration and small CSS bundles; markup classes can look dense initially.",
    pricingAndClientCost: "MIT open-source — free.",
  },
  {
    name: "GSAP, Three.js & Framer Motion",
    category: "Frontend",
    whatItIs: "Animation engines (GSAP, Framer Motion) and WebGL 3D library (Three.js).",
    problemSolved: "Delivers scroll choreography, micro-interactions, and interactive 3D visuals.",
    howItWorks: "GSAP/Framer animate DOM/CSS transforms smoothly; Three.js renders GPU scenes via WebGL.",
    whenToUse: "GSAP for scroll-triggered agency polish; Three.js only when 3D adds clear value.",
    whenNotToUse: "Overusing 3D/animations on low-end mobile-first utility sites hurts speed.",
    prosAndLimits: "High visual impact; heavy 3D bundles must be lazy-loaded carefully.",
    pricingAndClientCost: "GSAP standard & Three.js & Framer Motion are free to use for standard sites (GSAP commercial/Club plugins have specific terms if used).",
  },
  {
    name: "Node.js, Express.js & NestJS",
    category: "Backend",
    whatItIs: "JavaScript/TypeScript server runtime and backend frameworks.",
    problemSolved: "Powers REST APIs, webhooks, auth, and server-side business logic.",
    howItWorks: "Event-driven runtime handling concurrent HTTP requests.",
    whenToUse: "Unified TS stack teams, real-time APIs, and modular enterprise backends (NestJS).",
    whenNotToUse: "Simple 5-page informational sites with no custom backend needs.",
    prosAndLimits: "Shared language with frontend; CPU-heavy ML tasks fit Python better.",
    pricingAndClientCost: "Open-source — requires backend hosting (e.g., Render/VPS) when deployed separately.",
  },
  {
    name: "Python FastAPI & Django",
    category: "Backend",
    whatItIs: "Modern async Python API framework (FastAPI) and batteries-included framework (Django).",
    problemSolved: "Fast API development, automatic OpenAPI docs, and AI/data backend integration.",
    howItWorks: "FastAPI uses Pydantic validation and ASGI; Django provides ORM, admin, and auth out of the box.",
    whenToUse: "AI-enabled apps, data workflows, or rapid admin-backed platforms.",
    whenNotToUse: "Static marketing websites.",
    prosAndLimits: "Clean syntax and strong Python ecosystem; requires Python server hosting.",
    pricingAndClientCost: "Open-source — client pays only for server hosting.",
  },
  {
    name: "Laravel & Spring Boot",
    category: "Backend",
    whatItIs: "PHP web framework (Laravel) and Java enterprise framework (Spring Boot).",
    problemSolved: "Structured MVC apps (Laravel) and high-throughput enterprise services (Spring Boot).",
    howItWorks: "Provides routing, ORM, queues, and security conventions.",
    whenToUse: "Existing PHP/Java ecosystems or enterprise compliance requirements.",
    whenNotToUse: "Small static sites or lightweight JS-first MVPs.",
    prosAndLimits: "Mature ecosystems; Spring Boot has heavier memory footprint on small hosting plans.",
    pricingAndClientCost: "Open-source — server resource costs vary by workload.",
  },
  {
    name: "PostgreSQL, MySQL & MongoDB",
    category: "Database",
    whatItIs: "Relational SQL databases (PostgreSQL, MySQL) and document NoSQL database (MongoDB).",
    problemSolved: "Stores structured users, orders, content, and application records reliably.",
    howItWorks: "SQL enforces schemas and ACID joins; MongoDB stores flexible JSON-like documents.",
    whenToUse: "PostgreSQL for relational/transactional apps; MongoDB for flexible document schemas.",
    whenNotToUse: "Informational websites with zero persistent user data.",
    prosAndLimits: "Proven reliability; requires backups, indexing, and managed hosting.",
    pricingAndClientCost: "Engines are open-source; managed cloud DBs have free/paid tiers.",
  },
  {
    name: "Supabase, Neon & MongoDB Atlas",
    category: "Database",
    whatItIs: "Managed cloud database platforms (Postgres via Supabase/Neon, MongoDB via Atlas).",
    problemSolved: "Eliminates manual DB server patching, scaling, and backup setup.",
    howItWorks: "Provides hosted connection strings, dashboards, and serverless pooling.",
    whenToUse: "Modern full-stack apps needing fast setup and managed backups.",
    whenNotToUse: "Strict on-premise air-gapped deployments.",
    prosAndLimits: "Generous starter tiers; production traffic/storage requires paid plans.",
    pricingAndClientCost: "Free starter tiers exist; commercial scale billed directly by provider.",
  },
  {
    name: "Vercel, Netlify & Cloudflare Pages",
    category: "Hosting & Infrastructure",
    whatItIs: "Global edge/frontend hosting platforms with Git-based CI/CD.",
    problemSolved: "Automates builds, global CDN caching, preview links, and HTTPS.",
    howItWorks: "Connects to GitHub and deploys on every push to main.",
    whenToUse: "Next.js, React, and static/jamstack business websites.",
    whenNotToUse: "Long-running persistent WebSocket/worker processes (use Render/VPS).",
    prosAndLimits: "Fast CDN & zero-config SSL; commercial-use rules differ (e.g., Vercel Hobby is non-commercial).",
    pricingAndClientCost: "Client owns hosting account; commercial tiers start ~\$5–\$20/mo depending on provider.",
  },
  {
    name: "Render, AWS, DigitalOcean & Railway",
    category: "Hosting & Infrastructure",
    whatItIs: "Backend, container, and cloud infrastructure providers.",
    problemSolved: "Hosts Node/Python/Java backends, cron jobs, and custom servers.",
    howItWorks: "Runs containers or VMs with managed networking and persistent disks.",
    whenToUse: "Custom APIs, background workers, and full-stack apps needing always-on compute.",
    whenNotToUse: "Purely static 5-page sites where edge hosting is simpler and cheaper.",
    prosAndLimits: "Flexible compute; free tiers often sleep when idle (e.g., Render spins down after 15 min).",
    pricingAndClientCost: "Client pays provider directly (e.g., Render Starter starts at \$7/mo always-on).",
  },
  {
    name: "Supabase Storage, Cloudflare R2, AWS S3 & Firebase Storage",
    category: "Storage",
    whatItIs: "Cloud object storage for user uploads, PDFs, and media assets.",
    problemSolved: "Serves large files reliably without bloating app servers or Git repos.",
    howItWorks: "Stores objects in buckets accessed via signed URLs or CDN.",
    whenToUse: "Apps with user uploads, invoices, or media libraries.",
    whenNotToUse: "Small static site assets bundled directly in the repo.",
    prosAndLimits: "High durability; watch egress fees (R2 offers zero egress fees).",
    pricingAndClientCost: "Pay-as-you-go per GB stored and requests.",
  },
  {
    name: "Figma, VS Code, Git, GitHub, GitHub Actions, Postman, DevTools & Lighthouse",
    category: "Tools",
    whatItIs: "Design, coding, version control, CI/CD, API testing, and performance auditing tools.",
    problemSolved: "Keeps design sign-off, code quality, automated checks, and speed audits structured.",
    howItWorks: "Figma prototypes UI; Git/GitHub tracks code; Postman tests APIs; Lighthouse audits Core Web Vitals.",
    whenToUse: "Across every stage of professional web delivery and maintenance.",
    whenNotToUse: "N/A—core engineering workflow tools.",
    prosAndLimits: "Standardized quality; requires disciplined team usage.",
    pricingAndClientCost: "Free/open tiers for standard project workflows; client owns their GitHub repo.",
  },
];

export const DOMAIN_EXTENSIONS: DomainExtensionInfo[] = [
  { ext: ".com", typicalUse: "Global commercial businesses and broad brand recognition." },
  { ext: ".in / .co.in", typicalUse: "Indian businesses targeting local search relevance and regional trust." },
  { ext: ".org", typicalUse: "Non-profits, communities, and educational initiatives." },
  { ext: ".net", typicalUse: "Technology networks and infrastructure-focused brands." },
  { ext: ".io / .ai", typicalUse: "Tech startups, developer tools, and AI-focused products (typically higher renewal cost)." },
];

export const DNS_RECORDS: DnsRecordInfo[] = [
  { type: "A", purpose: "Maps a domain or subdomain to an IPv4 server address." },
  { type: "AAAA", purpose: "Maps a domain to an IPv6 address." },
  { type: "CNAME", purpose: "Points a subdomain (e.g., www) to another hostname." },
  { type: "MX", purpose: "Routes incoming email to your mail provider (e.g., Google Workspace, Zoho)." },
  { type: "TXT", purpose: "Stores verification and email security records (SPF, DKIM, DMARC, domain ownership)." },
  { type: "NS", purpose: "Specifies authoritative nameservers managing the domain's DNS zone." },
];

export const HOSTING_PROVIDERS_INFO: HostingProviderComparison[] = [
  {
    provider: "Vercel",
    purpose: "Next.js & modern frontend/edge hosting.",
    pricingSummary: "Hobby (\$0) / Pro (\$20/month per seat with \$20 usage credit, verified estimate).",
    commercialUseNote: "Vercel Hobby is strictly non-commercial; business/client websites require Pro.",
  },
  {
    provider: "Netlify",
    purpose: "Static, Jamstack, and serverless web hosting.",
    pricingSummary: "Free (\$0, 300 credits/mo) / Personal (\$9/mo) / Pro (from \$20/mo, verified estimate).",
    commercialUseNote: "Free tier permits commercial use within hard credit limits; Pro recommended for team production.",
  },
  {
    provider: "Cloudflare Pages & R2",
    purpose: "Global edge static hosting, Workers functions, and zero-egress object storage.",
    pricingSummary: "Pages Free (\$0, unlimited bandwidth) / Workers Paid (from \$5/mo) / R2 (~\$0.0185/GB-mo, verified estimate).",
    commercialUseNote: "Strong cost efficiency for static/edge sites; usage caps apply on free Workers.",
  },
  {
    provider: "Render",
    purpose: "Backend web services, APIs, and managed PostgreSQL.",
    pricingSummary: "Web Free (\$0, spins down after 15m idle) / Starter (\$7/mo always-on); Postgres from \$6/mo + storage (verified estimate).",
    commercialUseNote: "Free Render PostgreSQL expires after 30 days; production backends should use paid always-on tiers.",
  },
];

export const WEB_CONCEPTS_EXPLAINED: WebConceptItem[] = [
  { question: "What is a website?", answer: "A collection of interconnected web pages served over HTTP/HTTPS on a domain name, accessible from desktop and mobile browsers." },
  { question: "What is frontend development?", answer: "Building everything users see and interact with in the browser—layout, typography, forms, navigation, responsiveness, and animations." },
  { question: "What is backend development?", answer: "Server-side code handling business logic, form processing, authentication, security rules, and communication with databases or external APIs." },
  { question: "What is a database?", answer: "An organized system (such as PostgreSQL or MongoDB) that stores and retrieves persistent data like user accounts, enquiries, or orders." },
  { question: "What is an API?", answer: "An Application Programming Interface—a structured contract allowing your frontend, mobile app, or third-party tools to exchange data securely." },
  { question: "What is hosting?", answer: "The server/cloud infrastructure where your website files, code, and backend run so visitors can access them online." },
  { question: "What is a domain?", answer: "Your human-readable web address (e.g., yourbrand.com) registered annually through a domain registrar." },
  { question: "What is DNS?", answer: "The Domain Name System—internet routing records (A, CNAME, MX, TXT) that translate your domain name to your hosting and email servers." },
  { question: "What is SSL / TLS (HTTPS)?", answer: "Cryptographic encryption between a visitor's browser and your server, protecting submitted data and displaying the browser padlock." },
  { question: "What is GitHub?", answer: "A version-control platform hosting your source code history so changes are tracked, reviewed, and backed up safely." },
  { question: "What is deployment?", answer: "Building and publishing your tested website code onto live hosting servers connected to your domain." },
  { question: "What is CI/CD?", answer: "Continuous Integration and Continuous Deployment—automated checks and builds triggered when updated code is pushed to GitHub." },
  { question: "What is authentication?", answer: "Verifying a user's identity (e.g., email/password or Google OAuth) before granting access to protected pages or data." },
  { question: "What is a CMS?", answer: "A Content Management System allowing non-technical teams to edit structured articles or pages without modifying code." },
  { question: "What is a dashboard?", answer: "An authenticated web interface for managing records, analytics, users, or internal workflows—scoped separately from standard 5-page sites." },
  { question: "What is responsive design?", answer: "Designing layouts that adapt cleanly across large desktops, laptops, tablets, and mobile phones without horizontal overflow." },
  { question: "What is technical SEO?", answer: "Structuring page titles, meta descriptions, headings, sitemaps, robots.txt, and mobile friendliness so search engines can crawl and index pages cleanly." },
  { question: "What is website maintenance?", answer: "Ongoing health checks, minor bug fixes, dependency/security review, and small content updates after a site is live." },
  { question: "What is a bug versus a feature?", answer: "A bug is existing agreed functionality behaving incorrectly; a feature is new capability or a new page not part of the original scope." },
  { question: "What is a third-party integration?", answer: "Connecting external services—such as payment gateways, CRMs, maps, or email APIs—into your website." },
];

export const WEB_CUSTOMER_FAQS: WebCustomerFaq[] = [
  {
    question: "Why does my business need a website?",
    answer: "A dedicated website gives customers a credible, controlled home to understand your services, verify legitimacy, and submit enquiries without relying solely on social media algorithms.",
  },
  {
    question: "What is included in ₹9,999?",
    answer: "A custom-designed responsive business/informational website with up to 5 agreed pages, navigation/footer, contact form, business info, WhatsApp/social links, basic animations, basic technical SEO, performance optimization, hosting deployment, SSL setup, GitHub repo, and source-code handover.",
  },
  {
    question: "Why are some websites more expensive?",
    answer: "Projects requiring more than 5 pages, custom backends, databases, user logins, admin dashboards, payment gateways, complex CRM/ERP integrations, or 3D experiences require significantly more engineering and QA time.",
  },
  {
    question: "Can you redesign my existing website?",
    answer: "Yes. Redesigns are scoped as a Build & Launch engagement (or custom quote if backend/migrations are involved) after reviewing your existing content and technical setup.",
  },
  {
    question: "Can you build an e-commerce website?",
    answer: "Yes, through our dedicated Shopify & E-commerce service or custom-scoped web builds—e-commerce is not included inside the ₹9,999 standard informational website package.",
  },
  {
    question: "Can you build a SaaS platform?",
    answer: "Yes, as a custom full-stack application engagement quoted based on architecture, multi-tenant roles, database, and billing requirements—not under the ₹9,999 standard package.",
  },
  {
    question: "Do I need hosting and a domain?",
    answer: "Yes. Every live website needs a registered domain name and hosting. Domain registration and hosting subscriptions are owned and paid directly by you.",
  },
  {
    question: "Who owns the website and source code?",
    answer: "Upon final approval and handover payment, you receive the agreed source code and GitHub repository access.",
  },
  {
    question: "Can I update website content myself?",
    answer: "For code-based sites, developers update code or you can opt into the ₹1,999/month maintenance plan for minor text/image updates. If you need self-serve editing, a CMS can be scoped separately.",
  },
  {
    question: "Can you integrate payment gateways?",
    answer: "Yes, such as Razorpay or Stripe, when scoped and quoted as an integration requirement—alongside your approved merchant account.",
  },
  {
    question: "Can you build a customer dashboard?",
    answer: "Yes, custom dashboards with authentication and databases are scoped separately based on required roles and workflows.",
  },
  {
    question: "What happens after the website is launched?",
    answer: "You receive final handover, repository access, deployment docs, and the proposed 30-day bug-fix warranty against approved specifications. You may optionally continue with our ₹1,999/month maintenance plan.",
  },
  {
    question: "What does ₹1,999 monthly maintenance cover?",
    answer: "Basic health checks, minor bug fixes, basic technical troubleshooting, minor content updates, dependency/security update reviews, functionality checks, and technical assistance for the maintained site.",
  },
  {
    question: "Can you maintain a website built by another developer?",
    answer: "Potentially yes, after an Existing Website Audit (Stage 1) confirms the codebase and hosting are accessible and maintainable.",
  },
  {
    question: "What if my existing website has technical problems?",
    answer: "If an audit reveals broken architecture, missing source access, or severe security/code issues, we will recommend a separate repair or redevelopment quote before monthly maintenance begins.",
  },
  {
    question: "Are new features included in maintenance?",
    answer: "No. New pages, major features, and redesigns are scoped and quoted separately from the ₹1,999/month maintenance plan.",
  },
  {
    question: "Will my website rank first on Google?",
    answer: "No ethical agency can guarantee #1 Google rankings. We configure clean technical SEO (titles, meta descriptions, headings, sitemap, robots.txt) so your site is ready for indexing.",
  },
  {
    question: "Can you guarantee website security?",
    answer: "No system is 100% immune to risk. We apply practical safeguards (HTTPS, input validation, secure env vars, dependency checks) to reduce vulnerabilities.",
  },
  {
    question: "What happens if hosting or a third-party service fails?",
    answer: "Outages or policy changes at hosting providers, registrars, payment gateways, or third-party APIs are outside CloverScale's direct control, though we help troubleshoot and coordinate fixes.",
  },
];
