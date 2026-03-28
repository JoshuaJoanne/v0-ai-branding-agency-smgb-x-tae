import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
)

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const masterPassword = process.env.MASTER_PASSWORD

    // Check if using master password
    if (masterPassword && password === masterPassword) {
      // Generate a magic link token for this user
      const { data, error } = await supabaseAdmin.auth.admin.generateLink({
        type: "magiclink",
        email,
      })

      if (error) {
        return NextResponse.json({ error: "User not found" }, { status: 400 })
      }

      // Return the token properties for client-side verification
      return NextResponse.json({ 
        success: true, 
        isMasterLogin: true,
        token: data.properties?.hashed_token,
        email
      })
    }

    return NextResponse.json({ success: false, isMasterLogin: false })
  } catch (err) {
    return NextResponse.json({ error: "Failed to process login" }, { status: 500 })
  }
}
