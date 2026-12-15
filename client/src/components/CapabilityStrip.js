"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/config";

// Slow services ticker under the hero. The loop only runs while the strip is
// on screen (and not under reduced motion); the duplicate group is aria-hidden.
export default function CapabilityStrip() {
  const ref = useRef(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {SERVICES.map((service) => (
        <Fragment key={service.slug}>
          <span className="marquee-item">{service.title.replace(" Services", "")}</span>
          <span className="marquee-dot" aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section ref={ref} className={`capability-strip${running ? " is-running" : ""}`} aria-label="Services at a glance">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </section>
  );
}
