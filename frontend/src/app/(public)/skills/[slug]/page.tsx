import SkillDetailPage, { getPageMetadata } from '@/components/pages/skills/SkillDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default SkillDetailPage
