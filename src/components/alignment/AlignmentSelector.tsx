'use client'

import { useState, useMemo } from 'react'
import { Search, Link2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { getObjectives } from '@/lib/services/objectives'
import { getAlignments } from '@/lib/services/alignments'
import type { Objective, Alignment } from '@/types'

interface AlignmentSelectorProps {
  currentObjectiveId: string
  onSelect: (parentId: string) => void
  onClose: () => void
}

export function AlignmentSelector({
  currentObjectiveId,
  onSelect,
  onClose,
}: AlignmentSelectorProps) {
  const [search, setSearch] = useState('')

  const objectives = useMemo(() => {
    return getObjectives().filter((o) => o.id !== currentObjectiveId)
  }, [currentObjectiveId])

  const currentAlignments = useMemo(() => {
    return getAlignments(currentObjectiveId)
  }, [currentObjectiveId])

  const alignedIds = useMemo(() => {
    return new Set(
      currentAlignments.map((a) =>
        a.parentObjectiveId === currentObjectiveId
          ? a.childObjectiveId
          : a.parentObjectiveId
      )
    )
  }, [currentAlignments, currentObjectiveId])

  const filtered = useMemo(() => {
    if (!search.trim()) return objectives
    const term = search.toLowerCase()
    return objectives.filter((o) => o.title.toLowerCase().includes(term))
  }, [objectives, search])

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>상위 목표 선택</DialogTitle>
          <DialogDescription>정렬할 상위 목표를 선택하세요</DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="목표 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {currentAlignments.length > 0 && (
          <div className="text-xs text-gray-500">
            <span className="font-medium">현재 정렬:</span>{' '}
            {currentAlignments.length}개 연결
          </div>
        )}

        <div className="max-h-64 overflow-y-auto space-y-1">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              검색 결과가 없습니다
            </p>
          ) : (
            filtered.map((obj) => (
              <ObjectiveRow
                key={obj.id}
                objective={obj}
                isAligned={alignedIds.has(obj.id)}
                onClick={() => onSelect(obj.id)}
              />
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface ObjectiveRowProps {
  objective: Objective
  isAligned: boolean
  onClick: () => void
}

function ObjectiveRow({ objective, isAligned, onClick }: ObjectiveRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
    >
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{objective.title}</p>
        <p className="text-xs text-gray-500">진행률 {objective.progress}%</p>
      </div>
      {isAligned && (
        <Link2 className="h-4 w-4 text-blue-500 shrink-0" />
      )}
    </button>
  )
}
