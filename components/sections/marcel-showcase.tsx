"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CalendlyPopupButton } from "@/components/ui/calendly-popup-button"
import {
  MessageSquare,
  Calculator,
  FileCheck2,
  CreditCard,
  UserCheck,
  Gauge,
  Check,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Sparkles,
  Server,
  Layers,
  CheckCircle2,
  XCircle,
} from "lucide-react"

type ChannelKey = "whatsapp" | "instagram" | "messenger"

const channelPreviews: Record<
  ChannelKey,
  {
    label: string
    handle: string
    badgeColor: string
    messages: { sender: "customer" | "marcel"; text: string; time: string }[]
    captured: { label: string; value: string }[]
  }
> = {
  whatsapp: {
    label: "WhatsApp",
    handle: "+61 ••• ••• 482 · Live Booking",
    badgeColor: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    messages: [
      {
        sender: "customer",
        text: "Hey! Do you have a scooter free from Monday for 2 weeks? I do Uber Eats in Maroochydore.",
        time: "11:42 PM",
      },
      {
        sender: "marcel",
        text: "Hi! Yes, we have delivery-ready scooters available from Monday. Weekly hire is $150/wk + $200 refundable bond, including unlimited local km and delivery to Maroochydore ($25). Would you like delivery or pickup?",
        time: "11:42 PM · 0.9s",
      },
      {
        sender: "customer",
        text: "Delivery please! Here is my licence photo.",
        time: "11:43 PM",
      },
      {
        sender: "marcel",
        text: "Got your licence photo & details. Here is your secure Stripe checkout link for Week 1 + bond with automatic weekly billing: pay.stripe.com/marcel-booking",
        time: "11:43 PM · 1.1s",
      },
    ],
    captured: [
      { label: "Channel", value: "WhatsApp" },
      { label: "Quote", value: "$150/wk + $200 bond" },
      { label: "Licence", value: "Photo verified" },
      { label: "Billing", value: "Stripe Weekly" },
    ],
  },
  instagram: {
    label: "Instagram",
    handle: "@rental.dm · Auto-Responder",
    badgeColor: "text-pink-300 bg-pink-500/15 border-pink-400/30",
    messages: [
      {
        sender: "customer",
        text: "How much for a 125cc scooter for 10 days? Do you deliver to Noosa?",
        time: "9:14 PM",
      },
      {
        sender: "marcel",
        text: "We deliver anywhere from Noosa to Caloundra! For 10 days at our current seasonal rate, your quote is $235 + $200 bond + $35 Noosa delivery. Can I grab your age and licence type to confirm eligibility?",
        time: "9:14 PM · 1.2s",
      },
      {
        sender: "customer",
        text: "26, open car licence.",
        time: "9:15 PM",
      },
      {
        sender: "marcel",
        text: "You're eligible! Upload a quick photo of your licence here and I'll lock in your dates with a Stripe link.",
        time: "9:15 PM · 1.0s",
      },
    ],
    captured: [
      { label: "Channel", value: "Instagram DM" },
      { label: "Service Area", value: "Noosa (In Zone)" },
      { label: "Driver", value: "Age 26 · Open" },
      { label: "Status", value: "Awaiting Stripe" },
    ],
  },
  messenger: {
    label: "Messenger",
    handle: "Facebook Page · Smart Handoff",
    badgeColor: "text-sky-300 bg-sky-500/15 border-sky-400/30",
    messages: [
      {
        sender: "customer",
        text: "Need a work ute for 3 weeks starting Friday for a commercial fit-out.",
        time: "6:08 AM",
      },
      {
        sender: "marcel",
        text: "I can help get that quoted right away! What's your driver age, licence type, and preferred pickup or delivery suburb?",
        time: "6:08 AM · 1.0s",
      },
      {
        sender: "customer",
        text: "34, open licence, pickup in Caloundra.",
        time: "6:09 AM",
      },
      {
        sender: "marcel",
        text: "Perfect — I've packaged your dates, licence details, and ute request and emailed our team directly for custom fleet confirmation. They'll confirm shortly!",
        time: "6:09 AM · 1.3s",
      },
    ],
    captured: [
      { label: "Channel", value: "FB Messenger" },
      { label: "Vehicle", value: "Commercial Ute" },
      { label: "Escalation", value: "Emailed to Team" },
      { label: "Lead Score", value: "High Intent" },
    ],
  },
}

const capabilities = [
  {
    icon: MessageSquare,
    tag: "3 Channels",
    title: "Instant 24/7 Replies Across Every Inbox",
    description:
      "Answers WhatsApp, Instagram, and Facebook Messenger in under a minute — in a warm, professional tone, asking one clear question at a time.",
  },
  {
    icon: Calculator,
    tag: "Dynamic Rules",
    title: "Quotes Your Real Prices Automatically",
    description:
      "Calculates seasonal rates, minimum hire periods, km packages, refundable bonds, delivery fees, and service zones — all editable in Settings.",
  },
  {
    icon: FileCheck2,
    tag: "Full Intake",
    title: "Collects Complete Booking & Licence Details",
    description:
      "Captures hire dates, driver age, licence type, intended use, delivery vs. pickup preference, and a clear licence photo before checkout.",
  },
  {
    icon: CreditCard,
    tag: "Your Stripe",
    title: "One-Off & Weekly Stripe Billing",
    description:
      "Sends checkout links tied directly to your own Stripe account — supporting upfront deposits, weekly subscriptions, and automatic payment reminders.",
  },
  {
    icon: UserCheck,
    tag: "Human Handoff",
    title: "Smart Escalation for Complex Fleet Quotes",
    description:
      "Automatically hands over custom car, ute, or commercial enquiries to your team with every collected detail and the licence photo emailed in one thread.",
  },
  {
    icon: Gauge,
    tag: "Fleet OS",
    title: "Unified Dashboard & Friday Owner Reports",
    description:
      "Manage bookings, customers, subscriptions, and all 3 inboxes in one screen — plus fleet utilisation, servicing/odometer checks, rego alerts, and a weekly Friday email.",
  },
]

const beforeAfterRows = [
  {
    area: "First Reply Speed",
    before: "Manual replies hours later or missed overnight when driving or asleep",
    after: "Sub-minute 24/7 responses across WhatsApp, Instagram, and Messenger",
  },
  {
    area: "Pricing & Quoting",
    before: "Repeating bond, seasonal rates, delivery fees, and rules by hand",
    after: "Instant accurate quotes pulled live from your Settings rules",
  },
  {
    area: "Booking & Billing",
    before: "Chasing licence photos, dates, and weekly rent manually",
    after: "Licence captured + Stripe checkout & automatic weekly billing reminders",
  },
  {
    area: "Fleet & Inbox Visibility",
    before: "Enquiries scattered across 3 apps with zero fleet utilisation tracking",
    after: "One unified dashboard + servicing, rego, insurance & Friday owner reports",
  },
]

const packages = [
  {
    name: "Basic",
    price: "$150",
    foundingPrice: "$75",
    subtitle: "AI FAQ & Lead Capture",
    description: "Ideal for solo operators wanting instant 24/7 answers on their primary channel.",
    features: [
      "1 connected messaging channel",
      "Trained on your prices, bond & rules",
      "Instant 24/7 FAQ & lead capture",
      "Qualification & handoff summary",
      "Custom tone matched to your brand",
    ],
    cta: "Start Basic Setup",
    popular: false,
  },
  {
    name: "Standard",
    price: "$600",
    foundingPrice: "$300",
    subtitle: "Booking Agent + Quotes + Stripe",
    description: "Full automated quoting, intake, and Stripe payment collection for growing fleets.",
    features: [
      "Real dynamic quoting engine (seasons, km, delivery)",
      "Full booking & licence photo capture",
      "Direct Stripe checkout & weekly billing",
      "Automatic payment reminders",
      "Smart staff email handoff for complex quotes",
      "7–10 day end-to-end deployment",
    ],
    cta: "Choose Standard",
    popular: false,
  },
  {
    name: "Premium",
    price: "$1,800",
    foundingPrice: "$900",
    subtitle: "Full 3-Channel Suite + Fleet Dashboard",
    description: "The complete Marcel operating system — live in production for rental fleets.",
    features: [
      "All 3 channels: WhatsApp, Instagram & Messenger",
      "Unified multi-channel inbox & admin dashboard",
      "Bookings, customers & Stripe subscriptions hub",
      "Fleet utilisation, odometer & service tracking",
      "Rego & insurance expiry alerts + Friday owner report",
      "Self-hosted on your own server — 100% data ownership",
    ],
    cta: "Deploy Full Suite",
    popular: true,
  },
]

export function MarcelShowcaseSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.05 })
  const [activeChannel, setActiveChannel] = useState<ChannelKey>("whatsapp")

  const channel = channelPreviews[activeChannel]
  const HeadingTag = isStandalonePage ? "h1" : "h2"

  return (
    <section
      ref={sectionRef}
      id="marcel"
      className={cn(
        "relative overflow-hidden",
        isStandalonePage ? "pt-32 pb-24 lg:pt-40 lg:pb-32" : "py-24 lg:py-32"
      )}
    >
      {/* Ambient spotlight behind flagship product */}
      <div
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] bg-blue-600/12 rounded-full blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Flagship Header */}
        <div className="text-center max-w-4xl mx-auto mb-14 lg:mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/15 to-sky-500/15 border border-blue-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] mb-6 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300" />
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
              Flagship Software · Ready to Deploy in 7–10 Days
            </span>
          </div>

          <HeadingTag
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground mb-5 leading-[1.08] text-balance transition-all duration-700 delay-100",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Meet <span className="text-gradient-brand">Marcel</span> — The AI Booking Agent
            <br className="hidden sm:block" /> Built for Rental Businesses
          </HeadingTag>

          <p
            className={cn(
              "text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Most rental customers book with whoever replies first. Marcel answers{" "}
            <strong className="text-foreground font-medium">WhatsApp, Instagram &amp; Messenger</strong>{" "}
            in under a minute 24/7 — quoting your real prices, collecting licence photos, taking
            Stripe payments, and running your entire fleet from one self-hosted dashboard.
          </p>

          {/* Quick Trust Pills */}
          <div
            className={cn(
              "mt-8 flex flex-wrap items-center justify-center gap-3 transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            {[
              { icon: Clock, text: "Replies in < 60 seconds, 24/7" },
              { icon: Server, text: "Self-hosted · You own your data" },
              { icon: ShieldCheck, text: "Your own WhatsApp & Stripe" },
              { icon: Layers, text: "Scooters · Cars · Utes · Vans · Equipment" },
            ].map((pill) => (
              <span
                key={pill.text}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface text-xs sm:text-sm text-blue-100"
              >
                <pill.icon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                {pill.text}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Dual Showcase: Live 3-Channel Chat + Real Admin Dashboard */}
        <div
          className={cn(
            "grid lg:grid-cols-12 gap-6 lg:gap-7 mb-16 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Left: Interactive 3-Channel AI Simulator */}
          <div className="lg:col-span-5 rounded-3xl glass-surface p-5 sm:p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
              <div>
                <div className="text-sm font-semibold text-white">Live Booking Flow</div>
                <div className="text-xs text-muted-foreground">
                  Switch channels to preview Marcel in action
                </div>
              </div>
              <span
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11px] font-medium border",
                  channel.badgeColor
                )}
              >
                {channel.label}
              </span>
            </div>

            {/* Channel Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#030a18]/90 border border-white/[0.06] mb-4">
              {(Object.keys(channelPreviews) as ChannelKey[]).map((key) => {
                const isSelected = activeChannel === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveChannel(key)}
                    className={cn(
                      "py-2 px-2 rounded-lg text-xs font-medium transition-all cursor-pointer",
                      isSelected
                        ? "bg-blue-500/20 text-white border border-blue-400/40 shadow-sm"
                        : "text-muted-foreground hover:text-foreground border border-transparent"
                    )}
                  >
                    {channelPreviews[key].label}
                  </button>
                )
              })}
            </div>

            {/* Chat Window */}
            <div className="flex-1 rounded-2xl bg-[#030a18]/90 border border-white/[0.07] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.06]">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">
                  {channel.handle}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Auto
                </span>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                {channel.messages.map((msg, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex flex-col",
                      msg.sender === "customer" ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[90%] rounded-2xl px-3.5 py-2.5",
                        msg.sender === "customer"
                          ? "bg-white/[0.07] border border-white/10 text-foreground rounded-br-sm"
                          : "bg-blue-500/15 border border-blue-400/30 text-blue-50 rounded-bl-sm"
                      )}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 font-[family-name:var(--font-mono)] text-[10px] text-muted-foreground/80">
                      {msg.sender === "marcel" ? `Marcel · ${msg.time}` : `Customer · ${msg.time}`}
                    </span>
                  </div>
                ))}
              </div>

              {/* Captured Fields Strip */}
              <div className="mt-4 pt-3 border-t border-white/[0.07] grid grid-cols-2 gap-2">
                {channel.captured.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5"
                  >
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="text-[11px] font-medium text-sky-200 truncate">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Real Production Dashboard & Honk Hire Proof */}
          <div className="lg:col-span-7 rounded-3xl glass-surface p-5 sm:p-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Marcel Admin &amp; Fleet Operations Dashboard
                </div>
                <div className="text-xs text-muted-foreground">
                  Bookings, customers, Stripe subscriptions, fleet &amp; unified 3-channel inbox
                </div>
              </div>
              <Link
                href="/work/honk-hire"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live at Honk Hire Co (AU)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Real Screenshot Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#030a18] group">
              <Image
                src="/work/honk-hire.webp"
                alt="Marcel AI Booking Agent & Fleet Operations Dashboard running in production"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030a18]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {["Unified Inbox", "Stripe Billing", "Fleet Servicing", "Friday Owner Report"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#071126]/90 backdrop-blur-md border border-white/15 text-[11px] font-medium text-blue-100"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <Link
                  href="/work/honk-hire"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white transition-colors"
                >
                  Read live case study
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Proven Production Highlights */}
            <div className="mt-5 grid sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="font-[family-name:var(--font-mono)] text-lg font-bold text-emerald-300">
                  &lt; 1 min
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  24/7 first reply across all 3 channels
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="font-[family-name:var(--font-mono)] text-lg font-bold text-sky-300">
                  3-in-1
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  WhatsApp, Instagram &amp; Messenger unified
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="font-[family-name:var(--font-mono)] text-lg font-bold text-white">
                  100%
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Self-hosted on client hardware &amp; Stripe
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Detailed Capabilities */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Everything Inside Marcel
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground">
              Purpose-built for scooter, car, ute, campervan, and equipment rental operators — not a
              generic chatbot wrapper.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {capabilities.map((cap, index) => (
              <div
                key={cap.title}
                className={cn(
                  "group rounded-2xl glass-surface glass-surface-hover p-6 transition-all duration-500",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                )}
                style={{ transitionDelay: `${(index % 3) * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <cap.icon className="w-5 h-5 text-sky-400" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">
                    {cap.tag}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-card-foreground mb-2">{cap.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Before vs. After Operational Comparison */}
        <div className="rounded-3xl glass-surface p-6 sm:p-8 lg:p-10 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="section-eyebrow mb-3">Operational Impact</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                Before Marcel vs. With Marcel
              </h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Built from real rental operations in Queensland — replacing late-night manual replies
              and spreadsheets with one automated system.
            </p>
          </div>

          <div className="space-y-3">
            {beforeAfterRows.map((row) => (
              <div
                key={row.area}
                className="grid md:grid-cols-12 gap-3 md:gap-4 items-center rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 sm:p-5"
              >
                <div className="md:col-span-3 font-semibold text-sm text-white">{row.area}</div>
                <div className="md:col-span-4 flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground">
                  <XCircle className="w-4 h-4 text-rose-400/80 shrink-0 mt-0.5" />
                  <span>{row.before}</span>
                </div>
                <div className="md:col-span-5 flex items-start gap-2.5 text-xs sm:text-sm text-blue-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{row.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transparent Packages & Founding Partner Offer */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="section-eyebrow mb-4">Transparent Pricing</span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Start With One Channel or Deploy the{" "}
              <span className="text-gradient-brand">Full Fleet OS</span>
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground">
              Launch in <strong className="text-foreground">7 to 10 days</strong>. No per-seat fees —
              runs on your own WhatsApp, Stripe, and server infrastructure.
            </p>

            {/* Founding Offer Callout */}
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs sm:text-sm text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                <strong className="font-semibold text-white">Founding Client Offer:</strong> 50%
                off setup for the first 5 rental operators in exchange for a case study
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-7">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  "relative rounded-3xl p-7 flex flex-col transition-all duration-300",
                  pkg.popular
                    ? "border border-blue-400/50 bg-gradient-to-b from-[#0e2249]/90 to-[#071229]/95 shadow-[0_24px_70px_-20px_rgba(59,130,246,0.5)]"
                    : "glass-surface glass-surface-hover"
                )}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white text-xs font-semibold shadow-lg">
                      Complete System
                    </span>
                  </div>
                )}

                <div className="mb-5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-xl font-bold text-white">{pkg.name}</h4>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-sky-300">
                      {pkg.subtitle}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="mb-6 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-[family-name:var(--font-mono)] text-3xl sm:text-4xl font-bold text-white">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-muted-foreground">one-time setup</span>
                  </div>
                  <div className="mt-1.5 text-xs text-emerald-300 font-medium">
                    Founding partner rate: {pkg.foundingPrice} setup
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-blue-100/90">
                      <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5">
                  <CalendlyPopupButton
                    className={cn(
                      "w-full rounded-full h-11 font-semibold group",
                      pkg.popular
                        ? "bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white shadow-[0_0_24px_-4px_rgba(59,130,246,0.7)]"
                        : "bg-white/[0.07] hover:bg-white/[0.14] text-white border border-white/15"
                    )}
                  >
                    {pkg.cta}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </CalendlyPopupButton>
                  <Button
                    variant="ghost"
                    asChild
                    className="w-full rounded-full h-9 text-xs text-muted-foreground hover:text-white"
                  >
                    <Link href="/#contact">Request a personalised demo with your prices</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
