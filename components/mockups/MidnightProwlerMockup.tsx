import Ping from './Ping'
import styles from './Mockups.module.css'

const controls = ['Hold to drift', 'Tap to boost', 'Swipe to cut']

const stats = [
  { label: 'NIGHT', value: '03' },
  { label: 'SPEED', value: '184' },
  { label: 'STREAK', value: '×4' },
]

/**
 * A chase in progress: the heat indicator, the cruiser still in the mirror,
 * and the street running out ahead. Drawn rather than screenshotted so it
 * stays sharp at any size and carries no weight — the site ships no images.
 *
 * The comic print is a halftone pattern over the sky, not a filter: a filter
 * would blur on a high-DPI screen and cost a repaint on every scroll.
 */
export default function MidnightProwlerMockup() {
  return (
    <figure
      className={`${styles.panel} ${styles.phone} ${styles.chasePhone}`}
      aria-label="Midnight Prowler chase view"
    >
      <div className={styles.phoneTop}>
        <span className={`mono ${styles.tag}`}>DISTRICT 7 · 02:14</span>
        <span className={`mono ${styles.clock}`}>
          <Ping />
          HEAT
        </span>
      </div>

      <div className={styles.runStats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.runStat}>
            <div className={`mono ${styles.runStatLabel}`}>{stat.label}</div>
            <div className={`mono ${styles.runStatValue}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className={styles.street}>
        <svg viewBox="0 0 220 150" className={styles.streetSvg} aria-hidden="true">
          <defs>
            {/* Comic halftone. Two sizes, coarse near the horizon. */}
            <pattern id="mp-dots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.1" fill="rgba(255, 169, 77, 0.18)" />
            </pattern>
            <linearGradient id="mp-road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(232, 232, 232, 0.05)" />
              <stop offset="100%" stopColor="rgba(232, 232, 232, 0.16)" />
            </linearGradient>
          </defs>

          {/* Night sky, printed. */}
          <rect x="0" y="0" width="220" height="74" fill="url(#mp-dots)" />

          {/* Two blocks of city, inked flat over the print. */}
          <g fill="rgba(232, 232, 232, 0.14)">
            <path d="M6 74V36h22v38zM34 74V48h16v26zM158 74V42h18v32zM182 74V52h30v22z" />
          </g>
          {/* Lit windows, the one warm thing up there. */}
          <g fill="rgba(255, 169, 77, 0.5)">
            <rect x="11" y="42" width="3" height="4" />
            <rect x="19" y="52" width="3" height="4" />
            <rect x="39" y="55" width="3" height="4" />
            <rect x="164" y="48" width="3" height="4" />
            <rect x="196" y="59" width="3" height="4" />
          </g>

          {/* The street, running to a vanishing point, and empty — which is
              the point of the game. The chase is behind you. */}
          <path d="M96 74h28l54 70H42z" fill="url(#mp-road)" />
          <g stroke="rgba(232, 232, 232, 0.35)" strokeWidth="1.4" fill="none">
            <path d="M96 74L42 144M124 74l54 70" />
          </g>
          {/* Centre line, foreshortened. */}
          <g fill="rgba(232, 232, 232, 0.3)">
            <path d="M109 78h2l0.6 7h-3.2z" />
            <path d="M108.2 92h3.6l0.9 11h-5.4z" />
            <path d="M106.8 112h6.4l1.4 16h-9.2z" />
          </g>

          {/* You, low and close, mid-drift. */}
          <g transform="translate(96 126)">
            <ellipse cx="0" cy="15" rx="30" ry="4" fill="rgba(0,0,0,0.45)" />
            <path
              d="M-28 10c0-11 5-17 28-17s28 6 28 17v5c0 2-2 4-4 4h-48c-2 0-4-2-4-4z"
              fill="#FFA94D"
            />
            <path d="M-17 -5h34l5 8h-44z" fill="rgba(0,0,0,0.45)" />
            <rect x="-26" y="12" width="9" height="4" rx="1.6" fill="rgba(0,0,0,0.5)" />
            <rect x="17" y="12" width="9" height="4" rx="1.6" fill="rgba(0,0,0,0.5)" />
          </g>

          {/* Speed lines — the comic's way of saying you are already gone. */}
          <g stroke="rgba(255, 169, 77, 0.55)" strokeWidth="2" strokeLinecap="round">
            <path d="M18 120h22M10 131h30M26 142h20" />
            <path d="M202 120h-22M210 131h-30M194 142h-20" />
          </g>

          {/* The mirror. The camera looks down the road, so the cruiser cannot
              sit on it without reading as the car ahead — which is the opposite
              of the chase. It goes where you would actually see it. */}
          <g>
            <rect
              x="70"
              y="6"
              width="80"
              height="28"
              rx="5"
              fill="rgba(0, 0, 0, 0.72)"
              stroke="rgba(232, 232, 232, 0.3)"
              strokeWidth="1.2"
            />
            <g transform="translate(110 24)">
              {/* Cold grey against your amber: them, not you. */}
              <path
                d="M-13 4c0-5 2-8 13-8s13 3 13 8v3c0 1-1 2-2 2h-22c-1 0-2-1-2-2z"
                fill="rgba(232, 232, 232, 0.45)"
              />
              <path d="M-8 -3h16l3 4h-22z" fill="rgba(232, 232, 232, 0.22)" />
              <rect x="-5.5" y="-6.5" width="11" height="3" rx="1.2" fill="#ffffff" />
              {/* Headlights, pointed at you. */}
              <circle cx="-8.5" cy="6" r="2" fill="#ffffff" />
              <circle cx="8.5" cy="6" r="2" fill="#ffffff" />
            </g>
          </g>
        </svg>
      </div>

      <div className={styles.controlRow}>
        {controls.map((control) => (
          <span key={control} className={styles.controlChip}>
            {control}
          </span>
        ))}
      </div>
    </figure>
  )
}
