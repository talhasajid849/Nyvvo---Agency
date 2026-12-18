"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Clock, PhoneOff, Users, TrendingDown } from "lucide-react"

const problems = [
  {
    icon: PhoneOff,
    stat: "85%",
    statLabel: "Won't call back",
    title: "Missed Calls = Missed Revenue",
    description:
      "Every unanswered call is a buyer moving to a competitor. 85% of callers never leave a voicemail or try again.",
  },
  {
    icon: Clock,
    stat: "24/7",
    statLabel: "Coverage gap",
    title: "Round-the-Clock Staff is Costly",
    description:
      "Hiring night and weekend coverage drains margins. Most growing teams cannot sustain true 24/7 human desks.",
  },
  {
    icon: Users,
    stat: "3–6 mo",
    statLabel: "Ramp time",
    title: "Scaling Support Breaks Quality",
    description:
      "As lead volume grows, support costs spike. Onboarding new staff takes months while response times slip.",
  },
  {
    icon: TrendingDown,
    stat: "15+ hrs",
    statLabel: "Lost weekly",
    title: "Manual Tasks Drain Talent",
    description:
      "Skilled operators waste hours copying CRM notes, chasing confirmations, and answering the same FAQs.",
  },
]

export function ProblemSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="problem">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            The Challenge
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Your Business Never Sleeps.{" "}
            <span className="text-gradient-brand">Neither Should Your Support.</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Most companies silently lose thousands every month to slow response times,
            after-hours silence, and fragmented manual workflows.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={cn(
                "group relative p-6 rounded-2xl glass-surface glass-surface-hover flex flex-col transition-all duration-500",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 2) * 90}ms` }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center group-hover:bg-rose-500/20 transition-colors">
                  <problem.icon className="w-5 h-5 text-rose-400" />
                </div>
                <div className="text-right">
                  <div className="font-[family-name:var(--font-mono)] text-lg font-semibold text-rose-300">
                    {problem.stat}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{problem.statLabel}</div>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-card-foreground mb-2.5 leading-snug">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
