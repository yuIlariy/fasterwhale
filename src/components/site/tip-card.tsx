"use client"

import { Check, ChevronDown, Copy, HandCoins } from "lucide-react"
import { useState } from "react"

import { fill } from "@/lib/fill"
import { cn } from "@/lib/utils"

export type TipCardContent = {
  title: string
  description: string
  meta: string
  note: string
  items: { id: string; network: string; value: string }[]
  copyLabel: string
  copiedLabel: string
  copyAriaLabel: string
  copiedAriaLabel: string
}

export function TipCard({ title, description, meta, note, items, copyLabel, copiedLabel, copyAriaLabel, copiedAriaLabel }: TipCardContent) {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(id)
    } catch {
      setCopied(null)
    }
  }

  return (
    <div data-reveal className="relative z-10 -mt-6 pb-12 md:-mt-16 md:pb-24">
      <div className="container-x">
        <details aria-label={title} className="group overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/40 transition-colors open:border-white/[0.1] open:bg-white/[0.025]">
          <summary className="flex min-h-[76px] w-full cursor-pointer list-none items-center gap-3 rounded-3xl p-4 text-left transition-colors hover:bg-white/[0.025] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:px-5 [&::-webkit-details-marker]:hidden">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-ink">
              <HandCoins className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-medium text-ink">{title}</span>
              <span className="mt-1 block text-[12px] leading-5 text-ink-2">{description}</span>
            </span>
            <span className="num hidden shrink-0 text-[11px] text-ink-3 lg:block">{meta}</span>
            <ChevronDown className="size-4 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none" strokeWidth={1.75} aria-hidden="true" />
          </summary>
          <div className="border-t border-white/[0.06] p-4 md:p-5">
            <ul className="grid gap-2.5 md:grid-cols-2">
              {items.map((item) => {
                const isCopied = copied === item.id
                const network = { network: item.network }
                return (
                  <li key={item.id} className="min-w-0 rounded-2xl border border-white/[0.045] bg-paper/40 p-3.5">
                    <div className="flex min-h-11 items-center justify-between gap-3">
                      <span className="text-[12px] leading-5 font-medium text-ink">{item.network}</span>
                      <button
                        type="button"
                        onClick={() => void copy(item.id, item.value)}
                        aria-label={fill(isCopied ? copiedAriaLabel : copyAriaLabel, network)}
                        className={cn(
                          "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.035] px-3 text-[11px] text-ink-2 transition-colors hover:bg-white/[0.07] hover:text-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                          isCopied && "border-positive/20 bg-positive/10 text-positive hover:bg-positive/10 hover:text-positive",
                        )}
                      >
                        {isCopied ? <Check className="size-3.5" strokeWidth={1.75} aria-hidden="true" /> : <Copy className="size-3.5" strokeWidth={1.75} aria-hidden="true" />}
                        <span aria-live="polite">{isCopied ? copiedLabel : copyLabel}</span>
                      </button>
                    </div>
                    <code className="num mt-1 block text-[11px] leading-5 break-all text-ink-2 select-all">{item.value}</code>
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 text-[11px] leading-5 text-ink-3">{note}</p>
          </div>
        </details>
      </div>
    </div>
  )
}
