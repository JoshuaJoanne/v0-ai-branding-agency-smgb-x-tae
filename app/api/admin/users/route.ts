import { createClient } from "@supabase/supabase-js"
import { createClient as createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// Admin email - only this user can access admin functions
const ADMIN_EMAIL = "admin@smgbxtae.com"

// Create admin client with service role for user management
function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

export async function GET() {
  const supabase = await createServerClient()
  
  // Check if current user is admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Use admin client to list all auth users
  const adminClient = createAdminClient()
  const { data: { users }, error } = await adminClient.auth.admin.listUsers()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Format users for display
  const formattedUsers = users.map(u => ({
    id: u.id,
    email: u.email,
    created_at: u.created_at,
    last_sign_in_at: u.last_sign_in_at,
    email_confirmed_at: u.email_confirmed_at,
    banned_until: u.banned_until,
    is_banned: u.banned_until ? new Date(u.banned_until) > new Date() : false
  }))

  return NextResponse.json({ users: formattedUsers })
}

export async function POST(request: Request) {
  const supabase = await createServerClient()
  
  // Check if current user is admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { userId, action } = await request.json()
  const adminClient = createAdminClient()

  if (action === "ban") {
    // Ban user by setting banned_until to far future
    const { error } = await adminClient.auth.admin.updateUserById(userId, {
      ban_duration: "876000h" // ~100 years
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: "User has been banned" })
  }

  if (action === "unban") {
    // Unban user by setting ban_duration to none
    const { error } = await adminClient.auth.admin.updateUserById(userId, {
      ban_duration: "none"
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: "User has been unbanned" })
  }

  if (action === "delete") {
    const { error } = await adminClient.auth.admin.deleteUser(userId)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: "User has been deleted" })
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 })
}
