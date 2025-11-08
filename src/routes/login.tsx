import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/features/Auth/hooks/useAuthStore'
import { login } from '@/features/Auth/hooks/ApiAuth'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string | null>(null)
  const setToken = useAuthStore((s) => s.setToken)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    try {
      const { token } = await login({ username, password })
      setToken(token)
      navigate({ to: '/' })
    } catch (e) {
      console.error(e)
      setErr('Invalid credentials')
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {err && <p className="text-destructive text-sm">{err}</p>}
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>

      <p className="text-sm text-muted-foreground text-center pt-2">
        Don’t have an account? <a href="/register" className="underline">Sign up</a>
        </p>
    </div>
  )
}