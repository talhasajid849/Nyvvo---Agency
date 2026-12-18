"use client"

import { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { integrationsData } from "@/data"
import Image from "next/image"

const darkLogoNames = new Set(["OpenAI", "Notion", "Zendesk"])

const filterGroups = [
  { label: "All", categories: null },
  { label: "AI & Automation", categories: ["AI", "Automation"] },
  { label: "Communication", categories: ["Communication", "Support"] },
  { label: "CRM & Ops", categories: ["CRM", "Database", "Productivity", "Scheduling", "Payments"] },
]

export function IntegrationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })
  const [activeFilter, setActiveFilter] = useState("All")

  const currentGroup = filterGroups.find((g) => g.label === activeFilter)
  const visibleIntegrations = currentGroup?.categories
    ? integrationsData.filter((item) => currentGroup.categories!.includes(item.category))
    : integrationsData

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="integrations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Integrations
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Connects With{" "}
            <span className="text-gradient-brand">Your Entire Stack</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Seamlessly wired into 100+ tools you already rely on. Zero switching costs,
            real-time webhooks, and full API control.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-2 mb-10 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {filterGroups.map((group) => {
            const isSelected = activeFilter === group.label
            return (
              <button
                key={group.label}
                type="button"
                onClick={() => setActiveFilter(group.label)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border",
                  isSelected
                    ? "bg-blue-500/20 text-white border-blue-400/50 shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)]"
                    : "bg-white/[0.03] text-muted-foreground border-white/[0.08] hover:border-white/20 hover:text-foreground"
                )}
              >
                {group.label}
              </button>
            )
          })}
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          {visibleIntegrations.map((integration, index) => {
            const needsInvert = darkLogoNames.has(integration.name)
            return (
              <div
                key={integration.name}
                className={cn(
                  "group relative p-4 rounded-2xl glass-surface glass-surface-hover flex flex-col items-center justify-center gap-3 text-center transition-all duration-300",
                  isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
                )}
                style={{ transitionDelay: `${(index % 8) * 40}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center group-hover:bg-blue-500/15 group-hover:border-blue-400/35 group-hover:scale-105 transition-all duration-300">
                  <Image
                    src={integration.logo}
                    alt={`${integration.name} logo`}
                    width={22}
                    height={22}
                    className={cn(
                      "w-[22px] h-[22px] object-contain transition-transform duration-300",
                      needsInvert && "brightness-0 invert opacity-90"
                    )}
                  />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-card-foreground">
                    {integration.name}
                  </span>
                  <span className="block text-[10px] text-muted-foreground/80 mt-0.5">
                    {integration.category}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer note */}
        <div
          className={cn(
            "text-center mt-10 transition-all duration-700 delay-300",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <p className="text-sm text-muted-foreground">
            Plus <span className="text-foreground font-medium">100+ custom integrations</span> via REST APIs, GraphQL &amp; signed webhooks
          </p>
        </div>
      </div>
    </section>
  )
}
