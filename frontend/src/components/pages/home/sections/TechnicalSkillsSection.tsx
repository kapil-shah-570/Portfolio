import { Cloud, Database, GitBranch, Layers, Monitor, Server } from 'lucide-react';
import { SectionIntro } from '@/components/shared/SectionIntro';
import { TiltCard } from '@/components/visual/TiltCard';

const skillGroups = [
  { title: 'Frontend', description: 'Responsive, accessible interfaces and modern UI architecture.', icon: Monitor, skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Backend', description: 'Server-side logic, secure authentication, and robust APIs.', icon: Server, skills: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Middleware', 'Multer'] },
  { title: 'Databases', description: 'Data modelling and reliable application data management.', icon: Database, skills: ['MongoDB', 'MongoDB Atlas', 'Mongoose', 'PostgreSQL', 'Firebase'] },
  { title: 'Cloud', description: 'Cloud infrastructure, hosting, and production delivery.', icon: Cloud, skills: ['AWS EC2', 'S3', 'IAM', 'CloudFront', 'Route 53', 'CloudWatch'] },
  { title: 'DevOps', description: 'Version control, containers, and automated workflows.', icon: GitBranch, skills: ['Git', 'GitHub Actions', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Nginx'] },
  { title: 'Mobile & more', description: 'Cross-platform apps, fundamentals, and 3D on the web.', icon: Layers, skills: ['Flutter', 'Dart', 'Java', 'Python', 'DSA', 'Three.js', 'GSAP'] },
];

export default function TechnicalSkillsSection() {
  return (
    <section id="skills" className="sx-section" aria-labelledby="skills-heading">
      <div className="container-x">
        <SectionIntro
          id="skills-heading"
          kicker="Tech stack"
          title={<>Frontend, backend, databases, cloud and <span className="sx-gradient-text">DevOps.</span></>}
          text="The tools I use to build responsive experiences, reliable backend systems, and scalable applications."
        />
        <div className="grid sx-grid sx-grid-3">
          {skillGroups.map(({ title, description, icon: Icon, skills }, index) => (
            <TiltCard key={title}>
              <article className="sx-card">
                <div className="sx-card-top">
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <span className="sx-index">{String(index + 1).padStart(2, '0')} / {String(skillGroups.length).padStart(2, '0')}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="sx-chips">
                  {skills.map((skill) => <span key={skill} className="sx-chip">{skill}</span>)}
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
