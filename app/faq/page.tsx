import type { Metadata } from "next"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { FAQSection } from "@/components/sections/faq"
import { CTASection } from "@/components/sections/cta"
import { Footer } from "@/components/footer"
import { faqs } from "@/data"

const title = "Frequently Asked Questions"
const description =
  "Everything you need to know about Nyvvo's AI automation — setup timelines, security and compliance, integrations, support, and billing."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title,
    description,
    url: "https://nyvvo.com/faq",
  },
  twitter: {
    title,
    description,
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 pt-12 lg:pt-16">
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
