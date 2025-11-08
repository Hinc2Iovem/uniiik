import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'

import { login, registerUser } from '@/features/Auth/hooks/ApiAuth'
import { useAuthStore } from '@/features/Auth/hooks/useAuthStore'
import type { UserRoleTypes } from '@/features/Auth/types/AuthTypes'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

const schema = z.object({
  username: z.string().min(3, 'Min 3 characters').max(60),
  password: z.string().min(6, 'Min 6 characters').max(120),
  role: z.enum(['OWNER', 'EMPLOYEE']).optional(),
})
type RegisterFormValues = z.infer<typeof schema>

function RegisterPage() {
  const navigate = useNavigate()
  const setToken = useAuthStore((s) => s.setToken)
  const [err, setErr] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors }, setValue, watch } =
    useForm<RegisterFormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: RegisterFormValues) => {
    setErr(null)
    setIsSubmitting(true)
    try {
      await registerUser(values)
      const { token } = await login({ username: values.username, password: values.password })
      setToken(token)
      navigate({ to: '/' })
    } catch (e) {
      console.error(e)
      setErr(e?.response?.data?.message ?? 'Registration failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold mb-4">Create an account</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" {...register("username")} placeholder="jane.doe" />
          {errors.username && <p className="text-destructive text-sm">{errors.username.message}</p>}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register("password")} placeholder="••••••••" />
          {errors.password && <p className="text-destructive text-sm">{errors.password.message}</p>}
        </div>

        <div className="grid gap-2">
          <Label>Role (optional)</Label>
          <Select onValueChange={(v) => setValue('role', v as UserRoleTypes)} defaultValue={watch('role')}>
            <SelectTrigger>
              <SelectValue placeholder="Default: EMPLOYEE" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="EMPLOYEE">EMPLOYEE</SelectItem>
              <SelectItem value="OWNER">OWNER</SelectItem>
            </SelectContent>
          </Select>
          {errors.role && <p className="text-destructive text-sm">{errors.role.message}</p>}
        </div>

        {err && <p className="text-destructive text-sm">{err}</p>}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating…' : 'Sign up'}
        </Button>

        <p className="text-sm text-muted-foreground text-center pt-2">
          Already have an account? <a href="/login" className="underline">Sign in</a>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage