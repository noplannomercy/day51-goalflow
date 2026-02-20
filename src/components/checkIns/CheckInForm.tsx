'use client'

import { useState } from 'react'
import type { KeyResult, Member, Confidence } from '@/types'
import { formatValue } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Props {
  keyResults: KeyResult[]
  members: Member[]
  onSubmit: (data: {
    keyResultId: string
    authorId: string
    previousValue: number
    newValue: number
    confidence: Confidence
    note: string
  }) => void
  onCancel: () => void
}

const CONFIDENCE_LABELS: Record<Confidence, string> = {
  on_track: 'On Track',
  at_risk: 'At Risk',
  off_track: 'Off Track',
}

export function CheckInForm({ keyResults, members, onSubmit, onCancel }: Props) {
  const [keyResultId, setKeyResultId] = useState('')
  const [newValue, setNewValue] = useState(0)
  const [confidence, setConfidence] = useState<Confidence>('on_track')
  const [note, setNote] = useState('')
  const [authorId, setAuthorId] = useState('')

  const selectedKR = keyResults.find((kr) => kr.id === keyResultId)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!keyResultId || !authorId) return

    onSubmit({
      keyResultId,
      authorId,
      previousValue: selectedKR?.currentValue ?? 0,
      newValue,
      confidence,
      note: note.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>핵심결과 *</Label>
        <Select value={keyResultId} onValueChange={setKeyResultId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="핵심결과 선택" />
          </SelectTrigger>
          <SelectContent>
            {keyResults.map((kr) => (
              <SelectItem key={kr.id} value={kr.id}>
                {kr.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedKR && (
        <div className="rounded-md bg-muted p-3 text-sm text-gray-600">
          <span>현재: {formatValue(selectedKR.currentValue, selectedKR.type, selectedKR.unit)}</span>
          {selectedKR.type !== 'boolean' && (
            <span className="ml-3">목표: {formatValue(selectedKR.targetValue, selectedKR.type, selectedKR.unit)}</span>
          )}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="ci-value">새 값 *</Label>
        <Input
          id="ci-value"
          type="number"
          value={newValue}
          onChange={(e) => setNewValue(Number(e.target.value))}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>신뢰도</Label>
        <Select value={confidence} onValueChange={(v) => setConfidence(v as Confidence)}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(CONFIDENCE_LABELS) as Confidence[]).map((c) => (
              <SelectItem key={c} value={c}>
                {CONFIDENCE_LABELS[c]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="ci-note">메모</Label>
        <Textarea
          id="ci-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="선택 사항"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>작성자 *</Label>
        <Select value={authorId} onValueChange={setAuthorId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="작성자 선택" />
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
          체크인
        </Button>
      </div>
    </form>
  )
}
