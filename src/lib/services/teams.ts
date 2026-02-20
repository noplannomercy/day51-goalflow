import type { Team } from '@/types'
import { getAll, create, update, remove, STORAGE_KEYS } from '@/lib/storage'

const KEY = STORAGE_KEYS.teams

/** Get all teams, sorted by createdAt descending. */
export function getTeams(): Team[] {
  return getAll<Team>(KEY)
}

/** Create a new team. */
export function createTeam(data: Omit<Team, 'id' | 'createdAt'>): Team {
  return create<Team>(KEY, data)
}

/** Update an existing team by merging partial fields. Returns updated team or null. */
export function updateTeam(id: string, partial: Partial<Team>): Team | null {
  return update<Team>(KEY, id, partial)
}

/** Remove a team by id. */
export function deleteTeam(id: string): void {
  remove(KEY, id)
}
