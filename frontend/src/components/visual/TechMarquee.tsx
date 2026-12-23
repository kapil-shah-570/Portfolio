const defaultItems = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL",
  "Tailwind CSS", "Flutter", "AWS", "Docker", "Kubernetes", "GitHub Actions", "GSAP",
];

export function TechMarquee({ items = defaultItems }: { items?: string[] }) {
  return (
    <div className="sx-marquee">
      <p className="sr-only">Technologies I work with: {items.join(", ")}.</p>
      <div className="sx-marquee-track" aria-hidden="true">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="sx-marquee-item">{item}</span>
        ))}
      </div>
    </div>
  );
}
