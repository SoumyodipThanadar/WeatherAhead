'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CloudSun, Home, Search, Wind } from  'lucide-react'

const links = [
    {
        href:'/', label:'Home', icon: Home
    },
    {
        href:'/weather', label:'weather', icon: Search
    },
    {
        href:'/wind', label:'wind', icon: Wind
    }
]


export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="flex h-screen w-52 shrink-0 flex-col border-r bg-card px-3 py-5">
      <div className="mb-6 flex items-center gap-2 px-2">
        <CloudSun size={20} className="text-primary" />
        <span className="font-bold text-sm">WeatherNow</span>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors
                ${active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}`}
            >
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}