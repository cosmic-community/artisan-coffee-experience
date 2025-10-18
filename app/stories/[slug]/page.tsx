// app/stories/[slug]/page.tsx
import { getStory } from '@/lib/cosmic'
import { Story } from '@/types'

export const dynamic = 'force-dynamic'

interface StoryPageProps {
  params: Promise<{ slug: string }>
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params
  const story = await getStory(slug) as Story | null
  
  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-charcoal">Story not found</p>
      </div>
    )
  }
  
  const image = story.metadata?.featured_image
  
  return (
    <>
      <article className="min-h-screen bg-cream">
        <div className="relative h-[60vh] overflow-hidden">
          {image && (
            <img
              src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={story.metadata.story_title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="container mx-auto max-w-4xl">
              {story.metadata?.story_type && (
                <span className="inline-block px-4 py-2 bg-caramel text-espresso text-sm font-semibold rounded-full mb-4">
                  {story.metadata.story_type.value}
                </span>
              )}
              <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                {story.metadata.story_title}
              </h1>
              {story.metadata?.subtitle && (
                <p className="text-xl md:text-2xl text-cream/90">
                  {story.metadata.subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
        
        <div className="container mx-auto max-w-4xl px-6 py-16">
          <div 
            className="prose prose-lg max-w-none prose-headings:font-display prose-p:text-charcoal/80 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: story.metadata.content }}
          />
        </div>
      </article>
    </>
  )
}