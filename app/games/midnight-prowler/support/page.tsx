import type { Metadata } from 'next'
import Link from 'next/link'

import LegalPage, { type LegalPageData } from '@/components/LegalPage'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '@/lib/games'
import { legalMetadata } from '@/lib/seo'

const DESCRIPTION =
  'Support for Midnight Prowler: how to reach a person, what to send so we can help, local multiplayer troubleshooting, and answers to the things that go wrong most often.'

export const metadata: Metadata = legalMetadata({
  title: 'Support',
  description: DESCRIPTION,
  path: '/games/midnight-prowler/support',
  subject: 'Midnight Prowler',
})

const Email = () => (
  <a href={SUPPORT_MAILTO} className="mono">
    {SUPPORT_EMAIL}
  </a>
)

const data: LegalPageData = {
  slug: 'midnight-prowler',
  title: 'Support',
  lede:
    'One address, read by the people who built the game. No ticket number, no bot, no account to log into first.',
  sections: [
    {
      id: 'contact',
      heading: 'Getting help',
      blocks: [
        {
          kind: 'callout',
          body: (
            <>
              Email <Email />. We answer within two working days, usually sooner. We are in
              India (IST, UTC+5:30), so a message sent late in a European or American evening is
              typically answered overnight.
            </>
          ),
        },
        {
          kind: 'p',
          body: 'There is no support account, no login and no help desk to register with. You can write from any address.',
        },
        {
          kind: 'p',
          body: 'Midnight Prowler is currently in TestFlight on Apple platforms and internal testing on Google Play. If you are a tester, say which build you are on — the number is at the bottom of the Settings screen — because pre-release builds change quickly and the answer often depends on which one you have.',
        },
      ],
    },
    {
      id: 'what-to-send',
      heading: 'What to put in the message',
      blocks: [
        {
          kind: 'p',
          body: 'A bug report that contains these four things usually gets a real answer on the first reply rather than a round of questions:',
        },
        {
          kind: 'list',
          items: [
            'Your device and OS version — "iPhone 15, iOS 26.1", "iPad Air M2", "MacBook Air M3, macOS 26", or "Pixel 8, Android 16".',
            'The version of Midnight Prowler, shown at the bottom of the Settings screen.',
            'What you were doing when it went wrong, in as much or as little detail as you have.',
            'What you expected to happen instead. This is the one people leave out, and it is often the most useful.',
          ],
        },
        {
          kind: 'p',
          body: 'The game sends us no crash reports and no diagnostics of any kind, by design — so unlike most games, what you tell us is genuinely all we have. A screen recording is worth a great deal for anything to do with handling, collision or the chase AI.',
        },
      ],
    },
    {
      id: 'recorder',
      heading: 'The dev recorder',
      blocks: [
        {
          kind: 'p',
          body: 'For a bug we cannot reproduce from a description, we may ask you to turn on the dev recorder in Settings. While it is on, it writes pictures and the buttons you pressed to a folder on your device, which makes a handling or timing problem much easier to find.',
        },
        {
          kind: 'p',
          body: 'It is off unless you turn it on, and it sends us nothing on its own. If a recording would help, you send us the folder yourself — and you can look at what is in it first. Turning the recorder back off stops it immediately, and the folder is yours to delete whenever you like.',
        },
      ],
    },
    {
      id: 'multiplayer',
      heading: 'Racing with people in the room',
      blocks: [
        {
          kind: 'p',
          body: 'Multiplayer works between devices on the same Wi-Fi network and nowhere else. There is no online play, so if the other person is not in the building, there is nothing to troubleshoot — it is not a feature yet.',
        },
        {
          kind: 'terms',
          items: [
            {
              term: 'My device cannot find anyone’s room',
              body: 'Check that every device is on the same Wi-Fi network, not one of them on mobile data or a guest network. On iPhone, iPad and Mac, check that you allowed Local Network access — Settings → Privacy & Security → Local Network — because declining it stops the game finding rooms while leaving everything else working.',
            },
            {
              term: 'We are on the same Wi-Fi and it still does not work',
              body: 'Some networks isolate clients from each other, which is common on guest, café, hotel, student and corporate Wi-Fi, and that blocks device-to-device traffic entirely. A home network or a phone hotspot that everyone joins will work where those do not.',
            },
            {
              term: 'One player cannot join the others',
              body: 'Check that everyone is on the same version of the game. Builds refuse to race against mismatched versions on purpose, since a physics change mid-race would desync everyone. During testing this happens whenever one person has updated and another has not.',
            },
            {
              term: 'Can I race someone in another city?',
              body: 'Not today. The game has no servers and no online matchmaking, which is also why it collects nothing about you. If online play is ever added, the privacy policy will be updated before the version that adds it ships.',
            },
          ],
        },
      ],
    },
    {
      id: 'common',
      heading: 'Things that go wrong most often',
      blocks: [
        {
          kind: 'terms',
          items: [
            {
              term: 'The game will not open, or closes straight after the splash screen',
              body: 'Force-quit it and reopen, then restart the device if that does not help. If it persists, delete and reinstall — but read the next item first, because your career is stored on the device. Tell us the device and OS version either way; we receive no crash reports, so a launch crash is invisible to us until someone writes in.',
            },
            {
              term: 'I lost my career or my scrapbook',
              body: 'Both live on your device, not on a server, so deleting the game deletes them. If your device backs up to iCloud or Google’s backup service, restoring that backup normally brings them back. We cannot restore anything remotely, because we never had a copy — that is the same design decision that means we hold no data about you at all.',
            },
            {
              term: 'The car feels wrong, or will not hold a slide',
              body: 'Check the handling and assist settings, which changed between some test builds. If it is genuinely the game, a recording plus your device model helps enormously, since handling is frame-rate sensitive and we need the hardware to reproduce it.',
            },
            {
              term: 'Photo mode pictures are not in my camera roll',
              body: 'They are not meant to be. The game never asks for photo-library access, so it saves into its own folder on the device and shows them in the in-game scrapbook instead. That is also why deleting the game removes them.',
            },
            {
              term: 'It stutters, or the fans spin up on my Mac',
              body: 'Check the graphics settings and whether a low-power mode is capping the frame rate, which all three platforms do silently. If it stutters at a particular point in a chase rather than throughout, tell us where — that is the useful detail.',
            },
            {
              term: 'My device is not supported',
              body: 'The game needs a reasonably current OS. If the store says your device is not compatible, that is the store applying the minimum version we build against. Tell us the device; if there are enough of them we will look at lowering the floor.',
            },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      heading: 'Privacy and your data',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Midnight Prowler collects nothing. No account, no ads, no analytics, no crash
              reporting, and nothing is ever sent to us. The{' '}
              <Link href="/games/midnight-prowler/privacy">Privacy Policy</Link> sets out what
              the game saves on your device, and exactly what one device tells another during a
              local race.
            </>
          ),
        },
        {
          kind: 'p',
          body: 'There is no deletion request to make and no account to close. Deleting the game removes your career, settings, scrapbook and any dev-recorder folder from a phone or tablet; on a Mac, also remove the game’s folder from your user Library, since moving an app to the Trash leaves that behind.',
        },
      ],
    },
    {
      id: 'feedback',
      heading: 'Feature requests and feedback',
      blocks: [
        {
          kind: 'p',
          body: 'The same address takes feature requests, and they are read by the people who decide what gets built. We cannot promise to act on any particular one, and we do not run a public roadmap, but a specific request with a reason behind it carries real weight with a team this size — and during testing it carries more.',
        },
        {
          kind: 'p',
          body: 'If you are reporting something that affects other players — a crash, an exploit, a way to break a local race — please tell us before posting it publicly, so a fix can go out alongside the news.',
        },
      ],
    },
    {
      id: 'security',
      heading: 'Reporting a security issue',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Send security reports to <Email /> with &ldquo;security&rdquo; in the subject line.
              We are particularly interested in anything involving the local-network protocol,
              since that is the only code path where one device accepts data from another. We
              will acknowledge within two working days and keep you informed while we work on
              it. Please give us a reasonable window to ship a fix before disclosing publicly.
              We have no bug-bounty programme, but we will credit you if you want to be
              credited.
            </>
          ),
        },
      ],
    },
    {
      id: 'about',
      heading: 'Who you are writing to',
      blocks: [
        {
          kind: 'p',
          body: (
            <>
              Midnight Prowler is made by Astradite Private Limited, a software product studio
              in Kurnool, Andhra Pradesh. The same team builds{' '}
              <Link href="/games/kick-off-2">Kick Off 2</Link>,{' '}
              <Link href="/games/slime-rush">Slime Rush</Link>,{' '}
              <Link href="/products/dineontap">DineOnTap</Link>,{' '}
              <Link href="/products/wellness-axis">Wellness Axis</Link> and{' '}
              <Link href="/products/medico-nexus">Medico Nexus</Link>.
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
      ],
    },
  ],
}

export default function MidnightProwlerSupportRoute() {
  return <LegalPage data={data} />
}
