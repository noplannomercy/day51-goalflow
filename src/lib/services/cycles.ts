import type { Cycle } from '@/types'
import { getAll, create, update, remove, STORAGE_KEYS } from '@/lib/storage'

const KEY = STORAGE_KEYS.cycles

/** Get all cycles, sorted by createdAt descending. */
export function getCycles(): Cycle[] {
  return getAll<Cycle>(KEY)
}

/**
 * Create a new cycle.
 * If status is 'active', all existing active cycles are set to 'closed' first
 * to enforce the single-active-cycle constraint.
 */
export function createCycle(data: Omit<Cycle, 'id' | 'createdAt'>): Cycle {
  if (data.status === 'active') {
    deactivateAllCycles()
  }
  return create<Cycle>(KEY, data)
}

/**
 * Update an existing cycle by merging partial fields.
 * If status is being set to 'active', all other active cycles are closed first.
 * Returns updated cycle or null if not found.
 */
export function updateCycle(id: string, partial: Partial<Cycle>): Cycle | null {
  if (partial.status === 'active') {
    deactivateAllCycles()
  }
  return update<Cycle>(KEY, id, partial)
}

/** Remove a cycle by id. */
export function deleteCycle(id: string): void {
  remove(KEY, id)
}

/** Close all currently active cycles. */
function deactivateAllCycles(): void {
  const cycles = getAll<Cycle>(KEY)
  for (const cycle of cycles) {
    if (cycle.status === 'active') {
      update<Cycle>(KEY, cycle.id, { status: 'closed' } as Partial<Cycle>)
    }
  }
}
