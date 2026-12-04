import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /**
   * Midnight Prowler's pages moved from /games/midnight-prowler to the site
   * root, because the root address is the one given to App Store Connect and
   * a store listing's URLs are read aloud, printed and pasted into forms.
   *
   * The old paths were live from 30 November and are in the sitemap Google has
   * already fetched, so they redirect rather than 404. 308 (`permanent`) is
   * what tells a crawler to move its index entry across; a 301 would be
   * cached just as hard but browsers rewrite the method on it.
   *
   * `:document` is a single segment, so this covers /privacy, /terms and
   * /support and nothing deeper.
   */
  redirects() {
    return [
      {
        source: '/games/midnight-prowler',
        destination: '/midnight-prowler',
        permanent: true,
      },
      {
        source: '/games/midnight-prowler/:document',
        destination: '/midnight-prowler/:document',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
