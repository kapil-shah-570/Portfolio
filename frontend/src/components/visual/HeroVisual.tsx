import { HeroDeck, type HeroSlide } from "./HeroDeck";
import { OrbitRing } from "./OrbitRing";
import { Scene3D } from "./Scene3D";
import type { Photo } from "@/lib/types";

type HeroProjectPreview = {
  slug: string;
  title: string;
  image?: string;
};

const orbitItems = ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "AWS", "Docker", "Flutter"];


export function HeroVisual({ projects = [], photos = [] }: { projects?: HeroProjectPreview[]; photos?: Photo[] }) {
  // Photos come from the admin ("Site images", placement: Home page hero).
  const personalSlides: HeroSlide[] = photos.map((photo) => ({
    src: photo.image,
    alt: photo.title,
    kicker: photo.kicker ?? "",
    title: photo.title,
    text: photo.text ?? "",
    local: photo.image.startsWith("/"),
    focus: photo.focus || undefined,
  }));

  // Up to three project screenshots join the deck after the personal photos.
  const projectSlides: HeroSlide[] = projects
    .filter((project): project is HeroProjectPreview & { image: string } => /^https?:\/\//.test(project.image ?? ""))
    .slice(0, 3)
    .map((project) => ({
      src: project.image,
      alt: `Screenshot of ${project.title}`,
      kicker: "Latest work",
      title: project.title,
      text: "Tap to view the project →",
      contain: true,
      href: `/projects/${project.slug}`,
    }));

  return (
    <Scene3D className="hero3d" intensity={14}>
      <div className="hero3d-stage" data-stage>
        <div className="hero3d-glow" aria-hidden="true" />
        <div className="hero3d-grid" aria-hidden="true" />

        <HeroDeck slides={[...personalSlides, ...projectSlides]} />

        <OrbitRing items={orbitItems} />

        <div className="hero3d-float hero3d-float-status">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <strong>Open to work</strong>
            <small>Freelance &amp; full-time</small>
          </span>
        </div>

        <div className="hero3d-float hero3d-float-code" aria-hidden="true">
          <code>
            <span className="tok-key">const</span> stack = [<br />
            &nbsp;&nbsp;<span className="tok-str">&apos;Next.js&apos;</span>, <span className="tok-str">&apos;Node&apos;</span>,<br />
            &nbsp;&nbsp;<span className="tok-str">&apos;MongoDB&apos;</span>, <span className="tok-str">&apos;AWS&apos;</span><br />
            ]
          </code>
        </div>
      </div>
    </Scene3D>
  );
}
