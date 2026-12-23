import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Composant inspiré de React Bits : révélation mot par mot masquée au défilement
export function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  onScroll = true,
}) {
  const ref = useRef(null)
  const words = String(text).split(/\s+/)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const inner = el.querySelectorAll('[data-word]')
      const anim = {
        yPercent: 0,
        opacity: 1,
        duration: 0.72,
        delay,
        stagger,
        ease: 'power4.out',
      }

      if (onScroll) {
        anim.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          once: true,
        }
      }

      gsap.fromTo(inner, { yPercent: 108, opacity: 0 }, anim)
    },
    { scope: ref, dependencies: [text] }
  )

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'top',
            marginRight: idx < words.length - 1 ? '0.26em' : 0,
            paddingBottom: '0.06em',
          }}
        >
          <span data-word style={{ display: 'inline-block', willChange: 'transform, opacity' }}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
