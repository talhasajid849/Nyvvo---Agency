"use client";

<<<<<<< HEAD
import React, { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react"
=======
import React from "react";

import { useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
<<<<<<< HEAD
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    window.fbq?.("track", "Contact")
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" id="contact">
=======
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    window.fbq?.("track", "Contact");
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-muted/50"
      id="contact"
    >
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Content */}
          <div className="lg:col-span-5">
            <span
              className={cn(
<<<<<<< HEAD
                "section-eyebrow mb-5 transition-all duration-700",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
=======
                "inline-block text-sm font-medium text-primary mb-4 transition-all duration-700",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
              )}
            >
              Get In Touch
            </span>
            <h2
              className={cn(
<<<<<<< HEAD
                "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 transition-all duration-700 delay-100 text-balance",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
=======
                "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 text-balance",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
              )}
            >
              Let&apos;s Build{" "}
              <span className="text-gradient-brand">Something Remarkable</span>
            </h2>
            <p
              className={cn(
<<<<<<< HEAD
                "text-base sm:text-lg text-muted-foreground mb-9 transition-all duration-700 delay-200 text-pretty leading-relaxed",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
=======
                "text-lg text-muted-foreground mb-8 transition-all duration-700 delay-200 text-pretty",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
              )}
            >
              Have a workflow bottleneck or custom AI system in mind? Share the details
              and our engineering team will reply within 24 hours.
            </p>

            {/* Contact Channel Cards */}
            <div className="space-y-4">
              <a
                href="mailto:hello@nyvvo.com"
                className={cn(
<<<<<<< HEAD
                  "group flex items-center gap-4 p-4 rounded-2xl glass-surface glass-surface-hover transition-all duration-500",
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
=======
                  "flex items-center gap-4 transition-all duration-700 delay-300",
                  isInView
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                )}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center shrink-0 group-hover:bg-blue-500/25 transition-colors">
                  <Mail className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Email us</div>
                  <div className="text-sm sm:text-base font-medium text-foreground group-hover:text-sky-300 transition-colors">
                    hello@nyvvo.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+1234567890"
                className={cn(
<<<<<<< HEAD
                  "group flex items-center gap-4 p-4 rounded-2xl glass-surface glass-surface-hover transition-all duration-500 delay-100",
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
=======
                  "flex items-center gap-4 transition-all duration-700 delay-400",
                  isInView
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                )}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center shrink-0 group-hover:bg-blue-500/25 transition-colors">
                  <Phone className="w-5 h-5 text-sky-400" />
                </div>
                <div>
<<<<<<< HEAD
                  <div className="text-xs text-muted-foreground">Call us</div>
                  <div className="text-sm sm:text-base font-medium text-foreground group-hover:text-sky-300 transition-colors">
                    +1 (234) 567-890
                  </div>
=======
                  <div className="text-sm text-muted-foreground">Call us</div>
                  <a
                    href="tel:+1234567890"
                    className="font-medium text-foreground hover:text-primary transition-colors"
                  >
                    +1 (917) 920-9892
                  </a>
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                </div>
              </a>

              <div
                className={cn(
<<<<<<< HEAD
                  "flex items-center gap-4 p-4 rounded-2xl glass-surface transition-all duration-500 delay-200",
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
=======
                  "flex items-center gap-4 transition-all duration-700 delay-500",
                  isInView
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                )}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-sky-400" />
                </div>
                <div>
<<<<<<< HEAD
                  <div className="text-xs text-muted-foreground">Headquarters</div>
                  <div className="text-sm sm:text-base font-medium text-foreground">
                    San Francisco, CA · Serving Global Clients
                  </div>
=======
                  <div className="text-sm text-muted-foreground">Location</div>
                  <span className="font-medium text-foreground">
                    San Francisco, CA
                  </span>
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={cn(
<<<<<<< HEAD
              "lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-3xl glass-surface transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
=======
              "p-6 lg:p-8 rounded-2xl bg-card border border-border transition-all duration-700 delay-300",
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8",
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
            )}
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-14">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
<<<<<<< HEAD
                <h3 className="text-2xl font-bold text-card-foreground mb-2">
                  Message Received
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Thanks for reaching out. Our team will review your project details and reply within 24 hours.
=======
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground">
                  Thanks for reaching out. We{"'"}ll get back to you within 24
                  hours.
>>>>>>> d86108e8c54175d18bd4f3255fa6c66c71f4ab3b
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-xs uppercase tracking-wider text-muted-foreground">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="Alex"
                      required
                      className="h-11 rounded-xl bg-white/[0.03] border-white/10 focus-visible:border-blue-400/60"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Morgan"
                      required
                      className="h-11 rounded-xl bg-white/[0.03] border-white/10 focus-visible:border-blue-400/60"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Work Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="alex@company.com"
                      required
                      className="h-11 rounded-xl bg-white/[0.03] border-white/10 focus-visible:border-blue-400/60"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Company
                    </Label>
                    <Input
                      id="company"
                      placeholder="Acme Inc."
                      className="h-11 rounded-xl bg-white/[0.03] border-white/10 focus-visible:border-blue-400/60"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">
                    Project Details
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your current workflow, bottlenecks, and what you want to automate..."
                    rows={4}
                    required
                    className="rounded-xl bg-white/[0.03] border-white/10 focus-visible:border-blue-400/60 resize-none p-3.5"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 rounded-full text-base font-semibold bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white border border-white/15 shadow-[0_0_28px_-6px_rgba(59,130,246,0.7)]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
