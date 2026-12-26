import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Rocket,
  Sparkles,
  Layers3,
  Database,
  Bot,
  Globe2,
  Workflow,
  CheckCircle2,
  Zap,
  Terminal,
  ExternalLink,
} from "lucide-react";

import { getPublishedExperience } from "@/services/experience.service";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata = {
  title: "Professional Experience | Zubair Developer",
  description:
    "Discover my development journey, professional experience, SaaS projects, web development skills and AI chatbot automation expertise.",
  alternates: {
    canonical: "/experience",
  },
};

const expertise = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Modern, responsive websites and web applications built with scalable architecture.",
    tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
  },
  {
    icon: Layers3,
    title: "SaaS Engineering",
    description:
      "Business platforms, dashboards, authentication systems and product architecture.",
    tags: ["SaaS", "Firebase", "Redux Toolkit", "APIs"],
  },
  {
    icon: Bot,
    title: "AI & Chatbot Automation",
    description:
      "Intelligent assistants and automated customer communication experiences.",
    tags: ["OpenAI", "ManyChat", "AI Integration", "Automation"],
  },
  {
    icon: Database,
    title: "Backend & Database",
    description:
      "Structured data, backend services and reliable application workflows.",
    tags: ["Firestore", "REST APIs", "Authentication", "Database Design"],
  },
];

const workingPrinciples = [
  {
    icon: Sparkles,
    title: "Continuous Learning",
    description:
      "Constantly exploring modern technologies and improving development skills.",
  },
  {
    icon: Workflow,
    title: "Problem Solving",
    description:
      "Turning business requirements into practical digital solutions.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Prioritizing speed, accessibility, responsive design and maintainability.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary" />
        {eyebrow}
      </div>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function StatCard({ icon: Icon, value, label, description }) {
  return (
    <div className="group rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
      <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
        <Icon className="size-5" />
      </div>

      <p className="text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-2 font-semibold">{label}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export default async function ExperiencePage() {
  let entries = [];
  let hasError = false;

  try {
    const result = await getPublishedExperience();
    entries = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("[experience] Failed to load entries:", error);
    hasError = true;
  }

  const stats = [
    {
      icon: BriefcaseBusiness,
      value: entries.length,
      label: "Experience Entries",
      description: "Published career and development milestones.",
    },
    {
      icon: Code2,
      value: "Full Stack",
      label: "Development",
      description: "Modern frontend and backend application development.",
    },
    {
      icon: Rocket,
      value: "SaaS",
      label: "Product Engineering",
      description: "Building practical digital products and platforms.",
    },
    {
      icon: Bot,
      value: "AI + Automation",
      label: "Innovation",
      description: "Intelligent assistants and chatbot workflows.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 size-[500px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 size-[450px] rounded-full bg-primary/5 blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(currentColor 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-36">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="size-4" />
              My Professional Journey
              <span className="size-1.5 rounded-full bg-primary" />
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Building Skills.
              <span className="mt-2 block text-primary">
                Creating Solutions.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              I am a Full Stack Web Developer and AI Chatbot Automation
              Developer focused on building modern websites, SaaS applications
              and intelligent business solutions. My journey combines continuous
              learning, independent product development and practical
              problem-solving.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold transition-all hover:border-primary/50 hover:text-primary"
              >
                Explore My Projects
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Continuous Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Project Focused
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Business Solutions
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Developer Profile
                  </p>
                  <h2 className="mt-2 text-xl font-bold">Zubair Developer</h2>
                </div>

                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Terminal className="size-6" />
                </div>
              </div>

              <div className="rounded-2xl border border-border/70 bg-background p-5 font-mono text-sm">
                <p className="text-muted-foreground">
                  {"// My development focus"}
                </p>

                <p className="mt-4">
                  <span className="text-primary">const</span> developer = {"{"}
                </p>

                <div className="space-y-3 py-3 pl-5">
                  <p>
                    role:{" "}
                    <span className="text-primary">&quot;Full Stack&quot;</span>
                    ,
                  </p>
                  <p>
                    focus:{" "}
                    <span className="text-primary">&quot;SaaS&quot;</span>,
                  </p>
                  <p>
                    automation:{" "}
                    <span className="text-primary">&quot;AI&quot;</span>,
                  </p>
                  <p>
                    mindset:{" "}
                    <span className="text-primary">&quot;Build&quot;</span>,
                  </p>
                </div>

                <p>{"}"}</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: Globe2, name: "Web Development" },
                  { icon: Rocket, name: "SaaS Products" },
                  { icon: Bot, name: "AI Chatbots" },
                  { icon: Database, name: "Backend Systems" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 rounded-xl border border-border/60 bg-background p-3 text-xs font-medium"
                  >
                    <item.icon className="size-4 shrink-0 text-primary" />
                    {item.name}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-primary/5 p-4">
                <div>
                  <p className="text-sm font-semibold">Always Improving</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Learning. Building. Growing.
                  </p>
                </div>
                <Sparkles className="size-6 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="At A Glance"
          title="My Development Focus"
          description="An overview of my professional direction and the areas I focus on while building digital products."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="border-y border-border/60 bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Career Timeline"
            title="My Professional Journey"
            description="Explore my development experience, independent work, technical growth and published career milestones."
          />

          {hasError ? (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-10 text-center">
              <BriefcaseBusiness className="mx-auto mb-4 size-10 text-destructive" />
              <h3 className="text-xl font-bold">Unable to Load Experience</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Experience information is temporarily unavailable. Please try
                again later.
              </p>
            </div>
          ) : entries.length > 0 ? (
            <ExperienceTimeline entries={entries} />
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
              <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BriefcaseBusiness className="size-7" />
              </div>

              <h3 className="text-2xl font-bold">Journey in Progress</h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                New development experiences and professional milestones will be
                published here as my journey grows.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="What I Build & Work With"
          description="My technical focus spans modern frontend development, backend systems, SaaS architecture and AI-powered automation."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {expertise.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-9"
            >
              <div className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/15" />

              <div className="relative">
                <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="size-7" />
                </div>

                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  0{index + 1} / Expertise
                </span>

                <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WORKING PRINCIPLES */}
      <section className="border-y border-border/60 bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <SectionHeading
            eyebrow="My Approach"
            title="How I Approach Development"
            description="Good development is more than writing code. It is about understanding problems, choosing the right solutions and creating useful experiences."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {workingPrinciples.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <item.icon className="mb-6 size-8 text-primary" />

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/[0.04]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 lg:py-32">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <Rocket className="size-8" />
          </div>

          <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Have an Idea?
            <span className="block mt-2 text-primary">
              Let&apos;s Build Something Great.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground">
            Need a modern website, a scalable SaaS application or intelligent
            chatbot automation? Let&apos;s discuss your next project.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              Start a Project
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-4 text-sm font-semibold transition-all hover:border-primary/50 hover:text-primary"
            >
              View Portfolio
              <ExternalLink className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
