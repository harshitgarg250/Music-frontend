import { Outlet } from 'react-router-dom'
import { Sidebar } from '../components/navigation/sidebar'
import { Topbar } from '../components/navigation/topbar'
import { PlayerBar } from '../components/player/player-bar'

export function AppShell() {
  return (
    <div className="relative min-h-screen bg-aurora pb-32 text-foreground">
      <div className="mx-auto flex max-w-6xl gap-6 px-4 pb-12 pt-8 md:px-8">
        <Sidebar />
        <main className="flex-1 space-y-5">
          <Topbar />
          <Outlet />
        </main>
      </div>
      <PlayerBar />
    </div>
  )
}
