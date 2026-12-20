export type SocialId = 'twitch' | 'kick' | 'x' | 'discord'

export type GalleryArtId =
  | 'town'
  | 'party'
  | 'battle'
  | 'overworld'
  | 'keyart'

export type MilestoneStatus = 'complete' | 'active' | 'upcoming'

export interface NavItem {
  id: string
  label: string
  href: string
}

export interface SocialLink {
  id: SocialId
  platform: string
  handle: string
  url: string
  blurb: string
}

export interface GameFeature {
  title: string
  detail: string
}

export interface GalleryItem {
  id: string
  title: string
  caption: string
  art: GalleryArtId
}

export interface RoadmapMilestone {
  id: string
  title: string
  detail: string
  status: MilestoneStatus
  progress: number
}

export interface DevlogEntry {
  id: string
  date: string
  title: string
  excerpt: string
  tag: string
  href: string
  linkLabel: string
}

export interface ExtraProject {
  id: string
  title: string
  kind: string
  summary: string
  href: string
  status: string
}

export interface SiteConfig {
  brand: {
    name: string
    shortName: string
    creatorHandle: string
    tagline: string
    bio: string
    status: string
    location: string
  }
  community: {
    discordUrl: string
    joinLabel: string
  }
  nav: NavItem[]
  hero: {
    kicker: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string; external?: boolean }
    tertiaryCta: { label: string; href: string }
    stats: { label: string; value: string }[]
  }
  artwork: {
    heroSrc: string
    heroAlt: string
    heroWidth: number
    heroHeight: number
    sheetSrc: string
    sheetAlt: string
    sheetWidth: number
    sheetHeight: number
    cardKicker: string
    cardTitle: string
    sheetButton: string
    sheetClose: string
    sheetZoom: string
    sheetFit: string
  }
  socials: {
    heading: string
    intro: string
    links: SocialLink[]
  }
  game: {
    sectionKicker: string
    title: string
    status: string
    genre: string
    tags: string[]
    pitch: string
    features: GameFeature[]
    gallery: GalleryItem[]
    roadmap: {
      label: string
      summary: string
      milestones: RoadmapMilestone[]
    }
  }
  etc: {
    sectionKicker: string
    heading: string
    intro: string
    devlog: DevlogEntry[]
    projects: ExtraProject[]
  }
  contact: {
    kicker: string
    heading: string
    body: string
    ctaLabel: string
    secondaryCta: { label: string; href: string }
    notes: string[]
  }
  footer: {
    note: string
  }
}

const publicAsset = (file: string) => `${import.meta.env.BASE_URL}${file}`

export const site = {
  brand: {
    name: 'NEON SYNDICATE',
    shortName: 'NS',
    creatorHandle: 'Roninlord1604',
    tagline: 'A creator hub for late-night games, streams, and signal from the grid.',
    bio: 'Roninlord1604 makes indie games, streams the messy middle, and drops experiments when the city goes quiet. This hub keeps the live channels, the current build, and every side project in one place.',
    status: 'Currently building in public',
    location: 'Night shift · Earth Standard Time',
  },
  community: {
    discordUrl: 'https://discord.gg/YR6JAptFm',
    joinLabel: 'Join Discord',
  },
  nav: [
    { id: 'socials', label: 'Socials', href: '#socials' },
    { id: 'game', label: 'Game', href: '#game' },
    { id: 'etc', label: 'Projects / Devlog', href: '#etc' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    kicker: 'Personal creator hub',
    primaryCta: { label: 'View the game', href: '#game' },
    secondaryCta: {
      label: 'Join Discord',
      href: 'https://discord.gg/YR6JAptFm',
      external: true,
    },
    tertiaryCta: { label: 'Open socials', href: '#socials' },
    stats: [
      { label: 'Creator', value: '@Roninlord1604' },
      { label: 'Current build', value: 'Echoes' },
      { label: 'Signal', value: 'Open for collabs' },
    ],
  },
  artwork: {
    heroSrc: publicAsset('roninlord-hero.webp'),
    heroAlt: 'Roninlord standing in a green oni mask, black sleeveless coat, and fingerless gloves, with an energy katana at his side.',
    heroWidth: 945,
    heroHeight: 2079,
    sheetSrc: publicAsset('roninlord-character-sheet.webp'),
    sheetAlt: 'Roninlord character sheet with front and back views, head details, expressions, poses, and equipment.',
    sheetWidth: 1024,
    sheetHeight: 1536,
    cardKicker: 'Character',
    cardTitle: 'Roninlord',
    sheetButton: 'View Character Sheet',
    sheetClose: 'Close character sheet',
    sheetZoom: 'Zoom',
    sheetFit: 'Fit',
  },
  socials: {
    heading: 'Find the syndicate',
    intro:
      'Live channels for Roninlord1604. Catch streams on Twitch and Kick, follow updates on X, and join the community Discord.',
    links: [
      {
        id: 'twitch',
        platform: 'Twitch',
        handle: '@roninlord1604',
        url: 'https://www.twitch.tv/roninlord1604',
        blurb: 'Live streams, playtests, and night sessions.',
      },
      {
        id: 'kick',
        platform: 'Kick',
        handle: '@roninlord1604',
        url: 'https://kick.com/roninlord1604',
        blurb: 'Another live channel for streams and hangouts.',
      },
      {
        id: 'x',
        platform: 'X',
        handle: '@Roninlord1604',
        url: 'https://x.com/Roninlord1604',
        blurb: 'Updates, screenshots, and late posts.',
      },
      {
        id: 'discord',
        platform: 'Discord',
        handle: 'Join Discord',
        url: 'https://discord.gg/YR6JAptFm',
        blurb: 'Community server for chat, playtests, and drops.',
      },
    ],
  },
  game: {
    sectionKicker: 'Featured game',
    title: 'Echoes',
    status: 'In Development',
    genre: 'JRPG',
    tags: ['JRPG', 'HD-2D', 'Chrono Trigger-Inspired', 'In Development'],
    pitch: 'A Chrono Trigger-inspired JRPG with an HD-2D look.',
    features: [
      {
        title: 'JRPG foundation',
        detail: 'Echoes is being built as a JRPG. Party, battle, and story details will land here as they are ready to share.',
      },
      {
        title: 'HD-2D look',
        detail: 'The visual direction pairs a classic 2D read with a more dimensional HD-2D presentation.',
      },
      {
        title: 'Chrono Trigger-inspired',
        detail: 'The project takes inspiration from Chrono Trigger while Echoes finds its own voice.',
      },
      {
        title: 'In development',
        detail: 'The game is in early development. This showcase will update from the site config as new work is ready.',
      },
    ],
    gallery: [
      {
        id: 'town',
        title: 'Town study',
        caption: 'Visual placeholder · HD-2D town lighting and layered depth.',
        art: 'town',
      },
      {
        id: 'party',
        title: 'Party lineup study',
        caption: 'Visual placeholder · silhouettes only, no cast details yet.',
        art: 'party',
      },
      {
        id: 'battle',
        title: 'Battle frame study',
        caption: 'Visual placeholder · JRPG combat framing without story beats.',
        art: 'battle',
      },
      {
        id: 'overworld',
        title: 'Overworld study',
        caption: 'Visual placeholder · map scale and travel mood.',
        art: 'overworld',
      },
      {
        id: 'keyart',
        title: 'Title card study',
        caption: 'Visual placeholder · Echoes title treatment.',
        art: 'keyart',
      },
    ],
    roadmap: {
      label: 'Development roadmap',
      summary:
        'Early development milestones only. No release date is set. Progress will update here as the build moves.',
      milestones: [
        {
          id: 'direction',
          title: 'Project direction',
          detail: 'Title, JRPG format, HD-2D look, and Chrono Trigger inspiration are set.',
          status: 'complete',
          progress: 100,
        },
        {
          id: 'visual',
          title: 'Visual studies',
          detail: 'Early HD-2D look development. Frames on this page are placeholders.',
          status: 'active',
          progress: 25,
        },
        {
          id: 'loop',
          title: 'Core JRPG loop',
          detail: 'Foundational play loop work. Details will be added when they are ready to share.',
          status: 'upcoming',
          progress: 0,
        },
        {
          id: 'prototype',
          title: 'Playable prototype',
          detail: 'A later early-development checkpoint. No date is attached.',
          status: 'upcoming',
          progress: 0,
        },
      ],
    },
  },
  etc: {
    sectionKicker: 'Etc.',
    heading: 'Devlog & extra projects',
    intro: 'Early development notes for Echoes, plus the side experiments around the hub.',
    devlog: [
      {
        id: 'direction',
        date: '2026-12-20',
        title: 'Echoes is in development',
        excerpt:
          'The featured game is Echoes: a Chrono Trigger-inspired JRPG with an HD-2D look. More production detail will be posted here as it is ready to share.',
        tag: 'Announcement',
        href: '#game',
        linkLabel: 'View Echoes showcase',
      },
      {
        id: 'visual-studies',
        date: '2026-12-20',
        title: 'HD-2D visual studies underway',
        excerpt:
          'Early look development is focused on the HD-2D presentation. Gallery frames on this site are placeholders until real captures are added.',
        tag: 'Art',
        href: '#game',
        linkLabel: 'View visual studies',
      },
      {
        id: 'hub-live',
        date: '2026-12-20',
        title: 'Creator hub is the home for updates',
        excerpt:
          'Socials, the Echoes showcase, and extra projects now live in one place. Devlog notes stay short until there is more to show.',
        tag: 'Studio',
        href: '#etc',
        linkLabel: 'View hub notes',
      },
    ],
    projects: [
      {
        id: 'signal-deck',
        title: 'Signal Deck',
        kind: 'Stream kit',
        summary: 'A compact overlay pack for late-night streams on Twitch and Kick.',
        href: 'https://www.twitch.tv/roninlord1604',
        status: 'In use',
      },
      {
        id: 'night-frequency',
        title: 'Night Frequency',
        kind: 'Audio sketches',
        summary: 'Short synth studies from the same night sessions as the rest of the syndicate work.',
        href: 'https://kick.com/roninlord1604',
        status: 'Ongoing',
      },
      {
        id: 'grid-notes',
        title: 'Grid Notes',
        kind: 'Design essays',
        summary: 'Short writeups on readable stealth, neon contrast, and shipping a game while streaming the process.',
        href: 'https://x.com/Roninlord1604',
        status: 'Drafting',
      },
    ],
  },
  contact: {
    kicker: 'Collab channel',
    heading: 'Need a builder, a soundtrack, or a playtest partner?',
    body: 'Join the community Discord with a short note about what you are making and where Neon Syndicate might fit. Roninlord1604 keeps collab talk in the server.',
    ctaLabel: 'Join Discord',
    secondaryCta: { label: 'Message on X', href: 'https://x.com/Roninlord1604' },
    notes: ['Playtests', 'Soundtrack', 'Tools & overlays', 'Guest streams'],
  },
  footer: {
    note: 'Creator hub for Roninlord1604. Echoes is in development — edit src/data/site.ts to update the showcase.',
  },
} as const satisfies SiteConfig

export function getRoadmapProgress(
  milestones: readonly RoadmapMilestone[] = site.game.roadmap.milestones,
): number {
  if (milestones.length === 0) return 0
  const total = milestones.reduce((sum, milestone) => sum + milestone.progress, 0)
  return Math.round(total / milestones.length)
}

export function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://')
}
