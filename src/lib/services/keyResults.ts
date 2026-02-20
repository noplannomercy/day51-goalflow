import type { KeyResult } from '@/types'
import { getAll, create, update, remove, STORAGE_KEYS } from '@/lib/storage'
import { calculateKRProgress } from '@/lib/utils'
import { updateObjective } from '@/lib/services/objectives'

const KEY = STORAGE_KEYS.keyResults

/** Get all key results for a given objective, sorted by createdAt descending. */
export function getKeyResults(objectiveId: string): KeyResult[] {
  return getAll<KeyResult>(KEY).filter((kr) => kr.objectiveId === objectiveId)
}

/** Create a new key result and recalculate parent objective progress. */
export function createKeyResult(data: Omit<KeyResult, 'id' | 'createdAt'>): KeyResult {
  const progress = calculateKRProgress(data.type, data.startValue, data.targetValue, data.currentValue)
  const kr = create<KeyResult>(KEY, { ...data, progress })
  recalculateObjectiveProgress(kr.objectiveId)
  return kr
}

/** Update an existing key result. Recalculates progress and parent objective progress. */
export function updateKeyResult(id: string, partial: Partial<KeyResult>): KeyResult | null {
  const existing = getAll<KeyResult>(KEY).find((kr) => kr.id === id)
  if (!existing) return null

  const merged = { ...existing, ...partial }
  const progress = calculateKRProgress(merged.type, merged.startValue, merged.targetValue, merged.currentValue)
  const updated = update<KeyResult>(KEY, id, { ...partial, progress })

  if (updated) {
    recalculateObjectiveProgress(updated.objectiveId)
  }
  return updated
}

/** Delete a key result and recalculate parent objective progress. */
export function deleteKeyResult(id: string): void {
  const existing = getAll<KeyResult>(KEY).find((kr) => kr.id === id)
  remove(KEY, id)
  if (existing) {
    recalculateObjectiveProgress(existing.objectiveId)
  }
}

/**
 * Recalculate the parent objective's progress as the mean of all its KR progress values.
 * If no KRs remain, progress is set to 0.
 */
function recalculateObjectiveProgress(objectiveId: string): void {
  const krs = getKeyResults(objectiveId)
  const progress = krs.length > 0
    ? Math.round(krs.reduce((sum, kr) => sum + kr.progress, 0) / krs.length)
    : 0
  updateObjective(objectiveId, { progress })
}
