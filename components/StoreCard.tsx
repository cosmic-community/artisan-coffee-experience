'use client'

import { motion } from 'framer-motion'
import { StoreLocation } from '@/types'

interface StoreCardProps {
  store: StoreLocation
}

export default function StoreCard({ store }: StoreCardProps) {
  const image = store.metadata?.store_image
  const amenities = store.metadata?.amenities
  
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
        <div className="relative h-56 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
            alt={store.metadata.store_name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          {store.metadata?.featured && (
            <span className="absolute top-4 right-4 px-3 py-1 bg-caramel text-espresso text-xs font-semibold rounded-full">
              Featured
            </span>
          )}
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-2xl font-display text-espresso mb-3">
          {store.metadata.store_name}
        </h3>
        
        <div className="space-y-3 text-charcoal/70">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-caramel mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="whitespace-pre-line">{store.metadata.address}</p>
              <p>{store.metadata.city}, {store.metadata.country}</p>
            </div>
          </div>
          
          {store.metadata?.phone && (
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-caramel flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <p>{store.metadata.phone}</p>
            </div>
          )}
          
          {store.metadata?.hours && (
            <div className="flex items-start gap-2">
              <svg className="w-5 h-5 text-caramel mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="whitespace-pre-line text-sm">{store.metadata.hours}</p>
            </div>
          )}
        </div>
        
        {amenities && amenities.length > 0 && (
          <div className="mt-4 pt-4 border-t border-charcoal/10">
            <div className="flex flex-wrap gap-2">
              {amenities.map((amenity, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-latte text-espresso text-xs font-semibold rounded-full"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}