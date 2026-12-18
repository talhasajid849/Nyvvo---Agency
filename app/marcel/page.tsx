import type { Metadata } from "next"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { MarcelShowcaseSection } from "@/components/sections/marcel-showcase"
import { FAQSection } from "@/components/sections/faq"
import { CTASection } from "@/components/sections/cta"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

const title = "Marcel — AI Booking Agent & Fleet Dashboard for Rental Businesses"
const description =
  "Marcel answers every rental enquiry on WhatsApp, Instagram, and Messenger in under a minute 24/7 — quoting real prices, collecting licence photos, taking Stripe payments, and running your fleet dashboard."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Marcel AI booking agent",
    "rental AI booking software",
    "WhatsApp booking bot for rentals",
    "scooter rental automation",
    "car rental AI receptionist",
    "fleet management dashboard",
  ],
  alternates: {
    canonical: "/marcel",
  },
  openGraph: {
    title,
    description,
    url: "https://nyvvo.com/marcel",
  },
  twitter: {
    title,
    description,
  },
}

export default function MarcelPage() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <MarcelShowcaseSection isStandalonePage />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
