import type { Cycle, Team, CheckIn, Objective } from '@/types'
import { getAll, getById, STORAGE_KEYS } from '@/lib/storage'
import type { KeyResult, Member } from '@/types'

export interface DashboardData {
  activeCycle: Cycle | null
  totalObjectives: number
  avgProgress: number
  teamProgress: { team: Team; objectiveCount: number; avgProgress: number }[]
  recentCheckIns: (CheckIn & { krTitle: string; authorName: string })[]
  atRiskObjectives: (Objective & { teamName: string; ownerName: string })[]
}

export function getDashboardData(): DashboardData {
  // 1. Find active cycle
  const cycles = getAll<Cycle>(STORAGE_KEYS.cycles)
  const activeCycle = cycles.find((c) => c.status === 'active') ?? null

  // 2. Get objectives for active cycle
  const allObjectives = getAll<Objective>(STORAGE_KEYS.objectives)
  const objectives = activeCycle
    ? allObjectives.filter((o) => o.cycleId === activeCycle.id)
    : []

  const totalObjectives = objectives.length
  const avgProgress =
    totalObjectives > 0
      ? Math.round(objectives.reduce((sum, o) => sum + o.progress, 0) / totalObjectives)
      : 0

  // 3. Team progress: group objectives by teamId
  const teams = getAll<Team>(STORAGE_KEYS.teams)
  const teamMap = new Map(teams.map((t) => [t.id, t]))
  const teamGroups = new Map<string, Objective[]>()

  for (const obj of objectives) {
    if (!obj.teamId) continue
    const group = teamGroups.get(obj.teamId) ?? []
    group.push(obj)
    teamGroups.set(obj.teamId, group)
  }

  const teamProgress: DashboardData['teamProgress'] = []
  for (const [teamId, objs] of teamGroups) {
    const team = teamMap.get(teamId)
    if (!team) continue
    const objectiveCount = objs.length
    const teamAvg =
      objectiveCount > 0
        ? Math.round(objs.reduce((sum, o) => sum + o.progress, 0) / objectiveCount)
        : 0
    teamProgress.push({ team, objectiveCount, avgProgress: teamAvg })
  }

  // 4. Recent check-ins: sorted by createdAt desc, top 5, enriched
  const allCheckIns = getAll<CheckIn>(STORAGE_KEYS.checkIns)
  const keyResults = getAll<KeyResult>(STORAGE_KEYS.keyResults)
  const members = getAll<Member>(STORAGE_KEYS.members)

  const krMap = new Map(keyResults.map((kr) => [kr.id, kr]))
  const memberMap = new Map(members.map((m) => [m.id, m]))

  const recentCheckIns = allCheckIns
    .slice(0, 5)
    .map((ci) => ({
      ...ci,
      krTitle: krMap.get(ci.keyResultId)?.title ?? '',
      authorName: memberMap.get(ci.authorId)?.name ?? '',
    }))

  // 5. At-risk objectives enriched with team/owner names
  const atRiskObjectives = objectives
    .filter((o) => o.status === 'at_risk')
    .map((o) => ({
      ...o,
      teamName: teamMap.get(o.teamId)?.name ?? '',
      ownerName: memberMap.get(o.ownerId)?.name ?? '',
    }))

  return {
    activeCycle,
    totalObjectives,
    avgProgress,
    teamProgress,
    recentCheckIns,
    atRiskObjectives,
  }
}
