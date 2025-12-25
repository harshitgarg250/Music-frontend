import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

export function RegisterPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-wide text-foreground/50">Join</p>
        <h1 className="text-2xl font-semibold text-foreground">Create account</h1>
        <p className="text-sm text-foreground/60">Register to sync playlists and favorites.</p>
      </div>
      <div className="space-y-3">
        <Input placeholder="Name" required />
        <Input type="email" placeholder="Email" required />
        <Input type="password" placeholder="Password" required />
        <Button className="w-full">Sign up</Button>
      </div>
      <p className="text-sm text-foreground/60">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-accent">
          Log in
        </Link>
      </p>
    </div>
  )
}
