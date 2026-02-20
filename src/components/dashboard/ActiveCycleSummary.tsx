'use client'

import { Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { EmptyState } from '@/components/shared/EmptyState'
import { formatDate } from '@/lib/utils'
import type { Cycle } from '@/types'

interface ActiveCycleSummaryProps {
  cycle: Cycle | null
  totalObjectives: number
  avgProgress: number
}

const cycleTypeLabels: Record<string, string> = {
  quarterly: '분기',
  half: '반기',
  annual: '연간',
}

export function ActiveCycleSummary({
  cycle,
  totalObjectives,
  avgProgress,
}: ActiveCycleSummaryProps) {
  if (!cycle) {
    return (
      <Card>
        <CardContent>
          <EmptyState icon={Target} title="활성 사이클 없음" description="사이클을 생성하고 활성화하세요" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {cycle.name}
          <Badge variant="outline">{cycleTypeLabels[cycle.type] ?? cycle.type}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-500">
          {formatDate(cycle.startDate)} ~ {formatDate(cycle.endDate)}
        </p>
        <ProgressBar value={avgProgress} label="전체 진행률" />
        <p className="text-sm text-gray-600">
          목표 <span className="font-semibold text-gray-900">{totalObjectives}</span>개
        </p>
      </CardContent>
    </Card>
  )
}
