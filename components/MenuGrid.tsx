'use client'

import { useState, useMemo } from 'react'
import { MenuItem } from '@/types'
import MenuCard from './MenuCard'

interface MenuGridProps {
  items: MenuItem[]
}

export default function MenuGrid({ items }: MenuGridProps) {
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
        No menu items available at the moment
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </>
  )
}