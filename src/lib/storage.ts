import { nanoid } from 'nanoid'

/** All localStorage key constants used by GoalFlow */
export const STORAGE_KEYS = {
  cycles: 'goalflow_cycles',
  teams: 'goalflow_teams',
  members: 'goalflow_members',
  objectives: 'goalflow_objectives',
  keyResults: 'goalflow_key_results',
  checkIns: 'goalflow_check_ins',
  alignments: 'goalflow_alignments',
} as const

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]

/** Retrieve the raw record map from localStorage. Returns empty object on SSR or missing key. */
function getRaw<T>(key: string): Record<string, T> {
  if (typeof window === 'undefined') return {}
  try {
    const data = localStorage.getItem(key)
    if (!data) return {}
    return JSON.parse(data) as Record<string, T>
  } catch {
    return {}
  }
}

/** Persist the record map to localStorage. */
function setRaw<T>(key: string, data: Record<string, T>): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

/** Get all entities as an array, sorted by createdAt descending. */
export function getAll<T extends { createdAt?: string }>(key: string): T[] {
  const map = getRaw<T>(key)
  return Object.values(map).sort((a, b) => {
    if (a.createdAt && b.createdAt) {
      return b.createdAt.localeCompare(a.createdAt)
    }
    return 0
  })
}

/** Get a single entity by id. Returns null if not found. */
export function getById<T>(key: string, id: string): T | null {
  const map = getRaw<T>(key)
  return map[id] ?? null
}

/** Create a new entity with auto-generated id (nanoid) and createdAt (ISO string). */
export function create<T extends { id: string; createdAt: string }>(
  key: string,
  item: Omit<T, 'id' | 'createdAt'>
): T {
  const map = getRaw<T>(key)
  const id = nanoid(8)
  const createdAt = new Date().toISOString()
  const entity = { ...item, id, createdAt } as T
  map[id] = entity
  setRaw(key, map)
  return entity
}

/** Update an existing entity by merging partial fields. Returns updated entity or null. */
export function update<T extends { id: string }>(
  key: string,
  id: string,
  partial: Partial<T>
): T | null {
  const map = getRaw<T>(key)
  const existing = map[id]
  if (!existing) return null
  const updated = { ...existing, ...partial, id } as T
  map[id] = updated
  setRaw(key, map)
  return updated
}

/** Remove an entity by id. */
export function remove(key: string, id: string): void {
  if (typeof window === 'undefined') return
  const map = getRaw<unknown>(key)
  delete map[id]
  setRaw(key, map)
}

/**
 * Clear all GoalFlow data from localStorage.
 * If a specific key is provided, only that key is cleared.
 */
export function clearAll(key?: string): void {
  if (typeof window === 'undefined') return
  if (key) {
    localStorage.removeItem(key)
    return
  }
  const allKeys = Object.values(STORAGE_KEYS) as StorageKey[]
  for (const k of allKeys) {
    localStorage.removeItem(k)
  }
}
