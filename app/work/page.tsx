import type { Metadata } from "next"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { CaseStudiesSection } from "@/components/sections/case-studies"
import { CTASection } from "@/components/sections/cta"
import { Footer } from "@/components/footer"
import { caseStudies } from "@/data/case-studies"

const baseUrl = "https://nyvvo.com"
const title = "Case Studies - AI Systems Built and Shipped"
const description = `${caseStudies.length} real AI agents, RAG platforms, and automation systems Nyvvo has designed, built, and shipped to production — multi-channel booking agents, sales outreach engines, RAG knowledge platforms, and role-based dashboards, deployed on the client's own infrastructure.`

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "AI case studies",
    "AI automation portfolio",
    "custom AI agents",
    "RAG platform examples",
    "AI agency work",
    ...caseStudies.map((study) => study.industry),
  ],
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title,
    description,
    url: `${baseUrl}/work`,
  },
  twitter: {
    title,
    description,
  },
}

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Nyvvo AI Systems Case Studies",
  description,
  itemListElement: caseStudies.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${baseUrl}/work/${study.slug}`,
    name: study.name,
  })),
}

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <CaseStudiesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
