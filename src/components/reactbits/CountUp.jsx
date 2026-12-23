import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Composant inspiré de React Bits : compteur fluide au défilement
export function CountUp({ to, suffix = '', className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = `${to}${suffix}`
        return
      }

      const state = { v: 0 }
      gsap.to(state, {
        v: to,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(state.v)}${suffix}`
        },
      })
    },
    { scope: ref, dependencies: [to, suffix] }
  )

  return (
    <span ref={ref} className={className}>
      {`0${suffix}`}
    </span>
  )
}
