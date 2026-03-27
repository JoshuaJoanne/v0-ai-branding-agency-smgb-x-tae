"use client";
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useState } from "react";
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
  ArrowRight,
  Briefcase,
  AtSign,
  HeadphonesIcon,
  Package,
  Building2,
} from "lucide-react"

const tools = [
  {
    name: "Business Name",
    description: "Generate creative business name ideas for your brand",
    icon: Building2,
    href: "/dashboard/business-name",
  },
  {
    name: "Logo Prompts",
    description: "Professional AI logo design prompts for any generator",
    icon: Palette,
    href: "/dashboard/logo",
  },
  {
    name: "Bio Generator",
    description: "5 different bio options with clear formula breakdowns",
    icon: User,
    href: "/dashboard/bio",
  },
  {
    name: "Storytelling",
    description: "Complete story frameworks for engaging content",
    icon: BookOpen,
    href: "/dashboard/storytelling",
  },
  {
    name: "Content Ideas",
    description: "Generate 10 viral content ideas tailored to your niche and goals",
    icon: Lightbulb,
    href: "/dashboard",
  },
  {
    name: "Image & Video Prompts",
    description: "Generate image prompts, then matching video concepts",
    icon: ImageIcon,
    href: "/dashboard/prompts",
  },
  {
    name: "Hook Generator",
    description: "Create scroll-stopping hooks with delivery tips",
    icon: Zap,
    href: "/dashboard/hooks",
  },
  {
    name: "Caption Generator",
    description: "Full captions with hook, body, value points, CTA, and hashtags",
    icon: MessageSquare,
    href: "/dashboard/captions",
  },
  {
    name: "Thread Generator",
    description: "Create engaging threads that go viral",
    icon: AtSign,
    href: "/dashboard/thread",
  },
  {
    name: "Audit",
    description: "Simple content and account audit with actionable steps",
    icon: ClipboardCheck,
    href: "/dashboard/audit",
  },
  {
    name: "Digital Product",
    description: "Generate digital product ideas with what to include inside",
    icon: Package,
    href: "/dashboard/digital-product",
  },
  {
    name: "Story Slides",
    description: "Instagram story slides that convert for sales, engagement, or DMs",
    icon: Layers,
    href: "/dashboard/story-slides",
  },
  {
    name: "Branding Support",
    description: "Chat with our AI branding assistant for personalized help",
    icon: HeadphonesIcon,
    href: "/dashboard/support",
  },
]

export default function Home() {
const [businessType, setBusinessType] = useState("");
const [goal, setGoal] = useState("");
const [style, setStyle] = useState("");
const [result, setResult] = useState("");
const [input, setInput] = useState("");

const generate = async () => {
  const res = await fetch("/api/chat", {
  method: "POST",
  body: JSON.stringify({
    businessType,
    goal,
    style,
    input,
  }),
});

  const data = await res.json();
  setResult(data.reply);
};
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#8C52FF] flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-primary text-lg leading-tight tracking-wide">SMGB X TAE</span>
              <span className="text-muted-foreground text-xs">The AI Branding Agency</span>
            </div>
          </div>
          <Link href="/dashboard">
            <Button 
              className="uppercase text-white font-semibold hover:opacity-90 rounded-full px-6"
              style={{ backgroundColor: '#8C52FF' }}
            >
              Open Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display mb-6 tracking-tight text-balance uppercase leading-tight">
          <span className="text-black font-bold">Build Your </span>
          <span className="text-[#8C52FF] font-bold underline decoration-[3px] underline-offset-4">Brand</span>
          <span className="text-black font-bold">.</span>
          <br />
          <span className="text-black font-bold">Convert More.</span>
          <br />
          <span className="text-black font-bold">Create </span>
          <span className="text-[#8C52FF] italic font-bold">Faster!</span>
        </h1>
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground/70 text-sm mb-8">
          <Sparkles className="h-4 w-4 text-[#8C52FF]" />
          <span>The AI Branding Agency Engines</span>
        </div>
        
        {/* Hero Banner */}
        <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-xl overflow-hidden shadow-xl">
          <Image
            src="/images/hero-banner.jpeg"
            alt="Welcome to The SMGB x TAE Agency"
            width={1200}
            height={675}
            className="w-full h-auto"
            priority
          />
        </div>

        <p className="text-foreground/80 text-base md:text-lg max-w-3xl mx-auto mb-10 text-pretty font-medium">
          13 Powerful AI Tools To Generate Business Names, Logo Prompts, Bios, Storytelling Frameworks, Content Ideas, Image & Video Prompts, Hooks, Captions, Threads, Audits, Digital Products, Story Slides, And More... No Matter Your Business
        </p>
        <Link href="/dashboard">
          <Button
            size="lg"
            className="text-lg px-8 py-6 text-white font-semibold hover:opacity-90 rounded-full"
            style={{ backgroundColor: '#8C52FF' }}
          >
            Start Creating
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>

      {/* Tools Grid */}
      <section className="container mx-auto px-4 pb-24">
<input
  type="text"
  placeholder="Enter your topic (e.g. fitness, banana, real estate)"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  className="w-full p-3 border rounded-lg mb-4"
/>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
          Your AI Content Toolkit
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
<div key={tool.name} onClick={() => {
  setBusinessType(tool.name);
 setGoal(input);
  setStyle("Modern");
  generate();
}} className="group block cursor-pointer">
              <div className="bg-card border border-border rounded-xl p-6 h-full transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <tool.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors uppercase">
                  {tool.name}
                </h3>
                <p className="text-muted-foreground text-sm">{tool.description}</p>
              </div>
            </div>
          ))}
        </div>
{result && (
  <div className="mt-8 p-6 bg-card border rounded-xl">
    <h3 className="text-xl font-bold mb-2">Your AI Result</h3>
    <p className="text-muted-foreground whitespace-pre-line">
      {result}
    </p>
  </div>
)}
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-24">
        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to level up your content?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Stop staring at blank screens. Generate scroll-stopping content in seconds with our AI-powered tools.
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="uppercase text-white font-semibold hover:opacity-90 rounded-full px-8"
              style={{ backgroundColor: '#8C52FF' }}
            >
              Open Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-sm">
            SMGB X TAE — The AI Branding Agency Engines
          </p>
        </div>
      </footer>
    </main>
  )
}
