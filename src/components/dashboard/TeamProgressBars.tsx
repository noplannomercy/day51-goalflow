'use client'

import { Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { EmptyState } from '@/components/shared/EmptyState'
import type { Team } from '@/types'

interface TeamProgressBarsProps {
  teamProgress: { team: Team; objectiveCount: number; avgProgress: number }[]
}

export function TeamProgressBars({ teamProgress }: TeamProgressBarsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>팀별 진행률</CardTitle>
      </CardHeader>
      <CardContent>
        {teamProgress.length === 0 ? (
          <EmptyState icon={Users} title="팀 데이터 없음" />
        ) : (
          <div className="space-y-4">
            {teamProgress.map(({ team, objectiveCount, avgProgress }) => (
              <div key={team.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: team.color }}
                  />
                  <span className="text-sm font-medium text-gray-900">{team.name}</span>
                  <span className="text-xs text-gray-500 ml-auto">{objectiveCount}개 목표</span>
                </div>
                <ProgressBar value={avgProgress} size="sm" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
