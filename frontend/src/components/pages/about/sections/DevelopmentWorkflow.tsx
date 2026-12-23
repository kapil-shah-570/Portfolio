import { Activity, ClipboardList, Cloud, Code2, Container, GitBranch, PanelsTopLeft, ShieldCheck } from "lucide-react";
import { SectionIntro } from "@/components/shared/SectionIntro";

const workflow = [
  { title: "Planning & requirements", description: "Understand the problem, the users, and the features, then plan the architecture.", icon: ClipboardList },
  { title: "UI/UX & architecture", description: "Design intuitive interfaces and plan the project structure, database schema, and API contracts.", icon: PanelsTopLeft },
  { title: "Development", description: "Build frontend components, backend services, and database integrations.", icon: Code2 },
  { title: "Version control", description: "Manage code with Git and GitHub: branches, reviews, and a clean history.", icon: GitBranch },
  { title: "Testing & optimisation", description: "Debug, validate behaviour, improve performance, and close security gaps.", icon: ShieldCheck },
  { title: "Containers & automation", description: "Standardise delivery with Docker and, where it helps, Kubernetes and CI/CD.", icon: Container },
  { title: "Cloud deployment", description: "Deploy to the right hosting or AWS setup, configure environments, verify production.", icon: Cloud },
  { title: "Monitoring & maintenance", description: "Watch application health, fix issues, and keep improving the product.", icon: Activity },
];

export default function DevelopmentWorkflow() {
  return (
    <section id="workflow" className="sx-section" aria-labelledby="about-workflow-heading">
      <div className="container-x">
        <SectionIntro
          id="about-workflow-heading"
          kicker="My process"
          title={<>How a project moves from idea to <span className="sx-gradient-text">production.</span></>}
          text="A structured approach that takes a project from its first conversation through release and ongoing improvement."
        />
        <ol className="sx-timeline">
          {workflow.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className="sx-timeline-item" data-reveal>
              <span className="sx-timeline-dot"><Icon size={18} aria-hidden="true" /></span>
              <div className="sx-card">
                <span className="sx-index">STEP {String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
