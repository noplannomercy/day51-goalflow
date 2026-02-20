import { ArrowRight } from 'lucide-react'
import type { CheckIn } from '@/types'
import { formatDate } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge'

interface Props {
  checkIn: CheckIn
  krTitle: string
  authorName: string
}

export function CheckInCard({ checkIn, krTitle, authorName }: Props) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-900">{authorName}</span>
            <span className="text-xs text-gray-400">{formatDate(checkIn.createdAt)}</span>
          </div>
          <p className="mt-1 text-xs text-gray-500 truncate">{krTitle}</p>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-gray-500">{checkIn.previousValue}</span>
            <ArrowRight className="h-3 w-3 text-gray-400" />
            <span className="font-semibold text-gray-900">{checkIn.newValue}</span>
            <ConfidenceBadge confidence={checkIn.confidence} />
          </div>
          {checkIn.note && (
            <p className="mt-2 text-xs text-gray-600">{checkIn.note}</p>
          )}
        </div>
      </div>
    </Card>
  )
}
