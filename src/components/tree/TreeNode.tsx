'use client'

import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TreeNodeData } from '@/lib/services/tree'

interface TreeNodeProps {
  node: TreeNodeData
  depth: number
  onSelect: (node: TreeNodeData) => void
  selectedId?: string
}

const typeLabels: Record<TreeNodeData['type'], string> = {
  company: '전사',
  team: '팀',
  individual: '개인',
}

export function TreeNode({ node, depth, onSelect, selectedId }: TreeNodeProps) {
  const isSelected = selectedId === node.objectiveId
  const progressColor =
    node.progress >= 70
      ? 'text-green-600'
      : node.progress >= 40
      ? 'text-yellow-600'
      : 'text-red-600'

  return (
    <div>
      <button
        type="button"
        onClick={() => onSelect(node)}
        className={cn(
          'w-full flex items-center gap-2 py-2 pr-3 text-sm rounded-md transition-colors hover:bg-gray-100',
          isSelected && 'bg-blue-50 hover:bg-blue-50'
        )}
        style={{ paddingLeft: `${depth * 24}px` }}
      >
        {node.children.length > 0 && (
          <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
        )}
        {node.children.length === 0 && (
          <span className="w-4 shrink-0" />
        )}
        <span className="text-xs text-gray-400 shrink-0">{typeLabels[node.type]}</span>
        <span className={cn('truncate text-left', isSelected ? 'font-semibold text-gray-900' : 'text-gray-700')}>
          {node.title}
        </span>
        <span className={cn('ml-auto text-xs font-medium shrink-0', progressColor)}>
          {node.progress}%
        </span>
      </button>
      {node.children.map((child) => (
        <TreeNode
          key={child.objectiveId}
          node={child}
          depth={depth + 1}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      ))}
    </div>
  )
}
