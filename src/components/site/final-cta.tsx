import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { anchors } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { NightSky } from "./night-sky"

export type FinalCtaContent = {
  /** the title in two parts; `accent` is set in italic gold */
  title: { lead: string; accent: string }
  lead: string
  /** the button: point it at your sign-up page; `newTab` opens it in a new tab */
  button: { label: string; href: string; newTab?: boolean }
  /** a small line under the button */
  note?: string
}

/** The closing call to action, as a compact editorial panel: the message on the left, one clear
 *  action on the right, over a quiet star field. */
export function FinalCta({ title, lead, button, note }: FinalCtaContent) {
  return (
    <section id={anchors.contact} className="relative overflow-hidden">
      <NightSky className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" count={70} seed={41} />
      <div className="container-x relative py-16 max-md:py-12 md:py-24">
        <div data-reveal className="tile grid gap-8 p-7 text-left max-md:p-5 md:grid-cols-12 md:items-center md:p-10 lg:p-12">
          <div className="md:col-span-8">
            <h2 className="h2 max-w-[560px]">
              {title.lead} <em className="glint">{title.accent}</em>
            </h2>
            <p className="lead mt-5 max-w-[480px]">{lead}</p>
          </div>
          <div className="flex flex-col items-start gap-3 max-md:pt-2 md:col-span-4 md:items-end">
            <a
              href={button.href}
              target={button.newTab ? "_blank" : undefined}
              rel={button.newTab ? "noopener" : undefined}
              className={cn(buttonVariants(), "shine bg-brand text-paper hover:bg-brand/85 h-12 rounded-full px-7 text-[15px] max-md:h-[52px] max-md:w-full max-md:justify-center max-md:text-[16px]")}
            >
              {button.label}
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </a>
            {note && <p className="num text-[12px] text-ink-3">{note}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
