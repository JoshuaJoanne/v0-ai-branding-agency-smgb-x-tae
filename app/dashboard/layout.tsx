"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Sparkles,
  Lightbulb,
  Zap,
  MessageSquare,
  User,
  BookOpen,
  Palette,
  Layers,
  ClipboardCheck,
  ImageIcon,
  Home,
  Building2,
  AtSign,
  HeadphonesIcon,
  Package,
  LogOut,
  Shield,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

const tools = [
  {
    name: "Business Name",
    href: "/dashboard/business-name",
    icon: Building2,
  },
  {
    name: "Logo Prompts",
    href: "/dashboard/logo",
    icon: Palette,
  },
  {
    name: "Bio Generator",
    href: "/dashboard/bio",
    icon: User,
  },
  {
    name: "Storytelling",
    href: "/dashboard/storytelling",
    icon: BookOpen,
  },
  {
    name: "Content Ideas",
    href: "/dashboard",
    icon: Lightbulb,
  },
  {
    name: "Image & Video Prompts",
    href: "/dashboard/prompts",
    icon: ImageIcon,
  },
  {
    name: "Hook Generator",
    href: "/dashboard/hooks",
    icon: Zap,
  },
  {
    name: "Caption Generator",
    href: "/dashboard/captions",
    icon: MessageSquare,
  },
  {
    name: "Thread Generator",
    href: "/dashboard/thread",
    icon: AtSign,
  },
  {
    name: "Audit",
    href: "/dashboard/audit",
    icon: ClipboardCheck,
  },
  {
    name: "Digital Product",
    href: "/dashboard/digital-product",
    icon: Package,
  },
  {
    name: "Story Slides",
    href: "/dashboard/story-slides",
    icon: Layers,
  },
  {
    name: "Branding Support",
    href: "/dashboard/support",
    icon: HeadphonesIcon,
  },
  {
    name: "Admin",
    href: "/dashboard/admin",
    icon: Shield,
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const currentTool = tools.find((t) => t.href === pathname) || tools[0]
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  return (
    <SidebarProvider>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="border-b border-sidebar-border p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            <span className="font-semibold text-sidebar-primary text-lg group-data-[collapsible=icon]:hidden">
              SMGB X TAE
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>AI Tools (14)</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {tools.map((tool) => {
                  const isActive = pathname === tool.href
                  return (
                    <SidebarMenuItem key={tool.name}>
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={tool.name}
                        onClick={() => router.push(tool.href)}
                        className="cursor-pointer"
                      >
                        <tool.icon className="h-4 w-4" />
                        <span>{tool.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b border-border px-4 md:px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="-ml-2" />
            <div className="flex items-center gap-2">
              <currentTool.icon className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">
                {currentTool.name}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
