'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Story } from '@/types'

interface StoryCardProps {
  story: Story
}

export default function StoryCard({ story }: StoryCardProps) {
  const image = story.metadata?.featured_image
  const storyType = story.metadata?.story_type
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-warm hover:shadow-2xl transition-shadow duration-300"
    >
      <Link href={`/stories/${story.slug}`}>
        {image && (
          <div className="relative h-64 overflow-hidden">
            <img
              src={`${image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={story.metadata.story_title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            {storyType && (
              <span className="absolute top-4 right-4 px-3 py-1 bg-caramel text-espresso text-xs font-semibold rounded-full">
                {storyType.value}
              </span>
            )}
          </div>
        )}
        
        <div className="p-6">
          <h3 className="text-2xl font-display text-espresso mb-2 hover:text-caramel transition-colors">
            {story.metadata.story_title}
          </h3>
          
          {story.metadata?.subtitle && (
            <p className="text-charcoal/70 mb-4">
              {story.metadata.subtitle}
            </p>
          )}
          
          {story.metadata?.publication_date && (
            <p className="text-sm text-charcoal/50">
              {new Date(story.metadata.publication_date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}