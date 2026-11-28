import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { GraduationCap } from 'lucide-react'
import { supportsWebGl } from './webgl'

const TeacherScene = lazy(() => import('./ContactTeacherScene'))

class ModelBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = {failed:false}
  static getDerivedStateFromError() { return {failed:true} }
  render() { return this.state.failed ? null : this.props.children }
}

export default function ContactTeacher() {
  const stage = useRef<HTMLDivElement>(null)
  const [visible,setVisible] = useState(false)
  const [webgl,setWebgl] = useState(false)
  const [ready,setReady] = useState(false)
  const [motion,setMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotion(!preference.matches && !document.hidden)
    update()
    preference.addEventListener('change',update)
    document.addEventListener('visibilitychange',update)
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setWebgl(supportsWebGl())
    })
    if (stage.current) observer.observe(stage.current)
    return () => {
      preference.removeEventListener('change',update)
      document.removeEventListener('visibilitychange',update)
      observer.disconnect()
    }
  }, [])

  return <div className="contact-teacher" ref={stage} aria-hidden="true">
    <span className="contact-teacher-base"/>
    {!ready && <GraduationCap className="contact-teacher-fallback" size={52} strokeWidth={1.3}/>}
    {webgl && visible && <div className="contact-teacher-canvas">
      <ModelBoundary><Suspense fallback={null}><TeacherScene animated={motion} onReady={() => setReady(true)}/></Suspense></ModelBoundary>
    </div>}
  </div>
}
