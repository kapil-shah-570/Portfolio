import type { ReactNode } from 'react'
import { Navbar } from '../../components/Navbar'
import { Footer } from '../../components/Footer'
import { ScrollReveal } from '../../components/visual/ScrollReveal'

export const dynamic = 'force-dynamic'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <ScrollReveal />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
