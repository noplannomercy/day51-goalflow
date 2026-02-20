import type { Cycle, Objective, Team, Member } from '@/types'
import { getAll, STORAGE_KEYS } from '@/lib/storage'

export interface TreeNodeData {
  objectiveId: string
  title: string
  type: 'company' | 'team' | 'individual'
  progress: number
  status: string
  teamName?: string
  ownerName?: string
  children: TreeNodeData[]
}

/** Build an OKR tree from the active cycle's objectives using parentId hierarchy. */
export function getTreeData(): TreeNodeData[] {
  // Find active cycle
  const cycles = getAll<Cycle>(STORAGE_KEYS.cycles)
  const activeCycle = cycles.find((c) => c.status === 'active')
  if (!activeCycle) return []

  // Get objectives for active cycle
  const allObjectives = getAll<Objective>(STORAGE_KEYS.objectives)
  const objectives = allObjectives.filter((o) => o.cycleId === activeCycle.id)

  // Build lookup maps for enrichment
  const teams = getAll<Team>(STORAGE_KEYS.teams)
  const members = getAll<Member>(STORAGE_KEYS.members)
  const teamMap = new Map(teams.map((t) => [t.id, t]))
  const memberMap = new Map(members.map((m) => [m.id, m]))

  // Group objectives by parentId for tree construction
  const childrenByParent = new Map<string | null, Objective[]>()
  for (const obj of objectives) {
    const parentKey = obj.parentId ?? null
    const group = childrenByParent.get(parentKey) ?? []
    group.push(obj)
    childrenByParent.set(parentKey, group)
  }

  // Recursively build tree nodes
  function buildNodes(parentId: string | null): TreeNodeData[] {
    const children = childrenByParent.get(parentId) ?? []
    return children.map((obj) => {
      const type = deriveType(obj)
      return {
        objectiveId: obj.id,
        title: obj.title,
        type,
        progress: obj.progress,
        status: obj.status,
        teamName: teamMap.get(obj.teamId)?.name,
        ownerName: memberMap.get(obj.ownerId)?.name,
        children: buildNodes(obj.id),
      }
    })
  }

  return buildNodes(null)
}

/** Derive objective type: individual if ownerId is set, team if teamId but no ownerId, company otherwise. */
function deriveType(obj: Objective): 'company' | 'team' | 'individual' {
  if (obj.ownerId) return 'individual'
  if (obj.teamId) return 'team'
  return 'company'
}
