import { ArrowUpRight, Mail } from "lucide-react";
import type { SocialLink } from "@/lib/types";

const contactItems = [
  "Discuss a web or mobile application idea.",
  "Connect about development opportunities.",
  "Collaborate on a project or open-source work.",
  "Ask about the technologies used in my projects.",
  "Share feedback or professional suggestions.",
];

type ContactSectionProps = {
  email?: string;
  socials?: SocialLink[];
};

export default function ContactSection({
  email,
  socials = [],
}: ContactSectionProps) {
  const links = socials.flatMap((social) => {
    const url = social.url.trim();
    if (!url) return [];
    if (social.label.toLowerCase() === "email" && !url.startsWith("mailto:")) {
      return [{ ...social, url: `mailto:${url}` }];
    }
    return [{ ...social, url }];
  });

  return (
    <section id="contact" className="about-section">
      <div className="about-shell about-card p-7 sm:p-10 lg:p-14">
        <p className="about-kicker">Get in touch</p>
        <div className="mt-3 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Lets Build Something Meaningful</h2>
            <p className="mt-5 max-w-xl leading-7 text-neutral-400">
              Have a project idea, collaboration opportunity, or question? Send me an email and let’s connect.
            </p>
            {email && (
              <a href={`mailto:${email}`} className="btn btn-primary mt-7">
                <Mail size={18} /> Email me <ArrowUpRight size={16} />
              </a>
            )}
            {links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-5 text-sm text-neutral-300">
                {links.map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="about-link inline-flex items-center gap-2">
                    <ArrowUpRight size={17} /> {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold">Feel free to reach out to</h3>
            <ul className="mt-5 space-y-4">
              {contactItems.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-300"><span className="text-accent2">✦</span>{item}</li>)}
            </ul>
            {email && <p className="mt-6 break-words text-sm text-neutral-400">{email}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
