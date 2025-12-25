import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

export function LoginPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-wide text-foreground/50">Welcome back</p>
        <h1 className="text-2xl font-semibold text-foreground">Sign in</h1>
        <p className="text-sm text-foreground/60">Secure login with email and password.</p>
      </div>
      <div className="space-y-3">
        <Input type="email" placeholder="Email" required />
        <Input type="password" placeholder="Password" required />
        <div className="flex items-center justify-between text-sm text-foreground/60">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-accent" />
            Remember me
          </label>
          <a className="text-accent" href="#">
            Forgot password?
          </a>
        </div>
        <Button className="w-full">Continue</Button>
      </div>
      <p className="text-sm text-foreground/60">
        New here?{' '}
        <Link to="/auth/register" className="text-accent">
          Create an account
        </Link>
      </p>
    </div>
  )
}
