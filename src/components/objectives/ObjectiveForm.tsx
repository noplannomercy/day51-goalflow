'use client'

import { useState } from 'react'
import type { Objective, Cycle, Member, Team } from '@/types'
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

interface ObjectiveFormProps {
  objective?: Objective
  cycles: Cycle[]
  members: Member[]
  teams: Team[]
  objectives: Objective[]
  onSubmit: (data: Omit<Objective, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

export function ObjectiveForm({
  objective,
  cycles,
  members,
  teams,
  objectives,
  onSubmit,
  onCancel,
}: ObjectiveFormProps) {
  const [title, setTitle] = useState(objective?.title ?? '')
  const [description, setDescription] = useState(objective?.description ?? '')
  const [cycleId, setCycleId] = useState(objective?.cycleId ?? '')
  const [ownerId, setOwnerId] = useState(objective?.ownerId ?? '')
  const [teamId, setTeamId] = useState(objective?.teamId ?? '')
  const [parentId, setParentId] = useState<string>(objective?.parentId ?? 'none')

  // Exclude the current objective from parent options to prevent self-reference
  const parentOptions = objectives.filter((o) => o.id !== objective?.id)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      cycleId,
      ownerId,
      teamId,
      parentId: parentId === 'none' ? null : parentId,
      status: objective?.status ?? 'draft',
      progress: objective?.progress ?? 0,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="obj-title">제목 *</Label>
        <Input
          id="obj-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="목표 제목"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="obj-desc">설명</Label>
        <Textarea
          id="obj-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="목표에 대한 설명"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>사이클</Label>
        <Select value={cycleId} onValueChange={setCycleId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="사이클 선택" />
          </SelectTrigger>
          <SelectContent>
            {cycles.map((cycle) => (
              <SelectItem key={cycle.id} value={cycle.id}>
                {cycle.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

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

      <div className="space-y-2">
        <Label>팀</Label>
        <Select value={teamId} onValueChange={setTeamId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="팀 선택" />
          </SelectTrigger>
          <SelectContent>
            {teams.map((team) => (
              <SelectItem key={team.id} value={team.id}>
                {team.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>상위 목표</Label>
        <Select value={parentId} onValueChange={setParentId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="없음" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">없음</SelectItem>
            {parentOptions.map((obj) => (
              <SelectItem key={obj.id} value={obj.id}>
                {obj.title}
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
          {objective ? '수정' : '생성'}
        </Button>
      </div>
    </form>
  )
}
