"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { MessageSquareText, Settings, Rocket, LineChart } from "lucide-react"

const steps = [
  {
    number: "01",
    duration: "Day 1–2",
    icon: MessageSquareText,
    title: "Discovery & Audit",
    description:
      "We map your call, chat, and back-office bottlenecks, identify high-ROI automation wins, and design the target architecture.",
  },
  {
    number: "02",
    duration: "Week 1–2",
    icon: Settings,
    title: "Custom Engineering",
    description:
      "We build your AI agents, connect CRM, calendar, and payment APIs, and deploy securely on your own server or cloud.",
  },
  {
    number: "03",
    duration: "Week 2–3",
    icon: Rocket,
    title: "Test & Launch",
    description:
      "Rigorous edge-case testing against real customer scenarios, voice/tone calibration, and live rollout with zero downtime.",
  },
  {
    number: "04",
    duration: "Ongoing",
    icon: LineChart,
    title: "Scale & Optimize",
    description:
      "Continuous accuracy tuning, telemetry monitoring, and new workflow expansions as your operational volume grows.",
  },
]

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      id="how-it-works"
    >
      {/* Subtle horizontal ambient band */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-blue-600/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Our Process
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            From Concept to Production{" "}
            <span className="text-gradient-brand">in Weeks</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            A structured 4-stage delivery pipeline designed for speed, reliability, and
            minimal disruption to your active team.
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Desktop animated progress rail */}
          <div className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-px bg-white/10">
            <div
              className={cn(
                "h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 transition-all duration-1500 ease-out origin-left",
                isInView ? "scale-x-100" : "scale-x-0"
              )}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={cn(
                  "group relative rounded-2xl glass-surface glass-surface-hover p-6 transition-all duration-700",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${(index + 2) * 120}ms` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-sky-500/10 border border-blue-400/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <step.icon className="w-5 h-5 text-sky-400" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-blue-600 text-white font-[family-name:var(--font-mono)] text-[11px] font-bold flex items-center justify-center shadow-[0_0_14px_rgba(59,130,246,0.7)] ring-2 ring-[#071126]">
                      {step.number}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
