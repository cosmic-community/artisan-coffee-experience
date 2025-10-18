'use client'

import { motion } from 'framer-motion'
import { TeamMember } from '@/types'

interface TeamCardProps {
  member: TeamMember
}

export default function TeamCard({ member }: TeamCardProps) {
  const portrait = member.metadata?.portrait
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-warm hover:shadow-2xl transition-shadow duration-300"
    >
      {portrait && (
        <div className="relative h-72 overflow-hidden">
          <img
            src={`${portrait.imgix_url}?w=600&h=800&fit=crop&auto=format,compress`}
            alt={member.metadata.full_name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-2xl font-display text-espresso mb-1">
          {member.metadata.full_name}
        </h3>
        
        <p className="text-caramel font-semibold mb-3">
          {member.metadata.role}
        </p>
        
        {member.metadata?.specialty && (
          <div className="mb-3">
            <span className="inline-block px-3 py-1 bg-latte text-espresso text-xs font-semibold rounded-full">
              {member.metadata.specialty}
            </span>
          </div>
        )}
        
        {member.metadata?.bio && (
          <p className="text-charcoal/70 text-sm leading-relaxed mb-4">
            {member.metadata.bio}
          </p>
        )}
        
        {member.metadata?.years_experience && (
          <div className="pt-4 border-t border-charcoal/10">
            <p className="text-sm text-charcoal/60">
              {member.metadata.years_experience} years of experience
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}