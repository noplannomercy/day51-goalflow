import type { CheckIn } from '@/types'
import { getAll, create, remove, STORAGE_KEYS } from '@/lib/storage'
import { updateKeyResult } from '@/lib/services/keyResults'

const KEY = STORAGE_KEYS.checkIns

/**
 * Get check-ins, optionally filtered by keyResultId.
 * Sorted by createdAt descending (newest first).
 */
export function getCheckIns(keyResultId?: string): CheckIn[] {
  const all = getAll<CheckIn>(KEY)
  if (!keyResultId) return all
  return all.filter((ci) => ci.keyResultId === keyResultId)
}

/**
 * Create a new check-in and cascade updates:
 * 1. Save the CheckIn to storage
 * 2. Update the KeyResult's currentValue, which triggers KR progress + Objective progress recalc
 */
export function createCheckIn(data: Omit<CheckIn, 'id' | 'createdAt'>): CheckIn {
  const checkIn = create<CheckIn>(KEY, data)
  updateKeyResult(data.keyResultId, { currentValue: data.newValue })
  return checkIn
}

/** Delete a check-in by id. Does not revert the KR value. */
export function deleteCheckIn(id: string): void {
  remove(KEY, id)
}
