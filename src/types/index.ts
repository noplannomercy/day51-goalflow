// GoalFlow OKR — Entity types and type aliases

// Type aliases
export type CycleType = 'quarterly' | 'half' | 'annual'
export type CycleStatus = 'active' | 'closed'
export type MemberRole = 'admin' | 'manager' | 'member'
export type ObjectiveStatus = 'draft' | 'active' | 'at_risk' | 'closed'
export type KRType = 'percent' | 'number' | 'currency' | 'boolean'
export type Confidence = 'on_track' | 'at_risk' | 'off_track'

// Interfaces
export interface Cycle {
  id: string
  name: string
  type: CycleType
  startDate: string  // YYYY-MM-DD
  endDate: string
  status: CycleStatus
  createdAt: string
}

export interface Team {
  id: string
  name: string
  description: string
  color: string
  createdAt: string
}

export interface Member {
  id: string
  name: string
  email: string
  role: MemberRole
  teamId: string | null
  avatar?: string
  createdAt: string
}

export interface Objective {
  id: string
  title: string
  description: string
  cycleId: string
  ownerId: string
  teamId: string
  parentId: string | null
  status: ObjectiveStatus
  progress: number  // 0-100
  createdAt: string
}

export interface KeyResult {
  id: string
  title: string
  objectiveId: string
  ownerId: string
  type: KRType
  startValue: number
  targetValue: number
  currentValue: number
  unit: string
  progress: number  // 0-100
  createdAt: string
}

export interface CheckIn {
  id: string
  keyResultId: string
  authorId: string
  previousValue: number
  newValue: number
  confidence: Confidence
  note: string
  createdAt: string
}

export interface Alignment {
  id: string
  parentObjectiveId: string
  childObjectiveId: string
  createdAt: string
}
