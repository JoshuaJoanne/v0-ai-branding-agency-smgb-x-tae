import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

// Use service role key to bypass email rate limits
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

export async function POST(req: Request) {
  console.log("[v0] Admin signup called")
  console.log("[v0] Service role key exists:", !!process.env.SUPABASE_SERVICE_ROLE_KEY)
  
  try {
    const { email, password } = await req.json()
    console.log("[v0] Creating user for:", email)

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Create user with admin API - no email sent
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { created_by: "admin" },
    })

    console.log("[v0] Admin createUser result:", error ? error.message : "success")

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, user: data.user })
  } catch (err) {
    console.log("[v0] Admin signup error:", err)
    return NextResponse.json({ error: "Failed to create account" }, { status: 500 })
  }
}
