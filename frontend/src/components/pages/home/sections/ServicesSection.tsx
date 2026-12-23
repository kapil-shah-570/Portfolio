import { AppWindow, Code2, Database, LayoutTemplate, Rocket, Sparkles } from 'lucide-react';
import { SectionIntro } from '@/components/shared/SectionIntro';
import { TiltCard } from '@/components/visual/TiltCard';

const services = [
  { title: 'Business & portfolio websites', description: 'Fast, search-friendly marketing sites and personal brands built for clarity and conversion.', icon: LayoutTemplate },
  { title: 'Web applications', description: 'Dashboards, admin panels, and custom tools that solve real product and operations problems.', icon: AppWindow },
  { title: 'Backend & APIs', description: 'REST APIs, authentication, integrations, and server-side logic designed to scale.', icon: Database },
  { title: 'UI engineering', description: 'Component-driven, pixel-aware interfaces with motion that supports the content.', icon: Code2 },
  { title: 'Deployment & DevOps', description: 'Hosting, environments, Docker, and CI/CD pipelines for smooth, repeatable releases.', icon: Rocket },
  { title: 'Product iteration', description: 'Improving existing products with better UX, performance, and maintainability.', icon: Sparkles },
];

export default function ServicesSection() {
  return (
    <section id="services" className="sx-section" aria-labelledby="services-heading">
      <div className="container-x">
        <SectionIntro
          id="services-heading"
          kicker="What I do"
          title={<>Services from first sketch to <span className="sx-gradient-text">production.</span></>}
          text="End-to-end development, so you work with one person who understands the whole system."
        />
        <div className="grid sx-grid sx-grid-3">
          {services.map(({ title, description, icon: Icon }, index) => (
            <TiltCard key={title}>
              <article className="sx-card">
                <div className="sx-card-top">
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <span className="sx-index">{String(index + 1).padStart(2, '0')}</span>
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
