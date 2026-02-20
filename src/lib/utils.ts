import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { nanoid } from 'nanoid'
import type { KRType } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return nanoid(8)
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' })
}

/**
 * Calculate KR progress based on type and current/start/target values.
 * Returns a value clamped between 0 and 100.
 */
export function calculateKRProgress(type: KRType, start: number, target: number, current: number): number {
  let raw: number
  switch (type) {
    case 'percent':
      raw = current
      break
    case 'number':
    case 'currency':
      if (target === start) return current >= target ? 100 : 0
      raw = ((current - start) / (target - start)) * 100
      break
    case 'boolean':
      raw = current >= 1 ? 100 : 0
      break
    default:
      raw = 0
  }
  return Math.min(100, Math.max(0, Math.round(raw)))
}

/** Format a value for display based on KR type and optional unit. */
export function formatValue(value: number, type: KRType, unit?: string): string {
  switch (type) {
    case 'percent':
      return `${value}%`
    case 'currency':
      return `${unit || '$'}${value.toLocaleString()}`
    case 'boolean':
      return value >= 1 ? 'Done' : 'Not done'
    default:
      return unit ? `${value} ${unit}` : `${value}`
  }
}
