'use client'

import { useEffect, useState } from 'react'
import { Plus, Users } from 'lucide-react'
import type { Member, Team } from '@/types'
import { getMembers, createMember, updateMember, deleteMember } from '@/lib/services/members'
import { getAll, STORAGE_KEYS } from '@/lib/storage'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import { MemberCard } from '@/components/members/MemberCard'
import { MemberForm } from '@/components/members/MemberForm'

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | undefined>(undefined)

  useEffect(() => {
    setMembers(getMembers())
    setTeams(getAll<Team>(STORAGE_KEYS.teams))
  }, [])

  function reload() {
    setMembers(getMembers())
    setTeams(getAll<Team>(STORAGE_KEYS.teams))
  }

  function openCreate() {
    setEditingMember(undefined)
    setDialogOpen(true)
  }

  function openEdit(member: Member) {
    setEditingMember(member)
    setDialogOpen(true)
  }

  function handleSubmit(data: Omit<Member, 'id' | 'createdAt'>) {
    if (editingMember) {
      updateMember(editingMember.id, data)
    } else {
      createMember(data)
    }
    setDialogOpen(false)
    setEditingMember(undefined)
    reload()
  }

  function handleDelete(id: string) {
    deleteMember(id)
    reload()
  }

  function getTeamName(teamId: string | null): string {
    if (!teamId) return ''
    return teams.find((t) => t.id === teamId)?.name ?? ''
  }

  return (
    <div>
      <PageHeader title="멤버" description="팀 멤버를 관리합니다.">
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          새 멤버
        </Button>
      </PageHeader>

      {members.length === 0 ? (
        <EmptyState
          icon={Users}
          title="멤버가 없습니다"
          description="새 멤버를 추가하여 시작하세요."
          actionLabel="새 멤버"
          onAction={openCreate}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              teamName={getTeamName(member.teamId)}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingMember ? '멤버 수정' : '새 멤버'}</DialogTitle>
          </DialogHeader>
          <MemberForm
            member={editingMember}
            teams={teams}
            onSubmit={handleSubmit}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
