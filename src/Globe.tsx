import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react'
import earth from './assets/earth.svg'
import { supportsWebGl } from './webgl'

const Scene = lazy(() => import('./EarthScene'))
class SceneBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Globe({small = false}: {small?: boolean}) {
  const element = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [motion, setMotion] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setMotion(!query.matches && !document.hidden && supportsWebGl())
    sync()
    query.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {rootMargin:'40px'})
    if (element.current) observer.observe(element.current)
    return () => {
      query.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      observer.disconnect()
    }
  }, [])

  return <div className={small ? 'globe globe-small' : 'globe'} ref={element}>
    <div className="globe-fallback" aria-hidden="true" style={{visibility:ready && motion && near ? 'hidden' : 'visible'}}><span /></div>
    {motion && near && <div className="globe-canvas" aria-hidden="true"><SceneBoundary><Suspense fallback={null}><Scene map={earth} active={motion} small={small} onReady={setReady} /></Suspense></SceneBoundary></div>}
    <div className="globe-base" aria-hidden="true" />
  </div>
}

