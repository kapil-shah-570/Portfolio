import type {
  About,
  Blog,
  Certificate,
  Contact,
  Education,
  Experience,
  Hero,
  Photo,
  Profile,
  Project,
  Skill,
} from './types'
import { cache } from 'react'
import { monthsBetween } from './format'

const hero: Hero = {
  badge: 'Available for select projects',
  title: 'I build thoughtful digital products with code and motion.',
  subtitle:
    'I turn ambitious ideas into clear, reliable web experiences with thoughtful design, modern engineering, and a little motion.',
  ctaPrimary: { label: 'View projects', to: '/projects' },
  ctaSecondary: { label: 'Book a call', to: '/contact' },
  stats: [
    { label: 'Years experience', value: '1+' },
    { label: 'Projects shipped', value: '6+' },
    { label: 'Design systems', value: '5' },
    { label: 'Clients served', value: '6' },
  ],
}

const profile: Profile = {
  name: 'Kapil Kumar Mahato',
  role: 'Product Designer & Full-Stack Developer',
  email: 'kapilmahato776@gmail.com',
  phone: '+9779806317090',
  location: 'Kalanki, Kathmandu, Nepal',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  bio: 'I help teams turn ambitious ideas into clear, measurable digital experiences.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/kapil-shah-570' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kapil-kumar-mahato' },
    { label: 'Email', url: 'mailto:kapilmahato776@gmail.com' },
  ],
}

const skills: Skill[] = []
const projects: Project[] = []
const experiences: Experience[] = []
const blogs: Blog[] = []

const about: About = {
  heading: 'I design vibrant digital experiences with a product mindset.',
  subheading: 'Designing systems, shipping products, and helping teams grow with clarity.',
  image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80',
  paragraphs: [
    'I am a software developer focused on building modern, scalable, responsive, and high-performance web applications. I enjoy turning ideas into working digital experiences by combining clean code, thoughtful UI/UX, solid backend architecture, and modern tooling.',
    'My work covers frontend engineering, backend development, REST API integration, database design, and authentication. I build with HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Express, and MongoDB to ship applications that are reliable and easy to maintain.',
    'Beyond application code, I work with cloud and DevOps practices: AWS deployment, Docker containers, Kubernetes orchestration, and CI/CD automation, with Git and GitHub for version control and collaboration.',
    'I am committed to continuous learning and to solving hard technical problems. My goal is to engineer digital solutions that balance performance, usability, security, and scalability.',
  ],
  highlights: ['Full-stack web and mobile application development', 'Frontend architecture, performance, and accessibility', 'REST APIs, authentication, and database design', 'Cloud deployment, Docker, and CI/CD workflows'],
  mission: 'To design, develop, and deploy meaningful digital solutions by combining modern software engineering, creative problem-solving, clean architecture, and continuous learning. My mission is to turn complex ideas into practical, secure, efficient, and user-friendly applications.',
  vision: 'To become a highly skilled software engineer capable of architecting and delivering scalable digital products, contributing to innovative projects, and building reliable applications that make a meaningful impact on businesses and users worldwide.',
  values: [
    { title: 'Clean Code & Engineering Excellence', description: 'I strive to write readable, reusable, maintainable, and efficient code while following appropriate software engineering principles.' },
    { title: 'Innovation & Creativity', description: 'I explore new ideas, modern frameworks, and innovative approaches to solve real-world problems.' },
    { title: 'Continuous Learning', description: 'I continuously improve my technical knowledge by exploring emerging technologies, experimenting with tools, and building projects.' },
    {title:'Security & Reliability', description:'I prioritize security, reliability, and performance in all applications I develop, ensuring they meet industry standards and best practices.'},
    {title:'Collaboration & Communication', description:'I believe in teamwork, transparent communication, knowledge sharing, and constructive feedback.'},
    {title:'Problem-Solving & Ownership', description:'I take ownership of challenges, analyze problems, and implement effective solutions while learning from mistakes and iterating on improvements.'},
  ],
}

const educationData: Education = {
  heading: 'Education',
  subheading: '',
  timeline: [],
}

const certificates: Certificate[] = []

// Used until photos are added in the admin, or when the API can't be reached.
const photos: Photo[] = [
  { _id: 'p1', slug: 'home-portrait', title: 'Kapil Kumar Mahato', image: '/profile-picture.png', placement: 'home', kicker: 'KKM · Full-stack', text: 'Web & mobile developer · Kathmandu', order: 1 },
  { _id: 'p2', slug: 'home-at-work', title: 'Building with teams', image: '/hero/kapil-at-work.jpg', placement: 'home', kicker: 'On the job', text: 'Turning ideas into shipped products', focus: 'center 30%', order: 2 },
  { _id: 'p3', slug: 'about-portrait', title: 'Portrait of Kapil Kumar Mahato', image: '/profile-picture.png', placement: 'about', order: 1 },
  { _id: 'p4', slug: 'about-at-work', title: 'Kapil Kumar Mahato at work', image: '/hero/kapil-at-work.jpg', placement: 'about', focus: 'center 30%', order: 2 },
]

const contact: Contact = {
  heading: 'Let’s build the next chapter together',
  subheading: 'Tell me about your product, project, or role. I usually reply within 24 hours.',
  email: 'kapilmahato776@gmail.com',
  phones: ['+977 980-6317090', '+977 970-2784098'],
  address: 'Kalanki, Kathmandu, Nepal',
  officeHours: 'Sun–Fri, 9am–6pm NPT (UTC+5:45)',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kapil-kumar-mahato' },
    { label: 'GitHub', url: 'https://github.com/kapil-shah-570' },
    { label: 'WhatsApp', url: 'https://wa.me/9779806317090' },
    { label: 'Telegram', url: 'https://t.me/+9718434249577' },
    { label: 'Facebook', url: 'https://www.facebook.com/kapilmahato.samirmahato.3/' },
    { label: 'Instagram', url: 'https://www.instagram.com/kapilmahato776/' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@kapilshah26' },
  ],
  mapEmbed: 'https://www.google.com/maps?q=Kalanki%2C%20Kathmandu%2C%20Nepal&output=embed',
}

const portfolioData = {
  hero,
  profile,
  skills,
  projects,
  experiences,
  blogs,
  about,
  education: educationData,
  certificates,
  contact,
  photos,
}

const normalizeResourcePath = (path: string) => path.replace(/^\/+|\/+$/g, '')

const apiCollectionFor = (key: string) => key === 'education' ? 'educations' : key

// cache() dedupes identical API calls made while rendering one request
// (e.g. a detail page's metadata, body, and related items).
const fetchCollection = cache(async (collection: string): Promise<unknown[]> => {
  const baseUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/${collection}`, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Portfolio API returned ${response.status} for "${collection}".`)
  const records: unknown = await response.json()
  if (!Array.isArray(records)) throw new Error(`Portfolio API returned invalid data for "${collection}".`)
  return records
})

async function serverGetFromApi<T>(key: string): Promise<T> {
  const records = await fetchCollection(apiCollectionFor(key))

  if (key === 'education') {
    const fallback = portfolioData.education
    return {
      ...fallback,
      timeline: records.map((record) => {
        const entry = record as Record<string, unknown>
        return {
          _id: entry._id,
          slug: entry.slug,
          degree: entry.degree,
          institution: entry.institution,
          location: entry.location,
          startDate: entry.startDate,
          endDate: entry.endDate,
          logo: entry.logo,
          description: entry.description,
        }
      }),
    } as T
  }
  return structuredClone(records) as T
}

type StatRecord = { label?: string; source?: string; value?: number | null; suffix?: string; order?: number | null }

const countFrom = async (collection: string, keep: (record: Record<string, unknown>) => boolean = () => true) =>
  (await fetchCollection(collection)).filter((record) => keep(record as Record<string, unknown>)).length

/** Years between the first experience's start and the last one's end (today if any role is ongoing). */
async function experienceYears() {
  const records = (await fetchCollection('experiences')) as Array<Partial<Experience>>
  const starts = records.map((record) => record.startDate).filter((date): date is string => Boolean(date)).sort()
  if (!starts.length) return 0
  const ongoing = records.some((record) => record.current || !record.endDate)
  const lastEnd = ongoing ? undefined : records.map((record) => record.endDate as string).sort().at(-1)
  const months = monthsBetween(starts[0], lastEnd)
  return months > 0 ? Math.max(1, Math.floor(months / 12)) : 0
}

async function distinctClients() {
  const records = (await fetchCollection('projects')) as Array<Partial<Project>>
  return new Set(records.map((record) => record.client?.trim().toLowerCase()).filter(Boolean)).size
}

const statSources: Record<string, () => Promise<number>> = {
  'experience-years': experienceYears,
  projects: () => countFrom('projects'),
  clients: distinctClients,
  skills: () => countFrom('skills'),
  certificates: () => countFrom('certificates'),
  blogs: () => countFrom('blogs', (record) => record.published !== false),
}

/**
 * Hero stats are managed in the admin ("Hero stats"). Each one either holds a
 * typed value or names a live source counted from the real portfolio data.
 * Stats that come out as zero are left out instead of showing "0".
 */
async function heroStats(): Promise<Hero['stats']> {
  const records = (await fetchCollection('stats')) as StatRecord[]
  const sorted = [...records].sort((left, right) => (left.order ?? 999) - (right.order ?? 999))
  const resolved = await Promise.all(sorted.map(async (stat) => {
    const source = stat.source && statSources[stat.source]
    let value = stat.value ?? 0
    if (source) {
      try {
        value = await source()
      } catch {
        // Keep the typed fallback value if that collection cannot be read.
      }
    }
    return stat.label && value > 0 ? { label: stat.label, value: `${value}${stat.suffix ?? ''}` } : null
  }))
  return resolved.filter((stat): stat is Hero['stats'][number] => stat !== null)
}

export async function serverGet<T>(path: string): Promise<T> {
  const key = normalizeResourcePath(path)
  if (key === 'hero') {
    try {
      return { ...structuredClone(hero), stats: await heroStats() } as T
    } catch (error) {
      console.error('Unable to load hero stats from the portfolio API. Using the built-in numbers.', error)
      return structuredClone(hero) as T
    }
  }
  if (['blogs', 'certificates', 'skills', 'projects', 'experiences', 'education', 'educations', 'photos'].includes(key)) {
    try {
      return await serverGetFromApi<T>(key)
    } catch (error) {
      console.error(`Unable to load "${key}" from the portfolio API. Using empty portfolio data.`, error)
    }
  }
  const value = (portfolioData as Record<string, unknown>)[key]

  if (value === undefined) {
    return [] as T
  }

  return structuredClone(value) as T
}

/** Published photos for one page, in display order; the built-in photos if none are set up. */
export async function getPhotos(placement: Photo['placement']) {
  const list = await serverGet<Photo[]>('/photos')
  const chosen = list.filter((photo) => photo.placement === placement && photo.published !== false && photo.image)
    .sort((left, right) => (left.order ?? 999) - (right.order ?? 999))
  return chosen.length ? chosen : photos.filter((photo) => photo.placement === placement)
}

export async function serverGetBySlug<T extends { slug: string }>(collection: string, slug: string): Promise<T | null> {
  const key = normalizeResourcePath(collection)
  const list = await serverGet<T[]>(key)
  const items = Array.isArray(list) ? list : []
  return (items.find((item) => (item as { slug?: string }).slug === slug) as T | undefined) ?? null
}

export const api = {
  async get<T>(path: string): Promise<T> {
    return serverGet<T>(path)
  },
  async post<T>(path: string, payload: unknown): Promise<T> {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
    const endpoint = path.replace(/^\/+/, '')
    let response: Response
    try {
      response = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      throw new Error('Could not reach the contact service. Please try again later.')
    }
    const result = await response.json().catch(() => ({})) as { error?: string } & T
    if (!response.ok) throw new Error(result.error || 'Your message could not be sent. Please try again.')
    return result
  },
}
