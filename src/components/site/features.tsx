import { ArrowUpRight, ChevronDown, Send, Telescope } from "lucide-react"

import { fill } from "@/lib/fill"
import { anchors } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { Cite } from "./cite"
import { SectionHead } from "./section-head"

type TileText = { eyebrow: string; title: string; text: string }
type BotLinkContent = { label: string; handle: string; href: string }

export type FeaturesContent = {
  label: string
  title: string
  lead: string
  research: TileText & {
    label: string
    status: string
    rows: { title: string; where: string; description: string; href: string; linkLabel: string }[]
    footer: { count: string; note: string }
  }
  sources: TileText & {
    /** what screen readers hear on each number; {n} and {title} are filled in */
    cite: string
    /** the sentence in parts; a part with `cite` ends with that source's number */
    parts: { text: string; cite?: number }[]
    sources: { n: number; title: string; where: string }[]
  }
  schedule: { title: string; text: string; days: string[]; on: number[]; at: string }
  privacy: { title: string; text: string; setting: string }
  languages: { title: string; text: string; codes: string[]; more: string }
  bots?: { title: string; text: string; channel: BotLinkContent; links: BotLinkContent[] }
  github?: { title: string; text: string; handle: string; href: string }
}

function ResearchArt({ r }: { r: FeaturesContent["research"] }) {
  return (
    <div className="w-full">
      <p className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">{r.label}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11.5px] text-brand-ink">
          <Telescope className="size-3.5" strokeWidth={1.75} aria-hidden="true" /> {r.status}
        </span>
      </p>
      <ul className="grid gap-2">
        {r.rows.map((row, index) => (
          <li key={row.title}>
            <details className="group rounded-xl border border-white/[0.05] bg-paper/40 transition-colors open:border-white/[0.09] open:bg-white/[0.03]">
              <summary className="flex min-h-12 w-full cursor-pointer list-none items-center gap-3.5 rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                <span className="num w-6 shrink-0 text-[11px] tracking-[0.08em] text-ink-3">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 text-[14px] leading-6 font-medium break-words text-ink">{row.title}</span>
                <span className="num hidden shrink-0 rounded-full bg-white/[0.045] px-2.5 py-1 text-[10.5px] tracking-[0.04em] text-ink-3 uppercase sm:block">
                  {row.where}
                </span>
                <ChevronDown
                  className="size-4 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <div className="px-3.5 pt-0.5 pb-3.5 sm:pr-11 sm:pl-[52px]">
                <p className="max-w-[58ch] text-[13px] leading-6 text-ink-2">{row.description}</p>
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-md text-[13px] font-medium text-brand-ink transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {row.linkLabel}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <p className="num mt-4 flex gap-3 text-[12px] text-ink-3">
        <span>{r.footer.count}</span>
        <span className="text-brand-ink">{r.footer.note}</span>
      </p>
    </div>
  )
}

function SourcesArt({ s }: { s: FeaturesContent["sources"] }) {
  return (
    <div className="w-full">
      <p className="text-[17px] leading-8 text-ink max-md:text-[15px] max-md:leading-7">
        {s.parts.map((p, i) => {
          const src = p.cite ? s.sources[p.cite - 1] : undefined
          if (!src) return <span key={i}>{p.text}</span>
          // the number stays on the line of the word before it: the last word and the badge don't break apart
          const cut = p.text.lastIndexOf(" ") + 1
          return (
            <span key={i}>
              {p.text.slice(0, cut)}
              <span className="whitespace-nowrap">
                {p.text.slice(cut)}
                <Cite {...src} label={fill(s.cite, { n: src.n, title: src.title })} />
              </span>
            </span>
          )
        })}
      </p>
      <ol className="mt-4 grid gap-1.5">
        {s.sources.map((src) => (
          <li key={src.n} className="flex min-w-0 items-baseline gap-2.5 text-[12.5px] leading-5">
            <span className="num text-brand-ink">{src.n}</span>
            <span className="min-w-0 truncate text-ink-2">{src.title}</span>
            <span className="ml-auto shrink-0 text-ink-3 max-sm:hidden">{src.where}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** A fact under the tiles: the words first, then the bit of the product that proves them.
 *  Three in a row from 1024 px; below that one under another, so the product bits keep their width. */
function Fact({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-2xl bg-surface/60 p-5 max-[380px]:p-4 xl:p-6">
      <span>
        <span className="block text-[16px] font-medium">{title}</span>
        <span className="mt-1 block text-[14.5px] leading-[22px] text-ink-2">{text}</span>
      </span>
      <div aria-hidden="true" className="mt-auto flex items-center gap-1.5 max-[380px]:gap-1 lg:min-h-7">
        {children}
      </div>
    </li>
  )
}

function Facts({ schedule, privacy, languages }: Pick<FeaturesContent, "schedule" | "privacy" | "languages">) {
  return (
    <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-3 max-md:mt-3 md:gap-4 lg:grid-cols-3 lg:gap-5">
      <Fact title={schedule.title} text={schedule.text}>
        {schedule.days.map((d, i) => (
          <span
            key={i}
            className={cn(
              "num grid size-7 shrink-0 place-items-center rounded-md text-[11px] max-[380px]:size-6 lg:max-xl:size-6",
              schedule.on.includes(i) ? "bg-white/[0.08] text-ink" : "text-ink-3/60",
            )}
          >
            {d}
          </span>
        ))}
        <span className="num ml-auto text-[13px] text-ink-2">{schedule.at}</span>
      </Fact>
      <Fact title={privacy.title} text={privacy.text}>
        <span className="truncate text-[13px] text-ink-2">{privacy.setting}</span>
        {/* a switch, off */}
        <span className="ml-auto flex h-5 w-9 shrink-0 items-center rounded-full bg-white/[0.08] px-0.5">
          <span className="size-4 rounded-full bg-ink-3" />
        </span>
      </Fact>
      <Fact title={languages.title} text={languages.text}>
        {languages.codes.map((c) => (
          <span key={c} className="num rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[11.5px] text-ink-2">
            {c}
          </span>
        ))}
        <span className="num ml-auto text-[12px] text-ink-3">{languages.more}</span>
      </Fact>
    </ul>
  )
}

type TileProps = TileText & {
  children: React.ReactNode
  className?: string
  /** the visual runs past the right edge and fades at the bottom, instead of sitting inside the tile */
  bleed?: boolean
}

/** A product tile: a short label, one two-tone sentence, then the visual. */
export function Tile({ eyebrow, title, text, children, className, bleed }: TileProps) {
  return (
    <div className={cn("tile flex flex-col overflow-hidden", className)}>
      <div className="px-6 pt-6 md:px-8 md:pt-8">
        <p className="text-[13px] font-medium text-brand-ink">{eyebrow}</p>
        <h3 className="mt-2.5 max-w-[480px] text-[21px] leading-[27px] font-semibold tracking-[-0.02em] text-balance text-ink md:text-[24px] md:leading-[30px]">
          <span className="text-ink">{title}.</span> <span className="text-ink-3">{text}</span>
        </h3>
      </div>
      {bleed ? (
        <div className="relative mt-8 h-[280px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] max-md:mt-5 max-md:h-[230px]">
          <div className="absolute top-0 left-6 w-[118%] max-md:right-6 max-md:left-6 max-md:w-auto md:left-8">{children}</div>
        </div>
      ) : (
        <div className="mt-auto px-6 pt-8 pb-6 max-md:pt-6 md:px-8 md:pb-8">{children}</div>
      )}
    </div>
  )
}

function BotLink({ link, className }: { link: BotLinkContent; className?: string }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group/bot flex min-h-[60px] items-center gap-3 rounded-xl bg-white/[0.035] px-3.5 py-3 transition-colors hover:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        className,
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-ink-2 transition-colors group-hover/bot:text-ink">
        <Send className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-medium text-ink">{link.label}</span>
        <span className="num mt-0.5 block truncate text-[11.5px] text-ink-3">{link.handle}</span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-ink-3 transition-colors group-hover/bot:text-ink" strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}

function BotsCard({ bots }: { bots: NonNullable<FeaturesContent["bots"]> }) {
  return (
    <details aria-label={bots.title} className="group mt-6 rounded-2xl border border-white/[0.07] bg-surface/40 transition-colors open:border-white/[0.1] open:bg-white/[0.025] md:mt-8">
      <summary className="flex min-h-[72px] w-full cursor-pointer list-none items-center gap-4 rounded-2xl p-4 text-left transition-colors hover:bg-white/[0.025] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:px-5 [&::-webkit-details-marker]:hidden">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-ink">
          <Send className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14.5px] font-medium text-ink">{bots.title}</span>
          <span className="mt-1 block text-[12.5px] leading-5 text-ink-2">{bots.text}</span>
        </span>
        <span className="num hidden shrink-0 text-[12px] text-ink-3 sm:block">{bots.channel.handle}</span>
        <ChevronDown
          className="size-4 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </summary>
      <div className="grid gap-2.5 px-4 pt-1 pb-4 sm:grid-cols-2 md:px-5 md:pb-5">
        <BotLink link={bots.channel} className="sm:col-span-2" />
        {bots.links.map((link) => (
          <BotLink key={link.href} link={link} />
        ))}
      </div>
    </details>
  )
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function GitHubCard({ github }: { github: NonNullable<FeaturesContent["github"]> }) {
  return (
    <a
      href={github.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-6 flex min-h-20 items-center gap-4 rounded-2xl border border-white/[0.07] bg-surface/40 p-5 transition-colors hover:bg-white/[0.035] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:mt-8 md:px-6"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-ink">
        <GitHubMark />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-ink">{github.title}</span>
        <span className="mt-1 block text-[13px] leading-5 text-ink-2">{github.text}</span>
      </span>
      <span className="num hidden shrink-0 text-[12.5px] text-ink-3 sm:block">{github.handle}</span>
      <ArrowUpRight className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}

/** The product section: two tiles, three facts, and optional bots and GitHub cards.
 *  Phones stack the tiles one under another. */
export function Features({ label, title, lead, research, sources, schedule, privacy, languages, bots, github }: FeaturesContent) {
  return (
    <section id={anchors.projects} className="relative">
      <div className="container-x relative py-16 max-md:py-12 md:py-24">
        <SectionHead label={label} title={title} lead={lead} />
        <div className="mt-10 grid gap-4 max-md:mt-7 max-md:gap-3 md:mt-14 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <Tile {...research} className="h-full">
              <ResearchArt r={research} />
            </Tile>
          </div>
          <div data-reveal style={{ "--reveal-delay": "90ms" } as React.CSSProperties} className="lg:col-span-5">
            <Tile {...sources} className="h-full">
              <SourcesArt s={sources} />
            </Tile>
          </div>
        </div>
        <div data-reveal>
          <Facts schedule={schedule} privacy={privacy} languages={languages} />
        </div>
        {bots && (
          <div data-reveal>
            <BotsCard bots={bots} />
          </div>
        )}
        {github && (
          <div data-reveal>
            <GitHubCard github={github} />
          </div>
        )}
      </div>
    </section>
  )
}
