import { ArrowLeft, ArrowUpRight, Mail, Send } from "lucide-react"
import Link from "next/link"

import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { NightSky } from "@/components/site/night-sky"
import { StarGlyph } from "@/components/site/section-head"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/content/site"
import { anchors, hrefs, paths } from "@/lib/routes"
import { cn } from "@/lib/utils"

export const metadata = {
  title: site.contact.label,
  description: site.contact.lead,
  alternates: { canonical: paths.contact },
}

type ContactChannel = (typeof site.contact.channels)[number]

function ContactCard({ channel, icon }: { channel: ContactChannel; icon: React.ReactNode }) {
  return (
    <a
      href={channel.href}
      target={channel.newTab ? "_blank" : undefined}
      rel={channel.newTab ? "noopener noreferrer" : undefined}
      className="group tile block p-6 text-left transition-colors hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none max-md:p-5"
    >
      <span className="flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-ink">{icon}</span>
        <ArrowUpRight className="size-4 text-ink-3 transition-colors group-hover:text-ink" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="mt-6 block text-[20px] font-medium text-ink">{channel.label}</span>
      <span className="num mt-1 block text-[14px] break-all text-brand-ink">{channel.value}</span>
      <span className="mt-3 block text-[14px] leading-[22px] text-ink-2">{channel.description}</span>
    </a>
  )
}

export default function ContactPage() {
  const contact = site.contact

  return (
    <>
      <a href={hrefs.main} className="sr-only z-[60] rounded-md bg-brand px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {site.ui.skip}
      </a>
      <Header name={site.name} {...site.header} />
      <main id={anchors.main} className="relative overflow-hidden">
        <NightSky className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_35%,transparent)]" count={80} seed={29} />
        <div aria-hidden="true" className="glow-center absolute inset-0" />
        <div className="container-x relative py-32 max-md:py-24 md:py-40">
          <div className="grid gap-10 text-left md:grid-cols-12 md:gap-8 lg:gap-14">
            <div data-reveal className="md:col-span-6 lg:col-span-7">
              <p className="eyebrow-star">
                <StarGlyph /> {contact.label}
              </p>
              <h1 className="display mt-5 max-w-[640px] text-[clamp(42px,6vw,88px)] max-md:text-[clamp(38px,12vw,52px)] max-md:leading-[1.02]">
                {contact.title.lead} <br />
                <em className="glint">{contact.title.accent}</em>
              </h1>
              <p className="lead mt-6 max-w-[460px]">{contact.lead}</p>
              <Link
                href={paths.home}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "mt-9 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-5 text-[14px] text-ink-2 hover:bg-white/[0.08] hover:text-ink",
                )}
              >
                <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
                {contact.back}
              </Link>
            </div>
            <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="grid content-start gap-4 md:col-span-6 lg:col-span-5">
              {contact.channels.map((channel) => (
                <ContactCard
                  key={channel.id}
                  channel={channel}
                  icon={
                    channel.id === "telegram" ? (
                      <Send className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Mail className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    )
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer name={site.name} legalName={site.legalName} email={site.email} {...site.footer} />
    </>
  )
}
