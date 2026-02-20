import { create, clearAll, STORAGE_KEYS } from '@/lib/storage'
import type { Cycle, Team, Member, Objective } from '@/types'

/** Load development seed data into localStorage. Clears existing data first. */
export function loadSeedData(): void {
  clearAllData()

  // Create 2 cycles
  const q1 = create<Cycle>(STORAGE_KEYS.cycles, {
    name: '2026 Q1',
    type: 'quarterly',
    startDate: '2026-01-01',
    endDate: '2026-03-31',
    status: 'active',
  })
  create<Cycle>(STORAGE_KEYS.cycles, {
    name: '2025 Q4',
    type: 'quarterly',
    startDate: '2025-10-01',
    endDate: '2025-12-31',
    status: 'closed',
  })

  // Create 3 teams
  const eng = create<Team>(STORAGE_KEYS.teams, {
    name: 'Engineering',
    description: '엔지니어링 팀',
    color: '#3b82f6',
  })
  const prd = create<Team>(STORAGE_KEYS.teams, {
    name: 'Product',
    description: '프로덕트 팀',
    color: '#22c55e',
  })
  const dsn = create<Team>(STORAGE_KEYS.teams, {
    name: 'Design',
    description: '디자인 팀',
    color: '#a855f7',
  })

  // Create 5 members
  const m1 = create<Member>(STORAGE_KEYS.members, {
    name: 'Alice Kim',
    email: 'alice@goalflow.io',
    role: 'admin',
    teamId: eng.id,
  })
  const m2 = create<Member>(STORAGE_KEYS.members, {
    name: 'Bob Lee',
    email: 'bob@goalflow.io',
    role: 'manager',
    teamId: eng.id,
  })
  const m3 = create<Member>(STORAGE_KEYS.members, {
    name: 'Carol Park',
    email: 'carol@goalflow.io',
    role: 'manager',
    teamId: prd.id,
  })
  const m4 = create<Member>(STORAGE_KEYS.members, {
    name: 'Dave Choi',
    email: 'dave@goalflow.io',
    role: 'member',
    teamId: prd.id,
  })
  const m5 = create<Member>(STORAGE_KEYS.members, {
    name: 'Eve Jung',
    email: 'eve@goalflow.io',
    role: 'member',
    teamId: dsn.id,
  })

  // Create 8 objectives (mix of statuses and progress)
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'Launch v2.0 Platform',
    description: '새 플랫폼 출시',
    cycleId: q1.id,
    ownerId: m1.id,
    teamId: eng.id,
    parentId: null,
    status: 'active',
    progress: 65,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'Improve API Performance',
    description: 'API 응답속도 50% 개선',
    cycleId: q1.id,
    ownerId: m2.id,
    teamId: eng.id,
    parentId: null,
    status: 'active',
    progress: 40,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'User Research 완료',
    description: '핵심 사용자 인터뷰',
    cycleId: q1.id,
    ownerId: m3.id,
    teamId: prd.id,
    parentId: null,
    status: 'at_risk',
    progress: 20,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'Product Roadmap 수립',
    description: '2026 로드맵',
    cycleId: q1.id,
    ownerId: m3.id,
    teamId: prd.id,
    parentId: null,
    status: 'active',
    progress: 80,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'Design System 구축',
    description: '컴포넌트 라이브러리',
    cycleId: q1.id,
    ownerId: m5.id,
    teamId: dsn.id,
    parentId: null,
    status: 'draft',
    progress: 0,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'Mobile App 리디자인',
    description: 'UX 전면 개선',
    cycleId: q1.id,
    ownerId: m5.id,
    teamId: dsn.id,
    parentId: null,
    status: 'at_risk',
    progress: 15,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: '기술 부채 해소',
    description: 'Legacy 코드 정리',
    cycleId: q1.id,
    ownerId: m2.id,
    teamId: eng.id,
    parentId: null,
    status: 'closed',
    progress: 100,
  })
  create<Objective>(STORAGE_KEYS.objectives, {
    title: 'CI/CD 파이프라인 구축',
    description: '자동화 배포',
    cycleId: q1.id,
    ownerId: m1.id,
    teamId: eng.id,
    parentId: null,
    status: 'draft',
    progress: 0,
  })

  // Suppress unused variable warnings — these are used for FK references above
  void m4
}

/** Clear all GoalFlow data from localStorage. */
export function clearAllData(): void {
  clearAll()
}
