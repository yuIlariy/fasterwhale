export const paths = {
  home: "/",
  contact: "/592d9d",
} as const

export const anchors = {
  top: "474b69",
  main: "dbace7",
  projects: "02627c",
  contact: "0769d1",
} as const

export const hrefs = {
  home: paths.home,
  top: `/#${anchors.top}`,
  main: `#${anchors.main}`,
  projects: `/#${anchors.projects}`,
  projectsOnHome: `#${anchors.projects}`,
  contact: paths.contact,
} as const

export const legacyAnchors: Record<string, string> = {
  top: anchors.top,
  main: anchors.main,
  projects: anchors.projects,
  product: anchors.projects,
  contact: anchors.contact,
  start: anchors.contact,
}
