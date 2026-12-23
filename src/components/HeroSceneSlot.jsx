import styles from './HeroSceneSlot.module.css'

// Emplacement réservé pour intégrer plus tard la séquence d'images frame par frame (Blender -> WebP).
// Pour la brancher : remplacer le SVG ci-dessous par un composant <FrameSequenceCanvas />.
export function HeroSceneSlot({ activeIndex = 0 }) {
  const captions = [
    'Réseau radio & fibre VIPNET',
    'Boucle Locale Radio · VSAT · Fibre',
    'Supervision NOC 7J/7 · 24H/24',
  ]

  return (
    <div
      id="hero-animation-slot"
      className={styles.slot}
      data-slot="future-frame-sequence"
      aria-label="Schéma réseau VIPNET"
    >
      <svg viewBox="0 0 620 420" className={styles.svgScene} aria-hidden="true">
        <defs>
          <radialGradient id="vipGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF6E1C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF6E1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grille discrète de précision */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480, 540].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="420" />
          ))}
          {[70, 140, 210, 280, 350].map((y) => (
            <line key={y} x1="0" y1={y} x2="620" y2={y} />
          ))}
        </g>

        {/* Halo central */}
        <circle cx="310" cy="210" r="145" fill="url(#vipGlow)" />

        {/* Ondes radio concentriques */}
        <circle cx="310" cy="210" r="110" stroke="#FF6E1C" strokeWidth="1.8" fill="none" className={styles.ring} />
        <circle cx="310" cy="210" r="110" stroke="#FF8F45" strokeWidth="1.5" fill="none" className={`${styles.ring} ${styles.ring2}`} />
        <circle cx="310" cy="210" r="110" stroke="#2171F4" strokeWidth="1.5" fill="none" className={`${styles.ring} ${styles.ring3}`} />

        {/* Liens fibre vers les nœuds */}
        <g strokeWidth="2" fill="none">
          <path d="M90 315 Q 200 260, 310 210" stroke="#FF6E1C" />
          <path d="M310 210 Q 430 160, 535 110" stroke="#2171F4" />
          <path d="M310 210 Q 430 270, 520 325" stroke="rgba(255,255,255,0.4)" strokeDasharray="6 6" />
          <path d="M120 110 Q 210 140, 310 210" stroke="#2171F4" strokeOpacity="0.7" />
        </g>

        {/* Pylône / Radio stylisée */}
        <g transform="translate(310, 210)">
          <rect x="-52" y="-52" width="104" height="104" rx="18" fill="#EEF2F8" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-36" y="-36" width="72" height="72" rx="10" fill="none" stroke="rgba(0,49,160,0.16)" strokeWidth="1.5" />
          {/* 4 voyants orange façon radio VIPNET */}
          {[-24, -8, 8, 24].map((x, idx) => (
            <rect
              key={x}
              x={x - 5}
              y="26"
              width="10"
              height="6"
              rx="2"
              fill={idx <= activeIndex ? '#FF6E1C' : '#94A3B8'}
            />
          ))}
          <circle cx="0" cy="-6" r="14" fill="#0031A0" />
          <circle cx="0" cy="-6" r="6" fill="#FF6E1C" />
        </g>

        {/* Nœuds secondaires */}
        {[
          [90, 315, '#FF6E1C'],
          [535, 110, '#2171F4'],
          [520, 325, '#FFFFFF'],
          [120, 110, '#2171F4'],
        ].map(([cx, cy, color], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="14" stroke={color} strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
            <circle cx={cx} cy={cy} r="5.5" fill={color} />
          </g>
        ))}
      </svg>

      <div className={styles.badge}>
        {captions[activeIndex % captions.length]}
      </div>
    </div>
  )
}
