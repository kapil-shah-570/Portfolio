import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionIntro } from '@/components/shared/SectionIntro';
import { TiltCard } from '@/components/visual/TiltCard';
import type { Project } from '@/lib/types';

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const selectedProjects = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
  ].slice(0, 3);

  if (selectedProjects.length === 0) return null;

  return (
    <section id="projects" className="sx-section" aria-labelledby="about-projects-heading">
      <div className="container-x">
        <SectionIntro
          id="about-projects-heading"
          kicker="Selected work"
          title="Projects I have built"
          text="Personal and professional work that shows design, engineering, and product thinking."
          action={<Link href="/projects" className="btn btn-ghost btn-sm">All projects <ArrowRight size={15} aria-hidden="true" /></Link>}
        />
        <div className="grid sx-grid sx-grid-3">
          {selectedProjects.map((project) => (
            <TiltCard key={project._id}>
              <Link href={`/projects/${project.slug}`} className="sx-card-link">
                <article className="sx-card">
                  <div className="sx-media">
                    {project.image
                      ? <img src={project.image} alt="" loading="lazy" />
                      : <div className="home-image-placeholder" aria-hidden="true"><span>{project.title}</span></div>}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.tags && project.tags.length > 0 && (
                    <div className="sx-chips">{project.tags.slice(0, 4).map((tag) => <span key={tag} className="sx-chip">{tag}</span>)}</div>
                  )}
                </article>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
