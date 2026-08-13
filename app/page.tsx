'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, Sprout } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('juan.delacruz@university.edu')
  const [password, setPassword] = useState('password123')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    router.push('/dashboard')
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Branding panel */}
      <section className="relative hidden flex-col overflow-hidden bg-brand-dark px-12 py-14 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden
        />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
          <span className="grid size-20 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
            <Sprout className="size-11" />
          </span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight">
            ORGFLOW
          </h1>
          <p className="mt-4 text-lg font-medium text-white/85">
            Student Organization
          </p>
          <p className="text-lg font-medium text-white/85">
            Proposal Management System
          </p>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-md">
          <Image
            src="/university-illustration.png"
            alt=""
            width={520}
            height={300}
            className="h-auto w-full opacity-70"
            priority
          />
        </div>
      </section>

      {/* Form panel */}
      <section className="flex items-center justify-center bg-card px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sprout className="size-5" />
            </span>
            <span className="text-xl font-bold text-foreground">ORGFLOW</span>
          </div>

          <h2 className="text-3xl font-bold text-primary">Welcome Back!</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to continue to OrgFlow.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">
                University Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="University Email"
                  className="h-12 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="h-12 w-full rounded-lg border border-input bg-background pl-10 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input
                  type="checkbox"
                  defaultChecked
                  className="size-4 rounded border-input text-primary accent-primary"
                />
                Remember me
              </label>
              <button
                type="button"
                className="font-medium text-primary hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 active:translate-y-px"
            >
              Login
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            or
            <span className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-input bg-background text-sm font-medium text-foreground transition hover:bg-muted"
          >
            <GoogleIcon />
            Sign in with Google
          </button>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Staff member?{' '}
            <button
              type="button"
              onClick={() => router.push('/sdao')}
              className="font-semibold text-primary hover:underline"
            >
              Sign in to SDAO portal
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg className="size-[18px]" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"
      />
    </svg>
  )
}
