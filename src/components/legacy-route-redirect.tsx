"use client"

import { useEffect } from "react"

export function LegacyRouteRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(`${to}${window.location.hash}`)
  }, [to])

  return null
}
