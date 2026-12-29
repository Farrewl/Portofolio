export type ProjectStatus = 'LIVE' | 'PROTOTYPE' | 'WIP';
export type ProjectKind = 'TEAM' | 'SOLO';
export type ProjectCategory = 'live' | 'fullstack' | 'systems' | 'wip';

export interface Project {
    id: string; // slug for public/images/projects/<id>.webp|png
    title: string;
    desc: string;
    status: ProjectStatus;
    kind: ProjectKind;
    cats: ProjectCategory[];
    tech: string[];
    features: string[];
    note?: string;
    liveUrl?: string;
    repoUrl: string;
    // Put the demo video / 3D media URL in mediaUrl (keep mediaSlot=true while it is empty)
    mediaUrl?: string;
    mediaSlot?: boolean;
}

export interface TimelineItem {
    date: { id: string; en: string };
    category: 'education' | 'work' | 'organization' | 'committee' | 'award';
    title: { id: string; en: string };
    org: { id: string; en: string };
    desc?: { id: string; en: string };
}

export interface PortfolioData {
    name: string;
    headline: string;
    role: { id: string; en: string };
    bio: { id1: string; id2: string; en1: string; en2: string };
    funFacts: string[];
    stats: { value: string; label: { id: string; en: string }; sub: { id: string; en: string } }[];
    skills: {
        tech: string[];
        interest: { id: string; en: string }[];
    };
    skillLevels: { name: string; level: number; field: 'web' | 'ml' | 'embedded' | 'sec' }[];
    projects: Project[];
    timeline: TimelineItem[];
    webinars: { id: string; en: string }[];
    contact: {
        email: string;
        whatsapp: string;
        github: string;
        linkedin: string;
        instagram: string;
    };
    cvPdf: string;
}

export const portfolioData: PortfolioData = {
    name: "Ibnu Farrel Athaillah Firdaus",
    headline: "Informatics Student · Full-Stack, Security & Robotics",
    role: {
        id: "Informatics Student · Diponegoro University",
        en: "Informatics Student · Diponegoro University"
    },
    bio: {
        id1: "Informatics student at Universitas Diponegoro focused on <strong>software engineering</strong>, <strong>application security</strong>, <strong>machine learning</strong>, and <strong>robotics systems</strong>. Actively builds deployed multi-role web applications (React, TypeScript, Next.js, Supabase, Express/Prisma) while developing autonomous boat systems with the Aterkia ASV research team.",
        id2: "Outside of code, I compete and stay active in organizations — from informatics science to taekwondo.",
        en1: "Informatics student at Universitas Diponegoro focused on <strong>software engineering</strong>, <strong>application security</strong>, <strong>machine learning</strong>, and <strong>robotics systems</strong>. Actively builds deployed multi-role web applications (React, TypeScript, Next.js, Supabase, Express/Prisma) while developing autonomous boat systems with the Aterkia ASV research team.",
        en2: "Outside of code, I compete and stay active in organizations — from informatics science to taekwondo."
    },
    funFacts: [
        "Doing taekwondo since junior high — once coached kyorugi athletes.",
        "Part of the Aterkia ASV boat robot research at Undip Robotics Development Center.",
        "Enjoys tinkering with small web projects over coffee.",
        "Built Convertly because ad-heavy file converters are annoying.",
        "When stuck, open the terminal first. It supposedly helps."
    ],
    stats: [
        { value: "3.88", label: { id: "Cumulative GPA", en: "Cumulative GPA" }, sub: { id: "out of 4.00 scale", en: "out of 4.00 scale" } },
        { value: "5", label: { id: "Active Experience", en: "Active Experience" }, sub: { id: "work & organizations", en: "work & organizations" } },
        { value: "2", label: { id: "Awards", en: "Awards" }, sub: { id: "in informatics", en: "in informatics" } },
        { value: "5", label: { id: "Live Projects", en: "Live Projects" }, sub: { id: "deployed", en: "deployed" } }
    ],
    skills: {
        tech: ["HTML", "CSS", "JavaScript", "Python", "C/C++", "React", "Node.js"],
        interest: [
            { id: "Cyber Security", en: "Cyber Security" },
            { id: "Machine Learning", en: "Machine Learning" },
            { id: "Software Development", en: "Software Development" },
            { id: "Robotics", en: "Robotics" }
        ]
    },
    skillLevels: [
        { name: "HTML & CSS", level: 90, field: 'web' },
        { name: "JavaScript", level: 85, field: 'web' },
        { name: "Python", level: 80, field: 'ml' },
        { name: "C / C++", level: 72, field: 'embedded' },
        { name: "Cyber Security", level: 70, field: 'sec' },
        { name: "Robotics / Embedded", level: 75, field: 'embedded' },
    ],
    projects: [
        {
            id: "aterkia",
            title: "Aterkia Web",
            desc: "Official website for the Aterkia ASV boat robot team (Undip): 3D GLB robot viewer, lazy-loaded Leaflet map, Supabase Auth + Storage, and Cloudflare Turnstile anti-bot protection through an Edge Function.",
            status: "LIVE",
            kind: "TEAM",
            cats: ["live", "systems", "fullstack"],
            tech: ["React 18", "Vite", "Tailwind CSS", "Supabase", "Model Viewer 3D", "Leaflet"],
            features: [
                "3D robot viewer (GLB) and lazy-loaded Leaflet map",
                "Supabase Auth + Storage with Cloudflare Turnstile anti-bot protection via Edge Function",
                "Pure Tailwind rebuild: removed TeamPage.css (10,788 lines)"
            ],
            liveUrl: "https://aterkia.vercel.app/",
            repoUrl: "https://github.com/Farrewl/Aterkia"
        },
        {
            id: "sebungkus",
            title: "Sebungkus",
            desc: "Serverless PWA for booking community free meal portions. Local GPS, Realtime stock sync, HMAC-signed QR coupons that open offline, and strict RLS with stock mutations only through SECURITY DEFINER RPC.",
            status: "LIVE",
            kind: "SOLO",
            cats: ["live", "fullstack"],
            tech: ["React", "Vite", "Supabase", "PLpgSQL", "PWA"],
            features: [
                "Serverless PWA with Realtime stock sync",
                "Local GPS to find the nearest free meal portion",
                "HMAC-signed QR coupons, openable offline",
                "Strict RLS; stock mutations only through SECURITY DEFINER RPC"
            ],
            liveUrl: "https://sebungkus.vercel.app/",
            repoUrl: "https://github.com/Farrewl/Sebungkus"
        },
        {
            id: "ngesport",
            title: "NgeSport",
            desc: "SaaS platform for e-sports tournaments and MSME sponsor partnerships. Multi-stage standings engine (Monte Carlo/enumeration qualification odds), automatic schedule & bracket generator, append-only score audit log, and 57 automated tests.",
            status: "LIVE",
            kind: "TEAM",
            cats: ["live", "fullstack"],
            tech: ["TypeScript", "Next.js", "Prisma"],
            features: [
                "Multi-stage standings engine with Monte Carlo/enumeration qualification odds",
                "Automatic schedule and bracket generator",
                "Append-only score audit log (MatchResultLog)",
                "57 automated tests"
            ],
            liveUrl: "https://lombaesport.vercel.app/",
            repoUrl: "https://github.com/Farrewl/NgeSport"
        },
        {
            id: "seapedia",
            title: "Seapedia",
            desc: "Multi-role marketplace with 4 roles (Buyer, Seller, Driver, Admin): JWT httpOnly cookie auth + bcrypt, Zod validation, Helmet, tiered rate limiting, XSS sanitisation, RBAC + ownership checks, and OpenAPI/Swagger at /api/docs.",
            status: "LIVE",
            kind: "SOLO",
            cats: ["live", "fullstack"],
            tech: ["React 19", "Tailwind v4", "Express", "Prisma", "PostgreSQL"],
            features: [
                "4 roles: Buyer, Seller, Driver, Admin",
                "JWT httpOnly cookie auth + bcrypt, Zod validation, Helmet",
                "Tiered rate limiting, XSS sanitisation, RBAC + ownership checks",
                "OpenAPI/Swagger docs at /api/docs"
            ],
            liveUrl: "https://compfest-soft-eng.vercel.app/",
            repoUrl: "https://github.com/Farrewl/Compfest-SoftEng"
        },
        {
            id: "tasguard",
            title: "TasGuard",
            desc: "One-way real-time bag guard: guard phone inside the bag → AI laptop → monitor phone. Access Code auth with hmac.compare_digest and IP brute-force protection.",
            status: "PROTOTYPE",
            kind: "TEAM",
            cats: ["systems"],
            tech: ["Python", "FastAPI", "Random Forest", "WebSocket", "Cloudflare Tunnel"],
            features: [
                "One-way flow: guard phone (inside bag) → AI laptop → monitor phone",
                "Access Code auth using hmac.compare_digest",
                "IP brute-force protection: 5 failures = 60s block",
                "Localhost-only dashboard"
            ],
            mediaSlot: true,
            repoUrl: "https://github.com/Farrewl/TasGuard"
        },
        {
            id: "amanin",
            title: "Amanin (Cyber Detective Hub)",
            desc: "1930s noir-newspaper themed phishing URL detector using 22 URL features, with an Android APK build guide via Capacitor.js.",
            status: "PROTOTYPE",
            kind: "SOLO",
            cats: ["fullstack", "systems"],
            tech: ["FastAPI", "Random Forest", "React", "Framer Motion", "Capacitor.js"],
            features: [
                "Phishing URL classification with 22 URL features",
                "1930s noir-newspaper themed interface",
                "Android APK build guide via Capacitor.js"
            ],
            note: "Honest note: the current model is trained on a synthetic heuristic dataset (~4,400 URLs) and WHOIS lookup is disabled by default.",
            liveUrl: "",
            repoUrl: "https://github.com/Farrewl/Amanin"
        },
        {
            id: "fotoin",
            title: "Fotoin",
            desc: "P2P multiplayer online photobooth (max 4 people, desktop-only 1920x1080): WebSocket signalling, live video via WebRTC, synchronised 4-shot countdown, and JPG strip generated 100% in the browser.",
            status: "PROTOTYPE",
            kind: "SOLO",
            cats: ["fullstack", "wip"],
            tech: ["Svelte 5", "Bun", "ElysiaJS", "WebRTC", "WebSocket"],
            features: [
                "P2P multiplayer, max 4 people (desktop-only 1920x1080)",
                "WebSocket signalling + live video via WebRTC",
                "Synchronised 4-shot countdown",
                "100% in-browser JPG strip generation"
            ],
            liveUrl: "",
            repoUrl: "https://github.com/Farrewl/Fotoin"
        },
        {
            id: "kicaw",
            title: "KiCaw (PrePulse Dashboard)",
            desc: "Zero-build, offline-ready dashboard prototype (local Schibsted Grotesk font) separating #demo, #ibu, and #bidan views with logistic regression, CUSUM charts, and risk parameter monitoring.",
            status: "PROTOTYPE",
            kind: "TEAM",
            cats: ["systems", "wip"],
            tech: ["HTML", "CSS", "Vanilla JS"],
            features: [
                "Zero-build and offline-ready with local Schibsted Grotesk font",
                "Separate views: #demo, #ibu, #bidan",
                "Logistic regression, CUSUM charts, risk parameter monitoring"
            ],
            mediaSlot: true,
            repoUrl: "https://github.com/Farrewl/KiCaw"
        },
        {
            id: "convertly",
            title: "Convertly",
            desc: "Web-based file conversion & compression utility with no framework (still in early development).",
            status: "WIP",
            kind: "SOLO",
            cats: ["wip"],
            tech: ["HTML", "CSS", "JavaScript"],
            features: [
                "Convert and compress files right in the browser",
                "No framework — pure HTML, CSS, JavaScript",
                "Still in early development"
            ],
            liveUrl: "https://farrewl.github.io/Convertly/",
            repoUrl: "https://github.com/Farrewl/Convertly"
        }
    ],
    timeline: [
        {
            date: { id: "Jun 2022 – Jun 2025", en: "Jun 2022 – Jun 2025" },
            category: "education",
            title: { id: "SMAS Al-Mubarak", en: "SMAS Al-Mubarak" },
            org: { id: "South Tangerang · Science Major", en: "South Tangerang · Science Major" }
        },
        {
            date: { id: "2024", en: "2024" },
            category: "award",
            title: { id: "Bronze Medal in Informatics", en: "Bronze Medal in Informatics" },
            org: { id: "National Science Championship", en: "National Science Championship" }
        },
        {
            date: { id: "Jul 2024 – Present", en: "Jul 2024 – Present" },
            category: "work",
            title: { id: "Kyorugi Athlete Coach", en: "Kyorugi Athlete Coach" },
            org: { id: "Java Eagle Taekwondo Academy · South Tangerang", en: "Java Eagle Taekwondo Academy · South Tangerang" },
            desc: {
                id: "Designed structured training programs and coached athletes to improve technique, strategy, and competitive mindset.",
                en: "Designed structured training programs and coached athletes to improve technique, strategy, and competitive mindset."
            }
        },
        {
            date: { id: "Oct 2024", en: "Oct 2024" },
            category: "committee",
            title: { id: "Equipment Section Member", en: "Equipment Section Member" },
            org: { id: "Albin Leadership Training — OSISMPK Albin", en: "Albin Leadership Training — OSISMPK Albin" },
            desc: {
                id: "Coordinated logistics readiness and equipment condition before and during the event.",
                en: "Coordinated logistics readiness and equipment condition before and during the event."
            }
        },
        {
            date: { id: "2025", en: "2025" },
            category: "award",
            title: { id: "Silver Medal in Informatics", en: "Silver Medal in Informatics" },
            org: { id: "Prestasi Maju Indonesia", en: "Prestasi Maju Indonesia" }
        },
        {
            date: { id: "Feb 2025 – Present", en: "Feb 2025 – Present" },
            category: "organization",
            title: { id: "Electrical Member — Aterkia ASV Program", en: "Electrical Member — Aterkia ASV Program" },
            org: { id: "Undip Robotics Development Center · Semarang", en: "Undip Robotics Development Center · Semarang" },
            desc: {
                id: "Integrated hardware and software for the boat robot, and conducted cross-division research to optimize ASV performance.",
                en: "Integrated hardware and software for the boat robot, and conducted cross-division research to optimize ASV performance."
            }
        },
        {
            date: { id: "Feb 2025 – Present", en: "Feb 2025 – Present" },
            category: "organization",
            title: { id: "Finance & Economy Division Member", en: "Finance & Economy Division Member" },
            org: { id: "UKM Taekwondo Undip · Semarang", en: "UKM Taekwondo Undip · Semarang" },
            desc: {
                id: "Managed the club's cash flow and liaised with sponsors for training and competition needs.",
                en: "Managed the club's cash flow and liaised with sponsors for training and competition needs."
            }
        },
        {
            date: { id: "Aug 2025 – Aug 2029*", en: "Aug 2025 – Aug 2029*" },
            category: "education",
            title: { id: "Universitas Diponegoro", en: "Universitas Diponegoro" },
            org: { id: "Bachelor of Informatics · GPA 3.88/4.00", en: "Bachelor of Informatics · GPA 3.88/4.00" },
            desc: { id: "*Expected graduation.", en: "*Expected graduation." }
        },
        {
            date: { id: "Dec 2025 – Mar 2026", en: "Dec 2025 – Mar 2026" },
            category: "committee",
            title: { id: "Security Division Member", en: "Security Division Member" },
            org: { id: "Keluarga Mahasiswa Banten — KMB Roadshow · South Tangerang", en: "Keluarga Mahasiswa Banten — KMB Roadshow · South Tangerang" },
            desc: {
                id: "Coordinated on-site committee members to keep to the run-of-show, and logged attendance and event evaluations.",
                en: "Coordinated on-site committee members to keep to the run-of-show, and logged attendance and event evaluations."
            }
        }
    ],
    webinars: [
        { id: "LKMM-PD Informatics Undip Program · 2025", en: "LKMM-PD Informatics Undip Program · 2025" },
        { id: "GORe FSM Undip · 2025", en: "GORe FSM Undip · 2025" }
    ],
    contact: {
        email: "ibnufirdaus2030@gmail.com",
        whatsapp: "6281384619711",
        github: "https://github.com/Farrewl",
        linkedin: "https://www.linkedin.com/in/ibnufarrel",
        instagram: "https://www.instagram.com/ibnufaths"
    },
    cvPdf: "/assets/CV-Ibnu-Farrel-Athaillah-Firdaus.pdf"
};
