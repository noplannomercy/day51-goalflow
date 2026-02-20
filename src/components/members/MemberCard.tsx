'use client'

import { Pencil, Trash2 } from 'lucide-react'
import type { Member } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'
import { useState } from 'react'

interface MemberCardProps {
  member: Member
  teamName: string
  onEdit: (member: Member) => void
  onDelete: (id: string) => void
}

const roleConfig: Record<Member['role'], { label: string; className: string }> = {
  admin: { label: 'Admin', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  manager: { label: 'Manager', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  member: { label: 'Member', className: 'bg-gray-100 text-gray-700 border-gray-200' },
}

export function MemberCard({ member, teamName, onEdit, onDelete }: MemberCardProps) {
  const [showDelete, setShowDelete] = useState(false)
  const role = roleConfig[member.role]

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{member.name}</CardTitle>
          <CardAction>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-xs" onClick={() => onEdit(member)}>
                <Pencil className="size-3.5" />
              </Button>
              <Button variant="ghost" size="icon-xs" onClick={() => setShowDelete(true)}>
                <Trash2 className="size-3.5 text-destructive" />
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-2">
          {member.email && (
            <p className="text-sm text-muted-foreground">{member.email}</p>
          )}
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={role.className}>
              {role.label}
            </Badge>
            {teamName && (
              <span className="text-xs text-muted-foreground">{teamName}</span>
            )}
          </div>
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        itemName={member.name}
        onConfirm={() => onDelete(member.id)}
      />
    </>
  )
}
