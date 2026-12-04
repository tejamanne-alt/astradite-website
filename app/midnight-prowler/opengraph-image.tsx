import { gameBySlug } from '@/lib/games'
import { OG_CONTENT_TYPE, OG_SIZE, gameOgImage } from '@/lib/og'

const game = gameBySlug('midnight-prowler')

export const alt = `${game.name} — ${game.tagline}`
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function OpengraphImage() {
  return gameOgImage('midnight-prowler')
}
