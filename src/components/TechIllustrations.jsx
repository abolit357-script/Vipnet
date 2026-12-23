// Illustrations géométriques SVG pures (aucune photo, fidèle à instruction/vipnet-nouveau-site.md)

export function TechIllustration({ type = 'internet', className }) {
  switch (type) {
    case 'voip':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <circle cx="52" cy="80" r="10" fill="#FF6E1C" />
          <circle cx="188" cy="80" r="10" stroke="currentColor" strokeWidth="2.5" />
          <path d="M62 80h18l10-26 14 52 14-64 14 70 12-32h34" stroke="#2171F4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="52" cy="80" r="24" stroke="#FF6E1C" strokeOpacity="0.35" strokeDasharray="4 4" />
          <circle cx="188" cy="80" r="24" stroke="currentColor" strokeOpacity="0.22" />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <path d="M72 104h96a24 24 0 004-47.6 34 34 0 00-65.5-8.4A28 28 0 0072 104z" stroke="currentColor" strokeWidth="2.2" />
          <path d="M88 104v26M120 104v34M152 104v26" stroke="#FF6E1C" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="88" cy="134" r="4.5" fill="#2171F4" />
          <circle cx="120" cy="142" r="5" fill="#FF6E1C" />
          <circle cx="152" cy="134" r="4.5" fill="#2171F4" />
          <circle cx="120" cy="72" r="6" stroke="#FF6E1C" strokeWidth="2.2" />
        </svg>
      )
    case 'datacenter':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {[42, 92, 142].map((x) => (
            <g key={x}>
              <rect x={x} y="24" width="44" height="112" rx="6" stroke="currentColor" strokeWidth="2" />
              {[44, 66, 88, 110].map((y, idx) => (
                <g key={y}>
                  <line x1={x + 10} y1={y} x2={x + 28} y2={y} stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
                  <circle cx={x + 35} cy={y} r="2.8" fill={idx % 2 === 0 ? '#FF6E1C' : '#2171F4'} />
                </g>
              ))}
            </g>
          ))}
        </svg>
      )
    case 'hosting':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <rect x="34" y="28" width="172" height="104" rx="10" stroke="currentColor" strokeWidth="2" />
          <line x1="34" y1="54" x2="206" y2="54" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.8" />
          <circle cx="52" cy="41" r="3.5" fill="#FF6E1C" />
          <circle cx="66" cy="41" r="3.5" fill="#2171F4" />
          <circle cx="80" cy="41" r="3.5" fill="currentColor" fillOpacity="0.3" />
          <path d="M56 78h74M56 96h128M56 112h96" stroke="#2171F4" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="176" cy="78" r="7" stroke="#FF6E1C" strokeWidth="2.2" />
        </svg>
      )
    case 'cables':
      return (
        <svg viewBox="0 0 280 180" fill="none" className={className} aria-hidden="true">
          <path d="M18 42 C 95 42, 120 120, 260 44" stroke="#2171F4" strokeWidth="2.4" />
          <path d="M18 92 C 100 92, 130 156, 260 92" stroke="#FF6E1C" strokeWidth="2.8" />
          <path d="M18 142 C 95 142, 150 96, 260 138" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 5" />
          {[
            [62, 54, '#2171F4'],
            [140, 122, '#FF6E1C'],
            [218, 66, '#2171F4'],
          ].map(([cx, cy, c], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="6" fill={c} />
              <circle cx={cx} cy={cy} r="14" stroke={c} strokeOpacity="0.35" />
            </g>
          ))}
        </svg>
      )
    case 'enterprise':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <polygon points="120,22 200,66 200,116 120,144 40,116 40,66" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.6" />
          <path d="M120 22L120 144M40 66L200 116M200 66L40 116" stroke="#2171F4" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M120 82L200 66M120 82L40 116" stroke="#FF6E1C" strokeWidth="2.6" />
          {[
            [120, 22], [200, 66], [200, 116], [120, 144], [40, 116], [40, 66],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5.5" fill={i % 2 === 0 ? '#FF6E1C' : '#2171F4'} />
          ))}
          <circle cx="120" cy="82" r="9" fill="#FF6E1C" />
        </svg>
      )
    case 'pme':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <rect x="38" y="64" width="44" height="64" rx="6" stroke="currentColor" strokeWidth="2" />
          <rect x="98" y="34" width="44" height="94" rx="6" stroke="#2171F4" strokeWidth="2.2" />
          <rect x="158" y="54" width="44" height="74" rx="6" stroke="currentColor" strokeWidth="2" />
          <path d="M60 64V44h120v10" stroke="#FF6E1C" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="60" cy="44" r="4" fill="#FF6E1C" />
          <circle cx="120" cy="34" r="5" fill="#FF6E1C" />
          <circle cx="180" cy="44" r="4" fill="#FF6E1C" />
        </svg>
      )
    case 'home':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <path d="M58 84l62-44 62 44v48a6 6 0 01-6 6H64a6 6 0 01-6-6V84z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M98 106a32 32 0 0144 0M108 116a18 18 0 0124 0" stroke="#FF6E1C" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="120" cy="124" r="4" fill="#2171F4" />
        </svg>
      )
    case 'wholesale':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="80" r="50" stroke="#2171F4" strokeWidth="2.2" />
          <circle cx="120" cy="80" r="32" stroke="#FF6E1C" strokeWidth="2" strokeDasharray="5 5" />
          {[
            [120, 30], [163, 105], [77, 105],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7" fill="#FF6E1C" />
              <circle cx={cx} cy={cy} r="13" stroke="#FF6E1C" strokeOpacity="0.4" />
            </g>
          ))}
          <text x="120" y="85" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" fontFamily="Sora, sans-serif">
            10GE
          </text>
        </svg>
      )
    case 'internet':
    default:
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="122" r="7" fill="#FF6E1C" />
          <path d="M96 100a34 34 0 0148 0" stroke="#FF6E1C" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M74 78a64 64 0 0192 0" stroke="#2171F4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M52 56a94 94 0 01136 0" stroke="currentColor" strokeOpacity="0.38" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="122" x2="108" y2="122" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" />
          <line x1="132" y1="122" x2="220" y2="122" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" />
        </svg>
      )
  }
}
