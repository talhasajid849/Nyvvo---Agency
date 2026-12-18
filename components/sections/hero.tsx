"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CalendlyPopupButton } from "../ui/calendly-popup-button"
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Bot,
  Phone,
  MessageSquare,
  Calendar,
  Workflow,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const workflowNodes = [
  {
    id: 0,
    title: "AI Receptionist",
    subtitle: "Inbound Voice",
    status: "Answering call · 0:18",
    detail: "Qualifying caller & checking calendar availability",
    icon: Phone,
    accent: "emerald",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    iconBgActive: "bg-emerald-500 text-white shadow-[0_0_24px_rgba(16,185,129,0.55)]",
    iconBgIdle: "bg-emerald-500/15 text-emerald-400",
    dotColor: "bg-emerald-400",
    position: "top-6 left-6",
  },
  {
    id: 1,
    title: "Omnichannel Chat",
    subtitle: "WhatsApp · IG · Web",
    status: "Replied in 1.2s",
    detail: "Answered pricing question from knowledge base",
    icon: MessageSquare,
    accent: "blue",
    badgeClass: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    iconBgActive: "bg-blue-500 text-white shadow-[0_0_24px_rgba(59,130,246,0.55)]",
    iconBgIdle: "bg-blue-500/15 text-blue-400",
    dotColor: "bg-blue-400",
    position: "top-6 right-6",
  },
  {
    id: 2,
    title: "Smart Booking",
    subtitle: "Calendly + Stripe",
    status: "Slot Confirmed",
    detail: "Thursday 2:00 PM locked · invoice link sent",
    icon: Calendar,
    accent: "amber",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    iconBgActive: "bg-amber-500 text-white shadow-[0_0_24px_rgba(245,158,11,0.55)]",
    iconBgIdle: "bg-amber-500/15 text-amber-400",
    dotColor: "bg-amber-400",
    position: "bottom-24 left-6",
  },
  {
    id: 3,
    title: "CRM & Workflow",
    subtitle: "HubSpot · Notion",
    status: "Pipeline Synced",
    detail: "Lead scored, tagged & owner notified",
    icon: Workflow,
    accent: "sky",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    iconBgActive: "bg-sky-500 text-white shadow-[0_0_24px_rgba(56,189,248,0.55)]",
    iconBgIdle: "bg-sky-500/15 text-sky-400",
    dotColor: "bg-sky-400",
    position: "bottom-24 right-6",
  },
]

export function HeroSection() {
  const [activeWorkflow, setActiveWorkflow] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => {
      setActiveWorkflow((prev) => (prev + 1) % workflowNodes.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [paused])

  const current = workflowNodes[activeWorkflow]

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Ambient Hero Glows */}
      <div
        className="pointer-events-none absolute top-12 left-1/4 w-[32rem] h-[32rem] bg-blue-600/15 rounded-full blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/5 w-[26rem] h-[26rem] bg-sky-500/10 rounded-full blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            {/* Flagship Product Spotlight Eyebrow */}
            <Link
              href="#marcel"
              className="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-500/10 hover:bg-blue-500/18 border border-blue-400/30 hover:border-blue-400/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-7 animate-fade-in transition-all"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span className="text-xs sm:text-sm font-medium text-blue-100 tracking-wide">
                Flagship Software: <strong className="text-white">Marcel AI Booking OS</strong>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-300 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] font-extrabold tracking-tight leading-[1.06] text-foreground animate-fade-in-up">
              <span className="block text-balance">Secure. Smart.</span>
              <span className="block text-gradient-brand pb-1">Automated.</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed text-pretty animate-fade-in-up delay-100">
              We architect intelligent AI receptionists, RAG platforms, and autonomous workflows
              that handle calls, chats, bookings, and back-office operations — running 24/7 on your
              own infrastructure.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-200">
              <CalendlyPopupButton className="relative overflow-hidden rounded-full h-12 px-8 text-base font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white border border-white/20 shadow-[0_0_36px_-6px_rgba(59,130,246,0.75)] transition-all duration-300 group">
                <span>Book Strategy Call</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </CalendlyPopupButton>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full h-12 px-7 text-base font-medium bg-white/[0.03] hover:bg-white/[0.08] border-white/15 hover:border-white/30 text-foreground backdrop-blur-md transition-all"
              >
                <Link href="#marcel">
                  <Play className="mr-2 w-4 h-4 text-sky-400 fill-sky-400/20" />
                  Explore Marcel Software
                </Link>
              </Button>
            </div>

            {/* Verified Proof Strip */}
            <div className="mt-11 pt-7 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 animate-fade-in-up delay-300">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-white">
                  50+
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">Businesses automated</div>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-sky-300">
                  99.9%
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">Production uptime</div>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-emerald-300">
                  {"<"}2s
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">Avg. AI response</div>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive AI Command Hub */}
          <div className="lg:col-span-6 animate-fade-in-up delay-200">
            <div
              className="relative glass-surface rounded-3xl p-5 sm:p-6 overflow-hidden"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Top Window Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-muted-foreground">
                    nyvvo-core · orchestration.live
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active 24/7
                </span>
              </div>

              {/* Desktop Spatial Orchestration Canvas */}
              <div className="relative hidden sm:block h-[390px] rounded-2xl bg-[#030a18]/80 border border-white/[0.06] overflow-hidden">
                {/* Subtle inner radial glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(59,130,246,0.18),transparent_60%)]" />

                {/* Connecting SVG Signals */}
                <svg
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  viewBox="0 0 560 390"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  {/* Paths from 4 corners to center (280, 175) */}
                  <path
                    d="M140 85 C210 85, 220 175, 280 175"
                    stroke={activeWorkflow === 0 ? "#34d399" : "rgba(148,197,255,0.15)"}
                    strokeWidth={activeWorkflow === 0 ? "2" : "1.25"}
                    strokeDasharray={activeWorkflow === 0 ? "none" : "4 4"}
                  />
                  <path
                    d="M420 85 C350 85, 340 175, 280 175"
                    stroke={activeWorkflow === 1 ? "#3b82f6" : "rgba(148,197,255,0.15)"}
                    strokeWidth={activeWorkflow === 1 ? "2" : "1.25"}
                    strokeDasharray={activeWorkflow === 1 ? "none" : "4 4"}
                  />
                  <path
                    d="M140 265 C210 265, 220 175, 280 175"
                    stroke={activeWorkflow === 2 ? "#f59e0b" : "rgba(148,197,255,0.15)"}
                    strokeWidth={activeWorkflow === 2 ? "2" : "1.25"}
                    strokeDasharray={activeWorkflow === 2 ? "none" : "4 4"}
                  />
                  <path
                    d="M420 265 C350 265, 340 175, 280 175"
                    stroke={activeWorkflow === 3 ? "#38bdf8" : "rgba(148,197,255,0.15)"}
                    strokeWidth={activeWorkflow === 3 ? "2" : "1.25"}
                    strokeDasharray={activeWorkflow === 3 ? "none" : "4 4"}
                  />
                </svg>

                {/* Central Nyvvo Core Hub */}
                <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="absolute w-36 h-36 rounded-full border border-dashed border-blue-400/25 animate-[spin_22s_linear_infinite]" />
                  <div className="absolute w-48 h-48 rounded-full border border-sky-400/10 animate-[spin_32s_linear_infinite_reverse]" />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-sky-500 shadow-[0_0_45px_rgba(59,130,246,0.65)] ring-1 ring-white/30 flex flex-col items-center justify-center">
                    <Bot className="w-8 h-8 text-white" />
                    <span className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-blue-100 mt-0.5">
                      Core
                    </span>
                  </div>
                </div>

                {/* 4 Clickable Workflow Cards */}
                {workflowNodes.map((node) => {
                  const isActive = activeWorkflow === node.id
                  const Icon = node.icon
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveWorkflow(node.id)}
                      className={cn(
                        "absolute w-[198px] text-left rounded-2xl p-3.5 transition-all duration-300 cursor-pointer border backdrop-blur-xl",
                        node.position,
                        isActive
                          ? "bg-[#0c1a38]/95 border-blue-400/50 scale-[1.03] shadow-[0_16px_40px_-12px_rgba(59,130,246,0.45)]"
                          : "bg-[#071126]/80 border-white/[0.08] hover:border-white/20 opacity-85 hover:opacity-100"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
                            isActive ? node.iconBgActive : node.iconBgIdle
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {node.title}
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            {node.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5 text-[11px]">
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full shrink-0",
                            node.dotColor,
                            isActive && "animate-pulse"
                          )}
                        />
                        <span
                          className={cn(
                            "font-[family-name:var(--font-mono)] truncate",
                            isActive ? "text-white/95" : "text-muted-foreground"
                          )}
                        >
                          {node.status}
                        </span>
                      </div>
                    </button>
                  )
                })}

                {/* Active Event Ticker inside bottom of canvas */}
                <div className="absolute bottom-3 left-4 right-4 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="text-xs text-blue-100 truncate">{current.detail}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-[family-name:var(--font-mono)] text-emerald-300 shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    Automated
                  </span>
                </div>
              </div>

              {/* Mobile Compact Stack */}
              <div className="grid grid-cols-1 gap-2.5 sm:hidden">
                {workflowNodes.map((node) => {
                  const Icon = node.icon
                  const isActive = activeWorkflow === node.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveWorkflow(node.id)}
                      className={cn(
                        "flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all",
                        isActive
                          ? "bg-blue-500/15 border-blue-400/40"
                          : "bg-white/[0.03] border-white/[0.08]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center",
                            isActive ? node.iconBgActive : node.iconBgIdle
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{node.title}</div>
                          <div className="text-xs text-muted-foreground">{node.subtitle}</div>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full text-[11px] font-[family-name:var(--font-mono)] border",
                          node.badgeClass
                        )}
                      >
                        {node.status}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Telemetry Footer */}
              <div className="mt-4 grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08] text-center">
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-lg font-semibold text-white">
                    24.8k
                  </div>
                  <div className="text-[11px] text-muted-foreground">Tasks / day</div>
                </div>
                <div className="border-x border-white/[0.08]">
                  <div className="font-[family-name:var(--font-mono)] text-lg font-semibold text-emerald-400">
                    99.9%
                  </div>
                  <div className="text-[11px] text-muted-foreground">Uptime SLA</div>
                </div>
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-lg font-semibold text-sky-400">
                    7 Days
                  </div>
                  <div className="text-[11px] text-muted-foreground">Typical Launch</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
