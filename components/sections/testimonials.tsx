"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Nyvvo transformed our clinic. We went from missing 40% of calls to capturing every single lead. Our booking rate increased by 300% in the first month.",
    author: "Dr. Sarah Chen",
    role: "Founder, MedCare Clinic",
    industry: "Healthcare",
    rating: 5,
  },
  {
    quote:
      "The AI receptionist handles our property inquiries flawlessly. It qualifies leads, schedules viewings, and even follows up — all automatically. Game changer.",
    author: "Marcus Williams",
    role: "CEO, Premier Realty",
    industry: "Real Estate",
    rating: 5,
  },
  {
    quote:
      "We replaced our entire call center with Nyvvo's solution. Better customer satisfaction scores and 70% cost reduction. The ROI was immediate.",
    author: "Jennifer Park",
    role: "Operations Director, TechFlow",
    industry: "SaaS",
    rating: 5,
  },
]

const proofMetrics = [
  { value: "50+", label: "Businesses Automated" },
  { value: "2k+", label: "Calls Handled Monthly" },
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "4.9/5", label: "Average Client Rating" },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={cn(
              "section-eyebrow mb-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Success Stories
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Trusted by{" "}
            <span className="text-gradient-brand">Industry Leaders</span>
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200 text-pretty",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            See how high-growth teams across healthcare, real estate, and SaaS scale
            operations with Nyvvo.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-7">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className={cn(
                "group relative p-7 rounded-2xl glass-surface glass-surface-hover flex flex-col transition-all duration-500",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-medium text-muted-foreground">
                  {testimonial.industry}
                </span>
              </div>

              <Quote className="w-8 h-8 text-blue-400/25 mb-3" />

              <blockquote className="text-sm sm:text-base text-card-foreground/95 leading-relaxed mb-7 flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3.5 pt-5 border-t border-white/[0.08]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/30 to-sky-400/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-sky-300">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-card-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Metrics Strip */}
        <div
          className={cn(
            "mt-14 rounded-2xl glass-surface p-6 sm:p-8 transition-all duration-700 delay-400",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {proofMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={cn(
                  idx > 0 && "sm:border-l sm:border-white/[0.08]"
                )}
              >
                <div className="font-[family-name:var(--font-mono)] text-2xl sm:text-3xl font-bold text-gradient-brand">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
