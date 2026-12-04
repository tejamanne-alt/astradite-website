# Midnight Prowler — store submission reference

Everything App Store Connect and the Play Console ask for, in one place. The
URLs below are live on this site; the copy is a draft to paste in and edit, not
a finished decision.

> **The published pages are Apple-only as of 4 December 2026.** The privacy
> policy and support page carry supplied copy word for word, and nothing on
> `/midnight-prowler`, its policy, its support page or its terms names Android,
> Google Play or any other platform — Apple rejects a listing whose marketing
> points at a competing store. The Play Console section below is kept for
> whenever an Android build happens, but it cannot reuse these URLs as they
> stand: it needs its own policy page, or these pages have to go back to
> covering both. The old `/games/midnight-prowler/*` addresses 308-redirect
> here (see `next.config.ts`).

> **This is the strictest of the three games.** Midnight Prowler collects
> nothing at all — no analytics, no crash reporting, no advertising, no
> accounts — and Unity's own hardware statistics are off in every build. Its
> App Privacy answer is "Data Not Collected" and its Data Safety answer is "No
> data collected". Do **not** copy Kick Off 2's diagnostics answers or Slime
> Rush's advertising answers across; both would be false here, and a data
> declaration that overstates is as much of a problem as one that understates.

## Facts not yet settled

Two fields on this site are deliberately not filled in, because nobody has told
me the answer and guessing would put a number on a public page that the store
form might contradict:

- **Age rating.** The site says "Not yet rated". The content questionnaire has
  not been answered. A police-pursuit game may or may not come out at 4+/Everyone
  once the violence questions are answered honestly, and the privacy policy's
  "not directed at children under 13" is a separate question about audience, not
  content. Fill the questionnaire in, then update `rating` and the `AGE RATING`
  fact in `lib/games.ts`.
- **Price.** No price row appears in the facts table, because the brief did not
  state one. It says there are no in-app purchases, which is a different claim.
  Add a `{ label: 'PRICE', value: … }` fact once decided.

## URLs

| Field | Value |
| --- | --- |
| Marketing URL (App Store) | `https://www.astradite.com/midnight-prowler` |
| Support URL (App Store) | `https://www.astradite.com/midnight-prowler/support` |
| Privacy Policy URL (App Store) | `https://www.astradite.com/midnight-prowler/privacy` |
| EULA / Licence Agreement (App Store) | `https://www.astradite.com/midnight-prowler/terms` |
| Support email | `contact@astradite.com` |
| Application id | `com.astradite.midnightprowler` |

The Play Console's Website and Privacy Policy fields are deliberately not
listed: see the note at the top of this file.

## Build work this policy assumes

The published policy states these as facts, and a reviewer reads the policy and
the binary together:

1. **`NSLocalNetworkUsageDescription`** in `Info.plist`, plus the
   `NSBonjourServices` entries for the service types the game advertises and
   browses. Without them iOS 14+ either never shows the permission prompt or
   kills the discovery, and the policy promises the prompt exists.
2. **No `AD_ID` permission** in the Android manifest. The game reads no
   advertising ID, so `com.google.android.gms.permission.AD_ID` must be absent —
   including anything a dependency merges in. Check the merged manifest, not
   just yours.
3. **Unity hardware statistics off in the shipped build**, as the policy says.
   Confirm it in the built player, not only in the editor setting.
4. **A privacy manifest** (`PrivacyInfo.xcprivacy`) declaring the required-reason
   APIs the game uses and `NSPrivacyTracking` false. Unity ships one for the
   engine; yours needs to cover your own code.

## App Store Connect

**Name** (30) — `Midnight Prowler`

**Subtitle** (30) — `A comic-ink midnight chase`

**Promotional Text** (170) — editable without a new build, so use it for news:

```
Empty night streets, a car that steps out under your thumb, and a cruiser that will not let go. No garage, no currency, no account. Races run on your own Wi-Fi.
```

**Keywords** (100, comma-separated, no spaces) — the name and subtitle are
already indexed, so these avoid "midnight", "prowler", "comic" and "chase":

```
racing,drift,police,pursuit,arcade,street,night,driving,car,handbrake,local,offline,couch
```

**Description** (4000):

```
Somewhere between one racing game and the next, the driving stopped being the
thing. The garage arrived — liveries, decals, tuning trees, three currencies to
buy them with and a timer on the best one. You spend an evening in menus and ten
minutes on tarmac.

Midnight Prowler has no garage.

A CAR THAT ACTUALLY SLIDES
Weight, momentum and a handbrake that means it. Corners are taken by committing
early and holding your nerve, not by holding a button until the line turns
green.

THE POLICE ARE THE CLOCK
No lap timer counting down in the corner of the screen. The pressure is the pair
of headlights in your mirror, and it gets worse the longer you are good at this.

DRAWN, NOT RENDERED
Halftone print and heavy ink, like a page torn out of something you read under
the covers. The city after midnight, in four colours and a lot of black.

RACES ON ONE WI-FI
Open a room and the devices in the same room find it. No account, no
matchmaking queue, no server between you.

A SCRAPBOOK, NOT A LEADERBOARD
Photo mode stops the chase mid-drift so you can frame it, and the good ones go
in a scrapbook on your device. The reward for a great run is the picture of it.

IT COLLECTS NOTHING
No account. No ads. No in-app purchases. No analytics. No crash reporting.
Nothing is ever sent to us — there is no server to send it to. Your career, your
settings and your scrapbook stay on your device, and deleting the game deletes
them.

Midnight Prowler is made by Astradite Private Limited, a software product studio
in Kurnool, India.

Support: https://www.astradite.com/midnight-prowler/support
Privacy: https://www.astradite.com/midnight-prowler/privacy
Terms: https://www.astradite.com/midnight-prowler/terms
```

**Copyright** — `2026 Astradite Private Limited`

**Category** — Primary: Games → Racing. Secondary: Games → Action.

**Platforms** — iPhone, iPad and Mac on one app record. Screenshots are required
per device family you enable, so a Mac build needs its own set; Apple will not
scale iPhone screenshots up to the Mac listing.

**Age rating** — not yet answered; see "Facts not yet settled" above.

**App Privacy** — **Data Not Collected.** There is nothing to declare: no
contact info, no identifiers, no diagnostics, no usage data, no location.

No App Tracking Transparency prompt, because the app does not track. Leave
`NSUserTrackingUsageDescription` out of `Info.plist` entirely — including it
with no tracking is a review question you do not need.

The local-network multiplayer is not "collection" in Apple's sense: the data
goes device to device, we never receive it and never retain it. Section 4 of the
privacy policy describes it in full, which is where a reviewer asking about the
Local Network prompt will find the answer.

**Still outstanding:** screenshots for iPhone, iPad and Mac.

## Google Play Console

> Held for a future Android build. The pages this site publishes for Midnight
> Prowler are Apple-only, so none of them can be given to the Play Console as
> they stand — see the note at the top.

**App name** (30) — `Midnight Prowler`

**Short description** (80):

```
Night streets, a car that slides, and the law right behind you. Drawn in ink.
```

**Full description** (4000) — the App Store description above works as-is.

**Category** — Games → Racing. Tags: arcade, racing, local multiplayer, offline.

**Content rating questionnaire** — not yet answered; see above. Answer the
pursuit and vehicle-collision questions honestly rather than assuming Everyone.

**Target audience** — 13 and over, matching the privacy policy's statement that
the game is not directed at children under 13.

**Ads** — No, this app contains no ads.

**App access** — All functionality is available without special access. No
login, no credentials for review. Note for the reviewer that multiplayer needs
two devices on one Wi-Fi network and cannot be exercised with a single device.

**Data safety form**:

- Does your app collect or share any of the required user data types? **No.**
- Expected result: the listing shows "No data collected".

> **The one judgment call.** Play defines collection as transmitting data off
> the device. Local multiplayer does send a driver name and car position to
> another player's device — but never to us or to any third party, only in
> response to the user deliberately joining a room, and nothing is retained.
> That fits Play's exemption for data shared through a user-initiated action
> where the sharing is what the user asked for. The privacy policy describes it
> in full at section 4, which is the URL the form links to. If Play's review
> queries it, point them at that section rather than changing the answer, and
> only re-declare if they say so in writing.

**Permissions to expect questions about** — `INTERNET` and `ACCESS_NETWORK_STATE`
on an app that declares no data collection looks odd at a glance. Both exist
only for local-network rooms: Android requires `INTERNET` for any socket,
including one that only ever reaches a device in the same building. Section 5 of
the privacy policy says exactly this.

**Still outstanding:** a 512×512 app icon, a 1024×500 feature graphic, and at
least two phone screenshots plus a tablet set.

## When the listings go live

Both store links are deliberately held back while the game is in TestFlight and
internal testing. To turn them on, uncomment the `href` on the matching entry in
`lib/games.ts` and change `status` / `statusLabel` to `live` / `LIVE`. The Play
URL is derivable now — `https://play.google.com/store/apps/details?id=com.astradite.midnightprowler`
— but it only resolves once the track is public. The App Store id does not exist
until App Store Connect issues one.

The store cards, the hero pill, the `/games` list, the share card and the
`sameAs` entries in the structured data all read from that one file.
