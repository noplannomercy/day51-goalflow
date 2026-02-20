'use client'

import { useState, useEffect, useCallback } from 'react'
import { Plus, Users } from 'lucide-react'
import type { Team, Member, Objective } from '@/types'
import { getTeams, createTeam, updateTeam, deleteTeam } from '@/lib/services/teams'
import { getMembers } from '@/lib/services/members'
import { getObjectives } from '@/lib/services/objectives'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import { TeamCard } from '@/components/teams/TeamCard'
import { TeamForm } from '@/components/teams/TeamForm'
import { Button } from '@/components/ui/button'

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [objectives, setObjectives] = useState<Objective[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<Team | undefined>(undefined)

  const loadData = useCallback(() => {
    setTeams(getTeams())
    setMembers(getMembers())
    setObjectives(getObjectives())
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  function getMemberCount(teamId: string): number {
    return members.filter((m) => m.teamId === teamId).length
  }

  function getObjectiveCount(teamId: string): number {
    return objectives.filter((o) => o.teamId === teamId).length
  }

  function handleCreate(data: Omit<Team, 'id' | 'createdAt'>) {
    createTeam(data)
    setFormOpen(false)
    loadData()
  }

  function handleUpdate(data: Omit<Team, 'id' | 'createdAt'>) {
    if (!editingTeam) return
    updateTeam(editingTeam.id, data)
    setEditingTeam(undefined)
    loadData()
  }

  function handleDelete(id: string) {
    deleteTeam(id)
    loadData()
  }

  function handleEdit(team: Team) {
    setEditingTeam(team)
  }

  function handleFormCancel() {
    setFormOpen(false)
    setEditingTeam(undefined)
  }

  return (
    <div className="p-6">
      <PageHeader title="팀" description="팀을 관리합니다.">
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="size-4" />
          새 팀
        </Button>
      </PageHeader>

      {teams.length === 0 ? (
        <EmptyState
          icon={Users}
          title="팀이 없습니다"
          description="새 팀을 생성하여 멤버를 조직하세요."
          actionLabel="새 팀"
          onAction={() => setFormOpen(true)}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {teams.map((team) => (
            <TeamCard
              key={team.id}
              team={team}
              memberCount={getMemberCount(team.id)}
              objectiveCount={getObjectiveCount(team.id)}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <TeamForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleCreate}
        onCancel={handleFormCancel}
      />

      {editingTeam && (
        <TeamForm
          team={editingTeam}
          open={!!editingTeam}
          onOpenChange={(open) => { if (!open) setEditingTeam(undefined) }}
          onSubmit={handleUpdate}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  )
}
