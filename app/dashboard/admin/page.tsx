"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Ban, CheckCircle, RefreshCw, Shield } from "lucide-react"

interface User {
  id: string
  email: string
  created_at: string
  last_sign_in_at: string | null
  email_confirmed_at: string | null
  banned_until: string | null
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [error, setError] = useState("")

  const fetchUsers = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/admin/users")
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        setUsers(data.users || [])
      }
    } catch (err) {
      setError("Failed to fetch users")
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleBan = async (userId: string) => {
    setActionLoading(userId)
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action: "ban" }),
      })
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        await fetchUsers()
      }
    } catch (err) {
      setError("Failed to ban user")
    }
    setActionLoading(null)
  }

  const handleUnban = async (userId: string) => {
    setActionLoading(userId)
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action: "unban" }),
      })
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        await fetchUsers()
      }
    } catch (err) {
      setError("Failed to unban user")
    }
    setActionLoading(null)
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Never"
    return new Date(dateString).toLocaleString()
  }

  const isBanned = (user: User) => {
    if (!user.banned_until) return false
    return new Date(user.banned_until) > new Date()
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-[#FF58C9]/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-[#FF58C9]" />
              </div>
              <div>
                <CardTitle className="text-xl">User Management</CardTitle>
                <CardDescription>View and manage all registered users</CardDescription>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={fetchUsers}
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No users found</div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Users className="h-4 w-4" />
                <span>{users.length} registered user{users.length !== 1 ? "s" : ""}</span>
              </div>

              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{user.email}</span>
                      {isBanned(user) && (
                        <Badge variant="destructive" className="text-xs">Banned</Badge>
                      )}
                      {user.email_confirmed_at && !isBanned(user) && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      <span>Joined: {formatDate(user.created_at)}</span>
                      <span className="mx-2">|</span>
                      <span>Last login: {formatDate(user.last_sign_in_at)}</span>
                    </div>
                  </div>
                  <div>
                    {isBanned(user) ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUnban(user.id)}
                        disabled={actionLoading === user.id}
                        className="text-green-600 border-green-200 hover:bg-green-50"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {actionLoading === user.id ? "..." : "Unban"}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleBan(user.id)}
                        disabled={actionLoading === user.id}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Ban className="h-4 w-4 mr-1" />
                        {actionLoading === user.id ? "..." : "Ban"}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
