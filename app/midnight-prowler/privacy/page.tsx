import type { Metadata } from 'next'

import LegalPage, { type LegalPageData } from '@/components/LegalPage'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '@/lib/games'
import { legalMetadata } from '@/lib/seo'

/** Kept under ~160 characters so a search result does not truncate it. */
const DESCRIPTION =
  'Midnight Prowler collects nothing: no accounts, no ads, no purchases, no analytics. What stays on your device, and what local multiplayer sends between devices.'

export const metadata: Metadata = legalMetadata({
  title: 'Privacy Policy',
  description: DESCRIPTION,
  path: '/midnight-prowler/privacy',
  subject: 'Midnight Prowler',
})

const Email = () => (
  <a href={SUPPORT_MAILTO} className="mono">
    {SUPPORT_EMAIL}
  </a>
)

/**
 * The policy text is supplied copy and is reproduced word for word. The only
 * liberties taken are typographic — curly apostrophes, so the page does not
 * read as pasted in next to the rest of the site — and structural: the
 * headings become the section list in the sidebar, the three bullets become a
 * definition list, and the contact address becomes a mailto link. Do not
 * reword, condense or "improve" any of it; the same sentences are what the
 * App Store submission points at, and a reviewer compares the two.
 *
 * The date is not set here. It comes from `policyDate` on the game in
 * `lib/games.ts`, so the policy and the submission cannot drift apart.
 */
const data: LegalPageData = {
  slug: 'midnight-prowler',
  title: 'Privacy Policy',
  lede:
    'Midnight Prowler is a game made by Astradite. This page says what the game does with information about you. In short: we don’t collect any.',
  sections: [
    {
      id: 'what-we-collect',
      heading: 'What we collect',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Nothing. The game has no accounts, no ads, no purchases and no analytics, and it
              never sends anything to us or to anyone working for us. It doesn’t use your
              location, camera, microphone, contacts or photo library, and it doesn’t track you
              across other apps or websites.
            </>
          ),
        },
      ],
    },
    {
      id: 'what-stays-on-your-device',
      heading: 'What stays on your device',
      blocks: [
        {
          kind: 'terms',
          items: [
            {
              term: 'Your game',
              body: 'your career, settings, scrapbook and the driver name you choose are saved in the game’s own storage on your device.',
            },
            {
              term: 'Your photos',
              body: 'pictures you take in photo mode are saved in the game’s own folder on your device (or in Pictures on a computer).',
            },
            {
              term: 'The dev recorder',
              body: 'if you turn it on in Settings, it saves pictures and button presses to a folder on your device so you can send them to us yourself if something goes wrong. It’s off unless you turn it on, and nothing is sent unless you send it.',
            },
          ],
        },
        { kind: 'p', body: 'Deleting the game deletes all of this from a phone or tablet.' },
      ],
    },
    {
      id: 'playing-with-friends',
      heading: 'Playing with friends',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Multiplayer works only between devices on the same Wi-Fi network. When you host or
              join a room, your device sends the other players’ devices your driver name, your car
              and how it’s built, where your car is, and the game’s version, so they can see you
              drive. A room’s host also answers other devices on the same network that are looking
              for rooms, with its driver name, its kind of device and the game’s version. This goes
              straight between the devices on your network. It doesn’t go through the internet or
              to us, and nothing is kept once the room closes. On an iPhone, iPad or Mac the game
              asks for Local Network access for this, and you can turn it off in your device’s
              settings.
            </>
          ),
        },
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      blocks: [
        {
          kind: 'p',
          body: 'The game isn’t made for children under 13, and it collects nothing from anyone.',
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes',
      blocks: [
        {
          kind: 'p',
          body: 'If the game ever starts collecting information, this page will say so first, with the date it changed.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Astradite, <Email />
            </>
          ),
        },
      ],
    },
  ],
}

export default function MidnightProwlerPrivacyRoute() {
  return <LegalPage data={data} />
}
