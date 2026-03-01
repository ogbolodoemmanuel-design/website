import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Shield,
  Zap,
  Users,
  Github,
  Twitter,
  Linkedin,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Single-file, production-ready landing page.
 * - Replace copy in the `site` object.
 * - Hook the contact form to your backend/email service.
 */

export default function Website() {
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const site = useMemo(
    () => ({
      brand: "Your Brand",
      tagline: "A clean website that converts — built fast, built right.",
      nav: [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
      ctaPrimary: "Get started",
      ctaSecondary: "See pricing",
      heroTitle: "Launch a sharp, modern website in days — not weeks.",
      heroSub:
        "This starter site is designed to be customized quickly. Swap the words, add your logo, and go live.",
      highlight: "No fluff. Just clean design + clear messaging.",
      bullets: [
        "Mobile-first, responsive layout",
        "Fast-loading sections and smooth motion",
        "Easy to edit copy + structure",
      ],
      features: [
        {
          icon: Sparkles,
          title: "Polished design",
          desc: "Modern layout, spacing, and typography that feels premium without being busy.",
        },
        {
          icon: Zap,
          title: "Built for speed",
          desc: "Lightweight components and clean structure so your site stays snappy.",
        },
        {
          icon: Shield,
          title: "Trust-ready",
          desc: "Social proof, FAQs, and a clear CTA to help visitors take action confidently.",
        },
        {
          icon: Users,
          title: "Conversion-focused",
          desc: "Designed like a landing page: value, proof, pricing, and an easy contact path.",
        },
      ],
      steps: [
        {
          title: "Edit your content",
          desc: "Update the brand name, headline, and sections to match your offer.",
        },
        {
          title: "Add your links",
          desc: "Point the buttons to your booking, checkout, or email capture flow.",
        },
        {
          title: "Go live",
          desc: "Deploy to Vercel/Netlify and connect a domain. You’re done.",
        },
      ],
      testimonials: [
        {
          name: "Jordan",
          role: "Founder",
          quote:
            "This layout is clean and straight to the point. I swapped the text and shipped the same day.",
        },
        {
          name: "Avery",
          role: "Consultant",
          quote:
            "The sections are exactly what I needed — features, proof, pricing, then contact. Simple.",
        },
        {
          name: "Sam",
          role: "Operator",
          quote:
            "Looks great on mobile. The motion is subtle and professional. Huge time-saver.",
        },
      ],
      pricing: [
        {
          name: "Starter",
          price: "$0",
          desc: "Perfect for a quick launch.",
          perks: [
            "Landing page sections",
            "Responsive design",
            "Basic contact form",
          ],
          featured: false,
          button: "Use Starter",
        },
        {
          name: "Pro",
          price: "$49",
          desc: "For teams that want more.",
          perks: [
            "Add more pages",
            "Newsletter integration",
            "Analytics + SEO checklist",
          ],
          featured: true,
          button: "Choose Pro",
        },
        {
          name: "Custom",
          price: "Let’s talk",
          desc: "Built for your exact needs.",
          perks: [
            "Custom design",
            "Integrations (CRM, payments)",
            "Performance + accessibility audit",
          ],
          featured: false,
          button: "Book a call",
        },
      ],
      faq: [
        {
          q: "Can I change the colors and fonts?",
          a: "Yes. This uses Tailwind so you can update classes quickly. You can also wire up a theme system if you want multiple palettes.",
        },
        {
          q: "Does the contact form send emails?",
          a: "Not yet — it’s wired as a front-end form. Hook it to an endpoint (e.g., Next.js route) or a service like Formspree, Resend, SendGrid, etc.",
        },
        {
          q: "Can this become a multi-page website?",
          a: "Absolutely. Add routes/pages and reuse these sections. The component structure is designed to be split into files later.",
        },
        {
          q: "Is this SEO-friendly?",
          a: "It’s a solid start. For best SEO, pair it with a framework that supports server rendering (e.g., Next.js) and add proper metadata + sitemap.",
        },
      ],
      contact: {
        title: "Tell me what you’re building",
        sub:
          "Drop a quick message. If you share your goal + audience + offer, I can tailor the site copy to match.",
        email: "hello@yourbrand.com",
        phone: "+1 (555) 123-4567",
        location: "Chicago, IL",
      },
      footerNote:
        "© " + new Date().getFullYear() + " Your Brand. All rights reserved.",
    }),
    []
  );

  const themeClass = dark ? "dark" : "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    };

    // TODO: Replace with real submit (fetch to your API endpoint)
    // fetch("/api/contact", { method: "POST", body: JSON.stringify(payload) })

    if (!payload.email || !payload.message) {
      setToast("Please add your email and a message.");
      return;
    }

    setToast("Message ready to send — wire this to your email/API when you’re ready.");
    (e.currentTarget as HTMLFormElement).reset();
    window.setTimeout(() => setToast(null), 3500);
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className={themeClass}>
      <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        {/* Top gradient */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.16),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_55%)]" />

        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2 rounded-2xl px-2 py-1 text-sm font-semibold tracking-tight"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
              <Sparkles className="h-5 w-5" />
            </span>
            <span>{site.brand}</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-zinc-600 dark:text-zinc-300 md:flex">
            {site.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="hover:text-zinc-900 dark:hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="rounded-2xl"
              onClick={() => setDark((v) => !v)}
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              className="rounded-2xl"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {site.ctaPrimary}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Hero */}
        <main className="relative">
          <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <motion.div
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{site.highlight}</span>
                </div>

                <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {site.heroTitle}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {site.heroSub}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    size="lg"
                    className="rounded-2xl"
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    {site.ctaPrimary}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-2xl"
                    onClick={() => document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    {site.ctaSecondary}
                  </Button>
                </div>

                <ul className="mt-6 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {site.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="relative"
              >
                <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/15 to-cyan-500/20 blur-2xl" />
                <Card className="relative rounded-[28px] border-zinc-200/70 bg-white/80 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60">
                  <CardHeader>
                    <CardTitle className="text-base">Quick preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-semibold">Your offer</div>
                            <div className="text-xs text-zinc-500 dark:text-zinc-400">
                              One sentence value prop
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600/10 px-3 py-1 text-xs text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                            <Sparkles className="h-3.5 w-3.5" />
                            Live-ready
                          </span>
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {["Fast", "Clear", "Modern"].map((t) => (
                            <div
                              key={t}
                              className="rounded-xl border border-zinc-200 px-3 py-2 text-center text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
                            >
                              {t}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <MiniStat icon={Zap} label="Speed" value="A" />
                        <MiniStat icon={Shield} label="Trust" value="A" />
                        <MiniStat icon={Users} label="Clarity" value="A" />
                        <MiniStat icon={Sparkles} label="Polish" value="A" />
                      </div>

                      <div className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-semibold">Next step</div>
                          <ChevronDown className="h-4 w-4 text-zinc-500" />
                        </div>
                        <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                          Connect your form → start collecting leads.
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>

          {/* Logos / trust strip */}
          <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="rounded-[28px] border border-zinc-200 bg-white/60 px-5 py-6 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Works well for
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Consultants",
                  "SaaS",
                  "Creators",
                  "Local services",
                  "Startups",
                  "Ministries",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Features */}
          <section id="features" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl font-semibold tracking-tight">Everything you need to launch</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                Sections are designed to answer the questions visitors actually have — quickly.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.features.map((f) => (
                <Card
                  key={f.title}
                  className="rounded-[28px] border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                        <f.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-base font-semibold">{f.title}</div>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section id="how" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
                <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                  A simple process: customize, connect, deploy.
                </p>
                <div className="mt-6 grid gap-3">
                  {site.steps.map((s, idx) => (
                    <div
                      key={s.title}
                      className="rounded-[22px] border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900">
                          {idx + 1}
                        </div>
                        <div>
                          <div className="font-semibold">{s.title}</div>
                          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                            {s.desc}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <Card className="rounded-[28px] border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  <CardHeader>
                    <CardTitle className="text-base">Copy swap checklist</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <ul className="grid gap-3 text-sm">
                      {[
                        "Brand name + logo",
                        "Headline + subhead",
                        "Feature titles",
                        "Pricing tiers",
                        "Contact details",
                      ].map((x) => (
                        <li key={x} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                          <span className="text-zinc-700 dark:text-zinc-200">{x}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                      Tip: Once your copy is ready, this becomes a 30–60 minute deploy.
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl font-semibold tracking-tight">Proof that feels real</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                Replace these with your own testimonials, case studies, or logos.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {site.testimonials.map((t) => (
                <Card
                  key={t.name}
                  className="rounded-[28px] border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40"
                >
                  <CardContent className="p-6">
                    <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                      “{t.quote}”
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold">{t.name}</div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.role}</div>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-600/70"
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section id="pricing" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl font-semibold tracking-tight">Simple pricing</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                Use this as-is, or swap pricing for a single call-to-action.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {site.pricing.map((p) => (
                <Card
                  key={p.name}
                  className={`rounded-[28px] border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 ${
                    p.featured
                      ? "ring-1 ring-indigo-600/40 dark:ring-indigo-400/30"
                      : ""
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold">{p.name}</div>
                        <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{p.desc}</div>
                      </div>
                      {p.featured ? (
                        <span className="rounded-full bg-indigo-600/10 px-3 py-1 text-xs text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                          Most popular
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-5 text-4xl font-semibold tracking-tight">{p.price}</div>

                    <ul className="mt-5 grid gap-2 text-sm text-zinc-700 dark:text-zinc-200">
                      {p.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`mt-6 w-full rounded-2xl ${
                        p.featured ? "" : ""
                      }`}
                      variant={p.featured ? "default" : "outline"}
                      onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    >
                      {p.button}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl font-semibold tracking-tight">FAQ</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                Answer the objections before they become blockers.
              </p>
            </motion.div>

            <div className="mt-7 rounded-[28px] border border-zinc-200 bg-white/70 p-2 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
              <Accordion type="single" collapsible>
                {site.faq.map((f, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="px-3">
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-zinc-600 dark:text-zinc-300">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-semibold tracking-tight">{site.contact.title}</h2>
                <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-300">
                  {site.contact.sub}
                </p>

                <div className="mt-6 grid gap-3">
                  <InfoRow icon={Mail} label={site.contact.email} />
                  <InfoRow icon={Phone} label={site.contact.phone} />
                  <InfoRow icon={MapPin} label={site.contact.location} />
                </div>

                <div className="mt-7 rounded-[22px] border border-zinc-200 bg-white/70 p-5 text-sm text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-300">
                  Want me to tailor this for your exact business? Tell me:
                  <ul className="mt-3 grid gap-2">
                    {["What you sell", "Who it’s for", "Your main call-to-action"].map((x) => (
                      <li key={x} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <Card className="rounded-[28px] border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  <CardHeader>
                    <CardTitle className="text-base">Contact form</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <form onSubmit={onSubmit} className="grid gap-3">
                      <Input name="name" placeholder="Your name" className="rounded-2xl" />
                      <Input
                        name="email"
                        placeholder="Email"
                        type="email"
                        className="rounded-2xl"
                        required
                      />
                      <Textarea
                        name="message"
                        placeholder="What are you building? (Goal, audience, offer)"
                        className="min-h-[140px] rounded-2xl"
                        required
                      />
                      <Button type="submit" className="rounded-2xl">
                        Send message
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      {toast ? (
                        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                          {toast}
                        </div>
                      ) : null}
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        Note: This form is front-end only until you connect it to an email/API.
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>

          {/* Footer */}
          <footer className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
            <div className="rounded-[28px] border border-zinc-200 bg-white/60 px-6 py-6 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold">{site.brand}</div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{site.tagline}</div>
                </div>
                <div className="flex items-center gap-2">
                  <IconLink label="GitHub" icon={Github} href="#" />
                  <IconLink label="X" icon={Twitter} href="#" />
                  <IconLink label="LinkedIn" icon={Linkedin} href="#" />
                </div>
              </div>
              <div className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">{site.footerNote}</div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <Icon className="h-4 w-4" />
          <span>{label}</span>
        </div>
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{value}</div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200">
      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
        <Icon className="h-4 w-4" />
      </div>
      <div className="truncate">{label}</div>
    </div>
  );
}

function IconLink({
  icon: Icon,
  href,
  label,
}: {
  icon: React.ElementType;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
