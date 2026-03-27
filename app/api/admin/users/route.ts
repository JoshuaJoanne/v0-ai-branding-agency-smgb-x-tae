import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// Admin email - only this user can access admin functions
const ADMIN_EMAIL = "admin@smgbxtae.com"

export async function GET() {
  const supabase = await createClient()
  
  // Check if current user is admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Fetch all users from our users table
  const { data: users, error } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ users })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  
  // Check if current user is admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { email, action } = await request.json()

  if (action === "ban") {
    const { error } = await supabase
      .from("users")
      .update({ is_active: false })
      .eq("email", email)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: `User ${email} has been banned` })
  }

  if (action === "unban") {
    const { error } = await supabase
      .from("users")
      .update({ is_active: true })
      .eq("email", email)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: `User ${email} has been unbanned` })
  }

  if (action === "add") {
    const { error } = await supabase
      .from("users")
      .insert({ email, is_active: true })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: `User ${email} has been added` })
  }

  if (action === "remove") {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq("email", email)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true, message: `User ${email} has been removed` })
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 })
}
