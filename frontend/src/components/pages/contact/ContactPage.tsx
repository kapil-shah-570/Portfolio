import { ArrowUpRight, Briefcase, Camera, Code2, Link2, Mail, MapPin, MessageCircle, Music2, Navigation, Phone, Send, Users, type LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import { serverGet } from '@/lib/api'
import type { Contact } from '@/lib/types'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Envelope3D } from '@/components/visual/Envelope3D'
import { Globe3D } from '@/components/visual/Globe3D'
import { TiltCard } from '@/components/visual/TiltCard'
import ContactForm from './ContactForm'
import CopyButton from './CopyButton'
import LocalTime from './LocalTime'

const nextSteps = [
  { title: 'I read your message', description: 'Every message is read personally, usually within 24 hours on working days.' },
  { title: 'We talk it through', description: 'A short call or email thread to understand goals, scope, timeline, and budget.' },
  { title: 'You get a clear plan', description: 'A proposal with approach, milestones, and cost, so you can decide with confidence.' },
  { title: 'We start building', description: 'Regular updates and demos, so you always know where the project stands.' },
]

const faqs = (officeHours?: string) => [
  { q: 'What kind of work do you take on?', a: 'Websites, web apps and mobile apps, from a first prototype to a production launch. I am open to freelance projects, collaborations and full-time roles.' },
  { q: 'How quickly will you reply?', a: `Usually within 24 hours on working days${officeHours ? ` (${officeHours})` : ''}.` },
  { q: 'What should I include in my message?', a: 'A short description of what you are building, your timeline, and any links or examples. For freelance projects, a rough budget helps me suggest the right approach.' },
  { q: 'Can we work together remotely?', a: 'Yes. I am based in Kathmandu and happy to work remotely, with calls scheduled at a time that suits us both.' },
]

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
// Lucide has no brand logos, so each network gets a recognisable icon and colour.
const SOCIAL_STYLE: Record<string, { icon: LucideIcon; color: string }> = {
  linkedin: { icon: Briefcase, color: '#0a66c2' },
  github: { icon: Code2, color: '#6e7681' },
  whatsapp: { icon: MessageCircle, color: '#22c55e' },
  telegram: { icon: Send, color: '#229ed9' },
  facebook: { icon: Users, color: '#1877f2' },
  instagram: { icon: Camera, color: '#e1306c' },
  tiktok: { icon: Music2, color: '#111827' },
}
const socialStyle = (label: string) => SOCIAL_STYLE[label.toLowerCase()] ?? { icon: Link2, color: 'var(--accent)' }

export default async function ContactPage() {
  const contact = await serverGet<Contact>('/contact')
  const socials = (contact.socials ?? []).filter((social) => /^https?:/.test(social.url))
  const find = (label: string) => socials.find((social) => social.label.toLowerCase() === label)
  const whatsapp = find('whatsapp')
  const linkedin = find('linkedin')
  const phone = contact.phones?.[0]
  const channelCount = (contact.email ? 1 : 0) + (contact.phones?.length ?? 0) + socials.length

  const channels = [
    contact.email && { icon: Mail, title: 'Email', value: contact.email, href: `mailto:${contact.email}`, cta: 'Write an email', tone: 'violet' },
    whatsapp && { icon: MessageCircle, title: 'WhatsApp', value: 'Quick chat', href: whatsapp.url, cta: 'Open chat', tone: 'green', external: true },
    phone && { icon: Phone, title: 'Call', value: phone, href: telHref(phone), cta: 'Call now', tone: 'teal' },
    linkedin && { icon: Briefcase, title: 'LinkedIn', value: 'Professional profile', href: linkedin.url, cta: 'Connect', tone: 'blue', external: true },
  ].filter((channel): channel is Exclude<typeof channel, '' | undefined | null> => Boolean(channel))

  // Highlight the last three words of the heading, like the other page heroes.
  const words = (contact.heading || 'Let’s work together').split(' ')
  const headingStart = words.slice(0, -3).join(' ')
  const headingEnd = words.slice(-3).join(' ')

  const mapsLink = contact.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}` : undefined

  return (
    <>
      <CollectionHero
        id="contact-heading"
        kicker="Contact"
        title={<>{headingStart} <span className="sx-gradient-text">{headingEnd}</span></>}
        text={contact.subheading}
        stats={[
          { value: '24h', label: 'Typical reply time' },
          { value: String(channelCount), label: 'Ways to reach me' },
          { value: 'UTC+5:45', label: 'Kathmandu, Nepal', animate: false },
        ]}
        visual={<Envelope3D name="Kapil" />}
      >
        <div className="ct-available">
          <span className="status-dot" aria-hidden="true" /> Available for freelance projects and full-time roles
        </div>
        <div className="sx-hero-actions">
          <a href="#contact-form" className="btn btn-primary">Send a message <ArrowUpRight size={16} aria-hidden="true" /></a>
          {contact.email && <a href={`mailto:${contact.email}`} className="btn btn-ghost">Email directly</a>}
        </div>
      </CollectionHero>

      {channels.length > 0 && (
        <section className="sx-section sx-section-tight" aria-label="Quick contact">
          <div className="container-x">
            <div className="ct-channels">
              {channels.map(({ icon: Icon, title, value, href, cta, tone, external }, index) => (
                <TiltCard key={title}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className={`sx-card ct-channel tone-${tone}`} style={{ animationDelay: `${index * 90}ms` }}>
                    <span className="ct-channel-icon"><Icon size={22} aria-hidden="true" /></span>
                    <small>{title}</small>
                    <strong>{value}</strong>
                    <span className="ct-channel-cta">{cta} <ArrowUpRight size={14} aria-hidden="true" /></span>
                  </a>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact-form" className="sx-section sx-section-tight !pt-0 scroll-mt-28">
        <div className="container-x sx-contact-grid">
          <div data-reveal><ContactForm /></div>

          <aside className="sx-methods" aria-label="Contact details">
            <div className="sx-card ct-clock-card"><LocalTime /></div>

            {contact.email && (
              <div className="sx-card sx-method">
                <span className="sx-icon"><Mail size={20} aria-hidden="true" /></span>
                <div className="sx-method-body flex-1"><small>Email</small><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
                <CopyButton value={contact.email} />
              </div>
            )}
            {(contact.phones?.length ?? 0) > 0 && (
              <div className="sx-card sx-method">
                <span className="sx-icon"><Phone size={20} aria-hidden="true" /></span>
                <div className="sx-method-body">
                  <small>Phone</small>
                  {contact.phones?.map((item) => <a key={item} href={telHref(item)}>{item}</a>)}
                </div>
              </div>
            )}
            {contact.address && (
              <div className="sx-card sx-method sx-location">
                <div className="flex items-center gap-4">
                  <span className="sx-icon"><MapPin size={20} aria-hidden="true" /></span>
                  <div className="sx-method-body"><small>Location</small><span>{contact.address}</span></div>
                </div>
                <Globe3D size={88} />
              </div>
            )}
            {socials.length > 0 && (
              <div className="sx-card">
                <p className="sx-kicker">Find me online</p>
                <div className="ct-socials">
                  {socials.map((social) => {
                    const { icon: Icon, color } = socialStyle(social.label)
                    return (
                    <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="ct-social" aria-label={`${social.label} (opens in a new tab)`} style={{ '--brand': color } as CSSProperties}>
                      <span className="ct-social-mono" aria-hidden="true"><Icon size={15} /></span>
                      <span>{social.label}</span>
                      <ArrowUpRight size={13} className="ct-social-arrow" aria-hidden="true" />
                    </a>
                    )
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="sx-section" aria-labelledby="next-steps-heading">
        <div className="container-x">
          <SectionIntro id="next-steps-heading" kicker="What happens next" title="From first message to a working product" />
          <ol className="ct-process">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="ct-process-step" data-reveal>
                <span className="ct-process-node">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sx-section sx-section-tight" aria-labelledby="faq-heading">
        <div className="container-x ct-faq-grid">
          <SectionIntro id="faq-heading" kicker="FAQ" title="Good to know before you write" text="Quick answers to the questions I hear most often." />
          <div className="ct-faq">
            {faqs(contact.officeHours).map((item, index) => (
              <details key={item.q} className="ct-faq-item" open={index === 0}>
                <summary>{item.q}<span className="ct-faq-icon" aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {contact.mapEmbed && (
        <section className="sx-section sx-section-tight !pt-0" aria-label="Map">
          <div className="container-x">
            <div className="sx-map ct-map" data-reveal>
              <span className="ct-radar" aria-hidden="true"><i /><i /><i /><b /></span>
              <iframe src={contact.mapEmbed} title={`Map showing ${contact.address ?? 'my location'}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              {contact.address && (
                <div className="ct-map-card">
                  <span className="ct-map-pin"><MapPin size={18} aria-hidden="true" /></span>
                  <div>
                    <small>Based in</small>
                    <strong>{contact.address}</strong>
                  </div>
                  {mapsLink && <a href={mapsLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"><Navigation size={14} aria-hidden="true" /> Directions</a>}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
