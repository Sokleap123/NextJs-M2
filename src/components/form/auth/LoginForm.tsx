'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface LoginRequest {
  email: string
  password: string
}

export default function LoginForm() {
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>({ defaultValues: { email: '', password: '' } })

  const onSubmit = async (loginData: LoginRequest) => {
    setMessage('')
    setIsError(false)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      })
      const responseData = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(responseData?.message || 'Unable to log in. Check your details and try again.')
      }

      setMessage(responseData?.message || 'Login successful.')
    } catch (error) {
      setIsError(true)
      setMessage(error instanceof Error ? error.message : 'Unable to log in. Please try again.')
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Welcome back</h2>
        <p className="text-sm text-zinc-500">Enter your email and password to log in.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium leading-none text-zinc-950">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="m@example.com"
            aria-invalid={Boolean(errors.email)}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register('email', {
              required: 'Email is required.',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
            })}
          />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium leading-none text-zinc-950">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register('password', { required: 'Password is required.' })}
          />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>
        {message && <p role="status" className={`text-sm ${isError ? 'text-red-600' : 'text-green-700'}`}>{message}</p>}
      </form>
    </div>
  )
}
