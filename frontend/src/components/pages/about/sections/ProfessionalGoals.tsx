import { Cloud, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { TiltCard } from "@/components/visual/TiltCard";

const goals = [
  { title: "Full-stack engineering", description: "Deepen frontend, backend, API design, and software architecture skills.", icon: Target },
  { title: "Production-ready products", description: "Ship useful applications with maintainable code, documentation, and reliable behaviour.", icon: TrendingUp },
  { title: "Cloud & infrastructure", description: "Grow hands-on experience with AWS services, hosting, permissions, and monitoring.", icon: Cloud },
  { title: "Security & quality", description: "Raise the bar on testing, secure coding, accessibility, and performance.", icon: ShieldCheck },
  { title: "Collaboration & open source", description: "Contribute to team projects, learn through code review, and share useful work.", icon: Users },
];

export default function ProfessionalGoals() {
  return (
    <section id="goals" className="sx-section" aria-labelledby="goals-heading">
      <div className="container-x">
        <SectionIntro
          id="goals-heading"
          kicker="What’s next"
          title="Professional goals"
          text="Five areas I am actively investing in as I grow as a software engineer."
        />
        <div className="grid sx-grid sx-grid-3">
          {goals.map(({ title, description, icon: Icon }, index) => (
            <TiltCard key={title}>
              <article className="sx-card">
                <div className="sx-card-top">
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <span className="sx-index">GOAL {String(index + 1).padStart(2, "0")}</span>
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
