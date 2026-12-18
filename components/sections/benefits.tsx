"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { TrendingUp, Clock, DollarSign, Shield, Headphones, Zap } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Never miss a qualified lead again. Your AI assistants operate around the clock across time zones and holidays.",
    stat: "24/7",
    statLabel: "Always On",
  },
  {
    icon: DollarSign,
    title: "Reduce Costs by 70%",
    description:
      "Replace repetitive call-center and manual data-entry overhead with owned automation that scales effortlessly.",
    stat: "-70%",
    statLabel: "Operating Cost",
  },
  {
    icon: TrendingUp,
    title: "Increase Conversions",
    description:
      "Sub-2-second response times and personalized follow-ups capture high-intent prospects before competitors reply.",
    stat: "3x",
    statLabel: "Conversion Lift",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption, strict access scopes, and deployment on your own infrastructure so you own your data.",
    stat: "100%",
    statLabel: "Data Ownership",
  },
  {
    icon: Headphones,
    title: "Human-Like Experience",
    description:
      "Context-aware conversational systems that understand nuance, handle objections, and route complex edge cases cleanly.",
    stat: "98%",
    statLabel: "CSAT Score",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description:
      "Go from discovery call to live production in days, not quarters — with full testing and ongoing support.",
    stat: "7d",
    statLabel: "To Launch",
  },
]

export function BenefitsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Why Nyvvo
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            The Competitive Edge{" "}
            <span className="text-gradient-brand">Your Business Needs</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Built for reliability, speed, and measurable ROI — engineered as real software
            assets you own end to end.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={cn(
                "group relative p-7 rounded-2xl glass-surface glass-surface-hover overflow-hidden transition-all duration-500",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 2) * 80}ms` }}
            >
              {/* Subtle top-right radial highlight */}
              <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blue-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <benefit.icon className="w-5 h-5 text-sky-400" />
                </div>
                <div className="text-right">
                  <div className="font-[family-name:var(--font-mono)] text-2xl font-bold text-gradient-brand">
                    {benefit.stat}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {benefit.statLabel}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-card-foreground mb-2.5">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
