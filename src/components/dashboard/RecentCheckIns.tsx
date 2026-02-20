'use client'

import { ClipboardList } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { formatDate } from '@/lib/utils'
import type { CheckIn } from '@/types'

interface RecentCheckInsProps {
  checkIns: (CheckIn & { krTitle: string; authorName: string })[]
}

export function RecentCheckIns({ checkIns }: RecentCheckInsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 체크인</CardTitle>
      </CardHeader>
      <CardContent>
        {checkIns.length === 0 ? (
          <EmptyState icon={ClipboardList} title="체크인 없음" />
        ) : (
          <div className="space-y-3">
            {checkIns.map((ci) => (
              <div key={ci.id} className="flex items-start gap-3 text-sm">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-900">{ci.authorName}</span>
                    <span className="text-gray-400">-</span>
                    <span className="text-gray-700 truncate">{ci.krTitle}</span>
                  </div>
                  {ci.note && (
                    <p className="text-gray-500 mt-0.5 line-clamp-1">{ci.note}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ConfidenceBadge confidence={ci.confidence} />
                  <span className="text-xs text-gray-400">{formatDate(ci.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
