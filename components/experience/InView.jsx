"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Scroll par ek baar andar aane ka halka reveal. Reduced motion mein seedha dikhta hai.
// JS na chale to bhi content nazar aaye: pehle render par `shown` true hota hai agar observer maujood na ho.
export function InView({ children, className, delay = 0, y = 24 }) {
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms", transform: shown ? undefined : `translateY(${y}px)` }}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
