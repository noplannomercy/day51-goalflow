'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import type { Objective } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'
import { formatDate } from '@/lib/utils'

interface ObjectiveCardProps {
  objective: Objective
  ownerName: string
  teamName: string
  cycleName: string
  onEdit: (objective: Objective) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}

export function ObjectiveCard({
  objective,
  ownerName,
  teamName,
  cycleName,
  onEdit,
  onDelete,
  onStatusChange,
}: ObjectiveCardProps) {
  const [showDelete, setShowDelete] = useState(false)

  return (
    <>
      <Card>
        <CardHeader>
          <div className="space-y-1">
            <CardTitle className="text-base">{objective.title}</CardTitle>
            {objective.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {objective.description}
              </p>
            )}
          </div>
          <CardAction>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-xs" onClick={() => onEdit(objective)}>
                <Pencil className="size-3.5" />
              </Button>
              <Button variant="ghost" size="icon-xs" onClick={() => setShowDelete(true)}>
                <Trash2 className="size-3.5 text-destructive" />
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <StatusBadge status={objective.status} />
          </div>

          <ProgressBar value={objective.progress} size="sm" />

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {ownerName && <span>{ownerName}</span>}
            {teamName && <span>{teamName}</span>}
            <span>{cycleName}</span>
            <span>{formatDate(objective.createdAt)}</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {objective.status === 'draft' && (
              <Button
                size="xs"
                variant="outline"
                onClick={() => onStatusChange(objective.id, 'active')}
              >
                활성화
              </Button>
            )}
            {objective.status === 'active' && (
              <>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => onStatusChange(objective.id, 'closed')}
                >
                  완료
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => onStatusChange(objective.id, 'at_risk')}
                >
                  위험
                </Button>
              </>
            )}
            {objective.status === 'at_risk' && (
              <>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => onStatusChange(objective.id, 'active')}
                >
                  정상화
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => onStatusChange(objective.id, 'closed')}
                >
                  완료
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        itemName={objective.title}
        onConfirm={() => onDelete(objective.id)}
      />
    </>
  )
}
