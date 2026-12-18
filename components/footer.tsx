"use client"

import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  product: [
    { label: "Marcel Software", href: "/marcel" },
    { label: "Features", href: "/#services" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Integrations", href: "/#integrations" },
    { label: "Case Studies", href: "/work" },
  ],
  company: [
    { label: "Why Nyvvo", href: "/#benefits" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
}

const socialLinks = [
  {
    name: "X (Twitter)",
    href: "https://x.com/AiNyvvo",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#020612]/90 backdrop-blur-xl">
      {/* Top subtle glow line */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 lg:py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl overflow-hidden shadow-[0_0_18px_rgba(47,128,255,0.3)] ring-1 ring-white/15">
                <Image src="/favIcon.svg" alt="Nyvvo" width={36} height={36} className="w-full h-full" />
              </div>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
                Nyvvo
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
              Enterprise-grade AI assistants, RAG platforms, and autonomous workflows engineered to run your operations 24/7.
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Systems Operational
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/90 mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/90 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/90 mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nyvvo. All rights reserved.
          </p>
          <span className="text-xs sm:text-sm text-muted-foreground">
            Engineered with precision by <span className="text-foreground/90">Talha Sajid</span>.
          </span>
        </div>
      </div>
    </footer>
  )
}
