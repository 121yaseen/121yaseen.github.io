"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  Cloud,
  Code2,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { DockTabId } from "@/components/floating-dock";

type Metric = {
  label: string;
  value: string;
  detail: string;
};

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  detail: string;
};

type ProjectItem = {
  title: string;
  stack: string;
  detail: string;
  href?: string;
};

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

type HighlightItem = {
  title: string;
  icon: LucideIcon;
  detail: string;
};

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

const TAB_COPY: Record<DockTabId, { eyebrow: string; title: string; description: string }> = {
  me: {
    eyebrow: "Profile",
    title: "Production AI builder with product instincts",
    description:
      "Muhammed Yaseen is an AI/ML engineer and full-stack software engineer focused on agentic systems, graph-grounded retrieval, low-latency voice AI, and cloud-native ML infrastructure.",
  },
  projects: {
    eyebrow: "Selected Work",
    title: "Projects that reflect the resume, not a template",
    description:
      "These are the technical bets that show up repeatedly across the resume: graph-grounded retrieval, real-time inference, platform ML, and security-minded engineering.",
  },
  skills: {
    eyebrow: "Technical Stack",
    title: "Depth across LLM systems, cloud, and product delivery",
    description:
      "The stack is strongest where applied AI systems meet production constraints: retrieval quality, latency, evaluation, deployment, and building the surrounding product surface.",
  },
  fun: {
    eyebrow: "Impact",
    title: "Wins, momentum, and what stands out",
    description:
      "This section translates resume bullet points into signal: startup traction, enterprise AI impact, recognition, and the themes that keep recurring across different roles.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Clear ways to reach Muhammed",
    description:
      "The portfolio now points to verified contact paths from the resume and repo footprint, so the contact card is usable instead of generic.",
  },
};

const METRICS: Metric[] = [
  { label: "Experience", value: "5+ years", detail: "shipping AI/ML and full-stack products" },
  { label: "Startup traction", value: "$7K+ MRR", detail: "with 4,000+ users on Hinoun AI" },
  { label: "Inference cost", value: "-40%", detail: "through model routing and benchmarking" },
  { label: "Accuracy lift", value: "+54%", detail: "over baseline RAG in Atlas AI benchmarks" },
];

const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Technical Co-Founder & AI/ML Lead",
    company: "Hinoun AI",
    period: "Jan 2026 - Present",
    detail:
      "Built the end-to-end voice AI platform, multi-agent loop, ML pipelines, and cloud deployment that scaled the product to revenue.",
  },
  {
    role: "Senior Software Engineer - AI/ML Products",
    company: "Cognite",
    period: "Jun 2025 - Dec 2025",
    detail:
      "Worked on Atlas AI with semantic industrial knowledge graphs, CAG retrieval, multi-hop reasoning, and model benchmarking for enterprise agents.",
  },
  {
    role: "Software Development Engineer 2",
    company: "SOTI Inc.",
    period: "Aug 2021 - May 2025",
    detail:
      "Shipped prompt-to-app AI features, analytics dashboards across 11,000+ tenants, and backend performance improvements backed by CI/CD automation.",
  },
  {
    role: "Cybersecurity Intern",
    company: "Tinos Cyber Labs",
    period: "Jun 2019 - Aug 2019",
    detail: "Ran security audits, identified critical vulnerabilities, and reduced attack surface through mitigation work.",
  },
];

const PROJECTS: ProjectItem[] = [
  {
    title: "HR Document Chat Bot",
    stack: "Next.js, TypeScript, Gemini, PostgreSQL",
    detail:
      "Document question-answering project with PDF text extraction, document embeddings, and vector similarity retrieval over uploaded HR files.",
    href: "https://github.com/121yaseen/hr-doc-chat-bot",
  },
  {
    title: "Multi-Agent RAG with Knowledge Graph Grounding",
    stack: "Python, LangChain, LangGraph, Neo4j, Vector DB",
    detail:
      "Hybrid retrieval system that combines GraphRAG with vector search, entity extraction, relationship mapping, and multi-hop traversal for complex question answering.",
  },
  {
    title: "Google Cloud ML Pipeline",
    stack: "Vertex AI, BigQuery, TensorFlow, Docker",
    detail:
      "Production training and serving flow with BigQuery preprocessing, custom TensorFlow containers, HPO via Vertex AI Experiments, and monitored endpoint deployment.",
  },
  {
    title: "Character-Level GPT",
    stack: "PyTorch, CUDA, Transformers",
    detail:
      "Trained a language model from scratch on Tiny Shakespeare and tuned overfitting with dropout, learning-rate scheduling, and data augmentation strategies.",
  },
  {
    title: "Real-Time Voice AI Agent",
    stack: "LiveKit, WebRTC, Deepgram, ElevenLabs, Gemini API",
    detail:
      "Streaming voice-to-voice agent with sub-3 second round-trip latency using real-time STT, LLM reasoning, neural TTS, memory, and turn management.",
  },
  {
    title: "Security Vulnerability Research",
    stack: "Cryptanalysis, XOR Key Stream Extraction",
    detail:
      "Performed known-plaintext cryptanalysis on ColdFusion CFMX_COMPAT and published a vulnerability report rated CVSS 8.1 (High).",
  },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI / ML Systems",
    icon: BrainCircuit,
    skills: [
      "LLM orchestration",
      "Multi-agent systems",
      "RAG / GraphRAG / CAG",
      "Knowledge graphs",
      "Prompt engineering",
      "Model evaluation",
      "PyTorch + TensorFlow",
      "Voice pipelines",
    ],
  },
  {
    title: "Cloud & MLOps",
    icon: Cloud,
    skills: [
      "Vertex AI",
      "BigQuery",
      "Cloud Run + Functions",
      "GKE",
      "AWS Lambda / ECS / EC2",
      "Docker + Kubernetes",
      "GitHub Actions",
      "Jenkins CI/CD",
    ],
  },
  {
    title: "Product Engineering",
    icon: Code2,
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Angular",
      "Spring Boot",
      "Express.js",
    ],
  },
  {
    title: "Data & Runtime Infrastructure",
    icon: Rocket,
    skills: [
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Prisma",
      "ELK Stack",
      "LiveKit",
      "Vector databases",
    ],
  },
];

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: "Startup momentum",
    icon: Rocket,
    detail:
      "Co-founded Hinoun AI, scaled it to $7K+ MRR and 4,000+ users globally, and earned backing from Google Cloud for Startups and Microsoft for Startups Founders Hub.",
  },
  {
    title: "Enterprise AI impact",
    icon: Sparkles,
    detail:
      "At Cognite, improved retrieval quality for Atlas AI by 54%+ over baseline RAG and built model benchmarking plus deployment systems for industrial agents.",
  },
  {
    title: "Recognition",
    icon: Trophy,
    detail:
      "SOTI MVP Awards (2022, 2024), SOTI FLIP Programme Top 20 Global, Winner at SaaSathon 2020, and Runner-Up at IEEE .hack() 2020.",
  },
  {
    title: "Certifications",
    icon: BadgeCheck,
    detail:
      "Deep Learning Specialization by deeplearning.ai, Introduction to AI from IIT Delhi, and Ethical Hacking from IIT Madras.",
  },
];

const CONTACT_LINKS: ContactLink[] = [
  { label: "Email", value: "121yaseen@gmail.com", href: "mailto:121yaseen@gmail.com", icon: Mail },
  { label: "Phone", value: "+91 7561831313", href: "tel:+917561831313", icon: Phone },
  { label: "Location", value: "Kochi, India", href: "https://maps.google.com/?q=Kochi,India", icon: MapPin },
  { label: "GitHub", value: "github.com/121yaseen", href: "https://github.com/121yaseen", icon: Github },
  {
    label: "Portfolio",
    value: "121yaseen.github.io",
    href: "https://121yaseen.github.io",
    icon: ArrowUpRight,
  },
];

const glassCardClassName =
  "rounded-[1.75rem] border border-white/70 bg-white/72 p-5 shadow-[0_18px_50px_-34px_rgba(15,23,42,0.42)] backdrop-blur-xl";

function MetricGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {METRICS.map((item) => (
        <div key={item.label} className={`${glassCardClassName} min-h-[9rem]`}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-600">{item.label}</p>
          <p className="mt-4 font-display text-3xl text-slate-950">{item.value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
        </div>
      ))}
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="space-y-4">
      <MetricGrid />

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
        <div className={glassCardClassName}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Experience</p>
          <div className="mt-5 space-y-5">
            {EXPERIENCE.map((item) => (
              <div key={`${item.company}-${item.role}`} className="border-l border-slate-200 pl-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{item.role}</h3>
                    <p className="text-sm font-medium text-slate-600">{item.company}</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.period}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className={glassCardClassName}>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-sky-600" />
              <p className="text-base font-semibold text-slate-950">Education</p>
            </div>
            <p className="mt-4 text-lg font-semibold text-slate-900">B.Tech (Honours) in Computer Science & Engineering</p>
            <p className="mt-1 text-sm text-slate-600">Mar Athanasius College of Engineering, Kothamangalam</p>
            <p className="mt-3 text-sm font-medium text-slate-700">2017 - 2021 · CGPA 8.7 / 10</p>
          </div>

          <div className={glassCardClassName}>
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-fuchsia-600" />
              <p className="text-base font-semibold text-slate-950">What stands out</p>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>Built across both enterprise AI platforms and founder-led product environments.</li>
              <li>Repeatedly optimized for the hard trade-offs: latency, cost, accuracy, and deployment safety.</li>
              <li>Comfortable shipping the surrounding product layer, not just the model pipeline.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {PROJECTS.map((item) => (
        <article key={item.title} className={`${glassCardClassName} flex min-h-[14rem] flex-col`}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-600">{item.stack}</p>
          <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.detail}</p>
          {item.href && (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-sky-700 hover:text-sky-900 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              View public code
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function SkillsPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {SKILL_GROUPS.map((group) => {
        const Icon = group.icon;

        return (
          <article key={group.title} className={glassCardClassName}>
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-sky-600" />
              <h3 className="text-lg font-semibold text-slate-950">{group.title}</h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-200 bg-white/85 px-3 py-1.5 text-sm font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ImpactPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {HIGHLIGHTS.map((item) => {
        const Icon = item.icon;

        return (
          <article key={item.title} className={`${glassCardClassName} min-h-[12.5rem]`}>
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-fuchsia-600" />
              <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{item.detail}</p>
          </article>
        );
      })}
    </div>
  );
}

function ContactPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {CONTACT_LINKS.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className={`${glassCardClassName} group block transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-sky-600" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
              </div>
              <p className="mt-4 text-lg font-semibold text-slate-950">{item.value}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-sky-700">
                Open
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
            </a>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className={glassCardClassName}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Best fit</p>
          <p className="mt-4 text-2xl font-semibold text-slate-950">AI engineering roles that need both systems depth and product delivery.</p>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Strongest fit: agentic AI, GraphRAG, voice AI, evaluation infrastructure, and full-stack AI products that need to survive real latency and cost constraints.
          </p>
        </div>

        <div className={glassCardClassName}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Current focus</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {["Agentic AI", "GraphRAG", "Voice AI", "Model routing", "Vertex AI", "Full-stack product work"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white/85 px-3 py-1.5 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioPanels({ activeTab }: { activeTab: DockTabId }) {
  const copy = TAB_COPY[activeTab];

  return (
    <div className="w-full max-w-6xl">
      <AnimatePresence mode="wait">
        <motion.section
          key={activeTab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/62 p-6 shadow-[0_30px_80px_-42px_rgba(15,23,42,0.45)] backdrop-blur-2xl sm:p-8"
        >
          <div className="pointer-events-none absolute -left-10 top-0 h-36 w-36 rounded-full bg-sky-200/55 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-8 h-32 w-32 rounded-full bg-fuchsia-200/50 blur-3xl" />

          <div className="relative">
            <div className="mb-8 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">{copy.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl text-slate-950 sm:text-4xl">{copy.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{copy.description}</p>
            </div>

            {activeTab === "me" && <AboutPanel />}
            {activeTab === "projects" && <ProjectsPanel />}
            {activeTab === "skills" && <SkillsPanel />}
            {activeTab === "fun" && <ImpactPanel />}
            {activeTab === "contact" && <ContactPanel />}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
