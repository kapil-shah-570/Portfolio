import BlogDetailPage, { getPageMetadata } from '@/components/pages/blogs/BlogDetailPage'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata(props: PageProps) {
  return getPageMetadata(props)
}

export default BlogDetailPage
