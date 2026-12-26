"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  MessagesSquare,
  CheckCircle2,
  Code2,
  Database,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Experience page ke expertise cards ka hi khulasa: koi nayi claim ya number nahi.
const AREAS = [
  {
    id: "fullstack",
    icon: Code2,
    title: "Full Stack Development",
    short: "Modern websites and web applications.",
    description:
      "Responsive websites and web applications built on a scalable architecture, from the interface to the data behind it.",
    tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "saas",
    icon: Rocket,
    title: "SaaS Development",
    short: "Business platforms and scalable products.",
    description:
      "Business platforms, dashboards, authentication systems and product architecture that can grow with the business.",
    tags: ["SaaS", "Firebase", "Redux Toolkit", "APIs"],
  },
  {
    id: "ai",
    icon: MessagesSquare,
    title: "AI Chatbot Automation",
    short: "Intelligent assistants and automation workflows.",
    description:
      "Intelligent assistants and automated customer communication experiences that save time for both teams and customers.",
    tags: ["OpenAI", "ManyChat", "AI Integration", "Automation"],
  },
  {
    id: "backend",
    icon: Database,
    title: "Backend and Database",
    short: "Reliable data and application workflows.",
    description:
      "Structured data, backend services and reliable application workflows that keep products consistent and secure.",
    tags: ["Firestore", "REST APIs", "Authentication", "Database Design"],
  },
];

const POINTS = ["Continuous Learning", "Project Focused", "Business Solutions"];

// Scroll par ek baar andar aane ka halka reveal (reduced motion mein seedha).
function useShown() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

const reveal = (shown, delay = 0) => ({
  className: cn(
    "transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
    shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
  ),
  style: { transitionDelay: shown ? `${delay}ms` : "0ms" },
});

const AUTO_MS = 7000;

// children = <ExperienceTimeline entries={...} /> (server page se aata hai), hasError = load fail hua ya nahi.
export function ExperienceSectionClient({ children = null, hasError = false }) {
  const [ref, shown] = useShown();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true); // user ne khud chuna to band
  const [hold, setHold] = useState(false); // hover/focus mein ruk jata hai
  const tabs = useRef([]);
  const bar = useRef(null);
  const journeyRef = useRef(null);
  const journeyBar = useRef(null);

  // Scroll animation: blobs parallax + journey ka progress bar (sirf CSS variable/transform, re-render nahi).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = ref.current;
      if (sec) {
        const r = sec.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
        sec.style.setProperty("--p", p.toFixed(3));
      }
      const j = journeyRef.current;
      if (j && journeyBar.current) {
        const r = j.getBoundingClientRect();
        const k = (window.innerHeight * 0.6 - r.top) / Math.max(1, r.height);
        journeyBar.current.style.transform = `scaleX(${Math.max(0, Math.min(1, k))})`;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

  // Autoplay: har area ~7s, progress bar active card ke neeche chalta hai.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!shown || !auto || reduce) {
      if (bar.current) bar.current.style.transform = "scaleX(0)";
      return undefined;
    }
    let raf = 0;
    let t0 = performance.now();
    let last = t0;
    let elapsed = 0;
    const tick = (now) => {
      if (!hold) elapsed += now - last;
      last = now;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, elapsed / AUTO_MS)})`;
      if (elapsed >= AUTO_MS) {
        setActive((a) => (a + 1) % AREAS.length);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, auto, hold, active]);

  function choose(i) {
    setAuto(false);
    setActive(i);
  }

  // Tabs ka keyboard: arrows, Home, End (focus bhi saath chalta hai).
  function onKeyDown(e) {
    const last = AREAS.length - 1;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next == null) return;
    e.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className="relative isolate overflow-hidden border-y border-border/60 bg-muted/20 py-24 md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 -z-10 size-96 rounded-full bg-primary/10 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 -z-10 size-96 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: kahani aur CTA */}
          <div className="lg:sticky lg:top-28">
            <div {...reveal(shown)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full rounded-full bg-primary/60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                <BriefcaseBusiness className="size-4" aria-hidden="true" />
                Professional Journey
              </span>
            </div>

            <h2 id="experience-heading" className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
              <span {...reveal(shown, 80)} className={cn("block", reveal(shown, 80).className)}>Learning, Building &amp;</span>
              <span {...reveal(shown, 180)} className={cn("mt-2 block text-primary", reveal(shown, 180).className)}>Growing Every Day.</span>
            </h2>

            <div {...reveal(shown, 280)}>
              <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground">
                Explore my journey as a developer, my technical expertise, independent product development and
                experience building modern digital solutions.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" aria-label="Working style">
                {POINTS.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/experience"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:hover:translate-y-0"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[400%] motion-reduce:hidden" />
                  <span className="relative">Explore My Experience</span>
                  <ArrowUpRight className="relative size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </Link>

                <Link
                  href="/projects"
                  className="group/p inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="relative">
                    See my projects
                    <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover/p:scale-x-100" />
                  </span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover/p:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: chun kar dekho (focus explorer) */}
          <div {...reveal(shown, 200)}>
            <div role="tablist" aria-label="Development focus areas" aria-orientation="vertical" onKeyDown={onKeyDown} className="space-y-3">
              {AREAS.map((a, i) => {
                const on = i === active;
                const Icon = a.icon;
                return (
                  <button
                    key={a.id}
                    ref={(el) => { tabs.current[i] = el; }}
                    type="button"
                    role="tab"
                    id={`exp-tab-${a.id}`}
                    aria-selected={on}
                    aria-controls={`exp-panel-${a.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(i)}
                    onMouseEnter={(e) => { if (e.pointerType === "mouse" || !e.pointerType) setActive(i); }}
                    className={cn(
                      "group relative flex w-full items-center gap-5 overflow-hidden rounded-2xl border p-5 text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring sm:p-6",
                      on
                        ? "border-primary/50 bg-card shadow-lg motion-safe:-translate-y-0.5"
                        : "border-border bg-card/60 hover:border-primary/30 hover:bg-card",
                    )}
                  >
                    {/* active side bar */}
                    <span aria-hidden="true" className={cn("absolute inset-y-3 left-0 w-1 origin-center rounded-r-full bg-primary transition-transform duration-300", on ? "scale-y-100" : "scale-y-0")} />
                    <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-300", on ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary group-hover:scale-110")}>
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="text-xs font-medium text-muted-foreground">0{i + 1} / Development focus</span>
                      <span className="mt-1 block font-bold sm:text-lg">{a.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-muted-foreground">{a.short}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn("size-5 shrink-0 transition-all duration-300", on ? "translate-x-0.5 -translate-y-0.5 text-primary" : "text-muted-foreground group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary")}
                    />
                  </button>
                );
              })}
            </div>

            {/* Detail panel: sab ek hi cell mein, sirf active dikhta hai (layout nahi hilta) */}
            <div className="mt-4 grid">
              {AREAS.map((a, i) => {
                const on = i === active;
                return (
                  <div
                    key={a.id}
                    id={`exp-panel-${a.id}`}
                    role="tabpanel"
                    aria-labelledby={`exp-tab-${a.id}`}
                    aria-hidden={!on}
                    className={cn(
                      "relative col-start-1 row-start-1 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-6 transition-all duration-500 sm:p-7",
                      on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0 motion-reduce:translate-y-0",
                    )}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/15 blur-2xl" />
                    <p className="relative text-sm leading-7 text-muted-foreground">{a.description}</p>
                    <ul className="relative mt-5 flex flex-wrap gap-2" aria-label={`${a.title} technologies`}>
                      {a.tags.map((t, k) => (
                        <li
                          key={t}
                          style={{ transitionDelay: on ? `${120 + k * 60}ms` : "0ms" }}
                          className={cn(
                            "rounded-lg border border-border bg-background/70 px-3 py-1.5 text-xs font-medium transition-all duration-500 hover:border-primary/40 hover:text-primary motion-reduce:transition-none",
                            on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 motion-reduce:translate-y-0",
                          )}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* My Professional Journey: experience page wali timeline yahin */}
        <div ref={journeyRef} id="home-journey" className="mt-24 scroll-mt-24 border-t border-border/60 pt-16">
          <div {...reveal(shown, 0)}>
            <h3 className="text-2xl font-bold tracking-tight sm:text-4xl">My Professional Journey</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Development experience, independent work and published career milestones.
            </p>
            <div aria-hidden="true" className="mt-6 h-0.5 w-full max-w-md overflow-hidden rounded-full bg-border motion-reduce:hidden">
              <div ref={journeyBar} className="h-full origin-left scale-x-0 bg-primary" />
            </div>
          </div>

          <div className="mt-10">
            {hasError ? (
              <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center text-sm text-muted-foreground">
                Experience information is temporarily unavailable. Please try again later.
              </div>
            ) : children ? (
              children
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
                Experience entries will appear here once they are published.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
