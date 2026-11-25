"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabaseClient } from "@/utils/supabase/client"

export default function LoginPage() {
  const router = useRouter()

  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const fakeEmail = `${mobile}@company.com`

    const { error: loginError } = await supabaseClient.auth.signInWithPassword({
      email: fakeEmail,
      password,
    })

    if (loginError) {
      setError(loginError.message)
      setLoading(false)
      return
    }

    const { data } = await supabaseClient.auth.getUser()
    const role = data?.user?.user_metadata?.role

    if (role === "worker") {
      router.push("/worker/dashboard")
    } else if (role === "salesman") {
      router.push("/sales/dashboard")
    } else {
      setError("Access not allowed")
      await supabaseClient.auth.signOut()
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy px-4">
      <div className="w-full max-w-5xl bg-cream overflow-hidden grid md:grid-cols-2 border border-gold/40">

        {/* Left Branding Side */}
        <div className="hidden md:flex flex-col justify-center items-center bg-navy text-cream p-12">
          <h1 className="font-display text-5xl tracking-[0.18em] text-gold">AKY</h1>
          <p className="mt-2 text-[11px] uppercase tracking-[0.4em] text-gold-soft">Collections</p>
          <p className="mt-4 text-center text-cream/70 max-w-xs">
            Secure access for workers and sales team. Manage your dashboard with ease.
          </p>
        </div>

        {/* Right Login Side */}
        <div className="p-10">
          <h2 className="text-2xl font-bold text-black mb-6">
            Login
          </h2>

          {error && (
            <div className="bg-gold/20 text-navy p-3 mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mobile Number
              </label>
              <input
                type="text"
                required
                className="w-full border border-gold/40 rounded-none px-4 py-2 focus:ring-2 focus:ring-gold focus:border-gold"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                required
                className="w-full border border-gold/40 rounded-none px-4 py-2 focus:ring-2 focus:ring-gold focus:border-gold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-navy text-cream py-2 rounded-none hover:bg-gold hover:text-navy transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}