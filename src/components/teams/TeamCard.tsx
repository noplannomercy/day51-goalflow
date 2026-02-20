'use client'

import { useState } from 'react'
import { Users, Target, Pencil, Trash2 } from 'lucide-react'
import type { Team } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'

interface TeamCardProps {
  team: Team
  memberCount: number
  objectiveCount: number
  onEdit: (team: Team) => void
  onDelete: (id: string) => void
}

export function TeamCard({ team, memberCount, objectiveCount, onEdit, onDelete }: TeamCardProps) {
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <>
      <Card className="py-4">
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="size-3 rounded-full shrink-0"
              style={{ backgroundColor: team.color }}
            />
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-semibold text-gray-900 truncate">{team.name}</span>
              {team.description && (
                <span className="text-sm text-gray-500 truncate">{team.description}</span>
              )}
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Users className="size-3" />
                  {memberCount}명
                </span>
                <span className="flex items-center gap-1">
                  <Target className="size-3" />
                  {objectiveCount}개 목표
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <Button variant="ghost" size="icon-sm" onClick={() => onEdit(team)}>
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
        itemName={team.name}
        onConfirm={() => {
          onDelete(team.id)
          setDeleteOpen(false)
        }}
      />
    </>
  )
}
