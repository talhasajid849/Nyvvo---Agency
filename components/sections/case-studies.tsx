"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"
import { caseStudies } from "@/data/case-studies"
import { getCaseStudyIcon } from "@/components/case-study-icon"

const filterCategories = [
  "All",
  "Featured",
  "AI Agents",
  "RAG & Data",
  "Platforms & Dashboards",
] as const

type FilterCategory = (typeof filterCategories)[number]

function matchesFilter(study: (typeof caseStudies)[number], filter: FilterCategory): boolean {
  if (filter === "All") return true
  if (filter === "Featured") return Boolean(study.featured)
  const type = study.type.toLowerCase()
  if (filter === "AI Agents") {
    return type.includes("agent") || type.includes("outreach") || type.includes("lead gen")
  }
  if (filter === "RAG & Data") {
    return type.includes("rag") || type.includes("data") || type.includes("video")
  }
  return type.includes("saas") || type.includes("dashboard") || type.includes("platform") || type.includes("portal")
}

function StatusPill({ status }: { status: string }) {
  const isLive = status.toLowerCase().startsWith("live")
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border shrink-0 backdrop-blur-md",
        isLive
          ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
          : "bg-blue-500/15 text-blue-200 border-blue-400/30"
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          isLive ? "bg-emerald-400 animate-pulse" : "bg-sky-400"
        )}
      />
      {status}
    </span>
  )
}

function CaseStudyCard({
  study,
  index,
  isInView,
}: {
  study: (typeof caseStudies)[number]
  index: number
  isInView: boolean
}) {
  const Icon = getCaseStudyIcon(study.icon)

  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn(
        "group relative text-left flex flex-col h-full rounded-2xl glass-surface glass-surface-hover cursor-pointer overflow-hidden transition-all duration-500",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${(index % 6) * 70}ms` }}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040b18] border-b border-white/[0.08]">
        {study.image ? (
          <Image
            src={study.image}
            alt={`${study.name} dashboard screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.16),transparent_65%)]">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-400/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Icon className="w-8 h-8 text-sky-400/80" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071126] via-transparent to-transparent opacity-80" />

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#040b18]/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-blue-100">
            {study.industry}
          </span>
          <StatusPill status={study.status} />
        </div>

        <div className="absolute bottom-3.5 left-4 w-10 h-10 rounded-xl bg-[#071126]/90 backdrop-blur-md border border-white/15 flex items-center justify-center">
          <Icon className="w-5 h-5 text-sky-400" />
        </div>
      </div>

      <div className="p-6 lg:p-7 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] text-muted-foreground mb-1.5">
          <span>{study.region}</span>
          <span>·</span>
          <span>{study.type}</span>
        </div>
        <h3 className="text-xl font-semibold text-card-foreground mb-1.5 group-hover:text-white transition-colors">
          {study.name}
        </h3>
        <p className="text-sm text-sky-300 font-medium mb-3">{study.tagline}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
          {study.overview}
        </p>

        <div className="mt-auto pt-4 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {study.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {study.techStack.length > 3 && (
              <span className="px-2 py-1 text-[11px] font-[family-name:var(--font-mono)] text-muted-foreground">
                +{study.techStack.length - 3} more
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-sky-400 group-hover:text-sky-300 text-sm font-semibold">
            <span>View case study</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export function CaseStudiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.05 })
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All")

  const filtered = caseStudies.filter((study) => matchesFilter(study, activeFilter))

  return (
    <section ref={sectionRef} className="relative pt-32 pb-24 lg:pt-40 lg:pb-32" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Selected Work
          </span>
          <h1
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Custom AI Systems,{" "}
            <span className="text-gradient-brand">Built and Running</span>
          </h1>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            {caseStudies.length} AI agents, RAG platforms, and automation systems we&apos;ve designed
            and shipped end to end — wired into real tools, running unattended, deployed on the
            client&apos;s own infrastructure.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-2.5 mb-14 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {filterCategories.map((category) => {
            const isSelected = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border",
                  isSelected
                    ? "bg-blue-500/20 text-white border-blue-400/50 shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)]"
                    : "bg-white/[0.03] text-muted-foreground border-white/[0.08] hover:border-white/20 hover:text-foreground"
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Case Studies Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
          {filtered.map((study, index) => (
            <CaseStudyCard key={study.slug} study={study} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
