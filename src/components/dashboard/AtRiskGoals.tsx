'use client'

import { AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { EmptyState } from '@/components/shared/EmptyState'
import type { Objective } from '@/types'

interface AtRiskGoalsProps {
  objectives: (Objective & { teamName: string; ownerName: string })[]
}

export function AtRiskGoals({ objectives }: AtRiskGoalsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>위험 목표</CardTitle>
      </CardHeader>
      <CardContent>
        {objectives.length === 0 ? (
          <EmptyState icon={AlertTriangle} title="위험 목표 없음" />
        ) : (
          <div className="space-y-3">
            {objectives.map((obj) => (
              <div key={obj.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {obj.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{obj.teamName}</span>
                  <span className="text-gray-300">|</span>
                  <span>{obj.ownerName}</span>
                </div>
                <ProgressBar value={obj.progress} size="sm" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
