'use client'

import { useState } from 'react'
import type { Cycle, CycleType } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'

interface CycleFormProps {
  cycle?: Cycle
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Cycle, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

export function CycleForm({ cycle, open, onOpenChange, onSubmit, onCancel }: CycleFormProps) {
  const [name, setName] = useState(cycle?.name ?? '')
  const [type, setType] = useState<CycleType>(cycle?.type ?? 'quarterly')
  const [startDate, setStartDate] = useState(cycle?.startDate ?? '')
  const [endDate, setEndDate] = useState(cycle?.endDate ?? '')

  const isEdit = !!cycle

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !startDate || !endDate) return

    onSubmit({
      name: name.trim(),
      type,
      startDate,
      endDate,
      status: cycle?.status ?? 'closed',
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? '사이클 수정' : '새 사이클'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="cycle-name">이름</Label>
            <Input
              id="cycle-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="2024 Q1"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="cycle-type">유형</Label>
            <Select value={type} onValueChange={(v) => setType(v as CycleType)}>
              <SelectTrigger id="cycle-type" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quarterly">분기</SelectItem>
                <SelectItem value="half">반기</SelectItem>
                <SelectItem value="annual">연간</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="cycle-start">시작일</Label>
              <Input
                id="cycle-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="cycle-end">종료일</Label>
              <Input
                id="cycle-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onCancel}>
              취소
            </Button>
            <Button type="submit">
              {isEdit ? '수정' : '생성'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
