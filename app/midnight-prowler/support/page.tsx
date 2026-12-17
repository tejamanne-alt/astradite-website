import type { Metadata } from 'next'
import Link from 'next/link'

import LegalPage, { type LegalPageData } from '@/components/LegalPage'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '@/lib/games'
import { legalMetadata } from '@/lib/seo'

/** Kept under ~160 characters so a search result does not truncate it. */
const DESCRIPTION =
  'How to reach a person about Midnight Prowler, and the questions people ask most: accounts, offline play, local Wi-Fi rooms, photos and game controllers.'

export const metadata: Metadata = legalMetadata({
  title: 'Support',
  description: DESCRIPTION,
  path: '/midnight-prowler/support',
  subject: 'Midnight Prowler',
})

/**
 * Supplied copy, reproduced word for word: the opening line, the four
 * questions and their answers, and the link to the policy. The liberties are
 * typographic (curly apostrophes) and structural — the questions become a
 * definition list and the two addresses become links. Do not reword or add
 * answers; this is the Support URL on the App Store submission and a reviewer
 * reads it against the build.
 */
const data: LegalPageData = {
  slug: 'midnight-prowler',
  title: 'Support',
  // The plain-text twin of `ledeNode` below, for the structured data.
  lede: `Need help with Midnight Prowler? Email us at ${SUPPORT_EMAIL} and we’ll get back to you.`,
  ledeNode: (
    <>
      Need help with Midnight Prowler? Email us at{' '}
      <a href={SUPPORT_MAILTO} className="mono">
        {SUPPORT_EMAIL}
      </a>{' '}
      and we’ll get back to you.
    </>
  ),
  sections: [
    {
      id: 'questions-people-ask',
      heading: 'Questions people ask',
      blocks: [
        {
          kind: 'terms',
          items: [
            {
              term: 'Do I need an account or the internet?',
              body: 'No. There’s no account and no sign-in, and the game plays offline. It has no ads and no in-app purchases.',
            },
            {
              term: 'How do I play with friends?',
              body: 'Two to four players, each on their own device, with no internet needed. Pick LOCAL PLAY on the main menu, then BLUETOOTH for phones and tablets near each other, or WI-FI for devices on the same Wi-Fi (a Mac has WI-FI only). One player picks HOST A ROOM, then CHOOSE A RACE. The others open the same entry, pick JOIN with the host’s name, then READY, and the host picks START. Allow Bluetooth or Local Network access when your device asks.',
            },
            {
              term: 'Why can’t I see my friend’s room?',
              body: 'Check that you both opened the same entry, BLUETOOTH or WI-FI, and that you both have the same version of the game. For BLUETOOTH, turn Bluetooth on and stay close together. For WI-FI, join the same network. Then check in your device’s settings that Midnight Prowler is allowed to use Bluetooth or the Local Network.',
            },
            {
              term: 'Where are my photos?',
              body: 'Photo mode saves them in the game’s own folder: on an iPhone or iPad, open the Files app; on a Mac, look in Pictures.',
            },
            {
              term: 'Can I use a game controller?',
              body: 'Yes, and touch controls you can move and resize, an on-screen wheel, or tilt steering.',
            },
          ],
        },
      ],
    },
    {
      id: 'privacy-policy',
      heading: 'Privacy policy',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              <Link href="/midnight-prowler/privacy">
                https://www.astradite.com/midnight-prowler/privacy
              </Link>
            </>
          ),
        },
      ],
    },
  ],
}

export default function MidnightProwlerSupportRoute() {
  return <LegalPage data={data} />
}
