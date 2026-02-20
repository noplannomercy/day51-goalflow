'use client'

import { useState } from 'react'
import { Trash2, ClipboardList } from 'lucide-react'
import type { CheckIn } from '@/types'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/EmptyState'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'
import { CheckInCard } from '@/components/checkIns/CheckInCard'

interface EnrichedCheckIn extends CheckIn {
  krTitle: string
  authorName: string
}

interface Props {
  checkIns: EnrichedCheckIn[]
  onDelete?: (id: string) => void
}

export function CheckInTimeline({ checkIns, onDelete }: Props) {
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const sorted = [...checkIns].sort(
    (a, b) => b.createdAt.localeCompare(a.createdAt)
  )

  const deleteTarget = deleteId ? sorted.find((ci) => ci.id === deleteId) : null

  if (sorted.length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="체크인이 없습니다"
        description="새 체크인을 추가하여 진행 상황을 기록하세요."
      />
    )
  }

  return (
    <div className="space-y-3">
      {sorted.map((ci) => (
        <div key={ci.id} className="relative">
          <CheckInCard
            checkIn={ci}
            krTitle={ci.krTitle}
            authorName={ci.authorName}
          />
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 h-7 w-7 text-destructive"
              onClick={() => setDeleteId(ci.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      ))}

      {deleteTarget && (
        <DeleteConfirmDialog
          open={!!deleteId}
          onOpenChange={(open) => { if (!open) setDeleteId(null) }}
          itemName={`체크인 (${deleteTarget.krTitle})`}
          onConfirm={() => {
            if (deleteId && onDelete) {
              onDelete(deleteId)
            }
            setDeleteId(null)
          }}
        />
      )}
    </div>
  )
}
