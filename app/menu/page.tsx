import { getPage, getMenuItems } from '@/lib/cosmic'
import { MenuItem, Page } from '@/types'
import HeroSection from '@/components/HeroSection'
import MenuGrid from '@/components/MenuGrid'
import FloatingBeans from '@/components/FloatingBeans'

export const dynamic = 'force-dynamic'

export default async function MenuPage() {
  const page = await getPage('menu') as Page | null
  const menuItems = await getMenuItems() as MenuItem[]
  
  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-charcoal">Page content not found</p>
      </div>
    )
  }
  
  return (
    <>
      <FloatingBeans enabled={page.metadata?.enable_beans} />
      <HeroSection page={page} />
      
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6">
          <MenuGrid items={menuItems} />
        </div>
      </section>
    </>
  )
}