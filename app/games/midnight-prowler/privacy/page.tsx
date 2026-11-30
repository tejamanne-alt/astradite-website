import type { Metadata } from 'next'
import Link from 'next/link'

import LegalPage, { type LegalPageData } from '@/components/LegalPage'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '@/lib/games'
import { legalMetadata } from '@/lib/seo'

const DESCRIPTION =
  'Midnight Prowler collects nothing. No accounts, no ads, no analytics, no crash reporting. Everything it saves stays on your device, and multiplayer never leaves your Wi-Fi.'

export const metadata: Metadata = legalMetadata({
  title: 'Privacy Policy',
  description: DESCRIPTION,
  path: '/games/midnight-prowler/privacy',
  subject: 'Midnight Prowler',
})

const Email = () => (
  <a href={SUPPORT_MAILTO} className="mono">
    {SUPPORT_EMAIL}
  </a>
)

const data: LegalPageData = {
  slug: 'midnight-prowler',
  title: 'Privacy Policy',
  lede:
    'Midnight Prowler does not collect anything. There is no account, no advertising, no analytics and no crash reporting, and the game never sends anything to us. What it saves, it saves on your device.',
  sections: [
    {
      id: 'summary',
      heading: 'The short version',
      blocks: [
        {
          kind: 'callout',
          body: (
            <>
              Nothing you do in Midnight Prowler reaches Astradite. There is no server to reach.
              Your career, your settings, your scrapbook and your driver name are written to
              your own device and stay there. The only thing the game ever sends anywhere is
              what one device tells another during a race on your own Wi-Fi, described in
              section&nbsp;4.
            </>
          ),
        },
        {
          kind: 'p',
          body: (
            <>
              This policy covers the Midnight Prowler game for iPhone, iPad, Mac and Android,
              published by Astradite Private Limited (&ldquo;Astradite&rdquo;,
              &ldquo;we&rdquo;, &ldquo;us&rdquo;). It does not cover the App Store or Google
              Play themselves, which are operated by Apple and Google under their own privacy
              policies.
            </>
          ),
        },
      ],
    },
    {
      id: 'collect-nothing',
      heading: 'What we collect',
      blocks: [
        {
          kind: 'p',
          body: 'Nothing. That is the whole answer, and the rest of this section is only the detail behind it.',
        },
        {
          kind: 'list',
          items: [
            'There is no account, no sign-in and no profile. Nothing in the game asks who you are.',
            'There is no advertising, and no advertising SDK. The game does not read the Identifier for Advertisers (IDFA) or the Google Advertising ID, never shows an App Tracking Transparency prompt, and does not track you across other apps or websites.',
            'There are no in-app purchases and no payments, so no payment details ever pass through it.',
            'There is no analytics service and no crash-reporting service. Unity’s own hardware and usage statistics are switched off in every build we ship.',
            'The game does not use location, the camera, the microphone, your contacts or your photo library, and never asks for permission to.',
            'Nothing is sent to Astradite, or to anyone working for us, at any time.',
          ],
        },
        {
          kind: 'p',
          body: 'We cannot tell you how many people finished a career, which district is hardest or whether anyone uses photo mode, because the game does not tell us. That is a deliberate trade and we are content with it.',
        },
      ],
    },
    {
      id: 'on-device',
      heading: 'What stays on your device',
      blocks: [
        {
          kind: 'p',
          body: 'The game saves several things so that it still knows you next time you open it. All of it is written to your own device and none of it is uploaded:',
        },
        {
          kind: 'terms',
          items: [
            {
              term: 'Your career, settings and driver name',
              body: 'Progress, unlocks, control and audio preferences, and the driver name you chose, held in the game’s own storage.',
            },
            {
              term: 'Your scrapbook',
              body: 'The pictures photo mode takes, saved into the game’s own folder on the device along with the runs they belong to.',
            },
            {
              term: 'The dev recorder',
              body: 'A diagnostic tool that is off unless you turn it on yourself in Settings. While it is on, it writes pictures and the buttons you pressed to a folder on your device. Nothing it records is sent anywhere — if you want us to see a recording, you have to send it to us yourself.',
            },
          ],
        },
        {
          kind: 'p',
          body: 'On iPhone, iPad and Android, deleting the game removes all of it. On a Mac, moving the app to the Trash may leave its saved files behind in your user Library, as it does for most Mac apps; delete the game’s folder there as well if you want it gone.',
        },
      ],
    },
    {
      id: 'multiplayer',
      heading: 'Playing with friends on the same Wi-Fi',
      blocks: [
        {
          kind: 'p',
          body: 'Midnight Prowler’s multiplayer works only between devices on the same local network. There is no online matchmaking, no lobby service and no server of ours in the middle — the devices talk to each other directly.',
        },
        {
          kind: 'p',
          body: 'While you are in a room, your device sends the other players’ devices:',
        },
        {
          kind: 'list',
          items: [
            'Your driver name.',
            'Your car and how it is built.',
            'Where your car is, continuously, so the race can be drawn on their screens.',
            'The version of the game you are running, so mismatched versions can refuse to play together.',
          ],
        },
        {
          kind: 'p',
          body: 'If your device is hosting the room, it also answers other devices on the same network that are looking for rooms to join, telling them your driver name, what kind of device you are on, and the game’s version.',
        },
        {
          kind: 'callout',
          body: (
            <>
              All of this travels directly between the devices on your network. None of it goes
              over the internet, none of it reaches Astradite, and none of it is kept once the
              room closes. Your driver name is the one piece of it you choose yourself &mdash;
              so pick one you are happy for everyone else on that network to see.
            </>
          ),
        },
      ],
    },
    {
      id: 'permissions',
      heading: 'Permissions, and why',
      blocks: [
        {
          kind: 'terms',
          items: [
            {
              term: 'Local Network — iPhone, iPad and Mac',
              body: 'Apple asks you to allow this the first time the game looks for or hosts a room, because finding other devices on your Wi-Fi requires it. Declining costs you only local multiplayer; everything else plays normally. You can change your mind later in Settings → Privacy & Security → Local Network.',
            },
            {
              term: 'Internet and network state — Android',
              body: 'Held for the same local rooms. Android requires the internet permission for any network socket, including one that only ever talks to a device in the same building, and the network-state permission to tell whether Wi-Fi is available at all. The game makes no connections beyond your local network.',
            },
            {
              term: 'Vibration — Android',
              body: 'For the controller rumble on impacts and handbrake turns. It reads nothing.',
            },
          ],
        },
        {
          kind: 'p',
          body: 'The game holds no other permissions on either platform. There is no location, camera, microphone, contacts or photo-library access to grant or revoke, because the game never asks for any of them.',
        },
      ],
    },
    {
      id: 'third-parties',
      heading: 'Who else is involved',
      blocks: [
        {
          kind: 'p',
          body: 'Apple and Google, and only in their capacity as the stores you downloaded the game from. They handle the download itself and give us aggregate, anonymous statistics — install counts by country, star ratings. We never see who any individual installer is, and that information comes from the store rather than from the game. Their handling of your data is governed by their own privacy policies.',
        },
        {
          kind: 'p',
          body: 'There are no advertising networks, no analytics providers, no crash-reporting services, no attribution or install-tracking SDKs, no social-media SDKs and no data brokers in Midnight Prowler. There is no one else we could name, because there is no one else.',
        },
        {
          kind: 'p',
          body: 'We may disclose information if we are legally required to — a valid court order or a binding request from a public authority. In practice there is nothing to disclose: we hold no data about you at all.',
        },
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      blocks: [
        {
          kind: 'p',
          body: 'Midnight Prowler is a general-audience game and is not directed at children under 13. We do not knowingly collect personal information from children — and we do not collect it from anyone else either, which is the more useful fact. The game has no account, no chat, no user-generated content shared with anyone, no profile and no advertising.',
        },
        {
          kind: 'p',
          body: (
            <>
              If you are a parent or guardian with a question about what the game does, write to{' '}
              <Email /> and we will answer it plainly. There is nothing for us to delete, because
              there is nothing for us to hold.
            </>
          ),
        },
      ],
    },
    {
      id: 'rights',
      heading: 'Your rights',
      blocks: [
        {
          kind: 'p',
          body: 'Data-protection law — including the EU and UK GDPR, India’s Digital Personal Data Protection Act 2023, and the California Consumer Privacy Act — gives you rights of access, correction, deletion, restriction, objection and portability over personal data held about you, and the right not to be discriminated against for exercising them.',
        },
        {
          kind: 'p',
          body: 'Those rights are satisfied here by there being nothing to exercise them against. We hold no personal data about you, so there is nothing to produce in response to an access request, nothing to correct and nothing to delete. Everything the game saves is already in your hands: deleting the game deletes it.',
        },
        {
          kind: 'p',
          body: (
            <>
              We do not sell or share personal information, for money or otherwise. If you want
              any of this confirmed in writing, ask at <Email /> and we will confirm it. You
              also have the right to lodge a complaint with your local supervisory authority.
            </>
          ),
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: [
        {
          kind: 'p',
          body: 'Midnight Prowler collects nothing today. If that ever changes — if a future version adds analytics, crash reporting, advertising, accounts or online play — this page will say so, and the date at the top will change, before the version that does it is released. You will be able to read what changed before you choose to update.',
        },
        {
          kind: 'p',
          body: 'This page is the authoritative version, and it is the URL given to both stores. Older versions are superseded entirely.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Questions about this policy, or about anything else to do with Midnight Prowler,
              go to <Email />. We read everything that arrives there.
            </>
          ),
        },
        {
          kind: 'callout',
          body: (
            <>
              Astradite Private Limited
              <br />
              1/22, Mamidalapadu
              <br />
              Kurnool &mdash; 518004
              <br />
              Andhra Pradesh, India
              <br />
              <Email />
            </>
          ),
        },
        {
          kind: 'p',
          body: (
            <>
              See also the <Link href="/games/midnight-prowler/terms">Terms of Use</Link> and
              the <Link href="/games/midnight-prowler/support">support page</Link>.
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
