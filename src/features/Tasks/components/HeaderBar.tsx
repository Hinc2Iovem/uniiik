import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/features/Auth/hooks/useAuthStore';
import { Link } from '@tanstack/react-router';


export default function HeaderBar() {
  const { token, setToken } = useAuthStore()

  return (
    <header className="sticky top-0 z-30 backdrop-blur border-b bg-background/60">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold">Saturday • Tasks</Link>
        <div className="flex items-center gap-2">
          {token ? (
            <Button variant="secondary" onClick={() => setToken(null)}>Logout</Button>
          ) : (
            <>
              <Button asChild variant="ghost"><Link to="/login">Login</Link></Button>
              <Button asChild><Link to="/register">Sign up</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}