import { Blocks, BookOpenCheck, Gauge, LockKeyhole, Wrench } from "lucide-react";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { TiltCard } from "@/components/visual/TiltCard";

const principles = [
  { title: "Modular architecture", description: "Focused components, modules, and services that are easy to understand and change.", icon: Blocks },
  { title: "Performance & usability", description: "Responsive layouts, fast loading, accessibility, and clear user journeys.", icon: Gauge },
  { title: "Security by design", description: "Input validation, authentication, authorisation, and safe configuration from the start.", icon: LockKeyhole },
  { title: "Testing & documentation", description: "Verify important behaviour and document setup, APIs, and technical decisions.", icon: BookOpenCheck },
  { title: "Continuous improvement", description: "Feedback, monitoring, and code review to find and fix weak points.", icon: Wrench },
];

export default function DevelopmentApproach() {
  return (
    <section id="approach" className="sx-section" aria-labelledby="approach-heading">
      <div className="container-x">
        <SectionIntro
          id="approach-heading"
          kicker="Engineering principles"
          title="My approach to software development"
          text="Great software balances functionality, usability, performance, security, and maintainability. It is about thoughtful architecture and dependable delivery, not just writing code."
        />
        <div className="grid sx-grid sx-grid-3">
          {principles.map(({ title, description, icon: Icon }, index) => (
            <TiltCard key={title}>
              <article className="sx-card">
                <div className="sx-card-top">
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <span className="sx-index">PRINCIPLE {String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
