'use client'

import { useState, useEffect } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { ActiveCycleSummary } from '@/components/dashboard/ActiveCycleSummary'
import { TeamProgressBars } from '@/components/dashboard/TeamProgressBars'
import { RecentCheckIns } from '@/components/dashboard/RecentCheckIns'
import { AtRiskGoals } from '@/components/dashboard/AtRiskGoals'
import { getDashboardData, type DashboardData } from '@/lib/services/dashboard'

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    setData(getDashboardData())
  }, [])

  if (!data) return null

  return (
    <div className="p-6">
      <PageHeader title="대시보드" description="OKR 현황을 한눈에 확인하세요" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActiveCycleSummary
          cycle={data.activeCycle}
          totalObjectives={data.totalObjectives}
          avgProgress={data.avgProgress}
        />
        <TeamProgressBars teamProgress={data.teamProgress} />
        <RecentCheckIns checkIns={data.recentCheckIns} />
        <AtRiskGoals objectives={data.atRiskObjectives} />
      </div>
    </div>
  )
}
