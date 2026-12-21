"use client"

import { useEffect } from "react"

import { legacyAnchors } from "@/lib/routes"

export function LegacyAnchors() {
  useEffect(() => {
    const legacy = window.location.hash.slice(1)
    const target = legacyAnchors[legacy]
    if (!target) return

    const nextHash = `#${target}`
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${nextHash}`)
    document.getElementById(target)?.scrollIntoView({ block: "start" })
  }, [])

  return null
}
