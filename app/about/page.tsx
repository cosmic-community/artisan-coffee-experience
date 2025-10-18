import { getPage, getTeamMembers } from '@/lib/cosmic'
import { TeamMember, Page } from '@/types'
import HeroSection from '@/components/HeroSection'
import TeamGrid from '@/components/TeamGrid'
import FloatingBeans from '@/components/FloatingBeans'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const page = await getPage('about') as Page | null
  const team = await getTeamMembers() as TeamMember[]
  
  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-charcoal">Page content not found</p>
      </div>
    )
  }
  
  return (
    <>
      <FloatingBeans enabled={page.metadata?.enable_beans} />
      <HeroSection page={page} />
      
      <section className="py-20 bg-latte/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display mb-6 text-gradient">
              Our Story
            </h2>
            <p className="text-lg text-charcoal/80 leading-relaxed">
              Our journey began with a simple belief: coffee is more than a beverage—it's a ritual, 
              an art form, and a connection to cultures around the world. From sourcing the finest beans 
              to mastering the perfect pour, we're committed to delivering an exceptional coffee experience.
            </p>
          </div>
        </div>
      </section>
      
      {team.length > 0 && (
        <section className="py-20 bg-cream">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-display text-center mb-12 text-gradient">
              Meet Our Team
            </h2>
            <TeamGrid team={team} />
          </div>
        </section>
      )}
    </>
  )
}