import CertificateDetailPage, { getPageMetadata } from '@/components/pages/certificates/CertificateDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default CertificateDetailPage
