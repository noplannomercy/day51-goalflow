'use client'

import { useState } from 'react'
import type { KeyResult, Member, KRType } from '@/types'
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

interface Props {
  keyResult?: KeyResult
  members: Member[]
  objectiveId: string
  onSubmit: (data: Omit<KeyResult, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const KR_TYPE_LABELS: Record<KRType, string> = {
  percent: '퍼센트 (%)',
  number: '숫자',
  currency: '금액',
  boolean: '완료 여부',
}

/** Whether the KR type requires start/target/unit fields */
function needsRange(type: KRType): boolean {
  return type === 'number' || type === 'currency'
}

export function KeyResultForm({ keyResult, members, objectiveId, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(keyResult?.title ?? '')
  const [type, setType] = useState<KRType>(keyResult?.type ?? 'percent')
  const [startValue, setStartValue] = useState(keyResult?.startValue ?? 0)
  const [targetValue, setTargetValue] = useState(keyResult?.targetValue ?? 100)
  const [currentValue, setCurrentValue] = useState(keyResult?.currentValue ?? 0)
  const [unit, setUnit] = useState(keyResult?.unit ?? '')
  const [ownerId, setOwnerId] = useState(keyResult?.ownerId ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      objectiveId,
      ownerId,
      type,
      startValue: needsRange(type) ? startValue : 0,
      targetValue: needsRange(type) ? targetValue : (type === 'percent' ? 100 : 1),
      currentValue,
      unit: needsRange(type) ? unit.trim() : (type === 'percent' ? '%' : ''),
      progress: keyResult?.progress ?? 0,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="kr-title">제목 *</Label>
        <Input
          id="kr-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="핵심결과 제목"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>유형</Label>
        <Select value={type} onValueChange={(v) => setType(v as KRType)}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(KR_TYPE_LABELS) as KRType[]).map((t) => (
              <SelectItem key={t} value={t}>
                {KR_TYPE_LABELS[t]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {needsRange(type) && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="kr-start">시작값</Label>
              <Input
                id="kr-start"
                type="number"
                value={startValue}
                onChange={(e) => setStartValue(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kr-target">목표값</Label>
              <Input
                id="kr-target"
                type="number"
                value={targetValue}
                onChange={(e) => setTargetValue(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="kr-unit">단위</Label>
            <Input
              id="kr-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder={type === 'currency' ? '₩' : '개'}
            />
          </div>
        </>
      )}

      {type !== 'boolean' && (
        <div className="space-y-2">
          <Label htmlFor="kr-current">현재값</Label>
          <Input
            id="kr-current"
            type="number"
            value={currentValue}
            onChange={(e) => setCurrentValue(Number(e.target.value))}
          />
        </div>
      )}

      <div className="space-y-2">
        <Label>담당자</Label>
        <Select value={ownerId} onValueChange={setOwnerId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="담당자 선택" />
          </SelectTrigger>
          <SelectContent>
            {members.map((member) => (
              <SelectItem key={member.id} value={member.id}>
                {member.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          취소
        </Button>
        <Button type="submit">
          {keyResult ? '수정' : '생성'}
        </Button>
      </div>
    </form>
  )
}
