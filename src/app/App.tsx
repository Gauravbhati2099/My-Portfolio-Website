import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import {
  Github,
  Linkedin,
  FileText,
  Menu,
  X,
  Mail,
  Check,
  ChevronDown,
  ChevronRight,
  Database,
  Cpu,
  Globe,
  Layers,
  Zap,
  ArrowUpRight,
  MapPin,
  Play,
  Pause,
  Coins,
  Gem,
  Home,
  Volume2,
  VolumeX,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Architecture", href: "#architecture" },
  { label: "Playground", href: "#mini-game" },
  { label: "Contact", href: "#contact" },
];

const SUNNY_WORLDS = [
  { name: "Sunny Coast", range: "0–449", detail: "Start on the coast and get your jump timing down.", skyTop: "#62c9e8", skyBottom: "#f8d5a0", sun: "#fff1b1", farHill: "#75b5ac", nearHill: "#477f68", grass: "#8bc85a", soilTop: "#986044", soilBottom: "#483849", start: 0, end: 450 },
  { name: "Canopy Village", range: "450–949", detail: "The forest route begins at 450 points, with greener ground and village scenery.", skyTop: "#619b91", skyBottom: "#e2d99c", sun: "#f8e9a1", farHill: "#789c75", nearHill: "#42694f", grass: "#86b94f", soilTop: "#78513b", soilBottom: "#393744", start: 450, end: 950 },
  { name: "Golden Grove", range: "950+", detail: "Reach 950 points to enter the final sunset world. Keep running for your best score.", skyTop: "#d97870", skyBottom: "#f5bd7f", sun: "#ffe0a0", farHill: "#aa6974", nearHill: "#704658", grass: "#b59a50", soilTop: "#815044", soilBottom: "#392f3f", start: 950, end: null },
];

const getWorldIndex = (score: number) => Math.max(0, SUNNY_WORLDS.findIndex((world) => world.end === null || score < world.end));

const SUNNY_CHARACTERS = [
  { id: "foxy", name: "Foxy", detail: "Quick-footed fox", run: "/game/sunnyland/Characters/Foxy/run/spritesheet.png", jump: "/game/sunnyland/Characters/Foxy/jump/spritesheet.png", frameWidth: 33, frameHeight: 32, runFrames: 6, jumpFrames: 2 },
  { id: "frog", name: "Frog", detail: "Bouncy explorer", run: "/game/sunnyland/Characters/frog/Spritesheets/frog-idle.png", jump: "/game/sunnyland/Characters/frog/Spritesheets/frog-jump.png", frameWidth: 35, frameHeight: 32, runFrames: 4, jumpFrames: 3 },
  { id: "opossum", name: "Opossum", detail: "Curious trail scout", run: "/game/sunnyland/Characters/Opossum/spritesheet.png", jump: "/game/sunnyland/Characters/Opossum/spritesheet.png", frameWidth: 36, frameHeight: 28, runFrames: 6, jumpFrames: 6 },
];

const SKILL_GROUPS = [
  { label: "Programming & backend", items: ["Python", "C++", "SQL", "FastAPI", "REST APIs"] },
  { label: "AI & LLM systems", items: ["RAG", "LangChain", "LangGraph", "Embeddings", "NLP"] },
  { label: "Data & infrastructure", items: ["MongoDB", "PostgreSQL", "Redis", "Docker", "Git"] },
  { label: "Linux & systems", items: ["Linux CLI", "Bash & shell scripting", "Processes & services", "File permissions"] },
  { label: "Enterprise automation", items: ["Power Automate", "SharePoint", "Microsoft Graph API", "SAP integrations"] },
];

const CONTACT_PROJECT_TYPES = [
  { value: "ai", label: "AI & LLM systems", detail: "RAG, agents, or AI workflows", icon: Cpu },
  { value: "backend", label: "Backend & APIs", detail: "Services, data, and integrations", icon: Database },
  { value: "automation", label: "Workflow automation", detail: "Connected tools and processes", icon: Zap },
  { value: "other", label: "Something else", detail: "A question or idea to explore", icon: Globe },
];

const CONTACT_TIMELINES = [
  { value: "soon", label: "As soon as practical", detail: "I have a project ready to discuss." },
  { value: "1-3-months", label: "Within the next few months", detail: "I am planning ahead." },
  { value: "exploring", label: "Just exploring", detail: "No fixed timeline yet." },
];

const HERO_SLIDES = [
  {
    label: "AI SYSTEMS",
    title: "Give useful AI a reliable memory.",
    detail: "LangGraph workflows connect context, document retrieval, and asynchronous memory services.",
    flow: ["Request", "LangGraph", "Memory", "Useful answer"],
    projectId: "customer-support",
  },
  {
    label: "DATA WORKFLOWS",
    title: "Make complex data easier to ask.",
    detail: "Translate natural-language questions into schema-aware, validated MongoDB queries.",
    flow: ["Question", "Discover schema", "Validate", "Results"],
    projectId: "nl-mongo",
  },
  {
    label: "AUTOMATION",
    title: "Let repeatable work run itself.",
    detail: "Connect business apps and processes with practical Power Platform automation.",
    flow: ["Power Apps", "Power Automate", "SharePoint", "SAP workflows"],
    projectId: "enterprise-automation",
  },
];

const EXPERIENCE = [
  {
    id: "tempsens",
    company: "Tempsens Instruments",
    role: "IT Intern",
    period: "Jul 2026 – Nov 2026",
    type: "Internship · scheduled end date",
    bullets: [
      "Developing and enhancing enterprise applications using Microsoft Power Platform.",
      "Creating Power Apps, Power Automate workflows, and internal business solutions.",
      "Testing and improving Gate Management, SRM, SCM, and related business applications.",
      "Documenting enterprise processes and coordinating requirements with business stakeholders and vendors."
    ],
    tech: [
      "Power Apps",
      "Power Automate",
      "Microsoft 365",
      "SharePoint",
      "SAP",
      "SQL"
    ],
    highlight: "Enterprise application development & process automation"
  },
  {
    id: "onepws",
    company: "ONEPWS",
    role: "AI Engineer Intern",
    period: "Jun 2026 – Jul 2026",
    type: "Internship",
    bullets: [
      "Architected an AI-powered customer support platform with conversational AI, long-term memory, and document workflows.",
      "Built modular LangGraph pipelines with asynchronous background workers for memory extraction and auditing.",
      "Designed a schema-aware natural language MongoDB query engine with runtime schema discovery.",
      "Reduced query planning from approximately 30 seconds to under 5 seconds and memory retrieval from approximately 2.3 seconds to under 100 milliseconds using Redis caching."
    ],
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "MongoDB",
      "Redis",
      "OpenTelemetry"
    ],
    highlight: "AI workflow architecture & memory systems"
  },
  {
    id: "tech-adaptive",
    company: "Tech Adaptive",
    role: "AI Research Intern",
    period: "Dec 2025 – Feb 2026",
    type: "Internship",
    bullets: [
      "Designed evaluation workflows for LLM and machine learning systems.",
      "Performed structured experimentation, edge-case testing, and failure-mode analysis.",
      "Documented model behavior and research findings to support AI development."
    ],
    tech: [
      "FastAPI",
      "LangGraph",
      "MongoDB",
      "Redis",
      "OpenAI"
    ],
    highlight: "LLM evaluation & experimentation"
  }
];

const PROJECTS = [
  {
    id: "customer-support",
    title: "Intelligent Customer Support Platform",
    tagline: "Workflow-driven AI assistant with long-term memory",
    githubUrl: "https://github.com/Gauravbhati2099/Autonomous-Business-Assistant",
    flow: ["Support request", "FastAPI", "LangGraph", "MongoDB · Redis"],

    description:
      "An AI-powered customer support platform combining conversational AI, workflow orchestration, persistent memory, document processing, and natural-language data access. Built with a modular LangGraph architecture to support scalable business workflows.",

    problem:
      "Businesses often rely on disconnected tools for customer support, document retrieval, and internal knowledge, making it difficult to provide contextual and efficient assistance.",

    solution:
      "Designed a modular LangGraph workflow coordinating planning, authorization, memory retrieval, document processing, and specialized business workflows through reusable AI components.",

    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "MongoDB",
      "Redis",
      "OpenTelemetry",
    ],

    metrics: [
      "5+ business workflows",
      "6+ asynchronous worker services",
      "8-stage memory lifecycle",
    ],

    category: "AI Systems",
  },

  {
    id: "image-gen",
    title: "AI Image Generation Platform",
    tagline: "Collaborative multi-user AI image generation",

    description:
      "A collaborative image generation platform supporting authenticated users, prompt history, persistent image storage, and asynchronous image generation using Stable Diffusion models.",

    problem:
      "AI image generation tools often lack user management, persistent history, and collaborative workflows needed for small teams and organizations.",

    solution:
      "Developed a FastAPI backend integrating Stable Diffusion through Hugging Face Diffusers with authentication, persistent storage, prompt management, and asynchronous image generation.",

    tech: [
      "Python",
      "FastAPI",
      "Diffusers",
      "Stable Diffusion",
      "REST APIs",
    ],

    metrics: [
      "Authenticated users",
      "Persistent image history",
      "Asynchronous generation",
    ],

    category: "AI Applications",
  },

  {
    id: "rag-assistant",
    title: "RAG Policy Assistant",
    tagline: "Local Retrieval-Augmented Generation with source attribution",

    description:
      "A fully local Retrieval-Augmented Generation system supporting semantic search across multiple document formats with citation-backed responses and OCR support.",

    problem:
      "Traditional keyword search struggles to retrieve relevant information from large collections of policy and technical documents.",

    solution:
      "Implemented a semantic retrieval pipeline combining document parsing, embeddings, vector search, and citation-aware response generation using local language models.",

    tech: [
      "Python",
      "FastAPI",
      "LangChain",
      "FAISS",
      "Ollama",
      "OCR",
    ],

    metrics: [
      "4 supported document formats",
      "Semantic vector search",
      "Citation-backed responses",
    ],

    category: "Retrieval-Augmented Generation",
  },

  {
    id: "nl-mongo",
    title: "Natural Language MongoDB Query Engine",
    tagline: "Natural language to MongoDB query translation",
    githubUrl: "https://github.com/Gauravbhati2099/Mongo_DB_query_engine",
    flow: ["User request", "Schema discovery", "Query validation", "MongoDB"],

    description:
      "A schema-aware AI query engine that converts natural-language requests into MongoDB aggregation pipelines with runtime schema discovery and query validation.",

    problem:
      "Business users need database insights without learning MongoDB query syntax or aggregation pipelines.",

    solution:
      "Built a schema-aware planning pipeline that discovers database structure at runtime, generates validated MongoDB queries, and formats results into human-readable responses.",

    tech: [
      "Python",
      "FastAPI",
      "MongoDB",
      "LangChain",
      "LLMs",
    ],

    metrics: [
      "Runtime schema discovery",
      "Natural-language querying",
      "Query validation before execution",
    ],

    category: "Developer Tools",
  },

  {
    id: "playlistai",
    title: "PlaylistAI",
    tagline: "Convert natural language into Spotify playlists",

    description:
      "An AI-assisted playlist generation tool that interprets natural-language prompts, discovers relevant music, and automatically creates Spotify playlists using authenticated user accounts.",

    problem:
      "Music streaming platforms struggle to understand detailed natural-language descriptions of listening preferences and moods.",

    solution:
      "Combined natural-language understanding with Spotify APIs to translate user intent into curated playlists while managing authentication and playlist creation automatically.",

    tech: [
      "Python",
      "Flask",
      "Spotify API",
      "YouTube Data API",
      "Ollama",
      "OAuth 2.0",
    ],

    metrics: [
      "Cross-platform playlist generation",
      "Natural-language prompt understanding",
      "OAuth-secured user authentication",
    ],

    category: "Consumer AI",
  },

  {
    id: "ai-evaluation",
    title: "LLM Evaluation & Experimentation",
    tagline: "Structured evaluation of model quality and failure modes",
    description:
      "Research internship work creating repeatable workflows to examine LLM and machine-learning behavior, test edge cases, and record findings for engineering decisions.",
    problem:
      "Model demos can hide inconsistencies and failure cases that matter when AI features are used in real workflows.",
    solution:
      "Designed structured experiments and evaluation workflows, then documented observed behavior and failure modes to guide development.",
    tech: ["Python", "FastAPI", "LangGraph", "MongoDB", "Redis", "OpenAI"],
    metrics: ["Repeatable experiments", "Edge-case evaluation", "Failure-mode notes"],
    category: "AI Research",
  },

  {
    id: "enterprise-automation",
    title: "Enterprise Process Automation",
    tagline: "Internal business applications and connected workflows",
    flow: ["Power Apps", "Power Automate", "SharePoint", "SAP workflows"],
    description:
      "Current internship work building and improving enterprise applications with Microsoft Power Platform, supporting Gate Management, SRM, SCM, and related processes.",
    problem:
      "Business teams need clear, dependable internal tools that fit their real processes and are easy to support.",
    solution:
      "Create Power Apps and Power Automate workflows, test and debug application changes, document user processes, and coordinate requirements with stakeholders and vendors.",
    tech: ["Power Apps", "Power Automate", "Microsoft 365", "SharePoint", "SAP", "SQL"],
    metrics: ["Internal business apps", "Workflow automation", "User documentation"],
    category: "Enterprise Software",
  },
];

const FEATURED_PROJECT_IDS = ["enterprise-automation", "customer-support", "nl-mongo"];

const ARCH_FLOW = [
  { label: "Client / UI", sublabel: "Support request · dashboard", icon: Globe, layer: "Input" },
  { label: "API / orchestration", sublabel: "FastAPI · LangGraph", icon: Layers, layer: "Workflow", featured: true },
  { label: "AI services", sublabel: "Planning · retrieval · LLM", icon: Cpu, layer: "Reasoning", featured: true },
  { label: "Data services", sublabel: "MongoDB · Redis · logs", icon: Database, layer: "Persistence" },
];

const ARCH_STATS = [
{
label:"Business Workflows",
value:"5+"
},
{
label:"Async Workers",
value:"6+"
},
{
label:"Memory Lifecycle",
value:"8 stages"
}
];
// ─── Utilities ───────────────────────────────────────────────────────────────

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 1, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="section-label text-base sm:text-lg font-mono text-amber-200/90 mb-6 tracking-widest uppercase"
      style={{ fontFamily: "JetBrains Mono, monospace" }}
    >
      {children}
      <span aria-hidden="true" className="section-label-spark">✦</span>
    </p>
  );
}

// ─── Network Canvas (Hero BG) ─────────────────────────────────────────────────

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <circle cx="29" cy="32" r="25" fill="#2f63d8" />
      <path d="M29 32 56 16v32L29 32Z" fill="var(--background, #e1e5ea)" />
      <rect x="35" y="17" width="5" height="5" fill="#17243b" />
      <rect x="57" y="28" width="4" height="4" fill="#15988f" />
    </svg>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function SiteTooltipLayer() {
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number; below: boolean; described: boolean } | null>(null);
  useEffect(() => {
    const selector = 'a[href],button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[role="button"],[data-tooltip]';
    const previousDescriptions = new WeakMap<HTMLElement, string | null>();
    let activeTarget: HTMLElement | null = null;
    let pendingTarget: HTMLElement | null = null;
    let pendingDescribed = false;
    let pendingPointer = false;
    let pendingFocus = false;
    let showTimer: number | null = null;

    const cancelPending = () => {
      if (showTimer !== null) window.clearTimeout(showTimer);
      showTimer = null;
      pendingTarget = null;
      pendingDescribed = false;
      pendingPointer = false;
      pendingFocus = false;
    };

    const restoreDescription = (target: HTMLElement) => {
      if (!previousDescriptions.has(target)) return;
      const previous = previousDescriptions.get(target);
      if (previous) target.setAttribute("aria-describedby", previous);
      else target.removeAttribute("aria-describedby");
      previousDescriptions.delete(target);
    };

    const hide = () => {
      cancelPending();
      if (activeTarget) restoreDescription(activeTarget);
      activeTarget = null;
      setTooltip(null);
    };

    const show = (target: HTMLElement, described: boolean) => {
      const label = target.dataset.tooltip || target.getAttribute("aria-label") || target.getAttribute("title") ||
        (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement
          ? target.labels?.[0]?.textContent
          : target.innerText);
      const text = label?.replace(/\s+/g, " ").trim().slice(0, 110);
      if (!text) return hide();

      if (activeTarget && activeTarget !== target) restoreDescription(activeTarget);
      activeTarget = target;
      const rect = target.getBoundingClientRect();
      const below = rect.top < 58;
      const id = "site-accessible-tooltip";
      if (described) {
        if (!previousDescriptions.has(target)) previousDescriptions.set(target, target.getAttribute("aria-describedby"));
        const previous = previousDescriptions.get(target)?.split(/\s+/).filter(Boolean) ?? [];
        if (!previous.includes(id)) target.setAttribute("aria-describedby", [...previous, id].join(" "));
      } else {
        restoreDescription(target);
      }
      setTooltip({ text, x: Math.min(window.innerWidth - 150, Math.max(150, rect.left + rect.width / 2)), y: below ? rect.bottom + 8 : rect.top - 8, below, described });
    };

    const scheduleShow = (target: HTMLElement, described: boolean, source: "pointer" | "focus") => {
      if (activeTarget === target) {
        show(target, described);
        return;
      }
      if (pendingTarget !== target) {
        hide();
        pendingTarget = target;
        pendingDescribed = described;
      }
      if (source === "pointer") pendingPointer = true;
      else pendingFocus = true;
      pendingDescribed ||= described;
      if (showTimer !== null) return;
      showTimer = window.setTimeout(() => {
        if (pendingTarget !== target) return;
        const shouldDescribe = pendingDescribed;
        cancelPending();
        show(target, shouldDescribe);
      }, 5000);
    };

    const findTarget = (target: EventTarget | null) => target instanceof Element ? target.closest<HTMLElement>(selector) : null;
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = findTarget(event.target);
      if (target) scheduleShow(target, document.activeElement === target && target.hasAttribute("data-tooltip"), "pointer");
    };
    const onPointerOut = (event: PointerEvent) => {
      const target = findTarget(event.target);
      const next = findTarget(event.relatedTarget);
      if (!target || next === target) return;
      if (target === pendingTarget) {
        pendingPointer = false;
        if (!pendingFocus) cancelPending();
      }
      if (target === activeTarget && document.activeElement !== target) hide();
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = findTarget(event.target);
      if (target) scheduleShow(target, target.hasAttribute("data-tooltip"), "focus");
    };
    const onFocusOut = (event: FocusEvent) => {
      const target = findTarget(event.target);
      const next = findTarget(event.relatedTarget);
      if (!target || next === target) return;
      if (target === pendingTarget) {
        pendingFocus = false;
        if (!pendingPointer) cancelPending();
      }
      if (target === activeTarget) hide();
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      if (activeTarget) restoreDescription(activeTarget);
    };
  }, []);

  if (!tooltip) return null;
  return <div id="site-accessible-tooltip" role="tooltip" aria-hidden={!tooltip.described} className={`site-tooltip ${tooltip.below ? "site-tooltip-below" : ""}`} style={{ left: tooltip.x, top: tooltip.y }}>{tooltip.text}</div>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      className={`site-header fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/[0.05] backdrop-blur-xl bg-background/75"
          : ""
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-7xl mx-auto px-6 h-16 sm:h-[68px] flex items-center justify-between">
        <a
          href="#"
          data-tooltip="Gaurav Bhati — return to the top of the page."
          className="text-base sm:text-lg font-semibold tracking-tight text-foreground/90 hover:text-foreground transition-colors"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          <span className="flex items-center gap-2"><BrandMark className="size-8 text-foreground" /><span>Gaurav Bhati</span></span>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-base lg:text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden lg:inline-flex min-h-11 items-center gap-1.5 text-base lg:text-lg px-5 py-2 rounded-full border border-white/10 text-foreground/80 hover:border-white/20 hover:text-foreground transition-all"
        >
          Get in touch
        </a>

        <button
          ref={menuButtonRef}
          onClick={() => setOpen((value) => !value)}
          className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          data-tooltip={open ? "Close the site navigation." : "Open the site navigation."}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`mobile-navigation lg:hidden ${
          open ? "mobile-navigation-open border-b border-white/[0.05]" : "mobile-navigation-closed"
        } bg-background/95 backdrop-blur-xl`}
      >
        <ul className="px-6 py-5 flex flex-col gap-3">
          {NAV_ITEMS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="inline-flex min-h-11 items-center text-base sm:text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [heroSlideshowPaused, setHeroSlideshowPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const heroSlide = HERO_SLIDES[heroSlideIndex];
  useEffect(() => {
    if (heroSlideshowPaused) return;
    const timer = window.setInterval(() => {
      setHeroSlideIndex((index) => (index + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [heroSlideshowPaused]);

  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-center overflow-hidden">
      <div aria-hidden="true" className="hero-art absolute inset-0 pointer-events-none" />
      <div className="hero-layout relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-28 pb-16 lg:pt-16 lg:pb-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)]">
        <div className="relative z-10 min-w-0">
        <motion.h1
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="hero-name max-w-[760px] text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight leading-[1.08] mb-7 pb-1 text-transparent bg-clip-text"
          style={{ fontFamily: "Onest, sans-serif" }}
        >
          Build with purpose. Automate the rest.
        </motion.h1>

        <motion.p
          initial={{ opacity: 1, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="text-base sm:text-lg font-medium text-muted-foreground mb-2"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          AI & Backend Engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 1, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="max-w-md text-muted-foreground leading-relaxed mb-10 text-base"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          I work across LLM applications, backend APIs, data pipelines and
          enterprise workflow automation to turn complex processes into useful
          software.
        </motion.p>

        <div
          className="hero-spotlight"
          aria-label="Featured project workflow"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={heroSlide.projectId}
              layoutId="hero-spotlight-content"
              className="hero-spotlight-copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                layout: prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 30 },
                opacity: { duration: prefersReducedMotion ? 0 : 0.22 },
              }}
            >
              <div className="hero-spotlight-heading">
                <span className="hero-spotlight-label">{heroSlide.label}</span>
                <span className="hero-spotlight-count">{String(heroSlideIndex + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}</span>
              </div>
              <h2 className="hero-spotlight-title">{heroSlide.title}</h2>
              <p className="hero-spotlight-detail">{heroSlide.detail}</p>
              <div className="hero-spotlight-flow" aria-label={`${heroSlide.label} workflow`}>
                {heroSlide.flow.map((step, index) => (
                  <span key={step}>{step}{index < heroSlide.flow.length - 1 && <ChevronRight size={12} aria-hidden="true" />}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="hero-spotlight-controls">
            <a href="#projects" className="hero-spotlight-link">Explore the workflow <ArrowUpRight size={14} aria-hidden="true" /></a>
            <div className="hero-spotlight-navigation">
              <button type="button" className="hero-slide-toggle" onClick={() => setHeroSlideshowPaused((value) => !value)} aria-label={heroSlideshowPaused ? "Resume hero slideshow" : "Pause hero slideshow"} aria-pressed={heroSlideshowPaused}>
                {heroSlideshowPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <div className="hero-spotlight-dots" role="group" aria-label="Choose featured workflow">
                {HERO_SLIDES.map((slide, index) => (
                  <button key={slide.projectId} type="button" aria-label={`Show ${slide.label.toLowerCase()} spotlight`} aria-pressed={heroSlideIndex === index} onClick={() => setHeroSlideIndex(index)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="button-primary inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          >
            View projects
            <ChevronRight size={18} />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Gaurav Bhati's resume PDF in a new tab"
            className="resume-cta inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition-all"
          >
            <span className="resume-cta-icon"><FileText size={18} /></span>
            <span className="grid text-left"><span>Resume</span><small>VIEW PDF</small></span>
          </a>
          <a
            href="https://github.com/gauravbhati2099"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-secondary-link inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-all"
          >
            <Github size={18} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/gauravbhati2099"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-secondary-link inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-all"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
        </motion.div>

        </div>
        <aside className="hero-system-card relative z-10" aria-label="AI system workflow overview">
          <div className="hero-system-card-header">
            <span className="hero-system-kicker"><span aria-hidden="true" /> SYSTEMS IN PRACTICE</span>
            <span className="hero-system-index">01 — 04</span>
          </div>
          <h2>From request<br />to reliable answer.</h2>
          <p className="hero-system-intro">A practical stack for AI that can retrieve, reason, and respond.</p>
          <ol className="hero-system-flow">
            <li><span className="hero-system-step">01</span><span><strong>Understand</strong><small>FastAPI · validated input</small></span><Layers size={17} aria-hidden="true" /></li>
            <li><span className="hero-system-step">02</span><span><strong>Orchestrate</strong><small>LangGraph · tool routing</small></span><Cpu size={17} aria-hidden="true" /></li>
            <li><span className="hero-system-step">03</span><span><strong>Retrieve context</strong><small>MongoDB · Redis memory</small></span><Database size={17} aria-hidden="true" /></li>
            <li><span className="hero-system-step">04</span><span><strong>Deliver</strong><small>Traceable, useful output</small></span><Zap size={17} aria-hidden="true" /></li>
          </ol>
          <div className="hero-system-metric">
            <span className="hero-system-metric-value">&lt;100<span>ms</span></span>
            <span className="hero-system-metric-copy"><strong>Memory retrieval</strong><small>Redis-cached project result</small></span>
            <span className="hero-system-metric-indicator" aria-hidden="true" />
          </div>
          <div className="hero-system-card-footer"><span>BUILT FOR REAL WORKFLOWS</span><span>AI / BACKEND / DATA</span></div>
        </aside>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-10 border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionLabel>Skills</SectionLabel>
          <h2
            className="section-heading text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ fontFamily: "Onest, sans-serif" }}
          >
            A practical AI and backend toolkit.
          </h2>
          <p className="max-w-2xl text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "DM Sans, sans-serif" }}>
            Tools I use across AI applications, APIs, data systems, and enterprise workflows.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="skill-group border-t border-white/[0.1] pt-4">
                <h3 className="mb-3 text-sm font-bold text-foreground">{group.label}</h3>
                <ul className="flex flex-wrap gap-x-3 gap-y-2" aria-label={group.label}>
                  {group.items.map((tech) => (
                    <li key={tech} className="skill-item" style={{ fontFamily: "JetBrains Mono, monospace" }}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="skill-signals" aria-label="Engineering specialties">
            <article>
              <span className="skill-signal-index">01 · AI SYSTEMS</span>
              <h3>Useful AI, not just prompts.</h3>
              <p>RAG, LangGraph orchestration, evaluation, and retrieval shaped around real workflows.</p>
            </article>
            <article>
              <span className="skill-signal-index">02 · LINUX & SYSTEMS</span>
              <h3>Comfortable in the terminal.</h3>
              <p>Linux CLI, shell scripting, process and service workflows, and practical system tooling.</p>
            </article>
            <article>
              <span className="skill-signal-index">03 · AUTOMATION</span>
              <h3>Make repeatable work flow.</h3>
              <p>Connect apps, APIs, data, and human checkpoints into maintainable automation pipelines.</p>
            </article>
          </div>
          <a className="skill-game-nudge" href="#mini-game">
            <span><strong>Need a quick reset?</strong> Take a bonus-level run.</span>
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Experience ──────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-10 border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionLabel>Experience</SectionLabel>
          <h2
            className="section-heading text-4xl sm:text-[42px] lg:text-5xl font-bold tracking-tight mb-8"
            style={{ fontFamily: "Onest, sans-serif" }}
          >
            Where I've built.
          </h2>
        </FadeIn>

        <div className="space-y-4">
          {EXPERIENCE.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.06}>
              <article className="experience-entry grid gap-5 border-t border-white/[0.1] py-6 lg:py-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
                <div>
                  <h3 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Onest, sans-serif" }}>{exp.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{exp.company}</p>
                  <p className="mt-2 text-xs text-muted-foreground/75" style={{ fontFamily: "JetBrains Mono, monospace" }}>{exp.period}</p>
                  <p className="mt-1 text-xs text-muted-foreground/60">{exp.type}</p>
                </div>
                <div>
                  <ul className="space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-2 size-1.5 rounded-full bg-emerald-300/80 shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
                    {exp.tech.map((technology) => <span key={technology} className="text-xs text-white/65" style={{ fontFamily: "JetBrains Mono, monospace" }}>{technology}</span>)}
                  </div>
                  <p className="mt-3 text-xs text-emerald-300" style={{ fontFamily: "JetBrains Mono, monospace" }}>{exp.highlight}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Projects ────────────────────────────────────────────────────────────────

function ProjectSlideshow({ projects }: { projects: Array<(typeof PROJECTS)[number]> }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const project = projects[activeIndex];
  const flow = project.flow ?? [];

  useEffect(() => {
    if (paused || projects.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [paused, projects.length]);

  const moveSlide = (direction: number) => {
    setActiveIndex((index) => (index + direction + projects.length) % projects.length);
  };

  return (
    <div
      className="project-slideshow"
    >
      <div className="project-slideshow-toolbar">
        <span className="project-slideshow-kicker">PROJECT SPOTLIGHT · {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <div className="project-slideshow-actions">
          <button type="button" className="project-slide-control" onClick={() => moveSlide(-1)} aria-label="Show previous project"><ChevronRight className="rotate-180" size={18} /></button>
          <button type="button" className="project-slide-control" onClick={() => moveSlide(1)} aria-label="Show next project"><ChevronRight size={18} /></button>
          <button type="button" className="project-slide-control project-slide-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Resume project slideshow" : "Pause project slideshow"} aria-pressed={paused}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.article
          key={project.id}
          layoutId="project-showcase"
          className="project-showcase"
          aria-roledescription="slide"
          aria-label={`${project.title}, project ${activeIndex + 1} of ${projects.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            layout: prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 },
            opacity: { duration: prefersReducedMotion ? 0 : 0.22 },
          }}
        >
          <motion.div layoutId="project-showcase-art" className={`project-case-art project-case-art-${project.id}`} aria-hidden="true" />
          <div className="project-showcase-content">
            <div className="project-case-meta"><span>{project.category}</span></div>
            <h3 className="project-case-title" style={{ fontFamily: "Onest, sans-serif" }}>{project.title}</h3>
            <p className="project-case-tagline">{project.tagline}</p>
            <p className="project-case-description">{project.description}</p>
            <div className="project-showcase-pipeline">
              <span className="project-pipeline-label">WORKFLOW PIPELINE</span>
              <div className="project-flow" aria-label={`${project.title} implementation pipeline`}>
                {flow.map((step, index) => (
                  <span key={step} className="project-flow-step">
                    {step}
                    {index < flow.length - 1 && <ChevronRight size={13} aria-hidden="true" />}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-showcase-details">
              <div>
                <h4>Implementation</h4>
                <p>{project.solution}</p>
              </div>
              <div>
                <h4>Build notes</h4>
                <ul>{project.metrics.map((note) => <li key={note}>{note}</li>)}</ul>
              </div>
            </div>
            <div className="project-showcase-footer">
              <ul className="project-case-tech" aria-label={`${project.title} technologies`}>
                {project.tech.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-case-link"><Github size={16} aria-hidden="true" /> View repository <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
      <div className="project-slideshow-pagination" role="group" aria-label="Choose a featured project">
        {projects.map((item, index) => (
          <button key={item.id} type="button" aria-label={`Show project ${index + 1}: ${item.title}`} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} />
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const featuredProjects = FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((project) => project.id === id)!).filter(Boolean);
  const additionalProjects = PROJECTS.filter((project) => !FEATURED_PROJECT_IDS.includes(project.id));

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-10 border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionLabel>Projects</SectionLabel>
          <h2
            className="section-heading text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ fontFamily: "Onest, sans-serif" }}
          >
            Selected work, built to solve real problems.
          </h2>
          <p className="max-w-2xl text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "DM Sans, sans-serif" }}>
            AI applications, data tools, and workflow automation, with the systems behind each one in view.
          </p>
          <a href="https://github.com/gauravbhati2099" target="_blank" rel="noopener noreferrer" className="project-profile-link">
            <Github size={16} aria-hidden="true" /> Browse project repositories <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </FadeIn>

        <FadeIn delay={0.06}>
          <ProjectSlideshow projects={featuredProjects} />
        </FadeIn>

        <div className="mt-14 lg:mt-8">
          <h3 className="mb-5 text-xl font-bold text-foreground" style={{ fontFamily: "Onest, sans-serif" }}>More projects</h3>
          <div className="more-projects-grid grid gap-3 sm:grid-cols-2">
            {additionalProjects.map((project) => (
              <article key={project.id} className="project-brief">
                <p className="project-brief-category">{project.category}</p>
                <h4 style={{ fontFamily: "Onest, sans-serif" }}>{project.title}</h4>
                <p>{project.tagline}</p>
                <p className="project-brief-description">{project.description}</p>
                <ul className="project-case-tech" aria-label={`${project.title} technologies`}>
                  {project.tech.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Architecture ────────────────────────────────────────────────────────────

function ArchNode({
  label,
  sublabel,
  icon: Icon,
  featured = false,
}: {
  label: string;
  sublabel: string;
  icon: React.ElementType;
  featured?: boolean;
}) {
  return (
    <div
      className={`architecture-node ${featured ? "architecture-node-featured" : ""}`}
    >
      <Icon size={18} aria-hidden="true" />
      <div className="architecture-node-label" style={{ fontFamily: "Onest, sans-serif" }}>
        {label}
      </div>
      <div className="architecture-node-sublabel" style={{ fontFamily: "JetBrains Mono, monospace" }}>
        {sublabel}
      </div>
    </div>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="relative py-20 sm:py-24 lg:py-10 border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionLabel>Architecture</SectionLabel>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-7">
            <h2
              className="section-heading text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ fontFamily: "Onest, sans-serif" }}
            >
              How the system connects.
            </h2>
            <p
              className="text-sm text-muted-foreground max-w-xs"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              A project-specific view of how a support request is routed, answered, and retained.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="architecture-panel">
            <ol className="architecture-flow" aria-label="Intelligent Customer Support Platform request flow">
              {ARCH_FLOW.map((node, index) => (
                <li key={node.label} className="architecture-stage">
                  <span className="architecture-step" aria-hidden="true">0{index + 1}</span>
                  <span className="architecture-layer">{node.layer}</span>
                  <ArchNode label={node.label} sublabel={node.sublabel} icon={node.icon} featured={node.featured} />
                </li>
              ))}
            </ol>
            <div className="architecture-note">
              <span className="size-2 rounded-full bg-green-300" />
              OpenTelemetry supports tracing across the workflow.
            </div>
            <div className="architecture-scope">
              <p>Reported project scope</p>
              <div>
                {ARCH_STATS.map((stat) => <span key={stat.label}><strong>{stat.value}</strong>{stat.label}</span>)}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

type FormStatus = "idle" | "ready";

function MiniDinoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem("gaurav-dino-best") || 0); }
    catch { return 0; }
  });
  const [coins, setCoins] = useState(0);
  const [gems, setGems] = useState(0);
  const [liveScore, setLiveScore] = useState(0);
  const [worldIndex, setWorldIndex] = useState(0);
  const [characterId, setCharacterId] = useState(() => {
    try {
      const saved = localStorage.getItem("gaurav-runner-character");
      return SUNNY_CHARACTERS.some((character) => character.id === saved) ? saved! : "foxy";
    } catch { return "foxy"; }
  });
  const characterRef = useRef(characterId);
  useEffect(() => { characterRef.current = characterId; }, [characterId]);
  const selectCharacter = (id: string) => {
    setCharacterId(id);
    characterRef.current = id;
    try { localStorage.setItem("gaurav-runner-character", id); } catch { /* Character choice is optional to save. */ }
  };
  const [bestCoins, setBestCoins] = useState(() => {
    try { return Number(localStorage.getItem("gaurav-dino-best-coins") || 0); }
    catch { return 0; }
  });
  const [bestGems, setBestGems] = useState(() => {
    try { return Number(localStorage.getItem("gaurav-dino-best-gems") || 0); }
    catch { return 0; }
  });
  useEffect(() => { try { localStorage.removeItem("gaurav-runner-coins"); } catch { /* Legacy total coin count is no longer used. */ } }, []);
  const [muted, setMuted] = useState(true);
  const mutedRef = useRef(muted);
  const [runId, setRunId] = useState(0);
  const state = useRef({ active: false, over: false, initialized: false, y: 0, vy: 0, jumps: 0, x: 0, speed: 190, score: 0, coins: 0, gems: 0, world: 0, worldFrom: 0, worldBlend: 1, worldNoticeAt: 0, last: 0, next: 0, phase: 0, pattern: 0, cloud: 0, hit: false, hitDuration: 0, obstacles: [] as Array<{ x: number; kind: number; width: number; height: number }>, pickups: [] as Array<{ x: number; y: number; taken: boolean; type: "coin" | "gem" }>, clouds: [] as Array<{ x: number; y: number }>, trees: [] as Array<{ x: number; size: number; kind: number }>, houses: [] as Array<{ x: number; size: number; kind: number }>, plants: [] as Array<{ x: number; size: number; kind: number }> });
  const sound = useRef<AudioContext | null>(null);
  const music = useRef<HTMLAudioElement | null>(null);

  useEffect(() => { mutedRef.current = muted; }, [muted]);
  useEffect(() => () => { void sound.current?.close(); sound.current = null; }, []);
  useEffect(() => {
    const track = new Audio("/game/audio/platformer_level03_loop.ogg");
    track.loop = true;
    track.volume = .24;
    track.preload = "none";
    music.current = track;
    return () => { track.pause(); track.src = ""; music.current = null; };
  }, []);

  const enableSound = async () => {
    try {
      const AudioContextClass = window.AudioContext;
      if (!AudioContextClass) return;
      const audio = sound.current ?? new AudioContextClass();
      sound.current = audio;
      if (audio.state === "suspended") await audio.resume();
      await music.current?.play().catch(() => undefined);
      setMuted(false);
      mutedRef.current = false;
    } catch { setMuted(true); mutedRef.current = true; }
  };

  const playTone = (frequency: number, duration: number, type: OscillatorType = "square") => {
    if (mutedRef.current) return;
    try {
      const AudioContextClass = window.AudioContext;
      if (!AudioContextClass) return;
      const audio = sound.current ?? new AudioContextClass();
      sound.current = audio;
      if (audio.state !== "running") return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.045, audio.currentTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + duration + 0.02);
    } catch { /* Audio is optional; the game remains playable without it. */ }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !playing || paused) return;
    const game = state.current;
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let ground = Math.round(height * 0.78);
    const resizeCanvas = () => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
      const nextGround = Math.round(nextHeight * 0.78);
      if (game.initialized) game.y += nextGround - ground;
      width = nextWidth;
      height = nextHeight;
      ground = nextGround;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    window.addEventListener("resize", resizeCanvas);
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
    const heroScale = 1.5;
    const heroWidth = 54, heroHeight = 48;
    const coinWidth = 20, coinHeight = 20;
    const gemWidth = 30, gemHeight = 27;
    const HIT_DURATION = .65;
    const loadImage = (path: string) => { const image = new Image(); image.src = path; return image; };
    const assets = {
      run: loadImage("/game/sunnyland/Characters/Foxy/run/spritesheet.png"),
      jump: loadImage("/game/sunnyland/Characters/Foxy/jump/spritesheet.png"),
      frogRun: loadImage("/game/sunnyland/Characters/frog/Spritesheets/frog-idle.png"),
      frogJump: loadImage("/game/sunnyland/Characters/frog/Spritesheets/frog-jump.png"),
      opossumRun: loadImage("/game/sunnyland/Characters/Opossum/spritesheet.png"),
      tree: loadImage("/game/sunnyland/environment/Props/tree.png"),
      pine: loadImage("/game/sunnyland/environment/Props/pine.png"),
      gems: loadImage("/game/sunnyland/Misc/Sunnyland items/Spritesheets/gem.png"),
      mushroom: loadImage("/game/sunnyland/environment/Props/shrooms.png"),
      rock: loadImage("/game/sunnyland/environment/Props/rock.png"),
      crate: loadImage("/game/sunnyland/environment/Props/crate.png"),
      strawHouse: loadImage("/game/sunnyland/environment/Props/straw-house.png"),
      woodenHouse: loadImage("/game/sunnyland/environment/Props/wooden-house.png"),
      plantHouse: loadImage("/game/sunnyland/environment/Props/plant-house.png"),
      treeHouse: loadImage("/game/sunnyland/environment/Props/tree-house.png"),
      palm: loadImage("/game/sunnyland/environment/Props/palm.png"),
      bush: loadImage("/game/sunnyland/environment/Props/bush.png"),
    };
    if (!game.initialized) {
      game.y = ground - heroHeight; game.x = width + 50; game.vy = 0; game.jumps = 0; game.speed = 190; game.score = 0; game.coins = 0; game.gems = 0; game.world = 0; game.worldFrom = 0; game.worldBlend = 1; game.worldNoticeAt = 0; game.over = false; game.last = 0; game.next = 2.5; game.phase = 0; game.hit = false; game.hitDuration = 0;
      game.obstacles = []; game.pickups = [];
      game.trees = [
        { x: width * .04, size: .9, kind: 0 }, { x: width * .29, size: 1.02, kind: 1 },
        { x: width * .54, size: .88, kind: 0 }, { x: width * .79, size: 1.05, kind: 1 },
        { x: width * 1.04, size: .94, kind: 0 }, { x: width * 1.29, size: 1, kind: 1 },
        { x: width * 1.54, size: .9, kind: 0 }, { x: width * 1.79, size: 1.03, kind: 1 },
      ];
      game.houses = [
        { x: width * .18, size: 1.15, kind: 0 }, { x: width * .62, size: 1.2, kind: 1 },
        { x: width * 1.06, size: 1.05, kind: 2 }, { x: width * 1.5, size: 1.12, kind: 0 },
      ];
      game.plants = [
        { x: width * .02, size: .9, kind: 0 }, { x: width * .16, size: 1, kind: 1 },
        { x: width * .3, size: .82, kind: 0 }, { x: width * .44, size: 1.08, kind: 1 },
        { x: width * .58, size: .92, kind: 0 }, { x: width * .72, size: 1.05, kind: 1 },
        { x: width * .86, size: .88, kind: 0 }, { x: width, size: 1.12, kind: 1 },
        { x: width * 1.14, size: .95, kind: 0 }, { x: width * 1.28, size: 1.03, kind: 1 },
      ];
      game.initialized = true; setCoins(0); setGems(0); setLiveScore(0); setWorldIndex(0);
    }
    const obstacles = game.obstacles, pickups = game.pickups;
    game.active = true; game.last = 0;
    let frame = 0;
    const drawHero = (x: number, y: number, time: number, airborne: boolean) => {
      const character = SUNNY_CHARACTERS.find((item) => item.id === characterRef.current) ?? SUNNY_CHARACTERS[0];
      const isFrog = character.id === "frog";
      const sheet = isFrog ? (airborne ? assets.frogJump : assets.frogRun) : character.id === "opossum" ? assets.opossumRun : airborne ? assets.jump : assets.run;
      if (!sheet.complete || !sheet.naturalWidth) return;
      const frames = airborne ? character.jumpFrames : character.runFrames;
      const index = airborne && character.id === "foxy" ? (game.vy < 0 ? 0 : 1) : Math.floor(time / (isFrog ? 190 : 110)) % frames;
      const drawWidth = character.frameWidth * heroScale;
      const drawHeight = character.frameHeight * heroScale;
      const visibleBottomRows = isFrog
        ? (airborne ? [27, 32, 32][index] ?? 32 : 27)
        : character.id === "opossum"
          ? [27, 28, 28, 28, 28, 28][index] ?? 28
          : airborne
            ? [30, 29][index] ?? 29
            : [32, 31, 32, 32, 31, 32][index] ?? 32;
      const drawY = y + heroHeight - drawHeight + (character.frameHeight - visibleBottomRows) * heroScale;
      ctx.save();
      // Foxy already faces right; the Frog and Opossum sheets face left and need mirroring.
      if (character.id === "frog" || character.id === "opossum") {
        ctx.save();
        ctx.translate(x + heroWidth / 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(sheet, index * character.frameWidth, 0, character.frameWidth, character.frameHeight, -drawWidth / 2, drawY, drawWidth, drawHeight);
        ctx.restore();
      } else {
        ctx.drawImage(sheet, index * character.frameWidth, 0, character.frameWidth, character.frameHeight, x + (heroWidth - drawWidth) / 2, drawY, drawWidth, drawHeight);
      }
      ctx.restore();
    };
    const drawPickup = (x: number, y: number, type: "coin" | "gem") => {
      const bob = Math.sin((timeRef.current + x) / 120) * 3;
      if (type === "gem" && assets.gems.complete && assets.gems.naturalWidth) {
        const index = Math.floor(timeRef.current / 120) % 5;
        ctx.drawImage(assets.gems, index * 15, 0, 15, 13, x, y + bob, gemWidth, gemHeight);
      } else if (type === "coin") {
        ctx.save();
        ctx.shadowColor = "rgba(255,195,54,.72)";
        ctx.shadowBlur = 6;
        ctx.fillStyle = "#97521d";
        ctx.beginPath();
        ctx.arc(x + coinWidth / 2, y + bob + coinHeight / 2, coinWidth / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f4a92e";
        ctx.beginPath();
        ctx.arc(x + coinWidth / 2, y + bob + coinHeight / 2, coinWidth / 2 - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff0a0";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x + coinWidth / 2, y + bob + coinHeight / 2, coinWidth / 2 - 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fff2a2";
        ctx.beginPath();
        ctx.moveTo(x + 10, y + bob + 5);
        ctx.lineTo(x + 14, y + bob + 10);
        ctx.lineTo(x + 10, y + bob + 15);
        ctx.lineTo(x + 6, y + bob + 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    };
    const drawImpact = (x: number, y: number, progress: number) => {
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.strokeStyle = "#fff3a6";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let ray = 0; ray < 8; ray++) {
        const angle = ray * Math.PI / 4;
        const inner = 5 + progress * 5;
        const outer = 13 + progress * 10;
        ctx.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
        ctx.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
      }
      ctx.stroke();
      ctx.fillStyle = "#fff4c7";
      ctx.font = "bold 12px monospace";
      ctx.fillText("HIT!", x + 12, y - 8);
      ctx.restore();
    };
    const finishRun = () => {
      game.active = false;
      game.over = true;
      setScore(Math.floor(game.score));
      setPlaying(false);
      setPaused(false);
      const nextBest = Math.max(best, Math.floor(game.score));
      setBest(nextBest);
      try { localStorage.setItem("gaurav-dino-best", String(nextBest)); } catch { /* Storage is optional. */ }
      const nextBestCoins = Math.max(bestCoins, game.coins);
      setBestCoins(nextBestCoins);
      try { localStorage.setItem("gaurav-dino-best-coins", String(nextBestCoins)); } catch { /* Record storage is optional. */ }
      const nextBestGems = Math.max(bestGems, game.gems);
      setBestGems(nextBestGems);
      try { localStorage.setItem("gaurav-dino-best-gems", String(nextBestGems)); } catch { /* Record storage is optional. */ }
    };
    const spawnPattern = () => {
      const kind = Math.floor(Math.random() * 4);
      game.pattern = kind;
      const spawnX = width + 28 + Math.random() * 36;
      const pairClearance = 175;
      if (kind === 0) obstacles.push({ x: spawnX, kind: 0, width: 36, height: 34 });
      if (kind === 1) obstacles.push({ x: spawnX, kind: 1, width: 68, height: 38 });
      if (kind === 2) {
        const firstWidth = 36;
        obstacles.push({ x: spawnX, kind: 0, width: firstWidth, height: 34 });
        obstacles.push({ x: spawnX + firstWidth + pairClearance, kind: 1, width: 68, height: 38 });
      }
      if (kind === 3) obstacles.push({ x: spawnX, kind: 2, width: 36, height: 36 });
      const lastObstacleSpan = kind === 2 ? 36 + pairClearance + 68 : kind === 1 ? 68 : 36;
      const nextGroupDistance = lastObstacleSpan + pairClearance + 36 + Math.random() * 110;
      const coinHeights = [
        [48, 48, 48, 48],
        [42, 54, 62, 54],
        [62, 54, 46, 42],
      ][Math.floor(Math.random() * 3)];
      const coinCount = Math.random() < .55 ? 3 : 4;
      const pickupStart = spawnX + lastObstacleSpan + 34;
      for (let i = 0; i < coinCount; i++) {
        pickups.push({ x: pickupStart + i * 34, y: ground - coinHeights[i], taken: false, type: "coin" });
      }
      if (Math.random() < .08) {
        pickups.push({ x: pickupStart + 2 * 34, y: ground - 92, taken: false, type: "gem" });
      }
      game.next = nextGroupDistance / game.speed + 0.45;
    };
    const timeRef = { current: 0 };
    const drawRidge = (color: string, base: number, amplitude: number, period: number, offset: number) => {
      const shift = ((offset % period) + period) % period;
      const start = -period - shift;
      ctx.beginPath();
      ctx.moveTo(start, ground);
      for (let x = start; x <= width + period; x += 24) {
        const curve = Math.sin(((x + offset) / period) * Math.PI * 2) * .5
          + Math.sin(((x + offset) / period) * Math.PI) * .14;
        ctx.lineTo(x, base - curve * amplitude);
      }
      ctx.lineTo(width + period, ground);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    const drawBackdrop = (index: number, alpha: number) => {
      const palette = SUNNY_WORLDS[index];
      ctx.save();
      ctx.globalAlpha = alpha;
      const sky = ctx.createLinearGradient(0, 0, 0, ground);
      sky.addColorStop(0, palette.skyTop);
      sky.addColorStop(.72, palette.skyBottom);
      sky.addColorStop(1, palette.farHill);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, ground);

      const sunX = width * .78;
      const sunY = ground * .28;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, ground * .32);
      sunGlow.addColorStop(0, `${palette.sun}88`);
      sunGlow.addColorStop(1, `${palette.sun}00`);
      ctx.fillStyle = sunGlow;
      ctx.fillRect(sunX - ground * .32, sunY - ground * .32, ground * .64, ground * .64);
      ctx.beginPath();
      ctx.arc(sunX, sunY, Math.max(12, ground * .09), 0, Math.PI * 2);
      ctx.fillStyle = palette.sun;
      ctx.fill();

      const cloudOffset = (game.phase * .055) % (width + 180);
      for (let cloud = 0; cloud < 3; cloud++) {
        const cloudX = (cloud * width * .48 - cloudOffset + width + 180) % (width + 180) - 90;
        const cloudY = ground * (.17 + (cloud % 2) * .11);
        const cloudScale = .72 + (cloud % 3) * .16;
        ctx.fillStyle = "rgba(255,255,255,.32)";
        ctx.beginPath();
        ctx.ellipse(cloudX, cloudY, 34 * cloudScale, 8 * cloudScale, 0, 0, Math.PI * 2);
        ctx.ellipse(cloudX - 13 * cloudScale, cloudY + 1, 15 * cloudScale, 7 * cloudScale, 0, 0, Math.PI * 2);
        ctx.ellipse(cloudX + 13 * cloudScale, cloudY - 2, 18 * cloudScale, 10 * cloudScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (index === 0) {
        ctx.strokeStyle = "rgba(255,255,255,.55)";
        ctx.lineWidth = 1.5;
        for (let bird = 0; bird < 3; bird++) {
          const x = (width * (.24 + bird * .1) - game.phase * .11 + width) % width;
          const y = ground * (.3 + (bird % 2) * .09);
          ctx.beginPath();
          ctx.moveTo(x - 5, y);
          ctx.quadraticCurveTo(x - 2, y - 4, x, y);
          ctx.quadraticCurveTo(x + 3, y - 4, x + 6, y);
          ctx.stroke();
        }
      } else if (index === 1) {
        for (let firefly = 0; firefly < 7; firefly++) {
          const x = (firefly * 83 + game.phase * (.035 + firefly % 2 * .012)) % width;
          const y = ground * (.43 + (firefly % 3) * .07);
          const glow = .35 + (Math.sin(timeRef.current / 260 + firefly) + 1) * .25;
          ctx.fillStyle = `rgba(255,244,151,${glow})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.5 + glow, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        for (let leaf = 0; leaf < 5; leaf++) {
          const x = (leaf * 107 - game.phase * .07 + width * 2) % width;
          const y = ground * (.2 + (leaf % 3) * .12) + Math.sin(timeRef.current / 500 + leaf) * 5;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.sin(timeRef.current / 430 + leaf) * .65);
          ctx.fillStyle = "rgba(255,207,129,.58)";
          ctx.beginPath();
          ctx.ellipse(0, 0, 4, 2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(112,67,65,.58)";
          ctx.lineWidth = .7;
          ctx.beginPath();
          ctx.moveTo(-3, 0);
          ctx.lineTo(3, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
      drawRidge(palette.farHill, ground * .78, ground * .25, Math.max(190, width * .34), game.phase * .08);
      drawRidge(palette.nearHill, ground * .9, ground * .15, Math.max(150, width * .27), game.phase * .18);
      const haze = ctx.createLinearGradient(0, ground * .64, 0, ground);
      haze.addColorStop(0, "rgba(255,255,255,0)");
      haze.addColorStop(1, "rgba(255,238,190,.16)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, ground * .64, width, ground * .36);
      ctx.restore();
    };
    const drawGround = (index: number, alpha: number) => {
      const palette = SUNNY_WORLDS[index];
      ctx.save();
      ctx.globalAlpha = alpha;
      const soil = ctx.createLinearGradient(0, ground, 0, height);
      soil.addColorStop(0, palette.soilTop);
      soil.addColorStop(1, palette.soilBottom);
      ctx.fillStyle = soil;
      ctx.fillRect(0, ground, width, height - ground);

      ctx.fillStyle = "rgba(42,36,43,.26)";
      ctx.fillRect(0, ground + 11, width, 3);
      for (let band = 0; band < 2; band++) {
        const y = ground + 24 + band * 23;
        ctx.strokeStyle = band === 0 ? "rgba(255,208,139,.19)" : "rgba(20,25,34,.22)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 32) {
          const waveY = y + Math.sin((x + game.phase * .22 + band * 17) / 42) * 2;
          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.stroke();
      }
      const rockOffset = (game.phase * .32) % 46;
      for (let row = 0; row < 3; row++) {
        for (let column = -2; column < width / 46 + 2; column++) {
          const seed = Math.abs((column * 17 + row * 31) % 13);
          const x = column * 46 - rockOffset + (row % 2) * 19;
          const y = ground + 18 + row * 20 + seed % 7;
          const radius = 1.5 + seed % 3;
          ctx.fillStyle = seed % 2 ? "rgba(255,216,157,.28)" : "rgba(31,30,42,.27)";
          ctx.beginPath();
          ctx.ellipse(x, y, radius * 1.5, radius, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const turf = ctx.createLinearGradient(0, ground - 10, 0, ground + 7);
      turf.addColorStop(0, palette.grass);
      turf.addColorStop(.68, palette.grass);
      turf.addColorStop(1, palette.nearHill);
      ctx.fillStyle = turf;
      ctx.fillRect(0, ground - 10, width, 18);
      ctx.fillStyle = "rgba(240,255,173,.34)";
      ctx.fillRect(0, ground - 10, width, 2);
      ctx.strokeStyle = "rgba(235,255,175,.55)";
      ctx.lineWidth = 1.5;
      for (let tuft = -1; tuft < width / 28 + 2; tuft++) {
        const x = tuft * 28 - (game.phase * .5) % 28;
        const heightOffset = Math.abs(tuft * 7 % 5) + 3;
        ctx.beginPath();
        ctx.moveTo(x, ground - 8);
        ctx.lineTo(x - 2, ground - 8 - heightOffset);
        ctx.moveTo(x, ground - 8);
        ctx.lineTo(x + 2, ground - 8 - heightOffset * .72);
        ctx.stroke();
      }
      ctx.restore();
    };
    const render = (time: number) => {
      if (!game.active) return;
      timeRef.current = time;
      const elapsed = game.last ? Math.min((time - game.last) / 1000, 0.04) : 0;
      const dt = game.hit ? 0 : elapsed;
      game.last = time;
      if (game.hit) game.hitDuration += elapsed;
      game.score += dt * 50; game.speed = Math.min(360, 190 + game.score * .11); game.phase += game.speed * dt; game.next -= dt;
      if (Math.floor(game.score) !== Math.floor(game.score - dt * 50)) setLiveScore(Math.floor(game.score));
      const autoWorld = getWorldIndex(game.score);
      if (autoWorld !== game.world) {
        game.worldFrom = game.world;
        game.world = autoWorld;
        game.worldBlend = 0;
        game.worldNoticeAt = time;
        setWorldIndex(autoWorld);
      }
      if (game.worldBlend < 1) {
        game.worldBlend = Math.min(1, game.worldBlend + dt / 4);
      }
      const worldLayers = game.worldBlend < 1
        ? [{ index: game.worldFrom, alpha: 1 - game.worldBlend }, { index: game.world, alpha: game.worldBlend }]
        : [{ index: game.world, alpha: 1 }];
      if (!game.hit && game.next <= 0) spawnPattern();
      const world = game.world;
      worldLayers.forEach(({ index, alpha }) => drawBackdrop(index, alpha));
      const houseSets = [
        [assets.strawHouse, assets.woodenHouse, assets.strawHouse],
        [assets.treeHouse, assets.plantHouse, assets.treeHouse],
        [assets.woodenHouse, assets.plantHouse, assets.strawHouse],
      ];
      game.houses.forEach((house) => {
        house.x -= game.speed * dt * .12;
        const destHeight = 110 * house.size;
        const currentImage = houseSets[world][house.kind % houseSets[world].length];
        const currentWidth = currentImage.naturalWidth && currentImage.naturalHeight ? destHeight * currentImage.naturalWidth / currentImage.naturalHeight : destHeight;
        if (house.x < -currentWidth) house.x = width + 90 + Math.random() * 170;
        worldLayers.forEach(({ index, alpha }) => {
          const image = houseSets[index][house.kind % houseSets[index].length];
          const destWidth = image.naturalWidth && image.naturalHeight ? destHeight * image.naturalWidth / image.naturalHeight : destHeight;
          if (image.complete && image.naturalWidth) {
            ctx.save(); ctx.globalAlpha = alpha * .98; ctx.shadowColor = "rgba(19,34,31,.32)"; ctx.shadowBlur = 9;
            ctx.drawImage(image, house.x, ground - destHeight - 12, destWidth, destHeight); ctx.restore();
          }
        });
      });
      game.trees.forEach((tree) => {
        const scale = tree.size;
        const getTreeImage = (index: number) => index === 2 ? (tree.kind ? assets.palm : assets.bush) : (tree.kind ? assets.pine : assets.tree);
        const currentImage = getTreeImage(world);
        tree.x -= game.speed * dt * .2;
        const treeWidth = (currentImage.naturalWidth || 46) * scale;
        if (tree.x < -treeWidth) tree.x = width + 36 + Math.random() * 150;
        worldLayers.forEach(({ index, alpha }) => {
          const image = getTreeImage(index);
          const imageWidth = (image.naturalWidth || 46) * scale;
          const imageHeight = (image.naturalHeight || 28) * scale;
          if (image.complete && image.naturalWidth) {
            ctx.save(); ctx.globalAlpha = alpha;
            ctx.drawImage(image, tree.x, ground - imageHeight, imageWidth, imageHeight);
            ctx.restore();
          }
        });
      });
      game.plants.forEach((plant) => {
        const image = assets.bush;
        const plantWidth = (image.naturalWidth || 46) * plant.size;
        const plantHeight = (image.naturalHeight || 28) * plant.size;
        plant.x -= game.speed * dt * .32;
        if (plant.x < -plantWidth) plant.x = width + 24 + Math.random() * 110;
        if (image.complete && image.naturalWidth) ctx.drawImage(image, plant.x, ground - plantHeight, plantWidth, plantHeight);
      });
      worldLayers.forEach(({ index, alpha }) => drawGround(index, alpha));
      game.vy += 1080 * dt; game.y = Math.min(ground - heroHeight, game.y + game.vy * dt);
      if (game.y >= ground - heroHeight && game.vy >= 0) { game.vy = 0; game.jumps = 0; }
      const obstacleAccents = ["#ffe38b", "#b9ed9c", "#ffc28a"];
      obstacles.forEach((obstacle) => { obstacle.x -= game.speed * dt;
        const image = obstacle.kind === 0 ? assets.mushroom : obstacle.kind === 1 ? assets.rock : assets.crate;
        ctx.save();
        ctx.fillStyle = "rgba(29,35,43,.35)";
        ctx.beginPath();
        ctx.ellipse(obstacle.x + obstacle.width * .5, ground - 1, obstacle.width * .43, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (image.complete && image.naturalWidth) {
          const sourceRatio = image.naturalWidth / image.naturalHeight;
          const drawHeight = obstacle.height;
          const drawWidth = Math.min(obstacle.width, drawHeight * sourceRatio);
          ctx.shadowColor = obstacleAccents[world];
          ctx.shadowBlur = 5;
          ctx.filter = world === 1 ? "hue-rotate(25deg) saturate(1.12)" : world === 2 ? "sepia(.16) saturate(1.25)" : "none";
          ctx.drawImage(image, obstacle.x + (obstacle.width - drawWidth) / 2, ground - drawHeight, drawWidth, drawHeight);
        }
        ctx.restore();
      });
      const heroX = 38;
      const heroHit = { left: heroX + heroWidth * .18, right: heroX + heroWidth * .82, top: game.y + heroHeight * .2, bottom: game.y + heroHeight - 2 };
      pickups.forEach((coin) => {
        coin.x -= game.speed * dt;
        if (coin.taken || coin.x < -30) { coin.taken = true; return; }
        drawPickup(coin.x, coin.y, coin.type);
        const bob = Math.sin((time + coin.x) / 120) * 3;
        const pickupWidth = coin.type === "gem" ? gemWidth : coinWidth;
        const pickupHeight = coin.type === "gem" ? gemHeight : coinHeight;
        const pickupHit = { left: coin.x + pickupWidth * .18, right: coin.x + pickupWidth * .82, top: coin.y + bob, bottom: coin.y + bob + pickupHeight };
        if (heroHit.right > pickupHit.left && heroHit.left < pickupHit.right && heroHit.bottom > pickupHit.top && heroHit.top < pickupHit.bottom) {
          coin.taken = true;
          if (coin.type === "gem") {
            game.gems += 1;
            setGems(game.gems);
            playTone(1040, .1);
          } else {
            game.coins += 1;
            setCoins(game.coins);
            playTone(760, .07);
          }
        }
      });
      const collidedObstacle = !game.hit && obstacles.find((obstacle) => {
        const obstacleHit = { left: obstacle.x + obstacle.width * .18, right: obstacle.x + obstacle.width * .82, top: ground - obstacle.height + obstacle.height * .18, bottom: ground - obstacle.height * .08 };
        return heroHit.right > obstacleHit.left && heroHit.left < obstacleHit.right && heroHit.bottom > obstacleHit.top && heroHit.top < obstacleHit.bottom;
      });
      if (collidedObstacle) {
        game.hit = true;
        game.hitDuration = 0;
        playTone(160, .22, "sawtooth");
      }
      ctx.fillStyle = "rgba(50,39,34,.3)";
      ctx.fillStyle = "rgba(34,50,64,.26)";
      ctx.beginPath(); ctx.ellipse(heroX + heroWidth * .5, ground - 2, heroWidth * .32, 3, 0, 0, Math.PI * 2); ctx.fill();
      if (game.hit) {
        const hitProgress = Math.min(game.hitDuration / HIT_DURATION, 1);
        const hitLift = Math.sin(hitProgress * Math.PI) * 18;
        ctx.save();
        ctx.translate(heroX + heroWidth / 2, game.y + heroHeight / 2 - hitLift);
        ctx.rotate(Math.sin(hitProgress * Math.PI) * .65);
        drawHero(-heroWidth / 2 + hitProgress * 8, -heroHeight / 2, time, true);
        ctx.restore();
        drawImpact(heroX + heroWidth * .82, ground - 20, hitProgress);
        if (game.hitDuration >= HIT_DURATION) {
          finishRun();
          return;
        }
      } else {
        drawHero(heroX, game.y, time, game.y < ground - heroHeight - 1);
      }
      const noticeElapsed = time - game.worldNoticeAt;
      if (game.worldNoticeAt > 0 && noticeElapsed < 2600) {
        const fadeIn = Math.min(1, noticeElapsed / 260);
        const fadeOut = Math.min(1, (2600 - noticeElapsed) / 500);
        const noticeAlpha = fadeIn * fadeOut;
        const noticeWidth = Math.min(width - 28, 310);
        const noticeX = (width - noticeWidth) / 2;
        const noticeY = 37 - (1 - fadeIn) * 12;
        ctx.save();
        ctx.globalAlpha = noticeAlpha;
        ctx.fillStyle = "rgba(19,31,42,.78)";
        ctx.strokeStyle = obstacleAccents[world];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(noticeX, noticeY - 16, noticeWidth, 36, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = obstacleAccents[world];
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`WORLD ${world + 1}  ·  ${SUNNY_WORLDS[world].name.toUpperCase()}`, width / 2, noticeY - 2);
        ctx.fillStyle = "#fff4d5";
        ctx.font = "8px monospace";
        ctx.fillText("NEW ROUTE DISCOVERED", width / 2, noticeY + 10);
        ctx.restore();
      }
      ctx.fillStyle = "#fff4c7"; ctx.font = "bold 12px monospace"; ctx.fillText(`SCORE ${String(Math.floor(game.score)).padStart(5, "0")}`, width - 123, 21);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      game.active = false;
      game.initialized = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [playing, paused, runId]);

  const jump = () => {
    const game = state.current;
    if (playing && !paused && game.jumps < 2) {
      game.vy = -430;
      game.jumps += 1;
      playTone(560, .11);
    }
  };
  const toggleSound = () => {
    if (mutedRef.current) void enableSound();
    else { music.current?.pause(); setMuted(true); mutedRef.current = true; }
  };
  const worldScore = playing ? liveScore : score;
  const currentWorld = SUNNY_WORLDS[worldIndex];
  const nextWorld = SUNNY_WORLDS[worldIndex + 1];
  const pointsToNextWorld = currentWorld.end === null ? null : Math.max(0, currentWorld.end - worldScore);

  return (
    <section id="mini-game" className="relative py-24 lg:py-10 border-t border-white/[0.05] game-section">
      <div className="relative z-10 max-w-7xl mx-auto px-6"><FadeIn>
        <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-8">
          <div>
            <SectionLabel>Bonus level</SectionLabel>
            <h2 className="section-heading text-4xl sm:text-[42px] lg:text-5xl font-bold tracking-tight" style={{ fontFamily: "Onest, sans-serif" }}>Run, jump, collect.</h2>
            <div className="world-progression mt-5" role="group" aria-label={`Three-world route. Currently in world ${worldIndex + 1}, ${currentWorld.name}.`}>
              {SUNNY_WORLDS.map((world, index) => {
                const stageState = index < worldIndex ? "complete" : index === worldIndex ? "active" : "upcoming";
                return (
                  <div key={world.name} className="world-stage" data-world={`world-${index + 1}`} data-state={stageState} aria-current={stageState === "active" ? "step" : undefined}>
                    <span className="world-stage-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="world-stage-copy"><strong>{world.name}</strong><small>{world.range} points</small></span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="world-current-copy text-sm text-muted-foreground leading-relaxed">
            <strong aria-live="polite">World {worldIndex + 1} of 3 · {currentWorld.name}</strong>
            <span>{currentWorld.detail}</span>
            <small>{nextWorld && pointsToNextWorld !== null ? `${pointsToNextWorld} points until ${nextWorld.name}` : "Final world · run until your life ends"}</small>
          </p>
        </div>
        <div className="character-picker mb-5 rounded-2xl border border-white/[0.11] p-4 sm:p-5" role="group" aria-label="Choose your runner">
          <div className="mb-3 flex items-center justify-between gap-3"><div><span className="character-picker-kicker">PICK YOUR PAL</span><p className="mt-1 text-sm text-white/70">Choose who joins your run.</p></div><span className="character-picker-note">SAVED ON THIS DEVICE</span></div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">{SUNNY_CHARACTERS.map((character) => <button key={character.id} type="button" aria-pressed={characterId === character.id} data-tooltip={`${character.name} — ${character.detail}. Select as your runner.`} onClick={() => selectCharacter(character.id)} className={`character-choice character-choice-${character.id} ${characterId === character.id ? "character-choice-active" : ""}`}><span className={`character-choice-sprite character-choice-${character.id}-sprite`} aria-hidden="true" /><span className="text-sm font-bold text-white">{character.name}</span><span className="hidden text-xs text-white/55 sm:block">{character.detail}</span></button>)}</div>
        </div>
        <div className="rounded-[1.5rem] border border-white/[0.12] game-frame p-4 sm:p-6">
          <div className="game-hud mb-3 flex items-center justify-between gap-3 rounded-xl px-4 py-3">
            <div className="flex items-center gap-3"><span className="game-live-dot" /><span className="text-sm font-bold tracking-wide text-white">WORLD {worldIndex + 1}-1</span><span className="hidden sm:inline text-xs text-white/70">{SUNNY_WORLDS[worldIndex].name.toUpperCase()}</span></div>
            <div className="flex items-center gap-3 text-xs font-bold tracking-wider text-white/90"><span>SCORE <b className="text-amber-200">{String(playing ? liveScore : score).padStart(5, "0")}</b></span><span className="inline-flex items-center gap-1.5" aria-label={`${coins} coins`}><Coins size={16} className="text-amber-300" />{String(coins).padStart(2, "0")}</span><span className="inline-flex items-center gap-1.5" aria-label={`${gems} gems`}><Gem size={15} className="text-fuchsia-300" />{String(gems).padStart(2, "0")}</span></div>
          </div>
          <div className="game-screen relative overflow-hidden rounded-xl border-4 border-[#243653]">
            <canvas ref={canvasRef} tabIndex={0} onPointerDown={() => { canvasRef.current?.focus(); if (playing) jump(); }} onKeyDown={(event) => {
              const isJumpKey = event.code === "Space" || event.code === "ArrowUp";
              const isPauseKey = event.code === "KeyP";
              if ((!isJumpKey && !isPauseKey) || event.altKey || event.ctrlKey || event.metaKey || (isPauseKey && event.shiftKey)) return;
              event.preventDefault();
              event.stopPropagation();
              if (event.repeat) return;
              if (isJumpKey) jump();
              else setPaused((value) => !value);
            }} className="game-canvas block w-full h-64 sm:h-72 touch-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200" aria-keyshortcuts="Space ArrowUp P" data-tooltip="Sunny Land game — jump twice before landing, P to pause. Collect coins and gems, avoid obstacles." aria-label="Sunny Land pixel platform runner. Focus this game and press Space or Arrow Up to jump twice before landing, P to pause, or tap the canvas. Collect coins and gems, and avoid obstacles." />
            {!playing && <div className="game-start-overlay absolute inset-0 flex flex-col items-center justify-center gap-3"><span className="game-start-kicker">GAURAV'S BONUS LEVEL</span><p className="game-overlay-label">{state.current.over ? `RUN OVER · SCORE ${String(score).padStart(5, "0")}` : "READY, PLAYER ONE?"}</p><button onClick={() => { setScore(0); setCoins(0); setGems(0); setLiveScore(0); state.current.over = false; state.current.initialized = false; setPaused(false); setRunId((id) => id + 1); setPlaying(true); requestAnimationFrame(() => canvasRef.current?.focus()); }} className="inline-flex min-h-12 items-center gap-2 rounded-lg border-b-4 border-[#a34c17] bg-[#ffca3a] px-6 py-3 text-sm font-black uppercase tracking-wide text-[#382514] shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><Play size={18} />{state.current.over ? "Play again" : "Start game"}</button></div>}
            {playing && paused && <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60"><span className="game-overlay-label rounded-lg border border-white/25 bg-slate-950/80 px-5 py-3">PAUSED · PRESS P TO RESUME</span></div>}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85"><span>Best run <strong className="text-amber-200">{String(best).padStart(5, "0")}</strong></span><span className="inline-flex items-center gap-2"><Coins size={17} className="text-amber-300" />{bestCoins} coins</span><span className="inline-flex items-center gap-2"><Gem size={16} className="text-fuchsia-300" />{bestGems} gems in one run</span></div>
            <div className="flex flex-wrap gap-2"><button onClick={jump} disabled={!playing || paused} className="inline-flex min-h-11 items-center gap-2 rounded-lg border-b-4 border-[#a34c17] bg-[#ffca3a] px-5 text-sm font-black text-[#382514] disabled:opacity-45"><ChevronRight size={18} className="-rotate-90" />Jump</button>{playing && <button onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-slate-950/55 px-4 text-sm font-semibold text-white">{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Resume" : "Pause"}</button>}<button onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? "Enable platformer music and sound effects" : "Mute platformer music and sound effects"} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-slate-950/55 px-4 text-sm font-semibold text-white">{muted ? <VolumeX size={17} /> : <Volume2 size={17} />}{muted ? "Audio off" : "Audio on"}</button><a href="#main-content" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-semibold text-white/90 hover:bg-white/10"><Home size={17} />Exit</a></div>
          </div>
          <div className="game-nudges">
            <p><strong>Quick nudge:</strong> A second jump is available before landing. Coins are easy to reach; the pink gems sit higher for a bonus challenge.</p>
            <p>Space / ↑ to jump · P to pause · tap the screen or use Jump. Audio starts off.</p>
          </div>
        </div>
      </FadeIn></div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ projectType: "", timeline: "", name: "", email: "", message: "" });
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<FormStatus>("idle");
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Portfolio inquiry: ${form.projectType}`;
    const body = [
      "Hi Gaurav,",
      "",
      `I'm interested in: ${form.projectType}`,
      `Timeline: ${form.timeline}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.message.trim() ? `\nA little more context:\n${form.message.trim()}` : "",
    ].filter(Boolean).join("\n");
    const mailto = `mailto:gauravbhati2099@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("ready");
    window.location.assign(mailto);
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="contact" className="contact-section relative py-32 sm:py-36 lg:py-16 border-t border-white/[0.05]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid items-center lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] gap-16 lg:gap-16">
          <FadeIn>
            <SectionLabel>Contact</SectionLabel>
            <h2
              className="section-heading text-4xl sm:text-[42px] lg:text-5xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "Onest, sans-serif" }}
            >
              Let's build
              <br />
              something.
            </h2>
            <p
              className="text-muted-foreground leading-relaxed max-w-sm mb-10"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Tell me a little about what you have in mind. A few quick questions will shape a ready-to-send email.
            </p>
            <div className="flex flex-col gap-4">
              {[
                { icon: Mail, label: "gauravbhati2099@gmail.com", href: "mailto:gauravbhati2099@gmail.com" },
                { icon: Linkedin, label: "linkedin.com/in/gauravbhati2099", href: "https://linkedin.com/in/gauravbhati2099" },
                { icon: Github, label: "github.com/gauravbhati2099", href: "https://github.com/gauravbhati2099" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            {status === "ready" ? (
              <div className="contact-quiz-complete flex flex-col items-start justify-center h-full py-12" role="status" aria-live="polite">
                <div className="flex items-center gap-2 mb-4">
                  <span className="size-2 rounded-full bg-[#25d366]" />
                  <span
                    className="text-sm text-[#25d366]"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Email draft ready
                  </span>
                </div>
                <p
                  className="text-muted-foreground text-sm"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Your email app should open with your answers prefilled. The message has not been sent yet; press Send in your email app. If it did not open, email me at <a className="text-foreground underline underline-offset-4" href="mailto:gauravbhati2099@gmail.com">gauravbhati2099@gmail.com</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form contact-quiz space-y-5">
                <div className="contact-quiz-progress">
                  <div className="contact-quiz-progress-label">
                    <span>QUICK INTRO</span>
                    <span>STEP {String(step + 1).padStart(2, "0")} / 03</span>
                  </div>
                  <div className="contact-quiz-progress-track" role="progressbar" aria-label="Contact form progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
                    <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
                  </div>
                </div>

                {(form.projectType || form.timeline) && (
                  <div className="contact-quiz-answers" aria-label="Selected answers">
                    {form.projectType && <span><small>PROJECT</small><strong>{form.projectType}</strong></span>}
                    {form.timeline && <span><small>TIMELINE</small><strong>{form.timeline}</strong></span>}
                  </div>
                )}

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    className="contact-quiz-step"
                    role="group"
                    aria-labelledby="contact-quiz-question"
                    aria-live="polite"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                  >
                    <div className="contact-quiz-heading">
                      <h3 id="contact-quiz-question">
                        {step === 0 ? "What are you looking to build?" : step === 1 ? "When are you hoping to start?" : "How can I get back to you?"}
                      </h3>
                      <p>
                        {step === 0 ? "Choose the closest fit — we can figure out the details together." : step === 1 ? "A rough idea is all I need." : "Share your contact details and any context you think would help."}
                      </p>
                    </div>

                    {step === 0 && (
                      <div className="contact-quiz-options" role="group" aria-label="Project type">
                        {CONTACT_PROJECT_TYPES.map(({ label, detail, icon: Icon }) => (
                          <button
                            key={label}
                            type="button"
                            className={`contact-quiz-choice ${form.projectType === label ? "contact-quiz-choice-selected" : ""}`}
                            aria-pressed={form.projectType === label}
                            onClick={() => {
                              setForm((current) => ({ ...current, projectType: label }));
                              setStep(1);
                            }}
                          >
                            <span className="contact-quiz-choice-icon"><Icon size={18} aria-hidden="true" /></span>
                            <span className="contact-quiz-choice-copy"><strong>{label}</strong><small>{detail}</small></span>
                            <span className="contact-quiz-choice-mark" aria-hidden="true">{form.projectType === label && <Check size={15} />}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 1 && (
                      <div className="contact-quiz-options contact-quiz-options-timeline" role="group" aria-label="Project timeline">
                        {CONTACT_TIMELINES.map(({ label, detail }, index) => (
                          <button
                            key={label}
                            type="button"
                            className={`contact-quiz-choice ${form.timeline === label ? "contact-quiz-choice-selected" : ""}`}
                            aria-pressed={form.timeline === label}
                            onClick={() => {
                              setForm((current) => ({ ...current, timeline: label }));
                              setStep(2);
                            }}
                          >
                            <span className="contact-quiz-choice-icon contact-quiz-choice-number">{String(index + 1).padStart(2, "0")}</span>
                            <span className="contact-quiz-choice-copy"><strong>{label}</strong><small>{detail}</small></span>
                            <span className="contact-quiz-choice-mark" aria-hidden="true">{form.timeline === label && <Check size={15} />}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="contact-quiz-fields">
                        <div className="contact-quiz-name-email">
                          <div>
                            <label htmlFor="contact-name">Name</label>
                            <input id="contact-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={set("name")} placeholder="Your name" />
                          </div>
                          <div>
                            <label htmlFor="contact-email">Email</label>
                            <input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={set("email")} placeholder="you@company.com" />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="contact-message">Anything else? <span>(optional)</span></label>
                          <textarea id="contact-message" name="message" rows={3} value={form.message} onChange={set("message")} placeholder="A little context about your idea..." />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="contact-quiz-footer">
                  <div className="contact-quiz-actions">
                    {step > 0 ? (
                      <button type="button" className="contact-quiz-back" onClick={() => setStep((current) => current - 1)}>
                        <ChevronRight size={16} className="rotate-180" aria-hidden="true" /> Previous
                      </button>
                    ) : <span className="contact-quiz-time">ABOUT A MINUTE</span>}
                    {step === 2 ? (
                      <button type="button" className="contact-quiz-next" onClick={(event) => event.currentTarget.form?.requestSubmit()}>
                        Prepare email <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    ) : <span className="contact-quiz-pick-hint">CHOOSE AN ANSWER</span>}
                  </div>
                  <p className="contact-quiz-privacy">Your answers stay in this browser and are only added to an email draft.</p>
                </div>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="site-footer relative overflow-hidden border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="footer-message"><h2 className="footer-kicker">QUEST COMPLETE</h2><p>Thanks for exploring my little corner of the web.</p><a href="#main-content" className="footer-return-link">Back to the start <ChevronRight size={15} className="-rotate-90" /></a></div>
      </div>
      <div className="footer-meta max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <span
          className="text-xs text-muted-foreground/50"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          © 2026 Gaurav Singh Bhati
        </span>
        <div className="flex items-center gap-5" role="group" aria-label="Social links">
          {[
            { icon: Github, href: "https://github.com/gauravbhati2099", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/gauravbhati2099", label: "LinkedIn" },
            { icon: Mail, href: "mailto:gauravbhati2099@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={href}
              href={href}
              aria-label={label}
              data-tooltip={label === "Email" ? "Email Gaurav Bhati." : `Open Gaurav Bhati’s ${label} profile.`}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="footer-social-link"
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="site-shell min-h-screen text-foreground" style={{ fontFamily: "DM Sans, sans-serif" }}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Architecture />
        <MiniDinoGame />
        <Contact />
      </main>
      <Footer />
      <SiteTooltipLayer />
      <Analytics />
    </div>
  );
}
