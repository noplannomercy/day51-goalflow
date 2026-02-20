'use client'

import { useState } from 'react'
import { CalendarDays, Pencil, Trash2, Play } from 'lucide-react'
import type { Cycle, CycleType } from '@/types'
import { formatDate } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'

interface CycleCardProps {
  cycle: Cycle
  onActivate: (id: string) => void
  onEdit: (cycle: Cycle) => void
  onDelete: (id: string) => void
}

const cycleTypeLabels: Record<CycleType, string> = {
  quarterly: '분기',
  half: '반기',
  annual: '연간',
}

export function CycleCard({ cycle, onActivate, onEdit, onDelete }: CycleCardProps) {
  const [deleteOpen, setDeleteOpen] = useState(false)

  const isActive = cycle.status === 'active'

  return (
    <>
      <Card className="py-4">
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 truncate">{cycle.name}</span>
              <Badge variant="outline" className="text-xs shrink-0">
                {cycleTypeLabels[cycle.type]}
              </Badge>
              <Badge
                variant="outline"
                className={
                  isActive
                    ? 'bg-green-100 text-green-700 border-green-200'
                    : 'bg-gray-100 text-gray-500 border-gray-200'
                }
              >
                {isActive ? '활성' : '종료'}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <CalendarDays className="size-3.5" />
              <span>{formatDate(cycle.startDate)} - {formatDate(cycle.endDate)}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {!isActive && (
              <Button variant="outline" size="sm" onClick={() => onActivate(cycle.id)}>
                <Play className="size-3.5" />
                활성화
              </Button>
            )}
            <Button variant="ghost" size="icon-sm" onClick={() => onEdit(cycle)}>
              <Pencil className="size-3.5" />
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={() => setDeleteOpen(true)}>
              <Trash2 className="size-3.5 text-destructive" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        itemName={cycle.name}
        onConfirm={() => {
          onDelete(cycle.id)
          setDeleteOpen(false)
        }}
      />
    </>
  )
}
