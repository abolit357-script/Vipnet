import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Apparition fluide 100% GPU (transform + opacity uniquement, sans blur coûteux)
export function AnimatedContent({
  children,
  className = '',
  distance = 32,
  delay = 0,
  duration = 0.62,
  scale = 0.985,
  direction = 'vertical',
  style,
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const fromVars = {
        opacity: 0,
        scale,
        ...(direction === 'horizontal' ? { x: distance } : { y: distance }),
      }

      gsap.fromTo(el, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      })
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
