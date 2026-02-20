import type { Objective } from '@/types'
import { getAll, getById, create, update, remove, STORAGE_KEYS } from '@/lib/storage'

const KEY = STORAGE_KEYS.objectives

interface ObjectiveFilters {
  cycleId?: string
  teamId?: string
  status?: string
  ownerId?: string
}

export function getObjectives(filters?: ObjectiveFilters): Objective[] {
  let objectives = getAll<Objective>(KEY)

  if (filters) {
    if (filters.cycleId) {
      objectives = objectives.filter((o) => o.cycleId === filters.cycleId)
    }
    if (filters.teamId) {
      objectives = objectives.filter((o) => o.teamId === filters.teamId)
    }
    if (filters.status) {
      objectives = objectives.filter((o) => o.status === filters.status)
    }
    if (filters.ownerId) {
      objectives = objectives.filter((o) => o.ownerId === filters.ownerId)
    }
  }

  return objectives
}

export function getObjectiveById(id: string): Objective | null {
  return getById<Objective>(KEY, id)
}

export function createObjective(data: Omit<Objective, 'id' | 'createdAt'>): Objective {
  return create<Objective>(KEY, {
    ...data,
    progress: 0,
    status: 'draft',
  })
}

export function updateObjective(id: string, partial: Partial<Objective>): Objective | null {
  return update<Objective>(KEY, id, partial)
}

export function deleteObjective(id: string): void {
  remove(KEY, id)
}
