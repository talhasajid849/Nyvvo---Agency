"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { caseStudies } from "@/data/case-studies"
import { getCaseStudyIcon } from "@/components/case-study-icon"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FeaturedWorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.08 })

  const featured = caseStudies.filter((s) => s.featured && s.image).slice(0, 4)

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="featured-work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span
              className={cn(
                "section-eyebrow mb-5 transition-all duration-700",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              Production Portfolio
            </span>
            <h2
              className={cn(
                "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 transition-all duration-700 delay-100 text-balance",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              Real Systems.{" "}
              <span className="text-gradient-brand">Running in Production.</span>
            </h2>
            <p
              className={cn(
                "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              Explore flagship AI agents, outreach engines, and full-stack platforms deployed
              on our clients&apos; own infrastructure.
            </p>
          </div>

          <div
            className={cn(
              "transition-all duration-700 delay-200 shrink-0",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <Button
              variant="outline"
              asChild
              className="rounded-full h-11 px-6 bg-white/[0.03] hover:bg-white/[0.08] border-white/15 hover:border-blue-400/40"
            >
              <Link href="/work">
                View all {caseStudies.length} case studies
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* 2x2 Flagship Showcase */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-7">
          {featured.map((study, index) => {
            const Icon = getCaseStudyIcon(study.icon)
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className={cn(
                  "group relative flex flex-col rounded-2xl glass-surface glass-surface-hover overflow-hidden transition-all duration-500",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${(index + 2) * 90}ms` }}
              >
                {/* Screenshot frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040b18] border-b border-white/[0.08]">
                  {study.image && (
                    <Image
                      src={study.image}
                      alt={`${study.name} interface preview`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071126] via-[#071126]/20 to-transparent opacity-80" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#040b18]/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-blue-100">
                      {study.industry}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 backdrop-blur-md border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {study.status}
                    </span>
                  </div>

                  {/* Bottom Floating Icon */}
                  <div className="absolute bottom-3.5 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#071126]/90 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg">
                      <Icon className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">{study.name}</h3>
                      <p className="text-xs text-sky-300 font-medium">{study.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-5">
                    {study.overview}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
                    <div className="flex flex-wrap gap-1.5">
                      {study.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 group-hover:text-sky-300 shrink-0">
                      Case Study
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
