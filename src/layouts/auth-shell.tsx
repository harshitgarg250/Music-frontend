import { Outlet } from 'react-router-dom'
import { Card } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AuthShell() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-aurora px-4">
      <Card className="relative w-full max-w-md space-y-6 bg-card/90 p-6 text-foreground">
        <Link to="/" className="absolute left-4 top-4">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={16} /> Back
          </Button>
        </Link>
        <Outlet />
      </Card>
    </div>
  )
}
