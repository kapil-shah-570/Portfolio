import { readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

// Lists the photos in the website's public folder so the admin can pick one for
// "Site images" instead of typing its path. Built once at build time (the files only
// change with a new deploy); in development it reads the folder on every request.
export const dynamic = 'force-static'

const IMAGE = /\.(jpe?g|png|webp|gif|avif)$/i

function listImages(folder: string, root: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.')) return []
    const path = join(folder, entry.name)
    if (entry.isDirectory()) return listImages(path, root)
    return IMAGE.test(entry.name) ? [`/${relative(root, path).split(sep).join('/')}`] : []
  })
}

export async function GET() {
  const root = join(process.cwd(), 'public')
  let images: string[] = []
  try {
    images = listImages(root, root).sort()
  } catch {
    images = []
  }
  return Response.json({ images }, {
    headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=300' },
  })
}
