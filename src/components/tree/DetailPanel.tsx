'use client'

import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import type { TreeNodeData } from '@/lib/services/tree'
import type { ObjectiveStatus } from '@/types'

interface DetailPanelProps {
  node: TreeNodeData | null
  onClose: () => void
}

const typeConfig: Record<TreeNodeData['type'], { label: string; className: string }> = {
  company: { label: '전사', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  team: { label: '팀', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  individual: { label: '개인', className: 'bg-gray-100 text-gray-700 border-gray-200' },
}

export function DetailPanel({ node, onClose }: DetailPanelProps) {
  if (!node) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-16">
          <p className="text-sm text-gray-500">목표를 선택하세요</p>
        </CardContent>
      </Card>
    )
  }

  const typeInfo = typeConfig[node.type]

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <CardTitle className="text-base">{node.title}</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose} className="shrink-0 -mt-1 -mr-2">
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={typeInfo.className}>
            {typeInfo.label}
          </Badge>
          <StatusBadge status={node.status as ObjectiveStatus} />
        </div>

        <ProgressBar value={node.progress} label="진행률" />

        {node.teamName && (
          <div className="text-sm">
            <span className="text-gray-500">팀:</span>{' '}
            <span className="text-gray-900">{node.teamName}</span>
          </div>
        )}
        {node.ownerName && (
          <div className="text-sm">
            <span className="text-gray-500">담당자:</span>{' '}
            <span className="text-gray-900">{node.ownerName}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
