import type { Metadata } from 'next'

import GamePage, { type GamePageData } from '@/components/GamePage'
import MidnightProwlerMockup from '@/components/mockups/MidnightProwlerMockup'
import { CameraIcon, CarIcon, SirenIcon, WifiLocalIcon } from '@/components/icons'
import { gameMetadata } from '@/lib/seo'

/** Kept under ~160 characters so a search result does not truncate it. */
const SEO_DESCRIPTION =
  'Midnight Prowler is a comic-print arcade street racer for iPhone, iPad, Mac and Android: night streets, a car that slides, and the police on your tail.'

export const metadata: Metadata = gameMetadata('midnight-prowler', SEO_DESCRIPTION)

const data: GamePageData = {
  slug: 'midnight-prowler',
  kicker: 'GAME 03',
  seoDescription: SEO_DESCRIPTION,
  mockup: <MidnightProwlerMockup />,
  why: {
    eyebrow: 'Why another racer',
    title: 'The garage ate the road.',
    paragraphs: [
      'Somewhere between one racing game and the next, the driving stopped being the thing. The garage arrived — liveries, decals, tuning trees, three currencies to buy them with and a timer on the best one. You spend an evening in menus and ten minutes on tarmac.',
      'Midnight Prowler has no garage. It has a city after midnight, a car that steps out under your thumb, and a cruiser that will not let it go. The whole game is the chase, drawn in halftone and heavy ink like a page torn out of something you read under the covers.',
    ],
  },
  features: {
    eyebrow: 'What’s in it',
    title: 'Four things, done properly.',
    cards: [
      {
        icon: <CarIcon />,
        title: 'A car that actually slides',
        body: 'Weight, momentum and a handbrake that means it. Corners are taken by committing early and holding your nerve, not by holding a button until the line turns green.',
      },
      {
        icon: <SirenIcon />,
        title: 'The police are the clock',
        body: 'No lap timer counting down in a corner of the screen. The pressure is the pair of headlights in your mirror, and it gets worse the longer you are good at this.',
      },
      {
        icon: <WifiLocalIcon />,
        title: 'Races on one Wi-Fi',
        body: 'Open a room and the phones in the same room find it. No account, no matchmaking queue, no server between you — the devices talk to each other and nothing leaves the network.',
      },
      {
        icon: <CameraIcon />,
        title: 'A scrapbook, not a leaderboard',
        body: 'Photo mode stops the chase mid-drift so you can frame it, and the good ones go in a scrapbook on your device. The reward for a great run is the picture of it.',
      },
    ],
  },
  play: {
    eyebrow: 'How it plays',
    title: 'Roll out to vanish.',
    steps: [
      {
        label: 'STEP 01',
        title: 'Roll out',
        body: 'A district, a time on the clock, and an empty street. One tap and you are moving.',
      },
      {
        label: 'STEP 02',
        title: 'Draw heat',
        body: 'Drive like you mean it and they find you. Everything that scores also brings them closer.',
      },
      {
        label: 'STEP 03',
        title: 'Break the line',
        body: 'An alley, a handbrake, a cut across two lanes. The city is full of ways through if you read it early.',
      },
      {
        label: 'STEP 04',
        title: 'Vanish',
        body: 'Lose them and the night banks. Then pin the best frame of it to the scrapbook and go again.',
      },
    ],
  },
  stores: {
    eyebrow: 'Where to get it',
    title: 'In testing, not yet on the shelves.',
    lede: 'Midnight Prowler is in TestFlight on Apple platforms and internal testing on Google Play. Nothing links out yet, because a store badge that goes nowhere helps no one — the links land here the day each listing is live.',
  },
  closing: {
    title: 'Found a bug? Tell us.',
    note: 'One address, read by the people who built it. Device, OS version and what you were doing gets you a useful answer fastest.',
  },
}

export default function MidnightProwlerRoute() {
  return <GamePage data={data} />
}
