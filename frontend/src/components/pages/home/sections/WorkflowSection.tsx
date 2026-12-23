import { SectionIntro } from '@/components/shared/SectionIntro';
import { TiltCard } from '@/components/visual/TiltCard';

const workflowSteps = [
  { title: 'Discover', description: 'Clarify goals, users, and constraints, and agree on what success looks like.' },
  { title: 'Design', description: 'Shape structure, flows, and interface patterns before a line of production code.' },
  { title: 'Build', description: 'Develop frontend, backend, and data layers in small, reviewable increments.' },
  { title: 'Test', description: 'Validate behaviour, accessibility, and performance under real conditions.' },
  { title: 'Launch', description: 'Ship production builds with the right configuration, hosting, and monitoring.' },
  { title: 'Support', description: 'Measure, maintain, and improve the product as requirements evolve.' },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="sx-section" aria-labelledby="workflow-heading">
      <div className="container-x">
        <SectionIntro
          id="workflow-heading"
          kicker="How I work"
          title={<>A clear process from idea to <span className="sx-gradient-text">launch.</span></>}
          text="Predictable steps, frequent check-ins, and no surprises at handover."
        />
        <div className="grid sx-grid sx-grid-3">
          {workflowSteps.map((step, index) => (
            <TiltCard key={step.title}>
              <article className="sx-card">
                <span className="sx-step-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
