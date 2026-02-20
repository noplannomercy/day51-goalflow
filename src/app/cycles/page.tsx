'use client'

import { useState, useEffect, useCallback } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import type { Cycle } from '@/types'
import { getCycles, createCycle, updateCycle, deleteCycle } from '@/lib/services/cycles'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import { CycleCard } from '@/components/cycles/CycleCard'
import { CycleForm } from '@/components/cycles/CycleForm'
import { Button } from '@/components/ui/button'

export default function CyclesPage() {
  const [cycles, setCycles] = useState<Cycle[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [editingCycle, setEditingCycle] = useState<Cycle | undefined>(undefined)

  const loadCycles = useCallback(() => {
    setCycles(getCycles())
  }, [])

  useEffect(() => {
    loadCycles()
  }, [loadCycles])

  function handleCreate(data: Omit<Cycle, 'id' | 'createdAt'>) {
    createCycle(data)
    setFormOpen(false)
    loadCycles()
  }

  function handleUpdate(data: Omit<Cycle, 'id' | 'createdAt'>) {
    if (!editingCycle) return
    updateCycle(editingCycle.id, data)
    setEditingCycle(undefined)
    loadCycles()
  }

  function handleActivate(id: string) {
    updateCycle(id, { status: 'active' })
    loadCycles()
  }

  function handleDelete(id: string) {
    deleteCycle(id)
    loadCycles()
  }

  function handleEdit(cycle: Cycle) {
    setEditingCycle(cycle)
  }

  function handleFormCancel() {
    setFormOpen(false)
    setEditingCycle(undefined)
  }

  return (
    <div className="p-6">
      <PageHeader title="사이클" description="OKR 사이클을 관리합니다.">
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="size-4" />
          새 사이클
        </Button>
      </PageHeader>

      {cycles.length === 0 ? (
        <EmptyState
          icon={RefreshCw}
          title="사이클이 없습니다"
          description="새 사이클을 생성하여 OKR 기간을 설정하세요."
          actionLabel="새 사이클"
          onAction={() => setFormOpen(true)}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {cycles.map((cycle) => (
            <CycleCard
              key={cycle.id}
              cycle={cycle}
              onActivate={handleActivate}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <CycleForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleCreate}
        onCancel={handleFormCancel}
      />

      {editingCycle && (
        <CycleForm
          cycle={editingCycle}
          open={!!editingCycle}
          onOpenChange={(open) => { if (!open) setEditingCycle(undefined) }}
          onSubmit={handleUpdate}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  )
}
