import type { Alignment } from '@/types'
import { getAll, create, remove, STORAGE_KEYS } from '@/lib/storage'

const KEY = STORAGE_KEYS.alignments

/** Get all alignments where the given objective is either parent or child. */
export function getAlignments(objectiveId: string): Alignment[] {
  return getAll<Alignment>(KEY).filter(
    (a) => a.parentObjectiveId === objectiveId || a.childObjectiveId === objectiveId
  )
}

/**
 * Create a new alignment between a parent and child objective.
 * Uses BFS to detect circular references before persisting.
 * Throws if the alignment would create a cycle.
 */
export function createAlignment(data: {
  parentObjectiveId: string
  childObjectiveId: string
}): Alignment {
  if (data.parentObjectiveId === data.childObjectiveId) {
    throw new Error('순환 참조 불가')
  }

  if (wouldCreateCycle(data.parentObjectiveId, data.childObjectiveId)) {
    throw new Error('순환 참조 불가')
  }

  return create<Alignment>(KEY, data)
}

/** Delete an alignment by id. */
export function deleteAlignment(id: string): void {
  remove(KEY, id)
}

/**
 * BFS cycle detection: starting from childObjectiveId, follow existing
 * child -> parent links. If parentObjectiveId is reachable, adding this
 * edge would create a cycle.
 */
function wouldCreateCycle(parentObjectiveId: string, childObjectiveId: string): boolean {
  const allAlignments = getAll<Alignment>(KEY)

  // Build a map of child -> parent relationships
  const childToParents = new Map<string, string[]>()
  for (const a of allAlignments) {
    const parents = childToParents.get(a.childObjectiveId) ?? []
    parents.push(a.parentObjectiveId)
    childToParents.set(a.childObjectiveId, parents)
  }

  // BFS from childObjectiveId upward through parent links
  const visited = new Set<string>()
  const queue: string[] = [childObjectiveId]

  while (queue.length > 0) {
    const current = queue.shift()!
    if (current === parentObjectiveId) return true
    if (visited.has(current)) continue
    visited.add(current)

    const parents = childToParents.get(current)
    if (parents) {
      for (const p of parents) {
        if (!visited.has(p)) {
          queue.push(p)
        }
      }
    }
  }

  return false
}
