import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import React from 'react'

async function setAuthCookie(password: string) {
  'use server'
  const sitePassword = process.env.SITE_PASSWORD
  if (!sitePassword) return
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sitePassword))
  const bytes = new Uint8Array(digest)
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
  const cookieStore = await cookies()
  cookieStore.set('site_auth', hex, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export default async function PasswordPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  async function onSubmit(formData: FormData) {
    'use server'
    const input = (formData.get('password') as string) || ''
    const sitePassword = process.env.SITE_PASSWORD
    const from = (formData.get('from') as string) || '/'
    if (!sitePassword) redirect(from)
    if (input === sitePassword) {
      await setAuthCookie(input)
      revalidatePath('/')
      redirect(from)
    }
    // Wrong password: stay on page; in a real app you might pass an error state
  }

  const from = (await searchParams).from || '/'

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form action={onSubmit} className="w-full max-w-sm space-y-4">
        <input type="hidden" name="from" value={from} />
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className="w-full rounded border border-gray-300 px-3 py-2 text-default"
            placeholder="Enter password"
            required
          />
        </div>
        <button type="submit" className="rounded bg-black text-white px-4 py-2">Enter</button>
      </form>
    </div>
  )
}

