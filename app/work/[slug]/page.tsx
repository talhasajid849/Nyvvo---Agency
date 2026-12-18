import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { CTASection } from "@/components/sections/cta"
import { Footer } from "@/components/footer"
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies"
import { getCaseStudyIcon } from "@/components/case-study-icon"
import {
  ChevronLeft,
  MapPin,
  Factory,
  Layers3,
  Activity,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Sparkles,
} from "lucide-react"

const baseUrl = "https://nyvvo.com"

function truncate(text: string, max: number) {
  if (text.length <= max) return text
  const slice = text.slice(0, max)
  return `${slice.slice(0, slice.lastIndexOf(" "))}…`
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) return {}

  const description = truncate(study.overview, 160)
  const url = `${baseUrl}/work/${study.slug}`

  return {
    title: study.name,
    description,
    keywords: [study.industry, study.region, study.type, ...study.techStack],
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      title: study.name,
      description,
      url,
    },
    twitter: {
      title: study.name,
      description,
    },
  }
}

function StatBadge({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl glass-surface px-4 py-3.5">
      <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-400/25 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-sky-400" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm font-medium text-card-foreground truncate">{value}</div>
      </div>
    </div>
  )
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) notFound()

  const Icon = getCaseStudyIcon(study.icon)
  const otherStudies = caseStudies.filter((s) => s.slug !== study.slug).slice(0, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.name,
    headline: study.tagline,
    description: study.overview,
    url: `${baseUrl}/work/${study.slug}`,
    about: study.industry,
    locationCreated: {
      "@type": "Place",
      name: study.region,
    },
    creator: {
      "@type": "Organization",
      name: "Nyvvo",
      url: baseUrl,
    },
    keywords: study.techStack.join(", "),
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Work", item: `${baseUrl}/work` },
      { "@type": "ListItem", position: 3, name: study.name, item: `${baseUrl}/work/${study.slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 pt-28 lg:pt-36 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center flex-wrap gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/work" className="hover:text-foreground transition-colors">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium truncate max-w-[60vw]">{study.name}</li>
            </ol>
          </nav>

          {/* Hero */}
          <div className="mb-12">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 font-medium mb-6 hover:gap-2.5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              All case studies
            </Link>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-sky-400" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border bg-emerald-500/15 text-emerald-300 border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {study.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              {study.name}
            </h1>
            <p className="text-lg sm:text-xl text-gradient-brand font-medium mb-8 text-pretty">
              {study.tagline}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-10">
              <StatBadge icon={Factory} label="Industry" value={study.industry} />
              <StatBadge icon={MapPin} label="Region" value={study.region} />
              <StatBadge icon={Layers3} label="Type" value={study.type} />
              <StatBadge icon={Activity} label="Status" value={study.status} />
            </div>

            {study.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl glass-surface p-2 mb-10">
                <div className="relative w-full h-full overflow-hidden rounded-2xl">
                  <Image
                    src={study.image}
                    alt={`${study.name} dashboard screenshot`}
                    fill
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            )}

            <div className="rounded-2xl glass-surface p-6 sm:p-8">
              <h2 className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-3">
                Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed text-pretty text-base sm:text-lg">
                {study.overview}
              </p>
            </div>
          </div>

          {/* Challenge */}
          <div className="rounded-2xl glass-surface border-l-4 border-l-amber-400/70 p-6 sm:p-8 mb-12">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase tracking-wider mb-3">
              <AlertTriangle className="w-4 h-4" />
              The Challenge
            </div>
            <p className="leading-relaxed text-pretty text-foreground/90 text-base sm:text-lg">
              {study.challenge}
            </p>
          </div>

          {/* Solution */}
          {study.solution.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">The Solution</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {study.solution.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl glass-surface glass-surface-hover p-6"
                  >
                    <h3 className="font-semibold text-card-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* How it works */}
          {study.howItWorks.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">How It Works</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {study.howItWorks.map((step, i) => (
                  <div
                    key={step}
                    className="relative rounded-2xl glass-surface p-4"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-sky-500 text-white font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center mb-3 shadow-[0_0_16px_rgba(59,130,246,0.45)]">
                      {i + 1}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-card-foreground leading-snug">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture */}
          {study.architecture.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Architecture</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {study.architecture.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl glass-surface border-l-4 border-l-blue-500 p-5 sm:p-6"
                  >
                    <h3 className="font-semibold text-card-foreground mb-1.5">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Engineering highlights */}
          {study.highlights.length > 0 && (
            <div className="mb-14 rounded-2xl glass-surface p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                Engineering Highlights
              </h2>
              <ul className="space-y-3.5">
                {study.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Outcome */}
          <div className="rounded-2xl border border-blue-400/35 bg-gradient-to-br from-[#0c214a]/90 via-[#081736]/90 to-[#040c20]/90 p-6 sm:p-8 mb-14 shadow-[0_24px_60px_-24px_rgba(59,130,246,0.45)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-4 text-sky-300">
              <Sparkles className="w-4 h-4" />
              Production Outcome
            </div>
            <ul className="space-y-3">
              {study.outcome.map((point) => (
                <li key={point} className="flex items-start gap-3 text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed text-pretty">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="mb-16">
            <h2 className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {study.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full glass-surface font-[family-name:var(--font-mono)] text-xs sm:text-sm font-medium text-blue-100"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Related case studies */}
          {otherStudies.length > 0 && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                More Case Studies
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {otherStudies.map((s) => {
                  const OtherIcon = getCaseStudyIcon(s.icon)
                  return (
                    <Link
                      key={s.slug}
                      href={`/work/${s.slug}`}
                      className="group rounded-2xl glass-surface glass-surface-hover p-5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center mb-3.5">
                        <OtherIcon className="w-4 h-4 text-sky-400" />
                      </div>
                      <h3 className="font-semibold text-card-foreground mb-1 leading-snug group-hover:text-white transition-colors">
                        {s.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-4">{s.industry}</p>
                      <span className="inline-flex items-center gap-1 text-sky-400 text-sm font-medium">
                        View
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </main>
      <CTASection />
      <Footer />
    </>
  )
}
