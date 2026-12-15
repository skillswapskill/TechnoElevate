"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import MotionReveal from "@/components/MotionReveal";

const stages = [
  {
    label: "Discover",
    title: "Find the signal in the noise.",
    description: "We start with your goals, your people, and the problem worth solving. No jargon-filled marathon meetings — just a focused conversation that creates clarity.",
    outcome: "A shared brief, clear priorities, and a practical next move.",
    points: ["Business goals and user needs", "Scope, priorities, and success criteria", "A roadmap everyone can understand"],
  },
  {
    label: "Design",
    title: "Give the idea a shape people love.",
    description: "We turn direction into intuitive screens, thoughtful journeys, and a system that feels unmistakably yours. Every detail earns its place.",
    outcome: "A clear experience you can see, feel, and respond to.",
    points: ["User flows and experience design", "A distinct, responsive visual system", "Feedback loops before development"],
  },
  {
    label: "Build",
    title: "Turn good decisions into real momentum.",
    description: "Our team brings the experience to life with clean engineering and visible progress. You always know what is moving, what is next, and why it matters.",
    outcome: "A reliable digital product, built with care and ready to grow.",
    points: ["Quality-focused development", "Regular, understandable updates", "Testing across real devices and flows"],
  },
  {
    label: "Launch",
    title: "Make the launch feel like a beginning.",
    description: "We help you ship with confidence, learn from real use, and keep improving. The finish line becomes a bright new starting point.",
    outcome: "A confident launch and a clear path for what comes next.",
    points: ["Launch readiness and final checks", "A smooth handover for your team", "Ongoing improvements as you grow"],
  },
];

export default function MomentumJourney() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section className="section" id="process">
      <div className="container">
        <MotionReveal>
          <div className="section-heading-row">
            <h2 className="section-title">Watch your idea come to life.</h2>
            <p className="section-sub">A good process should feel as thoughtful as the final product. Tap through our four-step journey and see how we turn a first conversation into meaningful progress.</p>
          </div>
        </MotionReveal>

        <MotionReveal>
          <div className="journey">
            <div className="journey-tabs" role="tablist" aria-label="Project journey stages">
              {stages.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  id={`journey-tab-${item.label}`}
                  aria-selected={index === active}
                  aria-controls="journey-panel"
                  key={item.label}
                  className={`journey-tab${index === active ? " active" : ""}`}
                  onClick={() => setActive(index)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="journey-panel" role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${stage.label}`} key={stage.label}>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
              <ul className="journey-points">
                {stage.points.map((point) => <li key={point}><Icon name="check" size={16} />{point}</li>)}
              </ul>
              <p className="journey-outcome"><strong>Outcome:</strong> {stage.outcome}</p>
            </div>

            <div className="journey-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setActive((current) => (current + 1) % stages.length)}
              >
                {active === stages.length - 1 ? "Replay the journey" : `Next: ${stages[active + 1].label}`}
                <Icon name="arrow" size={18} />
              </button>
              <Link href="#contact" className="text-link">Bring your idea to life <Icon name="arrow" size={17} /></Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
