'use client'

import { useState, useMemo } from 'react'
import { Plus } from 'lucide-react'
import type { KeyResult, CheckIn } from '@/types'
import { getCheckIns, createCheckIn, deleteCheckIn } from '@/lib/services/checkIns'
import { getObjectives } from '@/lib/services/objectives'
import { getKeyResults } from '@/lib/services/keyResults'
import { getMembers } from '@/lib/services/members'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { CheckInForm } from '@/components/checkIns/CheckInForm'
import { CheckInTimeline } from '@/components/checkIns/CheckInTimeline'

export default function CheckInsPage() {
  const [version, setVersion] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Re-derive all data from localStorage on each version bump
  const { checkIns, allKRs, members } = useMemo(() => {
    const objectives = getObjectives()
    const krs: KeyResult[] = []
    for (const obj of objectives) {
      krs.push(...getKeyResults(obj.id))
    }
    return {
      checkIns: getCheckIns(),
      allKRs: krs,
      members: getMembers(),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version])

  function reload() {
    setVersion((v) => v + 1)
  }

  // Build lookup maps for display
  const krMap = useMemo(() => {
    const map = new Map<string, KeyResult>()
    for (const kr of allKRs) {
      map.set(kr.id, kr)
    }
    return map
  }, [allKRs])

  const memberMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const m of members) {
      map.set(m.id, m.name)
    }
    return map
  }, [members])

  const enrichedCheckIns = useMemo(() => {
    return checkIns.map((ci) => ({
      ...ci,
      krTitle: krMap.get(ci.keyResultId)?.title ?? '(삭제된 핵심결과)',
      authorName: memberMap.get(ci.authorId) ?? '(알 수 없음)',
    }))
  }, [checkIns, krMap, memberMap])

  function handleSubmit(data: {
    keyResultId: string
    authorId: string
    previousValue: number
    newValue: number
    confidence: CheckIn['confidence']
    note: string
  }) {
    createCheckIn(data)
    setDialogOpen(false)
    reload()
  }

  function handleDelete(id: string) {
    deleteCheckIn(id)
    reload()
  }

  return (
    <div>
      <PageHeader title="체크인" description="핵심결과의 진행 상황을 기록합니다.">
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="size-4" />
          새 체크인
        </Button>
      </PageHeader>

      <CheckInTimeline checkIns={enrichedCheckIns} onDelete={handleDelete} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>새 체크인</DialogTitle>
          </DialogHeader>
          <CheckInForm
            keyResults={allKRs}
            members={members}
            onSubmit={handleSubmit}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
