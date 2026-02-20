'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import type { KeyResult } from '@/types'
import { formatValue } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'

interface Props {
  keyResult: KeyResult
  ownerName: string
  onEdit: (kr: KeyResult) => void
  onDelete: (id: string) => void
}

export function KeyResultItem({ keyResult, ownerName, onEdit, onDelete }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false)

  const currentDisplay = formatValue(keyResult.currentValue, keyResult.type, keyResult.unit)
  const targetDisplay = keyResult.type === 'boolean'
    ? ''
    : formatValue(keyResult.targetValue, keyResult.type, keyResult.unit)

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-900 truncate">{keyResult.title}</h4>
          <p className="mt-1 text-xs text-gray-500">
            담당: {ownerName || '미지정'}
          </p>
          <div className="mt-2 text-xs text-gray-600">
            {keyResult.type === 'boolean' ? (
              <span>{currentDisplay}</span>
            ) : (
              <span>{currentDisplay} / {targetDisplay}</span>
            )}
          </div>
          <div className="mt-2">
            <ProgressBar value={keyResult.progress} size="sm" />
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(keyResult)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <DeleteConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        itemName={keyResult.title}
        onConfirm={() => {
          onDelete(keyResult.id)
          setDeleteOpen(false)
        }}
      />
    </Card>
  )
}
