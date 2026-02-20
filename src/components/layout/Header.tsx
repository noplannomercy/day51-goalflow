'use client'

import { usePathname } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { useEffect, useState } from 'react'
import type { Cycle } from '@/types'
import { STORAGE_KEYS, getAll } from '@/lib/storage'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/cycles': 'Cycles',
  '/objectives': 'Objectives',
  '/check-ins': 'Check-ins',
  '/teams': 'Teams',
  '/members': 'Members',
  '/tree': 'OKR Tree',
  '/settings': 'Settings',
}

export function Header() {
  const pathname = usePathname()
  const [activeCycle, setActiveCycle] = useState<Cycle | null>(null)

  useEffect(() => {
    const cycles = getAll<Cycle>(STORAGE_KEYS.cycles)
    const active = cycles.find((c) => c.status === 'active') || null
    setActiveCycle(active)
  }, [pathname])

  const title = Object.entries(pageTitles).find(([path]) =>
    pathname === path || pathname.startsWith(path + '/')
  )?.[1] || 'GoalFlow'

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      {activeCycle && (
        <Badge variant="secondary" className="text-xs">
          Active: {activeCycle.name}
        </Badge>
      )}
    </header>
  )
}
