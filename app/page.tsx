import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { MarcelShowcaseSection } from "@/components/sections/marcel-showcase"
import { ProblemSection } from "@/components/sections/problem"
import { SolutionSection } from "@/components/sections/solution"
import { FeaturedWorkSection } from "@/components/sections/featured-work"
import { HowItWorksSection } from "@/components/sections/how-it-works"
import { IntegrationsSection } from "@/components/sections/integrations"
import { BenefitsSection } from "@/components/sections/benefits"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { FAQSection } from "@/components/sections/faq"
import { CTASection } from "@/components/sections/cta"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <MarcelShowcaseSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturedWorkSection />
        <HowItWorksSection />
        <IntegrationsSection />
        <BenefitsSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
