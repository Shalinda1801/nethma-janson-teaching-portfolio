import { type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function usePortfolioMotion(main: RefObject<HTMLElement | null>, pathname: string) {
  useGSAP(() => {
    const root = main.current
    if (!root) return

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', context => {
      const intro = root.querySelectorAll('.hero-copy > *, .hero-meta, .page-banner .container > *')
      if (intro.length) {
        gsap.from(intro, { y: 20, opacity: .35, stagger: .065, duration: .66, ease: 'power3.out', clearProps: 'opacity,transform' })
      }

      const heroName = root.querySelector('.hero-name-mask h1')
      if (heroName) {
        gsap.from(heroName, { yPercent: 55, duration: .78, ease: 'power3.out', clearProps: 'transform' })
        gsap.from(heroName.parentElement, { '--name-rule': 0, delay: .22, duration: .65, ease: 'power2.out' })
      }

      root.querySelectorAll('.academic-strip, .portfolio-bento, .goal-stages').forEach(group => {
        const items = group.matches('.academic-strip') ? group.querySelectorAll('li') : group.children
        if (!items.length) return
        gsap.from(items, { y: 15, opacity: .8, stagger: .045, duration: .42, ease: 'power2.out',
          clearProps: 'opacity,transform', scrollTrigger: { trigger: group, start: 'top 92%', once: true } })
      })
      const journey = root.querySelector('.journey-track')
      if (journey) {
        gsap.fromTo(journey, { '--journey-progress': 0 }, { '--journey-progress': 1, duration: .8,
          ease: 'power2.out', scrollTrigger: { trigger: journey, start: 'top 89%', once: true } })
      }

      const internship = root.querySelector('.review-timeline')
      if (internship) {
        gsap.timeline({ scrollTrigger: { trigger: internship, start: 'top 90%', once: true } })
          .fromTo(internship, { '--internship-progress': 0 }, { '--internship-progress': 1, duration: .65, ease: 'power2.out' })
          .from(internship.querySelectorAll('.internship-stage'), {
            y: 10, opacity: .35, stagger: .08, duration: .4, ease: 'power2.out', clearProps: 'opacity,transform',
          }, .16)
      }

      const visual = root.querySelector('.hero-visual')
      if (visual) {
        gsap.from(visual, { opacity: .5, scale: .95, duration: .85, ease: 'power3.out', clearProps: 'opacity,transform' })
      }

      const reveals = [...root.querySelectorAll<HTMLElement>('.reveal, .page-body > .bio-grid, .page-body > .assessment-summary')]
      if (reveals.length) ScrollTrigger.batch(reveals, {
        start: 'top 96%',
        once: true,
        onEnter: elements => context.add(() => {
          gsap.from(elements, { y: 16, stagger: .07, duration: .5, ease: 'power2.out', clearProps: 'transform', overwrite: 'auto' })
        }),
      })

      root.querySelectorAll('.timeline').forEach(timeline => {
        gsap.fromTo(timeline, { '--timeline-fill': '0%' }, {
          '--timeline-fill': '100%',
          ease: 'none',
          scrollTrigger: { trigger: timeline, start: 'top 82%', end: 'bottom 72%', scrub: .35 },
        })
      })

      root.querySelectorAll('.portrait-stage .portrait, .philosophy-copy .principles').forEach(element => {
        const isPrinciples = element.classList.contains('principles')
        gsap.from(isPrinciples ? element.querySelectorAll('.principles > div > span') : element, {
          y: 13,
          opacity: .86,
          stagger: isPrinciples ? .075 : 0,
          duration: .52,
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 89%', once: true },
        })
      })
    })

    motion.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', context => {
      let surface: HTMLElement | null = null
      const reset = () => {
        surface?.removeAttribute('data-spotlight')
        surface = null
      }
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
        const next = event.target.closest<HTMLElement>('.artefact-card, .hero, .philosophy-preview')
        if (next !== surface) {
          reset()
          surface = next
          surface?.setAttribute('data-spotlight', '')
        }
        if (!surface) return
        const bounds = surface.getBoundingClientRect()
        surface.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
        surface.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
      }

      const hoverHandlers = [...root.querySelectorAll<HTMLElement>('.bento-card, .achievement-card, .hero .actions .button')].map(card => {
        const hover = (y: number, rotationX: number) => context.add(() => {
          gsap.to(card, { y, rotationX, transformPerspective: 900, duration: .23, ease: 'power2.out', overwrite: 'auto' })
        })
        const enter = () => hover(-3, 1)
        const leave = () => hover(0, 0)
        card.addEventListener('pointerenter', enter)
        card.addEventListener('pointerleave', leave)
        return () => {
          card.removeEventListener('pointerenter', enter)
          card.removeEventListener('pointerleave', leave)
        }
      })
      root.addEventListener('pointermove', move, { passive: true })
      root.addEventListener('pointerleave', reset)
      return () => {
        hoverHandlers.forEach(remove => remove())
        root.removeEventListener('pointermove', move)
        root.removeEventListener('pointerleave', reset)
        reset()
      }
    })

    return () => motion.revert()
  }, { scope: main, dependencies: [pathname], revertOnUpdate: true })
}

export function useGalleryMotion(grid: RefObject<HTMLDivElement | null>, filter: string) {
  useGSAP(() => {
    const cards = grid.current?.children
    if (!cards?.length) return
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(cards, {
        opacity: .4,
        y: 12,
        stagger: { each: .045, amount: .24 },
        duration: .34,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      })
    })
    return () => motion.revert()
  }, { scope: grid, dependencies: [filter], revertOnUpdate: true })
}
