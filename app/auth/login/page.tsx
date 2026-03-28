"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Loader2 } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // First try normal login
      const { data: authData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (!signInError && authData?.user) {
        // Normal login successful
        window.location.href = "/dashboard"
        return
      }

      // If normal login failed, try master password
      const masterRes = await fetch("/api/auth/master-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const masterData = await masterRes.json()

      if (masterData.success && masterData.isMasterLogin) {
        // Master password used - verify with OTP
        const { error: otpError } = await supabase.auth.verifyOtp({
          email,
          token: masterData.token,
          type: "magiclink",
        })

        if (!otpError) {
          window.location.href = "/dashboard"
          return
        }
      }

      // Both failed - show original error
      setError(signInError?.message || "Invalid login credentials")
      setLoading(false)
    } catch (err) {
      setError("An unexpected error occurred")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f0e8] p-4">
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-[#e5e0d8] shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-[#8B5CF6] flex items-center justify-center">
            <Briefcase className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-[#FF58C9]">SMGB X TAE</CardTitle>
            <CardDescription className="text-gray-600">
              Sign in to access your AI Branding Agency
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white border-[#e5e0d8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white border-[#e5e0d8]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF58C9] hover:bg-[#e54db5] text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Link href="/auth/forgot-password" className="text-gray-500 hover:underline text-sm block">
              Forgot your password?
            </Link>
            <Link href="/auth/sign-up" className="text-[#FF58C9] hover:underline text-sm block">
              Don&apos;t have an account? Sign Up
            </Link>
            <Link href="/" className="text-[#8B5CF6] hover:underline text-sm block">
              Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
