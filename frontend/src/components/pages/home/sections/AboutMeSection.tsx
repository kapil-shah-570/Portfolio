import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TiltCard } from '@/components/visual/TiltCard';

const strengths = [
  'Full-stack delivery across frontend, backend, and deployment.',
  'Clean architecture, performance, and maintainable code by default.',
  'Responsive, accessible interfaces built for real business use.',
  'Modern JavaScript and TypeScript, APIs, databases, and cloud hosting.',
];

const focusAreas = [
  'Web & mobile applications',
  'REST APIs & integrations',
  'Scalable architecture',
  'Cloud deployment & CI/CD',
  'Performance & accessibility',
  'Testing & code quality',
];

export default function AboutMeSection() {
  return (
    <section id="about" className="sx-section" aria-labelledby="home-about-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div data-reveal>
          <p className="sx-kicker">About me</p>
          <h2 id="home-about-heading" className="sx-title">
            Full-stack developer turning ideas into <span className="sx-gradient-text">reliable products.</span>
          </h2>
          <p className="sx-text">
            I’m Kapil Kumar Mahato, a web and mobile app developer based in Kathmandu. I design and build
            complete products, from interface and API to database and deployment, with a strong focus on
            user experience and code that stays easy to change.
          </p>
          <ul className="sx-list">
            {strengths.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link href="/about" className="btn btn-ghost mt-8">
            More about me <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <TiltCard>
          <div className="sx-card p-7 sm:p-9">
            <div className="sx-card-top">
              <p className="sx-kicker">Focus areas</p>
              <span className="sx-index">06</span>
            </div>
            <div className="mt-6">
              {focusAreas.map((item, index) => (
                <div key={item} className="sx-focus-row">
                  <span>{item}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
