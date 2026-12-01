'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, User, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed.')
        return
      }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('Network error while signing in.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF6CC] flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border-2 border-[#FEBC01]/60 overflow-hidden">
        {/* Brand Top Header */}
        <div className="bg-gradient-to-r from-[#8A0305] via-[#B80507] to-[#8A0305] p-6 text-center border-b-4 border-[#FEBC01]">
          <div className="w-20 h-20 mx-auto rounded-full bg-white border-2 border-[#FEBC01] p-1 shadow-lg overflow-hidden">
            <img
              src="/logo-circle.png"
              alt="Hot N Tasty Roll"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="font-serif italic text-2xl font-bold text-[#FEBC01] mt-3">
            Hot N Tasty Roll
          </h1>
          <p className="text-xs text-white/85 uppercase tracking-widest font-semibold mt-0.5">
            Secure Admin Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#B80507]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Username
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3 text-[#B80507]" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3 text-[#B80507]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter admin password"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#B80507] hover:bg-[#960405] disabled:opacity-60 text-[#FEBC01] font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#B80507] transition"
            >
              <ArrowLeft size={14} /> Back to Restaurant Menu
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

