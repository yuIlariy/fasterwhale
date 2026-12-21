import { Features } from "@/components/site/features"
import { FinalCta } from "@/components/site/final-cta"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { TipCard } from "@/components/site/tip-card"
import { site } from "@/content/site"
import { anchors, hrefs, paths } from "@/lib/routes"

export const metadata = { alternates: { canonical: paths.home } }

// The landing page. Each section takes its words from src/content/site.ts.
export default function Home() {
  return (
    <>
      <a href={hrefs.main} className="sr-only z-[60] rounded-md bg-brand px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {site.ui.skip}
      </a>
      <Header name={site.name} {...site.header} />
      <main id={anchors.main}>
        <Hero {...site.hero} />
        <Features {...site.features} />
        <FinalCta title={site.final.title} lead={site.final.lead} note={site.final.note} button={site.final.button} />
        <TipCard {...site.tips} />
      </main>
      <Footer name={site.name} legalName={site.legalName} email={site.email} {...site.footer} />
    </>
  )
}
