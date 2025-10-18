import { getGalleryItems } from '@/lib/cosmic'
import { GalleryItem } from '@/types'
import GalleryGrid from '@/components/GalleryGrid'

export const dynamic = 'force-dynamic'

export default async function GalleryPage() {
  const items = await getGalleryItems() as GalleryItem[]
  
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-espresso via-charcoal to-espresso text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-display mb-6">
              Gallery
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              Capturing the art, craft, and community of coffee
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6">
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  )
}