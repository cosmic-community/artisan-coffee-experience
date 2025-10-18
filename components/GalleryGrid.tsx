'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { GalleryItem } from '@/types'

interface GalleryGridProps {
  items: GalleryItem[]
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  
  const categories = useMemo(() => {
    const cats = new Set<string>()
    items.forEach(item => {
      if (item.metadata?.category?.key) {
        cats.add(item.metadata.category.key)
      }
    })
    return Array.from(cats)
  }, [items])
  
  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return items
    return items.filter(item => item.metadata?.category?.key === selectedCategory)
  }, [items, selectedCategory])
  
  if (!items || items.length === 0) {
    return (
      <p className="text-center text-xl text-charcoal/60">
        No gallery items available at the moment
      </p>
    )
  }
  
  return (
    <>
      {categories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              selectedCategory === 'all'
                ? 'bg-espresso text-cream shadow-warm'
                : 'bg-latte text-espresso hover:bg-caramel'
            }`}
          >
            All
          </button>
          {categories.map((category) => {
            const item = items.find(i => i.metadata?.category?.key === category)
            const categoryLabel = item?.metadata?.category?.value || category
            
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-espresso text-cream shadow-warm'
                    : 'bg-latte text-espresso hover:bg-caramel'
                }`}
              >
                {categoryLabel}
              </button>
            )
          })}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const image = item.metadata?.image
          
          if (!image) return null
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative group overflow-hidden rounded-xl shadow-warm hover:shadow-2xl"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                  alt={item.metadata.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-display text-cream mb-2">
                    {item.metadata.title}
                  </h3>
                  {item.metadata?.description && (
                    <p className="text-cream/80 text-sm">
                      {item.metadata.description}
                    </p>
                  )}
                  {item.metadata?.photographer && (
                    <p className="text-cream/60 text-xs mt-2">
                      Photo by {item.metadata.photographer}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </>
  )
}