import { NavLink } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import { profile } from '../../data/library'
import { Heart, Home, Layers3, ListMusic, Search, Upload, UserRound } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/browse', label: 'Browse', icon: Layers3 },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/playlists', label: 'Playlists', icon: ListMusic },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/admin', label: 'Admin', icon: Upload },
]

export function Sidebar() {
  return (
    <aside className="w-full max-w-[240px] space-y-4">
      <div className="glass-panel rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-border/70">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-sm text-foreground/60">Logged in as</p>
            <p className="font-semibold text-foreground">{profile.name}</p>
          </div>
        </div>
        <Button className="mt-4 w-full" variant="ghost" size="sm" asChild>
          <NavLink to="/auth/login" className="flex items-center justify-center gap-2">
            <UserRound size={16} /> Manage account
          </NavLink>
        </Button>
      </div>

      <nav className="glass-panel rounded-xl p-3">
        <p className="px-2 pb-2 text-xs font-semibold uppercase text-foreground/50">Navigate</p>
        <div className="space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition',
                  isActive
                    ? 'bg-foreground/10 text-foreground'
                    : 'text-foreground/70 hover:bg-foreground/5',
                )
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  )
}
