"use client"

import { useRef } from "react"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Sparkles } from "lucide-react"
import { CalendlyPopupButton } from "../ui/calendly-popup-button"

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28" id="demo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "relative rounded-3xl overflow-hidden border border-blue-400/30 bg-gradient-to-br from-[#0c214a] via-[#071534] to-[#040c20] p-8 sm:p-12 lg:p-16 text-center shadow-[0_32px_80px_-24px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Ambient radial spotlights */}
          <div
            className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-blue-500/25 rounded-full blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 bg-sky-400/20 rounded-full blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-300/25 text-xs font-medium uppercase tracking-wider text-sky-200 mb-6">
              <Calendar className="w-3.5 h-3.5 text-sky-300" />
              Free Strategy Session
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 text-balance leading-tight">
              Ready to Automate{" "}
              <span className="text-gradient-brand">Your Operations?</span>
            </h2>

            <p className="text-base sm:text-lg text-blue-100/80 max-w-2xl mx-auto mb-9 text-pretty leading-relaxed">
              Book a free 30-minute strategy call. We&apos;ll audit your current workflows,
              map out the highest-leverage AI systems, and show you how{" "}
              <strong className="text-white font-semibold">Nyvvo</strong> deploys it end to end.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CalendlyPopupButton className="rounded-full h-12 px-8 text-base font-semibold bg-white text-[#040c20] hover:bg-blue-50 shadow-[0_0_32px_rgba(255,255,255,0.28)] transition-all group">
                Book Your Meeting
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </CalendlyPopupButton>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full h-12 px-8 text-base font-medium bg-white/[0.06] hover:bg-white/[0.12] border-white/20 text-white backdrop-blur-md"
              >
                <Link href="/work">
                  <Sparkles className="mr-2 w-4 h-4 text-sky-300" />
                  Browse Case Studies
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
