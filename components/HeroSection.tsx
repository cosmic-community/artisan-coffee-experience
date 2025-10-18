'use client'

import { motion } from 'framer-motion'
import { Page } from '@/types'
import SteamEffect from './SteamEffect'

interface HeroSectionProps {
  page: Page
}

export default function HeroSection({ page }: HeroSectionProps) {
  const { hero_headline, hero_subheadline, hero_background, enable_steam } = page.metadata
  
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {hero_background && (
        <div className="absolute inset-0">
          <img
            src={`${hero_background.imgix_url}?w=1920&h=1080&fit=crop&auto=format,compress`}
            alt={hero_headline || page.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/40 to-espresso/80"></div>
        </div>
      )}
      
      {enable_steam && <SteamEffect />}
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {hero_headline && (
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-cream mb-6">
              {hero_headline}
            </h1>
          )}
          
          {hero_subheadline && (
            <p className="text-xl md:text-2xl lg:text-3xl text-cream/90 max-w-3xl mx-auto mb-10">
              {hero_subheadline}
            </p>
          )}
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/menu"
              className="px-8 py-4 bg-caramel text-espresso font-semibold rounded-lg hover:bg-latte transition-all duration-300 shadow-warm"
            >
              Explore Menu
            </a>
            <a
              href="/locations"
              className="px-8 py-4 bg-transparent border-2 border-latte text-latte font-semibold rounded-lg hover:bg-latte hover:text-espresso transition-all duration-300"
            >
              Find a Location
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}