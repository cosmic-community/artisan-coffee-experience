import { getStories } from '@/lib/cosmic'
import { Story } from '@/types'
import StoryCard from '@/components/StoryCard'

export const dynamic = 'force-dynamic'

export default async function StoriesPage() {
  const stories = await getStories() as Story[]
  
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-espresso via-charcoal to-espresso text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-display mb-6">
              Our Stories
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              The journey from bean to cup, and the people behind it
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6">
          {stories.length === 0 ? (
            <p className="text-center text-xl text-charcoal/60">
              No stories available at the moment
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}