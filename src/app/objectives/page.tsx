'use client'

import { useEffect, useState, useMemo } from 'react'
import { Plus, Target } from 'lucide-react'
import type { Objective, Cycle, Member, Team } from '@/types'
import {
  getObjectives,
  createObjective,
  updateObjective,
  deleteObjective,
} from '@/lib/services/objectives'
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
import { ObjectiveCard } from '@/components/objectives/ObjectiveCard'
import { ObjectiveForm } from '@/components/objectives/ObjectiveForm'
import { ObjectiveFilters } from '@/components/objectives/ObjectiveFilters'

type SortBy = 'progress_desc' | 'progress_asc' | 'date_desc' | 'date_asc'

interface Filters {
  cycleId?: string
  teamId?: string
  status?: string
  ownerId?: string
}

const DEFAULT_FILTERS: Filters = {}
const DEFAULT_SORT: SortBy = 'date_desc'

export default function ObjectivesPage() {
  const [objectives, setObjectives] = useState<Objective[]>([])
  const [cycles, setCycles] = useState<Cycle[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingObjective, setEditingObjective] = useState<Objective | undefined>(undefined)
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [sortBy, setSortBy] = useState<SortBy>(DEFAULT_SORT)

  useEffect(() => {
    reload()
  }, [])

  function reload() {
    setObjectives(getObjectives())
    setCycles(getAll<Cycle>(STORAGE_KEYS.cycles))
    setMembers(getAll<Member>(STORAGE_KEYS.members))
    setTeams(getAll<Team>(STORAGE_KEYS.teams))
  }

  // Apply client-side filters and sort
  const filteredObjectives = useMemo(() => {
    let result = [...objectives]

    if (filters.cycleId) {
      result = result.filter((o) => o.cycleId === filters.cycleId)
    }
    if (filters.teamId) {
      result = result.filter((o) => o.teamId === filters.teamId)
    }
    if (filters.status) {
      result = result.filter((o) => o.status === filters.status)
    }
    if (filters.ownerId) {
      result = result.filter((o) => o.ownerId === filters.ownerId)
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'progress_desc':
          return b.progress - a.progress
        case 'progress_asc':
          return a.progress - b.progress
        case 'date_desc':
          return b.createdAt.localeCompare(a.createdAt)
        case 'date_asc':
          return a.createdAt.localeCompare(b.createdAt)
        default:
          return 0
      }
    })

    return result
  }, [objectives, filters, sortBy])

  function openCreate() {
    setEditingObjective(undefined)
    setDialogOpen(true)
  }

  function openEdit(objective: Objective) {
    setEditingObjective(objective)
    setDialogOpen(true)
  }

  function handleSubmit(data: Omit<Objective, 'id' | 'createdAt'>) {
    if (editingObjective) {
      updateObjective(editingObjective.id, data)
    } else {
      createObjective(data)
    }
    setDialogOpen(false)
    setEditingObjective(undefined)
    reload()
  }

  function handleDelete(id: string) {
    deleteObjective(id)
    reload()
  }

  function handleStatusChange(id: string, status: string) {
    updateObjective(id, { status: status as Objective['status'] })
    reload()
  }

  function handleReset() {
    setFilters(DEFAULT_FILTERS)
    setSortBy(DEFAULT_SORT)
  }

  function getOwnerName(ownerId: string): string {
    return members.find((m) => m.id === ownerId)?.name ?? ''
  }

  function getTeamName(teamId: string): string {
    return teams.find((t) => t.id === teamId)?.name ?? ''
  }

  function getCycleName(cycleId: string): string {
    return cycles.find((c) => c.id === cycleId)?.name ?? ''
  }

  return (
    <div>
      <PageHeader title="목표" description="OKR 목표를 관리합니다.">
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          새 목표
        </Button>
      </PageHeader>

      {objectives.length > 0 && (
        <ObjectiveFilters
          cycles={cycles}
          teams={teams}
          members={members}
          filters={filters}
          onFilterChange={setFilters}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onReset={handleReset}
        />
      )}

      {filteredObjectives.length === 0 ? (
        <EmptyState
          icon={Target}
          title={objectives.length === 0 ? '목표가 없습니다' : '필터와 일치하는 목표가 없습니다'}
          description={
            objectives.length === 0
              ? '새 목표를 추가하여 시작하세요.'
              : '필터 조건을 변경해 보세요.'
          }
          actionLabel={objectives.length === 0 ? '새 목표' : undefined}
          onAction={objectives.length === 0 ? openCreate : undefined}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredObjectives.map((objective) => (
            <ObjectiveCard
              key={objective.id}
              objective={objective}
              ownerName={getOwnerName(objective.ownerId)}
              teamName={getTeamName(objective.teamId)}
              cycleName={getCycleName(objective.cycleId)}
              onEdit={openEdit}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingObjective ? '목표 수정' : '새 목표'}</DialogTitle>
          </DialogHeader>
          <ObjectiveForm
            objective={editingObjective}
            cycles={cycles}
            members={members}
            teams={teams}
            objectives={objectives}
            onSubmit={handleSubmit}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
