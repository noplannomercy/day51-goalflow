'use client'

import { useMemo, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Plus, Target } from 'lucide-react'
import type { Objective, KeyResult } from '@/types'
import { getObjectiveById, updateObjective } from '@/lib/services/objectives'
import { getKeyResults, createKeyResult, updateKeyResult, deleteKeyResult } from '@/lib/services/keyResults'
import { getMembers } from '@/lib/services/members'
import { getTeams } from '@/lib/services/teams'
import { getCycles } from '@/lib/services/cycles'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { EmptyState } from '@/components/shared/EmptyState'
import { KeyResultItem } from '@/components/keyResults/KeyResultItem'
import { KeyResultForm } from '@/components/keyResults/KeyResultForm'

export default function ObjectiveDetailPage() {
  const params = useParams<{ objectiveId: string }>()
  const router = useRouter()
  const objectiveId = params.objectiveId

  const [version, setVersion] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingKR, setEditingKR] = useState<KeyResult | undefined>(undefined)

  // Re-derive all data from localStorage on each version bump
  const { objective, keyResults, members, teams, cycles } = useMemo(() => {
    return {
      objective: getObjectiveById(objectiveId),
      keyResults: getKeyResults(objectiveId),
      members: getMembers(),
      teams: getTeams(),
      cycles: getCycles(),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [objectiveId, version])

  function reload() {
    setVersion((v) => v + 1)
  }

  if (!objective) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">목표를 찾을 수 없습니다.</p>
        <Button variant="outline" className="mt-4" onClick={() => router.push('/objectives')}>
          목표 목록으로
        </Button>
      </div>
    )
  }

  const ownerName = members.find((m) => m.id === objective.ownerId)?.name ?? ''
  const teamName = teams.find((t) => t.id === objective.teamId)?.name ?? ''
  const cycleName = cycles.find((c) => c.id === objective.cycleId)?.name ?? ''

  function handleStatusChange(status: Objective['status']) {
    updateObjective(objectiveId, { status })
    reload()
  }

  function openCreate() {
    setEditingKR(undefined)
    setDialogOpen(true)
  }

  function openEdit(kr: KeyResult) {
    setEditingKR(kr)
    setDialogOpen(true)
  }

  function handleKRSubmit(data: Omit<KeyResult, 'id' | 'createdAt'>) {
    if (editingKR) {
      updateKeyResult(editingKR.id, data)
    } else {
      createKeyResult(data)
    }
    setDialogOpen(false)
    setEditingKR(undefined)
    reload()
  }

  function handleKRDelete(id: string) {
    deleteKeyResult(id)
    reload()
  }

  function getMemberName(id: string): string {
    return members.find((m) => m.id === id)?.name ?? ''
  }

  return (
    <div>
      {/* Back navigation */}
      <Button variant="ghost" size="sm" className="mb-4" onClick={() => router.push('/objectives')}>
        <ArrowLeft className="h-4 w-4 mr-1" />
        목표 목록
      </Button>

      {/* Objective header */}
      <div className="rounded-lg border bg-card p-6 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">{objective.title}</h1>
            {objective.description && (
              <p className="mt-2 text-sm text-gray-600">{objective.description}</p>
            )}
          </div>
          <StatusBadge status={objective.status} />
        </div>

        <div className="mt-4">
          <ProgressBar value={objective.progress} size="md" label="전체 진행률" />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-500">
          {ownerName && <span>담당자: {ownerName}</span>}
          {teamName && <span>팀: {teamName}</span>}
          {cycleName && <span>사이클: {cycleName}</span>}
        </div>

        {/* Status transition buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {objective.status === 'draft' && (
            <Button size="sm" variant="outline" onClick={() => handleStatusChange('active')}>
              활성화
            </Button>
          )}
          {objective.status === 'active' && (
            <>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('closed')}>
                완료
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('at_risk')}>
                위험
              </Button>
            </>
          )}
          {objective.status === 'at_risk' && (
            <>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('active')}>
                정상화
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('closed')}>
                완료
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Key Results section */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">핵심결과 ({keyResults.length})</h2>
        <Button size="sm" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          핵심결과 추가
        </Button>
      </div>

      {keyResults.length === 0 ? (
        <EmptyState
          icon={Target}
          title="핵심결과가 없습니다"
          description="핵심결과를 추가하여 목표 달성을 추적하세요."
          actionLabel="핵심결과 추가"
          onAction={openCreate}
        />
      ) : (
        <div className="space-y-3">
          {keyResults.map((kr) => (
            <KeyResultItem
              key={kr.id}
              keyResult={kr}
              ownerName={getMemberName(kr.ownerId)}
              onEdit={openEdit}
              onDelete={handleKRDelete}
            />
          ))}
        </div>
      )}

      {/* KR Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingKR ? '핵심결과 수정' : '핵심결과 추가'}</DialogTitle>
          </DialogHeader>
          <KeyResultForm
            keyResult={editingKR}
            members={members}
            objectiveId={objectiveId}
            onSubmit={handleKRSubmit}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
