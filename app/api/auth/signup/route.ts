import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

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
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Insert user directly via SQL using RPC - bypasses all rate limits
    const { data, error } = await supabaseAdmin.rpc('create_user_bypass', {
      user_email: email,
      user_password: password
    })

    if (error) {
      // Check if user already exists
      if (error.message.includes('duplicate') || error.message.includes('unique')) {
        return NextResponse.json({ error: "User already registered" }, { status: 400 })
      }
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, userId: data })
  } catch (err) {
    return NextResponse.json({ error: "Failed to create account" }, { status: 500 })
  }
}
