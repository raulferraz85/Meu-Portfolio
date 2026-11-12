import { useNavigate } from 'react-router'
import { GlassButton } from '../GlassButton'
import { ArrowUpRight } from '../ArrowUpRight'
import type { ProjectReturnState } from '../../lib/projectNavigation'

export function ProjectMoreLink({ to, projectId }: { to: string; projectId: string }) {
  const navigate = useNavigate()
  return (
    <GlassButton className="project-small-button" to={to} onClick={(event) => {
      // Keep native new-tab/modifier-key behavior; capture scroll at click time.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const state: ProjectReturnState = { projectReturn: { id: projectId, y: window.scrollY } }
      void navigate(to, { state })
    }}>Ver mais <ArrowUpRight /></GlassButton>
  )
}
