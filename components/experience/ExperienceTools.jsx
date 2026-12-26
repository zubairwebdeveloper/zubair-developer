"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Upar patli progress line: page kitna parha ja chuka hai.
export function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-primary" />
    </div>
  );
}

// Sticky nav: jo section nazar aa raha ho wo highlight hota hai.
export function SectionNav({ items }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.href.slice(1))).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  function go(e, href) {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", href);
    setActive(href.slice(1));
  }

  return (
    <nav aria-label="On this page" className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-2 text-sm font-medium [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
        {items.map((n) => {
          const on = active === n.href.slice(1);
          return (
            <li key={n.href} className="shrink-0">
              <a
                href={n.href}
                onClick={(e) => go(e, n.href)}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "group/n relative block rounded-lg px-3.5 py-2 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-primary",
                )}
              >
                {n.label}
                <span
                  aria-hidden="true"
                  className={cn("absolute inset-x-3.5 bottom-1 h-px origin-left bg-primary transition-transform duration-300", on ? "scale-x-100" : "scale-x-0 group-hover/n:scale-x-100")}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Neeche scroll karne par "upar jao" button.
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={cn(
        "fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur outline-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}

// Count-up number: asli value screen reader ke liye rehti hai.
export function CountUp({ value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reducedMotion() || value === 0) {
      setN(value);
      return undefined;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">{n}</span>
    </>
  );
}

// Is page ka link copy karo (share ke liye).
export function CopyLink({ className }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard block ho to chup chaap */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={cn("inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      {done ? <Check className="size-4 text-emerald-500" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{done ? "Link copied" : "Copy page link"}</span>
    </button>
  );
}
