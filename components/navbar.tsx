"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { CalendlyPopupButton } from "./ui/calendly-popup-button"

const navItems = [
  { label: "Marcel", href: "/marcel" },
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Integrations", href: "/#integrations" },
  { label: "Work", href: "/work" },
  { label: "FAQ", href: "/faq" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div
        className={cn(
          "mx-auto transition-all duration-500 ease-out pointer-events-auto",
          scrolled
            ? "max-w-6xl mt-3.5 px-4 sm:px-6"
            : "max-w-7xl mt-0 px-4 sm:px-6 lg:px-8"
        )}
      >
        <nav
          className={cn(
            "relative transition-all duration-500",
            scrolled
              ? "rounded-2xl bg-[#060f23]/80 backdrop-blur-2xl border border-white/12 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] px-4 sm:px-6"
              : "rounded-none bg-transparent border border-transparent px-0"
          )}
        >
          <div className="flex items-center justify-between h-16 lg:h-[74px]">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(47,128,255,0.35)] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                <img src="/favIcon.svg" alt="Nyvvo" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-foreground">
                Nyvvo
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.06] px-2 py-1">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/marcel"
                    ? pathname === "/marcel"
                    : item.href === "/work"
                      ? pathname.startsWith("/work")
                      : item.href === "/faq"
                        ? pathname === "/faq"
                        : false

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-primary/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                asChild
                className="text-muted-foreground hover:text-foreground hover:bg-white/[0.06] rounded-full px-4"
              >
                <Link href="/#contact">Contact</Link>
              </Button>
              <CalendlyPopupButton className="relative overflow-hidden rounded-full px-5 h-10 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-sky-500 text-white border border-white/15 shadow-[0_0_24px_-4px_rgba(59,130,246,0.65)] transition-all duration-300 group">
                <span>Book Call</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CalendlyPopupButton>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                className="rounded-xl hover:bg-white/10"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <div
            className={cn(
              "lg:hidden overflow-hidden transition-all duration-300 ease-out",
              isOpen ? "max-h-[420px] pb-6 opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <div className="flex flex-col gap-1 pt-3 border-t border-white/10">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-base font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2.5 pt-4 mt-2 border-t border-white/10">
                <Button
                  variant="ghost"
                  asChild
                  className="justify-start rounded-xl hover:bg-white/[0.05]"
                >
                  <Link href="/#contact" onClick={() => setIsOpen(false)}>
                    Contact
                  </Link>
                </Button>
                <CalendlyPopupButton className="w-full rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_0_24px_-4px_rgba(59,130,246,0.55)]">
                  Book Call
                </CalendlyPopupButton>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
