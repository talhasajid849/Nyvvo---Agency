import type { Metadata } from "next"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing your use of Nyvvo's website, AI automation services, and consultations.",
  alternates: {
    canonical: "/terms",
  },
}

export default function TermsPage() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 min-h-screen pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl glass-surface p-7 sm:p-10 lg:p-12">
          <span className="section-eyebrow mb-4">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Terms of Service</h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: February 3, 2026</p>

          <div className="mt-10 space-y-8 text-muted-foreground leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">1. Agreement</h2>
              <p>
                These Terms of Service (“Terms”) govern your use of Nyvvo (“we”, “us”, “our”) and our website,
                services, consultations, and deliverables (collectively, the “Services”). By accessing our website
                or booking a call, you agree to these Terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">2. Services</h2>
              <p>
                Nyvvo provides AI automation and implementation services, which may include AI receptionists,
                chat automation, booking automation, workflow automations, integrations, consulting, and ongoing support.
                Specific scope, timelines, and deliverables are defined in a proposal, statement of work, or written agreement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">3. Client responsibilities</h2>
              <p>
                To deliver services effectively, you agree to provide timely access to required systems, tools,
                accounts, and information. You are responsible for the accuracy and legality of data you provide and
                for maintaining your own backups and account security.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">4. Scheduling and meetings</h2>
              <p>
                Meetings are scheduled through Calendly or mutually agreed methods. If you need to reschedule,
                please do so as early as possible. Missed meetings may be counted as delivered time in paid engagements,
                unless otherwise agreed in writing.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">5. Fees and payments</h2>
              <p>
                Fees are agreed before work begins and may be structured as a fixed project fee, monthly retainer,
                or hourly rate. Invoices are due according to the payment terms stated in the invoice or proposal.
                Late payments may pause work and/or support until balances are cleared.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">6. Refunds</h2>
              <p>
                Due to the nature of professional services, refunds are not guaranteed. If a refund is offered,
                it will be determined on a case-by-case basis depending on the scope completed and costs incurred.
                Any non-refundable items (e.g., third-party subscriptions, usage fees) are not refundable by Nyvvo.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">7. Third-party services</h2>
              <p>
                Your solution may rely on third-party tools (e.g., hosting providers, scheduling tools, messaging APIs,
                automation platforms, AI model providers). You are responsible for any third-party fees, terms, and compliance.
                Nyvvo is not responsible for third-party outages, pricing changes, feature changes, or policy changes.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">8. No guarantee of results</h2>
              <p>
                We aim to deliver high-quality automation and improvements, but results vary depending on your business,
                data quality, customer behavior, and operational processes. We do not guarantee specific revenue,
                conversion rates, or business outcomes unless explicitly agreed in writing.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">9. AI limitations</h2>
              <p>
                AI systems can produce unexpected outputs and may require ongoing monitoring and refinement.
                You acknowledge that AI is not perfect and may occasionally make mistakes. You are responsible for
                final decisions and for configuring business rules, escalation paths, and compliance requirements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">10. Confidentiality</h2>
              <p>
                If we access your systems or internal information, we will treat it as confidential and use it only
                to provide the Services. You agree to keep our proposals, pricing, and internal methods confidential as well.
                Exceptions may apply where disclosure is required by law.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">11. Intellectual property</h2>
              <p>Unless agreed otherwise in writing:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  You retain ownership of your pre-existing materials, brand assets, and data.
                </li>
                <li>
                  Upon full payment, you receive a license to use the deliverables created for your project.
                </li>
                <li>
                  Nyvvo may reuse general know-how, templates, and non-client-specific components developed through experience.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">12. Testimonials and portfolio</h2>
              <p>
                We may request permission to use your logo, results, or a short testimonial for our portfolio or marketing.
                We will not publish confidential information without your consent.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">13. Limitation of liability</h2>
              <p>
                To the maximum extent allowed by law, Nyvvo is not liable for indirect, incidental, special,
                consequential, or punitive damages, or for loss of profits, revenue, data, or business opportunities.
                Our total liability for any claim relating to the Services is limited to the amount you paid us
                for the Services in the three months before the event giving rise to the claim.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">14. Termination</h2>
              <p>
                Either party may terminate an engagement according to the written agreement or proposal terms.
                If termination occurs, you are responsible for payment for work completed and any committed costs.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">15. Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. We will update the “Last updated” date when changes are made.
                Your continued use of the website or Services after changes means you accept the updated Terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">16. Contact</h2>
              <p>
                Questions about these Terms? Contact us at{" "}
                <a href="mailto:talha@nyvvo.com" className="text-sky-400 hover:underline">
                  talha@nyvvo.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-white">17. Disclaimer</h2>
              <p>
                This page provides general terms for our website and services and is not legal advice.
                If you need legal advice for your specific situation, consult a qualified attorney.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
