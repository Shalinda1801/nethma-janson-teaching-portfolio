import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import desk from './assets/philosophy-teaching-desk.webp'
import notebook from './assets/philosophy-notebook.webp'
import geometry from './assets/philosophy-geometry-books.webp'

const slides = [desk, notebook, geometry]

export function HeroAtmosphere() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const element = container.current
    if (!element) return
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const images = element.querySelectorAll('img')
      const track = gsap.timeline({ repeat: -1, paused: true })
      images.forEach((image, index) => {
        const next = images[(index + 1) % images.length]
        track.to(image, { opacity: 0, duration: 1.5 }, 8 * (index + 1) - 1.5)
          .to(next, { opacity: 1, duration: 1.5 }, '<')
      })
      let visible = false
      const sync = () => {
        track.paused(!visible || document.hidden)
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        sync()
      })
      observer.observe(element)
      document.addEventListener('visibilitychange', sync)
      return () => {
        observer.disconnect()
        document.removeEventListener('visibilitychange', sync)
      }
    })
    return () => motion.revert()
  }, { scope: container })

  return <div ref={container} className="hero-background-art" aria-hidden="true">
    {slides.map((image, index) => <img key={image} src={image} alt="" loading={index === 0 ? 'eager' : 'lazy'}/>)}
  </div>
}
