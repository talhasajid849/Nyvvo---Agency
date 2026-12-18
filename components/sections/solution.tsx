"use client"

import { useRef } from "react"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Bot, Workflow, MessageSquare, ArrowRight, Check } from "lucide-react"

const features = [
  {
    icon: Bot,
    tag: "Voice AI",
    title: "AI Receptionists",
    description:
      "Natural-sounding voice agents that answer inbound calls, qualify callers, and book directly onto your calendar 24/7.",
    preview: "voice" as const,
  },
  {
    icon: MessageSquare,
    tag: "Omnichannel",
    title: "Smart Chatbots",
    description:
      "Conversational AI deployed across WhatsApp, Instagram, Messenger, and web — trained strictly on your business knowledge.",
    preview: "chat" as const,
  },
  {
    icon: Workflow,
    tag: "Orchestration",
    title: "Workflow Automation",
    description:
      "End-to-end backend pipelines that connect your CRM, payments, email, and internal tools without manual handoffs.",
    preview: "workflow" as const,
  },
]

function FeaturePreview({ type }: { type: "voice" | "chat" | "workflow" }) {
  if (type === "voice") {
    return (
      <div className="mt-6 rounded-xl bg-[#030a18]/90 border border-white/[0.07] p-3.5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-[family-name:var(--font-mono)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Call · 00:24
          </span>
          <span className="font-[family-name:var(--font-mono)]">HD Voice</span>
        </div>
        <div className="flex items-center gap-1 h-7 px-1">
          {[35, 70, 50, 95, 65, 85, 45, 90, 60, 40, 75, 55, 88, 42, 68, 50].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-full bg-gradient-to-t from-blue-500 to-sky-300 opacity-85"
              style={{
                height: `${h}%`,
                animation: `equalizerBar ${0.9 + (i % 4) * 0.25}s ease-in-out infinite`,
                animationDelay: `${i * 70}ms`,
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (type === "chat") {
    return (
      <div className="mt-6 rounded-xl bg-[#030a18]/90 border border-white/[0.07] p-3.5 space-y-2 text-[11px]">
        <div className="flex justify-end">
          <span className="px-2.5 py-1 rounded-lg rounded-br-none bg-blue-500/20 border border-blue-400/25 text-blue-100">
            Any slots tomorrow at 2 PM?
          </span>
        </div>
        <div className="flex justify-start">
          <span className="px-2.5 py-1 rounded-lg rounded-bl-none bg-white/[0.06] border border-white/[0.08] text-muted-foreground">
            Yes! Reserved 2:00 PM & sent link.
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-6 rounded-xl bg-[#030a18]/90 border border-white/[0.07] p-3.5">
      <div className="flex items-center justify-between gap-2 text-[11px] font-[family-name:var(--font-mono)]">
        <span className="px-2 py-1 rounded-md bg-white/[0.05] border border-white/10 text-muted-foreground">
          Lead In
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-blue-500/50 to-emerald-400/50" />
        <span className="px-2 py-1 rounded-md bg-blue-500/15 border border-blue-400/30 text-blue-200">
          AI Enrich
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-blue-400/50 to-emerald-400/60" />
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
          <Check className="w-3 h-3" />
          CRM
        </span>
      </div>
    </div>
  )
}

export function SolutionSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            The Nyvvo Platform
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            AI That Works{" "}
            <span className="text-gradient-brand">While You Sleep</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Custom-engineered automation systems wired directly into your stack — handling
            customer interactions, qualification, and execution automatically.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group relative p-7 rounded-2xl glass-surface glass-surface-hover flex flex-col transition-all duration-500",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center group-hover:bg-blue-500/20 group-hover:scale-105 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-sky-400" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-[family-name:var(--font-mono)] text-muted-foreground">
                  {feature.tag}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-card-foreground mb-2.5">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              <FeaturePreview type={feature.preview} />

              <Link
                href="/work"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>See production examples</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
