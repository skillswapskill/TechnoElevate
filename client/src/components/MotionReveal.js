"use client";

import { useEffect, useRef, useState } from "react";

// Opt-in scroll reveal for lists that appear as lists (service cards).
// Without `animate` this is a plain wrapper, so content is never hidden by
// default: the armed state is only applied by JS to below-fold elements, and
// reduced-motion / no-IntersectionObserver fall straight through to visible.
export default function MotionReveal({ children, className = "", delay = 0, y = 24, animate = false }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle");

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setState("in");
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setState("in");
      return;
    }
    setState("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate]);

  const cls = ["motion-reveal", state === "armed" ? "is-armed" : "", state === "in" ? "is-in" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={cls}
      style={{
        "--reveal-distance": `${y}px`,
        transitionDelay: animate && delay ? `${delay}s` : undefined,
      }}
    >
      {children}
    </div>
  );
}
