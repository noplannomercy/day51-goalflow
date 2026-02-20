import { Badge } from '@/components/ui/badge'
import type { ObjectiveStatus } from '@/types'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: ObjectiveStatus
  className?: string
}

const statusConfig: Record<ObjectiveStatus, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700 border-gray-200' },
  active: { label: 'Active', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  at_risk: { label: 'At Risk', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  closed: { label: 'Closed', className: 'bg-green-100 text-green-700 border-green-200' },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <Badge
      variant="outline"
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
}
