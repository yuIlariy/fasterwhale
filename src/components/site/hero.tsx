import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { anchors } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { GuillocheSpiral } from "./guilloche"
import { NightSky } from "./night-sky"
import { StarGlyph } from "./section-head"

export type HeroContent = {
  /** the line above the title; `taglineShort` is the one phones show */
  tagline: string
  taglineShort: string
  /** the title in two parts; `accent` is set in italic gold */
  title: { lead: string; accent: string }
  lead: string
  /** a shorter lead for phones */
  leadShort: string
  /** the label over the capabilities panel on the right */
  detailsLabel?: string
  details?: string[]
  primary: { label: string; href: string }
  secondary: { label: string; href: string }
}

/** The opening, in an editorial split: the statement and the actions on the left, a compact
 *  capabilities panel on the right, over a night sky with one quiet rosette. Phones stack the
 *  two columns and read like a page, set from the left. `children` sit under the split. */
export function Hero({ tagline, taglineShort, title, lead, leadShort, detailsLabel, details, primary, secondary, children }: HeroContent & { children?: React.ReactNode }) {
  return (
    <section id={anchors.top} className="relative overflow-x-clip pt-32 pb-16 max-md:pt-24 max-md:pb-12 md:pt-44 md:pb-28 lg:landscape:flex lg:landscape:min-h-svh lg:landscape:flex-col lg:landscape:justify-center lg:landscape:py-24 [@media(max-height:520px)_and_(max-width:1023px)]:pt-20">
      {/* the sky, and one rosette at the left edge, lit on the side that faces the title. On landscape screens from
          1024 px the hero fills the first screen, so the next section's heading never shows half cut at the bottom */}
      <NightSky className="absolute inset-x-0 top-0 h-[1000px] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div aria-hidden="true" className="absolute top-8 -right-48 size-[360px] opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_40%)] md:hidden">
        <GuillocheSpiral id="g-hero-m" className="size-full" />
      </div>
      <div aria-hidden="true" className="absolute top-5 left-[max(calc(50%-1030px),-340px)] hidden size-[620px] md:block">
        <GuillocheSpiral id="g-hero-a" className="size-full [mask-image:linear-gradient(to_right,rgb(0_0_0/0.3)_48%,black_92%)]" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-10 text-left md:grid-cols-12 md:gap-8 lg:gap-14">
          <div className="md:col-span-7 lg:col-span-8">
            <p data-reveal className="eyebrow-star max-[380px]:text-[11px] max-[380px]:tracking-[0.1em]">
              <StarGlyph /> <span className="max-md:hidden">{tagline}</span>
              <span className="md:hidden">{taglineShort}</span>
            </p>
            <h1
              data-reveal
              style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
              className="display mt-5 max-w-[720px] text-[clamp(44px,6.6vw,96px)] max-md:text-[clamp(40px,12.6vw,54px)] max-md:leading-[1.02]"
            >
              {title.lead} <br />
              <em className="glint">{title.accent}</em>
            </h1>
            <p data-reveal style={{ "--reveal-delay": "140ms" } as React.CSSProperties} className="mt-6 max-w-[520px] text-[14px] leading-6 text-ink-2 max-md:hidden md:text-[15px]">
              {lead}
            </p>
            <p data-reveal style={{ "--reveal-delay": "140ms" } as React.CSSProperties} className="mt-5 max-w-[330px] text-[13px] leading-5 text-ink-2 md:hidden">
              {leadShort}
            </p>

            <div data-reveal style={{ "--reveal-delay": "210ms" } as React.CSSProperties} className="mt-7 flex flex-wrap items-center gap-3 max-md:mt-6 max-md:flex-col max-md:items-stretch max-md:gap-2.5">
              <a href={primary.href} className={cn(buttonVariants(), "shine bg-brand text-paper hover:bg-brand/85 h-12 rounded-full px-6 text-[15px] max-md:h-[52px] max-md:w-full max-md:justify-center max-md:text-[16px]")}>
                {primary.label}
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
              <a
                href={secondary.href}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "h-12 rounded-full px-5 text-[15px] text-ink hover:bg-white/5 max-md:h-[52px] max-md:w-full max-md:justify-center max-md:border max-md:border-white/[0.09] max-md:bg-white/[0.03] max-md:text-[16px] md:border md:border-white/[0.1] md:bg-white/[0.04] md:hover:bg-white/[0.08]",
                )}
              >
                {secondary.label}
              </a>
            </div>
          </div>

          {details && (
            <div data-reveal style={{ "--reveal-delay": "280ms" } as React.CSSProperties} className="md:col-span-5 lg:col-span-4 md:self-center">
              <div className="rounded-2xl bg-surface/60 p-6 max-md:p-5">
                {detailsLabel && <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">{detailsLabel}</p>}
                <ul className={cn("grid gap-3", detailsLabel && "mt-4")}>
                  {details.map((detail) => (
                    <li key={detail} className="flex items-baseline gap-2.5 text-[13.5px] leading-5 text-ink-2">
                      <StarGlyph className="size-2 shrink-0 translate-y-[-1px] text-ink-3" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {children && <div className="container-x relative mt-16 max-md:mt-12 md:mt-20">{children}</div>}
    </section>
  )
}
