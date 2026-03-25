"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sparkles,
  Lightbulb,
  Zap,
  MessageSquare,
  User,
  BookOpen,
  Palette,
  ChevronLeft,
  Menu,
  Layers,
  ClipboardCheck,
  Image,
  Video,
} from "lucide-react"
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
    name: "Content Ideas",
    href: "/dashboard",
    icon: Lightbulb,
    description: "Generate viral content ideas",
  },
  {
    name: "Hooks",
    href: "/dashboard/hooks",
    icon: Zap,
    description: "Scroll-stopping hooks",
  },
  {
    name: "Captions",
    href: "/dashboard/captions",
    icon: MessageSquare,
    description: "Full post captions",
  },
  {
    name: "Bio",
    href: "/dashboard/bio",
    icon: User,
    description: "Optimized profile bios",
  },
  {
    name: "Storytelling",
    href: "/dashboard/storytelling",
    icon: BookOpen,
    description: "Story frameworks",
  },
  {
    name: "Logo Prompts",
    href: "/dashboard/logo",
    icon: Palette,
    description: "AI logo design prompts",
  },
  {
    name: "Story Slides",
    href: "/dashboard/story-slides",
    icon: Layers,
    description: "Instagram story slides",
  },
  {
    name: "Audit",
    href: "/dashboard/audit",
    icon: ClipboardCheck,
    description: "Content/account audit",
  },
  {
    name: "Image Prompts",
    href: "/dashboard/image-prompts",
    icon: Image,
    description: "AI image prompts",
  },
  {
    name: "Video Prompts",
    href: "/dashboard/video-prompts",
    icon: Video,
    description: "Video content ideas",
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="border-b border-sidebar-border p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-primary text-lg group-data-[collapsible=icon]:hidden">
              SMGB X TAE
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>AI Tools (10)</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {tools.map((tool) => {
                  const isActive = pathname === tool.href
                  return (
                    <SidebarMenuItem key={tool.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={tool.name}
                      >
                        <Link href={tool.href}>
                          <tool.icon className="h-4 w-4" />
                          <span>{tool.name}</span>
                        </Link>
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
        <header className="flex h-14 items-center gap-4 border-b border-border px-4 md:px-6">
          <SidebarTrigger className="-ml-2" />
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-foreground">
              {tools.find((t) => t.href === pathname)?.name || "Dashboard"}
            </h1>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Home
            </Button>
          </Link>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
