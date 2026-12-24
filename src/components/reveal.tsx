"use client"

import { useEffect } from "react"

/** Scroll-linked reveals for [data-reveal] elements. Adds .motion to <html> and reveals each element
 *  once it enters the lower part of the screen. The hidden start state lives in the CSS behind
 *  prefers-reduced-motion: no-preference, so reduced-motion users and phones never see it, and
 *  without this script nothing is ever hidden. */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    document.documentElement.classList.add("motion")
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    )
    for (const el of document.querySelectorAll("[data-reveal]")) io.observe(el)
    return () => io.disconnect()
  }, [])

  return null
}
