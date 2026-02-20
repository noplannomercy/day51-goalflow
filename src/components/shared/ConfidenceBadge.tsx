import { Badge } from '@/components/ui/badge'
import type { Confidence } from '@/types'
import { cn } from '@/lib/utils'

interface ConfidenceBadgeProps {
  confidence: Confidence
  className?: string
}

const confidenceConfig: Record<Confidence, { label: string; className: string }> = {
  on_track: { label: 'On Track', className: 'bg-green-100 text-green-700 border-green-200' },
  at_risk: { label: 'At Risk', className: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  off_track: { label: 'Off Track', className: 'bg-red-100 text-red-700 border-red-200' },
}

export function ConfidenceBadge({ confidence, className }: ConfidenceBadgeProps) {
  const config = confidenceConfig[confidence]
  return (
    <Badge
      variant="outline"
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
}
