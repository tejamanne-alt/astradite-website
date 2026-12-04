import { CONTACT_EMAIL } from '@/lib/products'

export type GameSlug = 'kick-off-2' | 'slime-rush' | 'midnight-prowler'

/**
 * A store listing. `href` stays undefined until the listing is actually
 * public — a store badge that 404s is worse than one that says "soon", and
 * Apple rejects marketing pages that link to a listing that isn't live yet.
 */
export type StoreListing = {
  id: 'app-store' | 'play-store'
  /** The store's own name, used verbatim per both stores' brand guidelines. */
  store: string
  label: string
  href?: string
  statusLabel: string
}

export type GameSummary = {
  slug: GameSlug
  ordinal: string
  name: string
  tagline: string
  href: string
  status: 'live' | 'coming-soon'
  statusLabel: string
  genre: string
  platforms: string
  /** Store age rating, in each store's own vocabulary. */
  rating: string
  description: string
  /**
   * The game's own brand colour, used for its name the way a product's is.
   * All three clear the palette's 4.9:1 floor on black by a wide margin —
   * Kick Off 2's pitch green at 11.4:1, Slime Rush's violet at 7.9:1,
   * Midnight Prowler's sodium amber at 11.0:1 — and they are deliberately
   * different hues, because the catalogue shows them one under another and
   * two of a hue would read as one. Re-check any replacement.
   */
  accent: string
  /**
   * schema.org's `operatingSystem` / `gamePlatform`, which are not the same
   * list for every game: Midnight Prowler also ships for iPad and Mac. Kept
   * separate from the human-readable `platforms` string above because one is
   * read by a crawler and the other by a person.
   */
  operatingSystems: string[]
  /** schema.org GamePlayMode values. Local-only multiplayer still counts. */
  playModes: ('SinglePlayer' | 'MultiPlayer' | 'CoOp')[]
  /**
   * The date this game's three documents carry. Defaults to the shared
   * POLICY_EFFECTIVE_DATE; set it when a game's policy goes up on its own day,
   * because a reviewer compares the date on the page against the submission.
   */
  policyDate?: string
  stores: StoreListing[]
  /**
   * The facts a store listing asks for, in the stores' own vocabulary. They
   * live here rather than on the page because they are claims about the
   * build, and the privacy policy and both stores' data forms have to agree
   * with them — one place to change when the build does.
   */
  facts: { label: string; value: string }[]
}

/**
 * The App Store record for Kick Off 2. The listing URL is derivable from the
 * id — https://apps.apple.com/app/id6829455628 — but it only resolves once the
 * version is approved and released, so it is held back until then.
 */
const KICK_OFF_2_APP_STORE = '6829455628'

export const games: GameSummary[] = [
  {
    slug: 'kick-off-2',
    ordinal: '01',
    name: 'Kick Off 2',
    tagline: 'Ninety seconds of football. One more go.',
    href: '/games/kick-off-2',
    status: 'coming-soon',
    statusLabel: 'COMING SOON',
    genre: 'Arcade sports',
    platforms: 'iOS · Android',
    rating: '4+ / Everyone',
    description:
      'Football games got heavier every year — squads, contracts, three menus between you and the ball. Kick Off 2 goes the other way: a match starts on one tap, lasts about as long as a bus stop, and runs entirely on the phone in your hand.',
    accent: '#36D97B',
    operatingSystems: ['iOS', 'Android'],
    playModes: ['SinglePlayer'],
    stores: [
      {
        id: 'app-store',
        store: 'App Store',
        label: 'Download on the App Store',
        // href: `https://apps.apple.com/app/id${KICK_OFF_2_APP_STORE}`,
        statusLabel: 'In preparation',
      },
      {
        id: 'play-store',
        store: 'Google Play',
        label: 'Get it on Google Play',
        // href: 'https://play.google.com/store/apps/details?id=<package name>',
        statusLabel: 'In preparation',
      },
    ],
    facts: [
      { label: 'GENRE', value: 'Arcade sports' },
      { label: 'PLATFORMS', value: 'iOS · Android' },
      { label: 'AGE RATING', value: '4+ / Everyone' },
      { label: 'PRICE', value: 'Free' },
      { label: 'IN-APP PURCHASES', value: 'None' },
      { label: 'ADVERTISING', value: 'None' },
      { label: 'ACCOUNT REQUIRED', value: 'No' },
      { label: 'CONNECTION REQUIRED', value: 'No' },
    ],
  },
  {
    slug: 'slime-rush',
    ordinal: '02',
    name: 'Slime Rush',
    tagline: 'Run until the floor runs out.',
    href: '/games/slime-rush',
    status: 'coming-soon',
    statusLabel: 'COMING SOON',
    genre: 'Endless runner',
    platforms: 'iOS · Android',
    rating: '4+ / Everyone',
    description:
      'Every runner wants you back tomorrow — a streak to protect, a chest on a timer, a bonus for logging in. Slime Rush only wants the next thirty seconds: one slime, one lane, a floor that keeps disappearing, and a number you were beating yesterday.',
    accent: '#C084FC',
    operatingSystems: ['iOS', 'Android'],
    playModes: ['SinglePlayer'],
    stores: [
      {
        id: 'app-store',
        store: 'App Store',
        label: 'Download on the App Store',
        // href: 'https://apps.apple.com/app/id<app store id>',
        statusLabel: 'In preparation',
      },
      {
        id: 'play-store',
        store: 'Google Play',
        label: 'Get it on Google Play',
        // href: 'https://play.google.com/store/apps/details?id=<package name>',
        statusLabel: 'In preparation',
      },
    ],
    facts: [
      { label: 'GENRE', value: 'Endless runner' },
      { label: 'PLATFORMS', value: 'iOS · Android' },
      { label: 'AGE RATING', value: '4+ / Everyone' },
      { label: 'PRICE', value: 'Free' },
      { label: 'IN-APP PURCHASES', value: 'None' },
      { label: 'ADVERTISING', value: 'Yes — between runs' },
      { label: 'ACCOUNT REQUIRED', value: 'No' },
      // Not "No": the run itself is local, but an ad needs the network. Saying
      // otherwise here would contradict the privacy policy, and a reviewer
      // reads both.
      { label: 'CONNECTION REQUIRED', value: 'Only to serve ads' },
    ],
  },
  {
    slug: 'midnight-prowler',
    ordinal: '03',
    name: 'Midnight Prowler',
    tagline:
      'Every frame is a page of a printed comic, and the harder you drive, the worse the printing gets.',
    // At the site root rather than under /games, because this is the address
    // given to App Store Connect and a store listing's URLs are the ones
    // people copy, paste and read aloud. /games/midnight-prowler redirects
    // here (see next.config.ts) so the four weeks it was live are not lost.
    href: '/midnight-prowler',
    status: 'coming-soon',
    // Not "COMING SOON" like the other two. This game's pages are the ones an
    // App Store reviewer opens, and a badge that reads like a placeholder on
    // the page a submission points at invites the question of whether the page
    // is finished. "IN TESTFLIGHT" says the same thing about the release and
    // matches the store card below.
    statusLabel: 'IN TESTFLIGHT',
    genre: 'Arcade racing',
    platforms: 'iPhone · iPad · Mac',
    // Deliberately not "4+ / Everyone". The questionnaire has not been
    // answered yet, and the content rating is a separate question from the
    // policy's "not directed at under-13s", which is about who the game is
    // aimed at rather than what is in it. Guessing one here would put a
    // number on the public page that the store form might contradict.
    rating: 'Not yet rated',
    description:
      'Racing games kept growing a garage — liveries, tuning trees, a currency to buy them with. Midnight Prowler keeps the part you came for: empty night streets, a car that slides, and a cruiser closing in, drawn like a page torn out of a comic.',
    accent: '#FFA94D',
    // Apple platforms only. Everything published for this game — the page,
    // the policy, the support answers, this node's structured data — is read
    // by an App Store reviewer, and Apple rejects a listing whose marketing
    // names a competing platform. Nothing here claims an Android build.
    operatingSystems: ['iOS', 'iPadOS', 'macOS'],
    // Local-network races, but multiplayer all the same, and a crawler has no
    // vocabulary for the difference.
    playModes: ['SinglePlayer', 'MultiPlayer'],
    policyDate: '4 December 2026',
    stores: [
      {
        id: 'app-store',
        store: 'App Store',
        label: 'Download on the App Store',
        // In TestFlight. href: 'https://apps.apple.com/app/id<app store id>',
        statusLabel: 'TestFlight',
      },
    ],
    facts: [
      { label: 'GENRE', value: 'Arcade racing' },
      { label: 'PLATFORMS', value: 'iPhone · iPad · Mac' },
      { label: 'AGE RATING', value: 'Not yet rated' },
      { label: 'IN-APP PURCHASES', value: 'None' },
      { label: 'ADVERTISING', value: 'None' },
      { label: 'ACCOUNT REQUIRED', value: 'No' },
      // The whole point of this game's policy, so it goes in the table rather
      // than only in the prose.
      { label: 'DATA COLLECTED', value: 'None' },
      { label: 'MULTIPLAYER', value: 'Local Wi-Fi only' },
    ],
  },
]

export function gameBySlug(slug: GameSlug): GameSummary {
  const game = games.find((candidate) => candidate.slug === slug)
  if (!game) throw new Error(`Unknown game slug: ${slug}`)
  return game
}

/** Midnight Prowler's application id. */
export const MIDNIGHT_PROWLER_BUNDLE_ID = 'com.astradite.midnightprowler'

/** Apple's App Store id, exposed for the submission checklist and App Store links. */
export const KICK_OFF_2_APP_STORE_ID = KICK_OFF_2_APP_STORE

/**
 * Support address published to both stores. Deliberately the company address
 * already in use rather than a games-only alias: a support URL or email that
 * does not actually receive mail is a rejection, and this one is live.
 */
export const SUPPORT_EMAIL = CONTACT_EMAIL
export const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}`

/**
 * Both stores show a "last updated" date on a policy and reviewers compare it
 * against the submission. One constant so the documents never disagree.
 */
export const POLICY_EFFECTIVE_DATE = '1 November 2026'

/** The three documents every game publishes, at fixed paths off its route. */
export const GAME_DOCUMENTS = ['privacy', 'terms', 'support'] as const
