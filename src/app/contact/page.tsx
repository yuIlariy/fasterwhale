import { LegacyRouteRedirect } from "@/components/legacy-route-redirect"
import { paths } from "@/lib/routes"

import ContactPage, { metadata as contactMetadata } from "../592d9d/page"

export const metadata = { ...contactMetadata, robots: { index: false, follow: false } }

export default function LegacyContactPage() {
  return (
    <>
      <LegacyRouteRedirect to={paths.contact} />
      <ContactPage />
    </>
  )
}
