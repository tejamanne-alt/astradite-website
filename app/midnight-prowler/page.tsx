import type { Metadata } from 'next'

import GamePage, { type GamePageData } from '@/components/GamePage'
import { gameMetadata } from '@/lib/seo'

/**
 * Kept under ~160 characters so a search result does not truncate it, and
 * drawn only from the supplied copy below rather than written fresh.
 */
const SEO_DESCRIPTION =
  'Pressworks is an island city that runs on paper. You’re its best driver, and you can’t read a word of it. Outrun the Censors and drive the island by heart.'

export const metadata: Metadata = gameMetadata('midnight-prowler', SEO_DESCRIPTION)

/**
 * Supplied copy, reproduced word for word. The headings are given in capitals
 * and stay that way; the only liberties are typographic (curly apostrophes).
 *
 * There is no `why`, `features`, `play` or `mockup` here on purpose. Those
 * described an earlier, different game — a chase with no garage — and were
 * removed rather than rewritten. The opening paragraph lives on the game's
 * record in `lib/games.ts`, because the hub page prints it too.
 */
const data: GamePageData = {
  slug: 'midnight-prowler',
  kicker: 'GAME 03',
  seoDescription: SEO_DESCRIPTION,
  highlights: [
    {
      title: 'A WHOLE ISLAND TO DRIVE',
      body: 'Downtown towers and palm boulevards, the docks, a quarry, a mountain pass under snow, a dead-flat salt lake, red badlands and forest rally stages, all joined by a ring highway. Every road can be driven, and so can most of the land between them.',
    },
    {
      title: 'A STORY IN SEVEN CHAPTERS',
      body: 'A courier’s first job goes wrong, and four years later he comes back to a city that has changed. Told in voiced cutscenes and comic panels between the jobs.',
    },
    {
      title: 'DRIVE LIKE YOU STOLE THE PAGE',
      body: 'Arcade handling that’s easy to throw sideways. Drift, scrape past traffic and drive on the wrong side to fill your nitrous, then spend it.',
    },
    {
      title: 'TAKEDOWNS',
      body: 'Slam, shunt and T-bone rivals off the road, each one stamped with a comic word. The best crashes are printed as comic pages for your scrapbook.',
    },
    {
      title: 'THE CENSORS',
      body: 'Pick up heat and the law comes for you, with roadblocks, spike strips and a helicopter overhead. Lose them before they smudge your ink.',
    },
    {
      title: '27 CARS TO BUILD',
      body: 'From a four-door with one big wing to the Foil cars you can only win. Upgrade the engine, nitrous, grip, armour and ram, and make each one yours with paint, rims, body kits and liveries.',
    },
    {
      title: 'DAY, NIGHT AND WEATHER',
      body: 'A full day passes as you drive. Each district has its own weather: rain, snow, fog, dust storms and clear nights.',
    },
    {
      title: 'PHOTO MODE',
      body: 'Stop the world, go round your car, and print the moment with filters and comic-cover frames.',
    },
    {
      title: 'PLAY WITH FRIENDS',
      body: 'Up to four players, with phones nearby over Bluetooth or on the same Wi-Fi. The host picks from sprints, circuits, Road Rage, Keep Away and a demolition derby. No account and no internet needed.',
    },
    {
      title: 'YOUR WAY TO PLAY',
      body: 'Touch buttons you can move and resize, an on-screen wheel, tilt steering, or a game controller.',
    },
  ],
  outro:
    'No ads. No in-app purchases. Ink, the only money, is earned by driving. Plays offline.',
  stores: {
    eyebrow: 'Where to get it',
    title: 'In testing, not yet on the shelves.',
    lede: 'Midnight Prowler is in TestFlight while the App Store listing is prepared. Nothing links out yet, because a store badge that goes nowhere helps no one — the link lands here the day the listing is live.',
  },
  closing: {
    title: 'Found a bug? Tell us.',
    note: 'One address, read by the people who built it. Device, OS version and what you were doing gets you a useful answer fastest.',
  },
}

export default function MidnightProwlerRoute() {
  return <GamePage data={data} />
}
