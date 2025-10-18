import { getPage, getMenuItems, getStoreLocations } from '@/lib/cosmic'
import { MenuItem, StoreLocation, Page } from '@/types'
import HeroSection from '@/components/HeroSection'
import FeaturedMenu from '@/components/FeaturedMenu'
import StoreShowcase from '@/components/StoreShowcase'
import FloatingBeans from '@/components/FloatingBeans'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home') as Page | null
  const menuItems = await getMenuItems() as MenuItem[]
  const stores = await getStoreLocations() as StoreLocation[]
  
  const featuredItems = menuItems.filter(item => item.metadata?.featured)
  const featuredStores = stores.filter(store => store.metadata?.featured)
  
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
      
      {featuredItems.length > 0 && (
        <section className="py-20 bg-latte/30">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-display text-center mb-12 text-gradient">
              Featured Beverages
            </h2>
            <FeaturedMenu items={featuredItems} />
          </div>
        </section>
      )}
      
      {featuredStores.length > 0 && (
        <section className="py-20 bg-cream">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-display text-center mb-12 text-gradient">
              Visit Our Locations
            </h2>
            <StoreShowcase stores={featuredStores} />
          </div>
        </section>
      )}
      
      <section className="py-20 bg-espresso text-cream">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display mb-6">
            Experience the Art of Coffee
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Every cup is crafted with passion, precision, and the finest beans from around the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/menu"
              className="px-8 py-4 bg-caramel text-espresso font-semibold rounded-lg hover:bg-latte transition-colors duration-300"
            >
              Explore Menu
            </a>
            <a
              href="/locations"
              className="px-8 py-4 bg-transparent border-2 border-latte text-latte font-semibold rounded-lg hover:bg-latte hover:text-espresso transition-colors duration-300"
            >
              Find a Location
            </a>
          </div>
        </div>
      </section>
    </>
  )
}