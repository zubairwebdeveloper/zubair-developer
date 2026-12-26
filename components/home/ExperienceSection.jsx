import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Bot,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Modern websites and web applications.",
  },
  {
    icon: Rocket,
    title: "SaaS Development",
    description: "Business platforms and scalable products.",
  },
  {
    icon: Bot,
    title: "AI Chatbot Automation",
    description: "Intelligent assistants and automation workflows.",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-y border-border/60 bg-muted/20 py-24 md:py-28"
    >
      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <BriefcaseBusiness className="size-4" />
              Professional Journey
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
              Learning, Building &
              <span className="block mt-2 text-primary">
                Growing Every Day.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground">
              Explore my journey as a developer, my technical expertise,
              independent product development and experience building modern
              digital solutions.
            </p>

            <Link
              href="/experience"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              Explore My Experience
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                  <item.icon className="size-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    0{index + 1} / DEVELOPMENT FOCUS
                  </span>

                  <h3 className="mt-1 font-bold sm:text-lg">{item.title}</h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
