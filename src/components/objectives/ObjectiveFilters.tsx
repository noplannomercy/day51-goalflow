'use client'

import type { Cycle, Team, Member } from '@/types'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type SortBy = 'progress_desc' | 'progress_asc' | 'date_desc' | 'date_asc'

interface Filters {
  cycleId?: string
  teamId?: string
  status?: string
  ownerId?: string
}

interface ObjectiveFiltersProps {
  cycles: Cycle[]
  teams: Team[]
  members: Member[]
  filters: Filters
  onFilterChange: (filters: Filters) => void
  sortBy: SortBy
  onSortChange: (sort: SortBy) => void
  onReset: () => void
}

export function ObjectiveFilters({
  cycles,
  teams,
  members,
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  onReset,
}: ObjectiveFiltersProps) {
  function updateFilter(key: keyof Filters, value: string) {
    onFilterChange({ ...filters, [key]: value === 'all' ? undefined : value })
  }

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <Select
        value={filters.cycleId ?? 'all'}
        onValueChange={(v) => updateFilter('cycleId', v)}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="사이클" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 사이클</SelectItem>
          {cycles.map((c) => (
            <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.teamId ?? 'all'}
        onValueChange={(v) => updateFilter('teamId', v)}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="팀" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 팀</SelectItem>
          {teams.map((t) => (
            <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.status ?? 'all'}
        onValueChange={(v) => updateFilter('status', v)}
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="상태" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 상태</SelectItem>
          <SelectItem value="draft">Draft</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="at_risk">At Risk</SelectItem>
          <SelectItem value="closed">Closed</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.ownerId ?? 'all'}
        onValueChange={(v) => updateFilter('ownerId', v)}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="담당자" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 담당자</SelectItem>
          {members.map((m) => (
            <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortBy)}>
        <SelectTrigger className="w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="progress_desc">진행률 높은순</SelectItem>
          <SelectItem value="progress_asc">진행률 낮은순</SelectItem>
          <SelectItem value="date_desc">최신순</SelectItem>
          <SelectItem value="date_asc">오래된순</SelectItem>
        </SelectContent>
      </Select>

      <Button variant="outline" size="sm" onClick={onReset}>
        초기화
      </Button>
    </div>
  )
}
