'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog'
import { Button } from '@/components/ui/button'
import { loadSeedData, clearAllData } from '@/lib/seed'
import { toast } from 'sonner'
import { AlertTriangle, Database, Trash2 } from 'lucide-react'

export default function SettingsPage() {
  const [showClearDialog, setShowClearDialog] = useState(false)

  const handleLoadSeed = () => {
    loadSeedData()
    toast.success('Seed data loaded', {
      description: '개발용 샘플 데이터가 로드되었습니다.',
    })
  }

  const handleClearAll = () => {
    clearAllData()
    setShowClearDialog(false)
    toast.error('All data cleared', {
      description: '모든 데이터가 삭제되었습니다.',
    })
  }

  return (
    <div>
      <PageHeader title="Settings" description="데이터 관리 및 앱 설정" />
      <div className="max-w-2xl space-y-6">
        <div className="border rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <Database className="h-4 w-4" /> Data Management
          </h3>
          <div className="flex gap-3">
            <Button onClick={handleLoadSeed} variant="outline">
              Load Seed Data
            </Button>
            <Button onClick={() => setShowClearDialog(true)} variant="destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
          </div>
          <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 p-3 rounded">
            <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <p>Clear All Data는 복구 불가능합니다. 모든 목표, 사이클, 팀 데이터가 영구 삭제됩니다.</p>
          </div>
        </div>
      </div>
      <DeleteConfirmDialog
        open={showClearDialog}
        onOpenChange={setShowClearDialog}
        itemName="모든 데이터"
        onConfirm={handleClearAll}
      />
    </div>
  )
}
