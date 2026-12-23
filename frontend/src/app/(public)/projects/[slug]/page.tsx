import ProjectDetailPage, { getPageMetadata } from '@/components/pages/projects/ProjectDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default ProjectDetailPage
