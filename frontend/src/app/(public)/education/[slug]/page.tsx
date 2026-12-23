import EducationDetailPage, { getPageMetadata } from '@/components/pages/education/EducationDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default EducationDetailPage
