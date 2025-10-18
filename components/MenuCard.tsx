'use client'

import { motion } from 'framer-motion'
import { MenuItem } from '@/types'

interface MenuCardProps {
  item: MenuItem
}

export default function MenuCard({ item }: MenuCardProps) {
  const image = item.metadata?.product_image
  const category = item.metadata?.category
  const caffeineLevel = item.metadata?.caffeine_level
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-warm hover:shadow-2xl transition-shadow duration-300"
    >
      {image && (
        <div className="relative h-64 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
            alt={item.metadata.item_name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          {item.metadata?.featured && (
            <span className="absolute top-4 right-4 px-3 py-1 bg-caramel text-espresso text-xs font-semibold rounded-full">
              Featured
            </span>
          )}
        </div>
      )}
      
      <div className="p-6">
        {category && (
          <span className="inline-block px-3 py-1 bg-latte text-espresso text-xs font-semibold rounded-full mb-3">
            {category.value}
          </span>
        )}
        
        <h3 className="text-2xl font-display text-espresso mb-2">
          {item.metadata.item_name}
        </h3>
        
        <p className="text-charcoal/70 mb-4 line-clamp-2">
          {item.metadata.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-caramel">
            ${item.metadata.base_price.toFixed(2)}
          </span>
          
          {caffeineLevel && (
            <span className="text-sm text-charcoal/60">
              Caffeine: {caffeineLevel.value}
            </span>
          )}
        </div>
        
        {item.metadata?.temperature && (
          <div className="mt-4 pt-4 border-t border-charcoal/10">
            <span className="text-sm text-charcoal/60">
              Available: {item.metadata.temperature}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}