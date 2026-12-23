// Bornes de progress (0 -> 1) alignées sur instruction/vipnet-animation-3d.md
export const SCENES = {
  inside: { id: 'inside', label: 'Intérieur', start: 0.0, end: 0.16, jump: 0.04 },
  hero: { id: 'hero', label: 'Aperçu', start: 0.16, end: 0.32, jump: 0.23 },
  exploded: { id: 'exploded', label: 'Architecture', start: 0.32, end: 0.52, jump: 0.44 },
  leds: { id: 'leds', label: 'Solutions', start: 0.52, end: 0.70, jump: 0.61 },
  link: { id: 'link', label: 'Liaison', start: 0.70, end: 0.86, jump: 0.79 },
  finale: { id: 'finale', label: 'Contact', start: 0.86, end: 1.0, jump: 0.96 },
}

export const NAV_ITEMS = [
  { id: 'hero', label: 'Aperçu', progress: SCENES.hero.jump },
  { id: 'exploded', label: 'Architecture', progress: SCENES.exploded.jump },
  { id: 'leds', label: 'Solutions', progress: SCENES.leds.jump },
  { id: 'link', label: 'Réseau', progress: SCENES.link.jump },
]

export const EXPLODED_PARTS = [
  {
    key: 'radome',
    label: 'Radôme',
    detail: 'Coque de protection RF mate',
    side: 'left',
    explodeZ: 1.55,
    anchor: [0.15, 0.90, 0.14],
    screenY: 16,
  },
  {
    key: 'source',
    label: 'Source',
    detail: 'Matrice 4×4 patchs cuivre',
    side: 'left',
    explodeZ: 0.92,
    anchor: [0.22, 0.72, 0.06],
    screenY: 27,
  },
  {
    key: 'reflecteur',
    label: 'Réflecteur parabolique',
    detail: 'Plaque inox haute directivité',
    side: 'left',
    explodeZ: 0.30,
    anchor: [0.22, 0.78, 0.0],
    screenY: 38,
  },
  {
    key: 'carte',
    label: 'Carte radio',
    detail: 'Électronique RF · pistes orange',
    side: 'left',
    explodeZ: -0.32,
    anchor: [-0.15, 0.12, -0.04],
    screenY: 50,
  },
  {
    key: 'boitier',
    label: 'Boîtier étanche',
    detail: 'Enceinte IP67 · visserie inox',
    side: 'left',
    explodeZ: -0.96,
    anchor: [0.62, 0.52, -0.1],
    screenY: 62,
  },
  {
    key: 'support',
    label: 'Support de fixation',
    detail: 'Patte fonte orientable',
    side: 'left',
    explodeZ: -1.68,
    anchor: [-0.08, -0.25, -0.38],
    screenY: 74,
  },
  {
    key: 'port',
    label: 'Port Ethernet',
    detail: 'Connecteur PoE blindé',
    side: 'left',
    explodeZ: -1.05,
    anchor: [0.3, -1.16, -0.06],
    screenY: 86,
  },
]

export const SOLUTIONS = [
  {
    id: 'led_1',
    index: '01',
    title: 'Particuliers & Résidentiels',
    href: '/particuliers-residentiels',
    desc: 'Haut débit stable à domicile',
    xOffset: -0.33,
  },
  {
    id: 'led_2',
    index: '02',
    title: 'PME',
    href: '/pme',
    desc: 'Connectivité dédiée & réactive',
    xOffset: -0.11,
  },
  {
    id: 'led_3',
    index: '03',
    title: 'Grands Comptes',
    href: '/grands-comptes',
    desc: 'Réseaux privés multi-sites',
    xOffset: 0.11,
  },
  {
    id: 'led_4',
    index: '04',
    title: 'Carrier Wholesale',
    href: '/carrier-wholesale',
    desc: 'Capacité & transit opérateur',
    xOffset: 0.33,
  },
]

// Coordonnées locales du bandeau 4 LEDs sur la façade avant du radôme
export const LED_STRIP_POS = [0, -0.66, 0.168]

// Keyframes caméra (position, cible, fov)
export const CAMERA_KEYFRAMES = [
  // Scène 1 : macro sur la carte PCB, vue rasante entre carte et source (façon Vibetyper)
  { p: 0.0, pos: [-0.62, -0.38, 0.16], target: [0.14, 0.16, -0.08], fov: 46 },
  { p: 0.08, pos: [0.42, 0.16, 0.28], target: [-0.08, -0.08, -0.06], fov: 44 },
  { p: 0.14, pos: [0.32, 0.55, 2.35], target: [0.0, 0.25, 0.0], fov: 38 },

  // Scène 2 : vue d'ensemble héros — radio cadrée dans la moitié inférieure, titre net au-dessus
  { p: 0.20, pos: [0.35, 1.35, 6.25], target: [0.0, 0.92, 0.0], fov: 36 },
  { p: 0.30, pos: [-0.85, 1.25, 5.95], target: [0.0, 0.88, 0.0], fov: 36 },

  // Scène 3 : vue éclatée 3/4 profil décalée à droite pour laisser le couloir gauche libre aux 7 légendes
  { p: 0.38, pos: [6.45, 1.55, 4.95], target: [-1.15, -0.14, -0.12], fov: 35 },
  { p: 0.49, pos: [6.65, 1.32, 4.35], target: [-1.15, -0.18, -0.18], fov: 35 },

  // Scène 4 : réassemblage puis gros plan incliné — les 4 voyants orange bien entiers à droite, liste Solutions en bas à gauche
  { p: 0.55, pos: [0.78, -0.45, 2.35], target: [-0.22, -0.78, 0.15], fov: 36 },
  { p: 0.61, pos: [0.22, -0.42, 2.08], target: [-0.22, -0.80, 0.16], fov: 34 },
  { p: 0.68, pos: [-0.22, -0.40, 2.08], target: [-0.20, -0.80, 0.16], fov: 34 },

  // Scène 5 : la liaison radio qui quitte la radio sur le pylône vers la ville client
  { p: 0.74, pos: [4.2, 1.4, 7.2], target: [1.6, -1.0, 0.8], fov: 42 },
  { p: 0.80, pos: [11.2, 2.6, 9.2], target: [9.8, -5.2, 4.5], fov: 45 },
  { p: 0.85, pos: [14.6, -1.6, 12.8], target: [16.5, -8.5, 9.5], fov: 46 },

  // Scène 6 : plan final large — pylône et 3 radios sous l'horizon crépuscule, ciel libre en haut pour CONTACTEZ-NOUS
  { p: 0.92, pos: [7.6, 1.8, 18.8], target: [0.0, 1.05, -1.2], fov: 40 },
  { p: 1.0, pos: [6.8, 1.5, 19.8], target: [0.0, 1.2, -1.2], fov: 40 },
]

export const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))

export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export const rangeOpacity = (p, inStart, inEnd, outStart, outEnd) => {
  const fadeIn = smoothstep(inStart, inEnd, p)
  const fadeOut = outStart != null ? 1 - smoothstep(outStart, outEnd, p) : 1
  return fadeIn * fadeOut
}

// Facteur d'éclatement (0 = assemblée, 1 = éclatée)
export function getExplodeFactor(p) {
  if (p < 0.14) {
    // Scène 1 : légèrement ouverte pour permettre à la caméra de survoler la carte
    return 0.62 * (1 - smoothstep(0.09, 0.16, p))
  }
  const open = smoothstep(0.32, 0.40, p)
  const close = 1 - smoothstep(0.50, 0.56, p)
  return open * close
}

// Facteur de visibilité du monde extérieur (pylône + ville)
export function getCityFactor(p) {
  return smoothstep(0.68, 0.74, p)
}

// Avancement de l'impulsion radio dans la Scène 5
export function getPulseFactor(p) {
  return smoothstep(0.72, 0.85, p)
}

// Index de la solution / LED active (0..3, ou -1 hors scène)
export function getActiveLedIndex(p) {
  if (p < 0.54 || p > 0.71) return -1
  const t = clamp((p - 0.56) / (0.68 - 0.56))
  return Math.min(3, Math.floor(t * 4))
}

export function sampleCamera(progress) {
  const p = clamp(progress)
  const kf = CAMERA_KEYFRAMES
  if (p <= kf[0].p) return kf[0]
  if (p >= kf[kf.length - 1].p) return kf[kf.length - 1]

  let i = 0
  while (i < kf.length - 2 && p > kf[i + 1].p) i++
  const a = kf[i]
  const b = kf[i + 1]
  const raw = (p - a.p) / (b.p - a.p)
  const t = raw * raw * (3 - 2 * raw)

  return {
    pos: [
      a.pos[0] + (b.pos[0] - a.pos[0]) * t,
      a.pos[1] + (b.pos[1] - a.pos[1]) * t,
      a.pos[2] + (b.pos[2] - a.pos[2]) * t,
    ],
    target: [
      a.target[0] + (b.target[0] - a.target[0]) * t,
      a.target[1] + (b.target[1] - a.target[1]) * t,
      a.target[2] + (b.target[2] - a.target[2]) * t,
    ],
    fov: a.fov + (b.fov - a.fov) * t,
  }
}

// Position de l'antenne client sur la ville (Scène 5)
export const CLIENT_ROOF_POS = [17.8, -10.4, 10.6]
