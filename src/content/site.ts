// Every word on the page lives here: rename the product, rewrite the copy, point the buttons at your pages.
// Components never hold words of their own; app/page.tsx hands each section its part of this file.

import { hrefs } from "@/lib/routes"

export const site = {
  name: "FasterWhale",
  legalName: "NAm",
  // your address: set NEXT_PUBLIC_SITE_URL (see .env.example), or change the fallback here
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fasterwhale.com",
  email: "dev@fasterwhale.com",
  tagline: "AOSP, Telegram, open source & ads management",
  description:
    "NAm builds AOSP ROMs for Redmi 12C and POCO C55, async Telegram frameworks like vekgram, and full-stack file bots. Services also include ads management. Open-source code, shipped from the night shift.",

  header: {
    // section links, shown from 768 px; "/#id" scrolls on the home page and leads home from the 404
    nav: [
      { label: "Projects", href: hrefs.projects },
      { label: "Contact", href: hrefs.contact },
    ],
    // a quiet link left of the button; unused on this site
    link: null as { label: string; href: string } | null,
    // the one button in the header; point it at your sign-up page
    cta: { label: "Get in touch", short: "Contact", href: hrefs.contact },
    backToTop: "{name}, back to top",
  },

  hero: {
    // the tagline above the title; phones show the shorter one
    tagline: "AOSP, Telegram, open source & ads management",
    taglineShort: "AOSP · Telegram · open source",
    title: { lead: "Code, builds", accent: "& bots." },
    lead: "I'm NAm — developer, ROM builder and ads manager.",
    // phones show this shorter lead under the title
    leadShort: "Developer, ROM builder and ads manager.",
    // the label over the capabilities panel on the right
    detailsLabel: "Focus areas",
    details: [
      "AOSP releases for Redmi 12C and POCO C55.",
      "Telegram frameworks, bots and channel tools.",
      "Ads management and campaign support.",
      "Open-source code, shared from the night shift.",
    ],
    primary: { label: "See projects", href: hrefs.projectsOnHome },
    secondary: { label: "Get in touch", href: hrefs.contact },
  },

  features: {
    label: "Projects",
    title: "Projects and releases.",
    lead: "Open-source frameworks and tools, plus device ROMs shared as releases.",
    research: {
      eyebrow: "Projects",
      title: "Selected repositories",
      text: "Expand a project for details and links.",
      label: "Repositories",
      status: "Code & releases",
      rows: [
        {
          title: "vekgram",
          where: "Python",
          description: "The repository with the most commits — an async Telegram MTProto framework for Python, designed as a drop-in Pyrogram replacement.",
          href: "https://github.com/yuIlariy/vekgram",
          linkLabel: "View vekgram on GitHub",
        },
        {
          title: "Infinity X",
          where: "Android 17",
          description: "Release-only Infinity X builds for Redmi 12C (earth), based on Android 17.",
          href: "https://github.com/yuIlariy/infinity-x-earth/releases",
          linkLabel: "View Infinity X releases on GitHub",
        },
        {
          title: "AxionOS",
          where: "Android 16",
          description: "Release-only AxionOS builds for Redmi 12C and POCO C55 (earth), based on Android 16.",
          href: "https://github.com/yuIlariy/AxionOS-earth/releases",
          linkLabel: "View AxionOS releases on GitHub",
        },
      ],
      footer: { count: "30+ repos", note: "open source" },
    },
    sources: {
      eyebrow: "Stack",
      title: "Tools of the trade",
      text: "Tap a number to see what each one powers.",
      // read by screen readers on each number; {n} and {title} are filled in
      cite: "Source {n}: {title}",
      parts: [
        { text: "Telegram tooling in Python", cite: 1 },
        { text: ", high-performance crypto in Rust", cite: 2 },
        { text: ", and frontends in TypeScript", cite: 3 },
        { text: "." },
      ],
      sources: [
        { n: 1, title: "vekgram, file bots", where: "Python · MTProto / aiogram" },
        { n: 2, title: "swiftcrypto", where: "Rust · PyO3" },
        { n: 3, title: "This site", where: "TypeScript · Next.js / React" },
      ],
    },
    // three facts, each shown with the piece of the product that proves it
    schedule: {
      title: "Night shift",
      text: "Most commits land while the world sleeps.",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      on: [0, 1, 2, 3, 4, 5, 6],
      at: "23:00",
    },
    privacy: {
      title: "Open by default",
      text: "Every project is public. No closed doors.",
      setting: "Keep repos private",
    },
    languages: {
      title: "Fluent in stack",
      text: "The languages that pay the bills.",
      codes: ["PY", "RS", "TS", "KT", "JS"],
      more: "+sh",
    },
    bots: {
      title: "Bots & channel",
      text: "Channel and file-renaming tools.",
      channel: { label: "Other Bots⚡", handle: "@OtherBs", href: "https://t.me/OtherBs" },
      links: [
        { label: "Auto Rename Bot", handle: "@DigitalAutoRenameBot", href: "http://t.me/DigitalAutoRenameBot" },
        { label: "Files Renamer", handle: "@digitalfilesrenamebot", href: "http://t.me/digitalfilesrenamebot" },
      ],
    },
    github: {
      title: "More on GitHub",
      text: "Repositories, releases and open-source work.",
      handle: "@yuIlariy",
      href: "https://github.com/yuIlariy",
    },
  },

  final: {
    title: { lead: "Let's build", accent: "something." },
    lead: "Have a project in mind? Bring the idea or rough draft — we’ll shape the next step together.",
    // your sign-up page
    button: { label: "View contact options", href: hrefs.contact },
    note: "Usually replies within a day",
  },

  tips: {
    title: "Tip addresses",
    description: "Optional support for the open-source builds and bots.",
    meta: "USDT + Binance Pay",
    note: "Choose a network and copy the address.",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    copyAriaLabel: "Copy {network} address",
    copiedAriaLabel: "{network} address copied",
    items: [
      { id: "bep20", network: "USDT · BEP20", value: "0x3374677728e264dc0e006821dea242c4424766f1" },
      { id: "trc20", network: "USDT · TRC20", value: "TRUfcJwrPWb3q5wbETJZDQuQY3WZQbKDGg" },
      { id: "solana", network: "USDT · Solana", value: "9FqqbD8Nmcj7UPLGoPrE5y5pz5m38K6Nd1ivuF7Pd3mU" },
      { id: "ton", network: "USDT · TON", value: "UQBrZxrqzRngMOKcsY0mbms2A_HXGeNBUsnzR3sBaMp-xeBN" },
      { id: "ethereum", network: "USDT · Ethereum", value: "0x3374677728e264dc0e006821dea242c4424766f1" },
      { id: "plasma", network: "USDT · Plasma", value: "0x3374677728e264dc0e006821dea242c4424766f1" },
      { id: "binance-pay", network: "Binance Pay ID", value: "734131187" },
    ],
  },

  contact: {
    label: "Contact",
    title: { lead: "Choose a way to", accent: "reach me." },
    lead: "For development or ads management, choose Telegram or email.",
    channels: [
      {
        id: "telegram",
        label: "Telegram",
        value: "@xspes",
        description: "Quick chats, collabs and Telegram tooling.",
        href: "https://t.me/xspes",
        newTab: true,
      },
      {
        id: "email",
        label: "Email",
        value: "dev@fasterwhale.com",
        description: "Detailed proposals, files and longer messages.",
        href: "mailto:dev@fasterwhale.com",
        newTab: false,
      },
    ],
    back: "Back to the start",
  },

  // a line above the footer; unused on this site
  note: null as { text: string; link: { label: string; href: string } } | null,

  footer: {
    year: 2026,
    yearSuffix: "-present",
    description: "FasterWhale is open for development, ROM releases and ads campaigns. Choose Telegram or email to start a conversation.",
    status: "All systems shipping",
    nav: "Footer",
    columns: [
      {
        title: "Projects",
        links: [
          { label: "vekgram", href: "https://github.com/yuIlariy/vekgram" },
          { label: "Infinity X", href: "https://github.com/yuIlariy/infinity-x-earth/releases" },
          { label: "AxionOS", href: "https://github.com/yuIlariy/AxionOS-earth/releases" },
        ],
      },
      {
        title: "Elsewhere",
        links: [
          { label: "GitHub", href: "https://github.com/yuIlariy" },
          { label: "Telegram", href: "https://t.me/xspes" },
          { label: "TikTok", href: "https://tiktok.com/@zeddilya" },
          { label: "Email", href: "mailto:dev@fasterwhale.com" },
        ],
      },
      {
        title: "More",
        links: [
          { label: "swiftcrypto", href: "https://github.com/yuIlariy/swiftcrypto" },
          { label: "All repositories", href: "https://github.com/yuIlariy?tab=repositories" },
        ],
      },
    ],
    // a small credit in the bottom line; the MIT license doesn't require it, set it to null to remove it
    credit: { label: "Made with Midnight Lite", href: "https://github.com/vilqor/midnight-lite" } as { label: string; href: string } | null,
  },

  // the page shown for a link that leads nowhere
  notFound: {
    label: "404",
    title: { lead: "This page drifted", accent: "out to sea." },
    lead: "It may have moved, or it never existed. Head back to shore.",
    home: "Back to shore",
  },

  ui: {
    skip: "Skip to content",
    notFound: "Page not found",
  },
}

export type Site = typeof site
