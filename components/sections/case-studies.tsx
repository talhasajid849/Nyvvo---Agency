"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import { caseStudies } from "@/data/case-studies"
import { getCaseStudyIcon } from "@/components/case-study-icon"

function StatusPill({ status }: { status: string }) {
  const isLive = status.toLowerCase().startsWith("live")
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border shrink-0 backdrop-blur-md",
        isLive
          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
          : "bg-primary/15 text-primary-foreground border-primary/30"
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", isLive ? "bg-emerald-400 animate-pulse" : "bg-primary")} />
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
        "group relative text-left flex flex-col h-full rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 cursor-pointer overflow-hidden",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${(index % 8) * 100}ms` }}
    >
      <div className="relative aspect-2/1 w-full overflow-hidden bg-muted">
        {study.image ? (
          <Image
            src={study.image}
            alt={`${study.name} dashboard screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/10 via-muted to-muted">
            <Icon className="w-12 h-12 text-primary/40 transition-transform duration-500 group-hover:scale-110" />
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent opacity-60" />
        <div className="absolute top-3 right-3">
          <StatusPill status={study.status} />
        </div>
        <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-card/90 backdrop-blur-md border border-border flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>

      <div className="p-6 lg:p-7 flex flex-col flex-1">
        <h3 className="text-xl font-semibold text-card-foreground mb-1">{study.name}</h3>
        <p className="text-sm text-primary font-medium mb-3">{study.tagline}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
          {study.overview}
        </p>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-5">
            {study.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {study.techStack.length > 3 && (
              <span className="px-2.5 py-1 text-xs font-medium text-muted-foreground">
                +{study.techStack.length - 3} more
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-primary text-sm font-medium">
            View case study
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export function CaseStudiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.05 })

  return (
    <section ref={sectionRef} className="relative pt-32 pb-24 lg:pt-40 lg:pb-32" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={cn(
              "inline-block text-sm font-medium text-primary mb-4 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Selected Work
          </span>
          <h1
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Custom AI Systems, Built and Running
          </h1>
          <p
            className={cn(
              "text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            {caseStudies.length} AI agents, RAG platforms, and automation systems we&apos;ve designed
            and shipped end to end — wired into real tools, running unattended, deployed on the
            client&apos;s own infrastructure. Production work, not demos.
          </p>
        </div>

        {/* Highlights strip */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-3 mb-16 transition-all duration-700 delay-300",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {["Multi-Channel Agents", "RAG & Knowledge Platforms", "Autonomous Workflows", "Lead Generation Engines", "Role-Based Platforms"].map(
            (label) => (
              <span
                key={label}
                className="px-4 py-2 rounded-full bg-muted/60 border border-border text-sm text-muted-foreground"
              >
                {label}
              </span>
            )
          )}
        </div>

        {/* Case Studies Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.slug} study={study} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
