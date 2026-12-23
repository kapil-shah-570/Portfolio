import ExperienceDetailPage, { getPageMetadata } from '@/components/pages/experiences/ExperienceDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default ExperienceDetailPage
