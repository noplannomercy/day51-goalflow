'use client'

import { GitBranch } from 'lucide-react'
import { TreeNode } from '@/components/tree/TreeNode'
import { EmptyState } from '@/components/shared/EmptyState'
import type { TreeNodeData } from '@/lib/services/tree'

interface TreeViewProps {
  nodes: TreeNodeData[]
  onSelectNode: (node: TreeNodeData) => void
  selectedId?: string
}

export function TreeView({ nodes, onSelectNode, selectedId }: TreeViewProps) {
  if (nodes.length === 0) {
    return <EmptyState icon={GitBranch} title="활성 사이클 목표 없음" description="활성 사이클에 목표를 추가하세요" />
  }

  return (
    <div className="overflow-y-auto max-h-[calc(100vh-12rem)]">
      {nodes.map((node) => (
        <TreeNode
          key={node.objectiveId}
          node={node}
          depth={0}
          onSelect={onSelectNode}
          selectedId={selectedId}
        />
      ))}
    </div>
  )
}
