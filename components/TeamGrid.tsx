import { TeamMember } from '@/types'
import TeamCard from './TeamCard'

interface TeamGridProps {
  team: TeamMember[]
}

export default function TeamGrid({ team }: TeamGridProps) {
  if (!team || team.length === 0) {
    return (
      <p className="text-center text-xl text-charcoal/60">
        No team members available at the moment
      </p>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {team.map((member) => (
        <TeamCard key={member.id} member={member} />
      ))}
    </div>
  )
}