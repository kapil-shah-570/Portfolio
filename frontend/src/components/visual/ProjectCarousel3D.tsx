import Link from "next/link";
import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

export type CarouselProject = { slug: string; title: string; image?: string; featured?: boolean };

const MIN_PANELS = 6;
const monogram = (title: string) => title.split(/[\s–-]+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

/**
 * Every project image on a spinning 3D ring. With few projects the list repeats so the
 * ring stays full. Spins continuously, leans toward the pointer (Scene3D) and pauses on
 * hover so a panel can be clicked. Purely decorative for assistive tech: the grid below
 * lists the same projects accessibly.
 */
export function ProjectCarousel3D({ projects }: { projects: CarouselProject[] }) {
  const source = projects.length ? projects : [{ slug: "", title: "Your next project" }];
  const panels: CarouselProject[] = [];
  while (panels.length < Math.max(MIN_PANELS, source.length)) panels.push(source[panels.length % source.length]);
  const count = panels.length;

  return (
    <Scene3D className="pc3d" intensity={10}>
      <div className="pc3d-stage" data-stage aria-hidden="true">
        <div className="pc3d-glow" />
        <div className="pc3d-tilt" style={{ "--n": count } as CSSProperties}>
          <div className="pc3d-floor"><span /></div>
          <div className="pc3d-ring">
            {panels.map((project, index) => {
              const face = (
                <>
                  <div className="pc3d-front">
                    {project.image
                      ? <img src={project.image} alt="" loading={index < 3 ? "eager" : "lazy"} />
                      : <div className="pc3d-placeholder"><b>{monogram(project.title)}</b></div>}
                    <span className="pc3d-shine" />
                    <span className="pc3d-caption">
                      {project.featured && <small>Featured</small>}
                      <strong>{project.title}</strong>
                    </span>
                  </div>
                  <div className="pc3d-back"><b>{monogram(project.title)}</b></div>
                </>
              );
              return (
                <div key={index} className="pc3d-panel" style={{ "--i": index } as CSSProperties}>
                  {project.slug
                    ? <Link href={`/projects/${project.slug}`} tabIndex={-1} className="pc3d-link">{face}</Link>
                    : <div className="pc3d-link">{face}</div>}
                </div>
              );
            })}
          </div>
        </div>
        <div className="pc3d-core"><span>{projects.length}</span><small>{projects.length === 1 ? "project" : "projects"}</small></div>
      </div>
    </Scene3D>
  );
}
