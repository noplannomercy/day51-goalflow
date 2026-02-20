import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  label?: string
  showPercent?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ProgressBar({
  value,
  label,
  showPercent = true,
  size = 'md',
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }[size]

  const colorClass =
    clamped >= 70
      ? 'bg-green-500'
      : clamped >= 40
      ? 'bg-yellow-500'
      : 'bg-red-500'

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs text-gray-600">{label}</span>}
          {showPercent && (
            <span className="text-xs font-medium text-gray-700">{clamped}%</span>
          )}
        </div>
      )}
      <div className={cn('w-full bg-gray-200 rounded-full overflow-hidden', heightClass)}>
        <div
          className={cn('h-full rounded-full transition-all duration-300', colorClass)}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
