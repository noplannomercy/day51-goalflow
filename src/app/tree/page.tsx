'use client'

import { useState, useEffect } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TreeView } from '@/components/tree/TreeView'
import { DetailPanel } from '@/components/tree/DetailPanel'
import { getTreeData, type TreeNodeData } from '@/lib/services/tree'

export default function TreePage() {
  const [nodes, setNodes] = useState<TreeNodeData[]>([])
  const [selectedNode, setSelectedNode] = useState<TreeNodeData | null>(null)

  useEffect(() => {
    setNodes(getTreeData())
  }, [])

  return (
    <div className="p-6">
      <PageHeader title="OKR 트리" description="목표 계층 구조를 확인하세요" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TreeView
            nodes={nodes}
            onSelectNode={setSelectedNode}
            selectedId={selectedNode?.objectiveId}
          />
        </div>
        <div>
          <DetailPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        </div>
      </div>
    </div>
  )
}
