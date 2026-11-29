import { Suspense, createContext, lazy, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Award, BookOpen, BriefcaseBusiness, Calculator, ChartNoAxesColumnIncreasing, ChevronRight, CircleCheck, ClipboardList, Compass, Download, FileText, GraduationCap, ImageIcon, Layers, Leaf, Menu, Play, ShieldCheck, Sigma, Users, X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { usePortfolioMotion } from './usePortfolioMotion'
import { HeroAtmosphere } from './HeroAtmosphere'
import philosophyGeometryBooks from './assets/philosophy-geometry-books.webp'
import philosophyBanner from './assets/philosophy-teaching-desk.webp'
import classroomPhoto from './assets/teaching-classroom.webp'
import nethmaPortrait from './assets/nethma-portrait-original.png'
import aboutMeBanner from './assets/page-banners/about-me.webp'
import acknowledgementsArt from './assets/page-banners/acknowledgements.webp'
import learningGoalsBanner from './assets/page-banners/learning-goals.webp'
import artefactsBanner from './assets/page-banners/teaching-artefacts.webp'
import feedbackBanner from './assets/page-banners/feedback.webp'
import assessmentBanner from './assets/page-banners/self-assessment.webp'
import swotBanner from './assets/page-banners/swot-analysis.webp'
import { swotIntro, swotQuadrants, swotStrategies, swotSynthesis } from './swot'
import identityBanner from './assets/page-banners/professional-identity.webp'
import { academicDetails, draftArtefactReflections, draftRubricJustifications, guideGoalOutcomes, artefactDetails, artefacts, available, finalGoalReflections, footerLinks, goals, media, navigation, profile, rubric, rubricDescriptors, rubricEvidence, weightedMark, weightedTotal, type Media } from './content'
import { buildResourceMedia } from './resourceMedia'
import './App.css'
import './Editorial.css'
import './Showcase.css'
import './Classic.css'
import './Portfolio.css'
import './Redesign.css'

const RubricRing = lazy(() => import('./RubricRing'))
const DocumentPreview = lazy(() => import('./DocumentPreview'))
const PhotoViewer = lazy(() => import('./PhotoViewer'))
const PortfolioMedia = createContext(media)

function Logo() {
  return <svg aria-hidden="true" viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 48Q18 39 4 43l4-8q14-2 24 10 10-12 24-10l4 8q-14-4-28 5Z M32 45V29 M32 32C18 29 16 16 20 5c9 5 14 13 12 27Zm0 0C30 17 38 9 46 5c4 13-2 23-14 27Z M25 16l7 16 8-16 M7 29q10 0 17 7m33-7q-10 0-17 7" />
  </svg>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      close()
      toggle.current?.focus()
    }
  }}>
    <div className="nav-shell">
      <Link className="brand" to="/" onClick={close}><Logo/><span><strong>Nethma Janson</strong><small>Teaching e-Portfolio</small></span></Link>
      <button className="nav-toggle" ref={toggle} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav aria-label="Primary" id="primary-nav" className={open ? 'nav-items open' : 'nav-items'}>
        {navigation.map(({title,path}) => <NavLink className="nav-link" key={path} to={path} end onClick={close}>{title}</NavLink>)}
      </nav>
    </div>
  </header>
}

function Footer() {
  const footer = useRef<HTMLElement>(null)
  useGSAP(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.footer-inner > *', { y: 8, stagger: .055, duration: .38,
        clearProps: 'transform', scrollTrigger: { trigger: footer.current, start: 'top 96%', once: true } })
    })
    return () => motion.revert()
  }, { scope: footer })
  return <footer className="site-footer" ref={footer}><div className="footer-inner">
    <Link className="brand" to="/"><Logo/><span><strong>Nethma Janson</strong><small>Teaching e-Portfolio · ED4023</small></span></Link>
    <p>{profile.degree}<br/>Sri Lanka Institute of Information Technology</p>
    <nav aria-label="Portfolio information">{footerLinks.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</nav>
  </div></footer>
}

const principles = [
  [Users,'Constructivist Learning'],[Layers,'Gagné’s Nine Events of Instruction'],[BookOpen,'Content and Language Integrated Learning (CLIL)'],[Leaf,'Inclusive Education and SEN Support'],
] as const

const philosophyStatement = 'I believe learners understand Mathematics and the Physical Sciences by building on what they know, testing ideas and explaining their reasoning. Visual scaffolds, bilingual vocabulary support and constructive feedback help every learner take part.'

const academicHighlights = [
  [GraduationCap, 'B.Ed (Hons)', 'Physical Sciences'],
  [BookOpen, 'SLIIT', 'School of Education'],
  [ChartNoAxesColumnIncreasing, 'GPA', '3.71'],
  [Award, 'Dean’s List', 'Academic recognition'],
  [BriefcaseBusiness, 'O/L Mathematics', 'Current teaching appointment'],
] as const

function AboutPreview() {
  const media = useContext(PortfolioMedia)
  const photo = media.portrait?.find(available)
  return <section className="classic-about reveal home-anchor" id="about-me" aria-labelledby="about-preview-title">
    <svg className="classic-about-curves" viewBox="0 0 800 540" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 103c65-95 121-45 205-110M0 81c72-57 121-24 194-86M0 505c152-86 230 38 393 26s188-85 307-35c39 16 71 22 100 20M563 540c91-82 165-12 237-127"/>
    </svg>
    <div className="classic-about-grid">
      <div className="portrait-stage"><div className="portrait">
        {photo ? <img src={photo.localPath || photo.url} alt={photo.alt || photo.title} loading="lazy"/> : <ImageIcon size={62} strokeWidth={1.35} aria-label="Portrait pending"/>}
      </div></div>
      <div className="classic-about-copy">
        <h2 id="about-preview-title">About Me</h2>
        <p>I am a fourth-year Bachelor of Education (Hons) Physical Sciences undergraduate at SLIIT. My teaching practice at i-GATE College, Thalawathugoda, shaped my approach to inclusive, inquiry-driven Mathematics and Science teaching.</p>
        <Link className="text-link" to="/about-me">More About Me <ArrowRight size={16} aria-hidden="true"/></Link>
      </div>
      <div className="about-teaching-profile">
        <BriefcaseBusiness size={24} aria-hidden="true"/>
        <h3>O/L Mathematics</h3>
        <p>I teach in English and Sinhala.</p>
        <Link className="text-link" to="/professional-identity#teaching-experience">Read My Teaching Journey <ArrowRight size={16}/></Link>
      </div>
    </div>
  </section>
}

function PhilosophyPreview() {
  return <section className="philosophy-preview editorial-section classic-philosophy home-anchor" id="teaching-philosophy" aria-labelledby="philosophy-preview-title">
    <img className="philosophy-card-art" src={philosophyGeometryBooks} alt=""/>
    <div className="container editorial-split philosophy-editorial">
      <div className="philosophy-copy reveal">
        <h2 id="philosophy-preview-title">My Teaching Philosophy</h2>
        <p className="classic-motto">Engage <span>·</span> Explore <span>·</span> Excel</p>
        <p>{philosophyStatement}</p>
        <div className="principles">{principles.map(([Icon,label])=><div key={label}><span><Icon size={22} aria-hidden="true"/></span><strong>{label}</strong></div>)}</div>
        <Link className="text-link" to="/teaching-philosophy">Read My Teaching Philosophy <ArrowRight size={16} aria-hidden="true"/></Link>
      </div>
      <svg className="philosophy-trails" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">
        <path d="M227 61c124 34 194-86 285-41 37 18 65 50 108 42M122 344c92-13 132-55 269-38"/>
        <path d="M244 43c110 27 178-80 268-37 39 18 65 49 243 30M139 359c97-12 151-57 234-50 82 7 139 66 245 30"/>
      </svg>
    </div>
    <ol id="teaching-approach" className="teaching-path home-anchor" aria-label="My teaching approach">{teachingApproach.map(([Icon,title,copy])=>
      <li key={title}><Icon size={21} aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></li>
    )}</ol>
  </section>
}

const homeLinks = [
  [Compass, 'Learning Goals', 'Follow the three professional goals and their reviews.', '/learning-goals'],
  [BookOpen, 'Teaching Artefacts', 'Explore eight collections of classroom practice and reflection.', '/teaching-artefacts'],
  [Users, 'Feedback & Peer Review', 'See how mentor and peer feedback informs classroom decisions.', '/feedback'],
  [Calculator, 'Self-Assessment', 'Read the proposed self-scores and supporting evidence.', '/self-assessment'],
  [ChartNoAxesColumnIncreasing, 'SWOT Analysis', 'Explore my teaching strengths, areas for growth, and action strategies.', '/swot-analysis'],
  [GraduationCap, 'Professional Identity', 'Explore qualifications, teaching experience and school community.', '/professional-identity'],
] as const

function HeroBackdrop({portrait}: {portrait?: Media}) {
  if (!portrait) return null
  return <figure className="home-cover-photo">
    <img src={portrait.localPath || portrait.url} alt={portrait.alt || portrait.title} fetchPriority="high"/>
  </figure>
}

function Home() {
  const media = useContext(PortfolioMedia)
  const portrait = media.heroPortrait?.find(available)
  const cv = media.cv?.find(available)
  return <>
    <section className="hero classic-hero">
      <HeroAtmosphere/>
      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="eyebrow hero-intro"><span>ED4023</span> Teaching Portfolio</p>
          <h1>{profile.name}</h1>
          <p className="hero-subtitle">{profile.identity}</p>
          <p className="quote">A learner-centred educator dedicated to making Mathematics and the Physical Sciences meaningful, engaging and accessible through inclusive, evidence-informed teaching.</p>
          <div className="actions"><Link className="button gold" to="/teaching-artefacts">Explore My Portfolio <ArrowRight size={18}/></Link>
            {cv && <a className="button outline home-cv" href={cv.localPath || cv.url} download="Nethma-Janson-CV.pdf"><Download size={18} aria-hidden="true"/> Download CV <span>PDF</span></a>}
          </div>
          <p className="hero-role">{profile.role}</p>
          <p className="classic-cover">{academicDetails.specialization}</p>
          <p className="classic-cover">{profile.degree} <span>·</span> SLIIT <span>·</span> Year 4, Semester 1{profile.studentId && <> <span>·</span> {profile.studentId}</>}</p>
        </div>
        <HeroBackdrop portrait={portrait}/>
      </div>
    </section>
    <ul className="container academic-strip cover-highlights" aria-label="Academic and professional highlights">{academicHighlights.map(([Icon,label,detail])=><li key={label}><Icon size={22} aria-hidden="true"/><span><strong>{label}</strong><small>{detail}</small></span></li>)}</ul>
    <div className="container home-editorial" id="about-details"><AboutPreview/><PhilosophyPreview/></div>
    <section className="container classic-index"><h2 className="reveal">Explore the portfolio</h2><div className="card-grid">
      {homeLinks.map(([Icon,title,copy,to])=><Link className="card reveal classic-index-card" to={to} key={to}><Icon aria-hidden="true"/><h3>{title}</h3><p>{copy}</p><ArrowRight className="classic-card-arrow" size={18} aria-hidden="true"/></Link>)}
    </div></section>
    <EmbeddedSection id="acknowledgements"><Information section="thanks"/></EmbeddedSection>
  </>
}

const SectionContext = createContext('')

function EmbeddedSection({id, children}: {id: string; children: ReactNode}) {
  return <SectionContext.Provider value={id}>{children}</SectionContext.Provider>
}

const pageBanners: Record<string, string> = {
  '/about-me': aboutMeBanner,
  '/teaching-philosophy': philosophyBanner,
  '/learning-goals': learningGoalsBanner,
  '/teaching-artefacts': artefactsBanner,
  '/feedback': feedbackBanner,
  '/self-assessment': assessmentBanner,
  '/swot-analysis': swotBanner,
  '/professional-identity': identityBanner,
}

function Page({title, category, intro, children}: {title:string;category:string;intro?:string;children:ReactNode}) {
  const id = useContext(SectionContext)
  const { pathname } = useLocation()
  const banner = pageBanners[pathname.replace(/\/$/, '')]
  if (id) return <section className="container page-body portfolio-section" id={id} aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{title}</h2>
    {intro && <p className="lead">{intro}</p>}
    {children}
  </section>
  return <>
    <section className={banner ? 'page-banner page-banner-illustrated' : 'page-banner'}>
      {banner && <img className="page-banner-art" src={banner} alt="" fetchPriority="high"/>}
      <div className="container">
        <div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14}/><span>{category}</span></div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
    <div className="container page-body">{children}</div>
  </>
}

function AboutMe() {
  const media = useContext(PortfolioMedia)
  const philosophyPhoto = media['classroom-activities']?.find(entry => entry.localPath?.endsWith('/img-6663-students-blurred.jpg') && available(entry))
  return <Page title="About Me" category="Introduction">
    <section className="about-profile" aria-labelledby="about-profile-title">
      <div className="about-profile-photo"><img src={nethmaPortrait} alt="Nethma Janson in a pink saree"/></div>
      <div className="about-profile-copy">
        <h2 id="about-profile-title">HELLO, I'M NETHMA</h2>
        <p className="about-profile-lead"><strong>Teaching is where mathematical logic meets human potential.</strong></p>
        <p>I am a fourth-year undergraduate reading for a <strong>Bachelor of Education (Hons) in Physical Sciences</strong> at the <strong>Sri Lanka Institute of Information Technology (SLIIT)</strong>, earning <strong>Dean’s List</strong> recognition for academic excellence. Born and raised in <strong>Anuradhapura</strong>, I completed my G.C.E. Advanced Level studies in the Physical Science stream (Combined Mathematics, Physics, and Chemistry) at <strong>Swarnapali Balika National College, Anuradhapura</strong>, where serving as a <strong>Senior School Prefect</strong>—alongside competing as a <strong>Kyokushin karate green belt</strong> and <strong>chess player</strong>—instilled the discipline, composure, and goal-oriented mindset I bring into every classroom.</p>
        <p>My journey into secondary mathematics and science education grew from early university <strong>micro-teaching modules</strong> into teaching across <strong>Sri Lankan Local, Cambridge, and Edexcel</strong> syllabi in both English and Sinhala mediums. When I entered <strong>i-GATE College, Thalawathugoda</strong> for my undergraduate school teaching internship, observing my classroom practice led the school to appoint me as a <strong>secondary mathematics teacher</strong>.</p>
        <p>Across every class I lead, my focus rests on <strong>each and every student</strong>—nurturing genuine interest in mathematics, running structured weekly past-paper clinics with individualized marking and feedback, designing hands-on extra activities, and collaborating with assistant teachers to ensure students with special educational needs feel confident and included.</p>
      </div>
      <aside className="about-profile-facts" aria-label="Academic and professional highlights">
        <ul>
          {academicHighlights.slice(0, 4).map(([Icon, label, detail]) => <li key={label}>
            <Icon size={26} aria-hidden="true"/>
            <span><strong>{label}</strong><small>{detail}</small></span>
          </li>)}
          <li className="about-profile-role"><BriefcaseBusiness size={25} aria-hidden="true"/><strong>{profile.role}</strong></li>
        </ul>
      </aside>
    </section>
    <section className="about-philosophy" aria-labelledby="about-philosophy-title">
      <div className="about-philosophy-heading">
          <BookOpen size={29} aria-hidden="true"/>
          <h2 id="about-philosophy-title">My Teaching Philosophy</h2>
          <p><strong>Structured scaffolding. Inclusive encouragement. Measurable growth.</strong></p>
      </div>
      <div className="about-philosophy-feature">
        <img src={philosophyPhoto?.localPath || classroomPhoto} alt={philosophyPhoto ? 'Students working together on a hands-on classroom activity' : ''} loading="lazy"/>
      </div>
      <div className="about-philosophy-copy">
      <p>I believe that mathematics and the physical sciences are not isolated formulas to be memorized, but logical ways of making sense of the world. Many secondary students experience anxiety around abstract concepts in algebra, geometry, and physics because they encounter rules before understanding the underlying reasoning—or because academic language creates a barrier. My primary role as a Physical Science educator is to bridge that gap so every learner feels seen, supported, and capable of mastery.</p>
      <p>My classroom instruction is anchored in <strong>Gagné’s Nine Events of Instruction</strong> integrated with <strong>Content and Language Integrated Learning (CLIL)</strong> principles. Refined through my <strong>micro-teaching modules</strong> and daily teaching at <strong>i-GATE College</strong>, each lesson follows an intentional arc: gaining attention through visual hooks and real-world problems, presenting new concepts alongside explicit mathematical vocabulary and bilingual (English/Sinhala) scaffolds, guiding structured practice, and providing timely, constructive feedback.</p>
      <p>This belief in attentive, feedback-driven encouragement was powerfully affirmed when I launched a <strong>weekly past-paper program</strong> to raise student marks through the third term, supported by hands-on extra activities and individualized written feedback on every script. As learners saw concrete proof of their progress week by week, hesitant students began approaching mathematics with visible curiosity and determination—and those who initially struggled stayed engaged to master each concept. Equally, working closely alongside <strong>assistant teachers</strong> to observe, adapt tasks, and encourage <strong>students with special educational needs</strong> has shown me that when clear pedagogical structure meets genuine human care, every student can thrive.</p>
        <ul className="about-philosophy-principles" aria-label="Teaching principles">
          {principles.map(([Icon, label]) => <li key={label}><Icon size={22} aria-hidden="true"/><strong>{label}</strong></li>)}
        </ul>
        <Link className="button green" to="/teaching-philosophy">Read My Teaching Philosophy <ArrowRight size={16} aria-hidden="true"/></Link>
      </div>
    </section>
  </Page>
}

const philosophyTopics = [
  [Users, 'Student-Centered & Personalized Learning', 'Every student learns at their own pace and brings different strengths to secondary mathematics and science. Drawing on my growth from university micro-teaching modules to classroom practice at i-GATE College, Thalawathugoda, I guide students to actively build understanding rather than simply memorize formulas. Structured around Gagné’s Nine Events of Instruction and weekly past-paper practice with individualized marking and feedback, my lessons help each learner see clear proof of their progress and grow in confidence.'],
  [Compass, 'Inquiry-Based & Project-Based Learning', 'Students learn deeply when they investigate ideas, test reasoning, and connect concepts to real situations. In my lessons, I pair clear step-by-step scaffolding with hands-on extra activities, visual representations, and targeted problem-solving tasks that build student interest in mathematics. When learners actively explore patterns, proofs, and real-world applications, they develop stronger analytical reasoning and lasting problem-solving skills.'],
  [BookOpen, 'Inclusive & Culturally Responsive Learning', 'Following Content and Language Integrated Learning (CLIL) principles, I support secondary learners across English and Sinhala mediums by teaching subject concepts alongside clear academic vocabulary and structured language scaffolds. I pay close attention to individual student needs and collaborate with assistant teachers so students with special educational needs receive patient guidance, adapted tasks, and genuine encouragement to participate alongside their peers.'],
  [ShieldCheck, 'A Peaceful & Supportive Learning Environment', 'Meaningful learning happens in a calm, respectful classroom where students feel safe to ask questions and treat mistakes as steps toward mastery. In my weekly paper and feedback routines, I use constructive comments and extra activities to encourage learners who feel hesitant, helping them see tangible improvement through the third term without fear of falling behind.'],
  [GraduationCap, 'Commitment to Lifelong Learning', 'Teaching is a continuous process of reflection, refinement, and mentorship. Guided by SLIIT faculty and mentors—including Dr. Iresha Ratnayake, Dr. Harsha, Dr. Susil, Mrs. Lanka, and Ms. Chathuri Samarasinghe—as well as school colleagues at i-GATE College, I continually refine my CLIL lesson planning, classroom observation, and assessment practices so I can keep growing as an educator and inspire lifelong curiosity in my students.'],
] as const

function TeachingPhilosophy() {
  return <Page title="My Teaching Philosophy" category="Introduction">
    <div className="philosophy-reading">
      <p className="philosophy-reading-intro">I believe that mathematics and physical sciences are transformative journeys that train learners to reason logically, think critically, and become confident lifelong learners. As a B.Ed. (Hons) in Physical Sciences undergraduate at SLIIT and a Dean’s List scholar, my goal is to create a student-centered, inclusive, and CLIL-supported learning environment that nurtures curiosity, conceptual understanding, and steady growth for each and every student.</p>
      <div className="philosophy-topic-grid">
        {philosophyTopics.map(([Icon, title, description]) => <section className="card philosophy-topic" key={title}>
          <Icon size={25} aria-hidden="true"/>
          <h2>{title}</h2>
          <p>{description}</p>
        </section>)}
      </div>
      <p className="philosophy-reading-close">My teaching philosophy is rooted in the belief that secondary mathematics and physical science education should be structured, inclusive, and empowering. By combining Gagné’s Nine Events of Instruction, CLIL-informed teaching, attentive feedback, and care for every learner—including students with special needs—I aim to build both mathematical confidence and strong character in every student.</p>
    </div>
  </Page>
}

function Panel({title,children}: {title:string;children:ReactNode}) {
  return <section className="card reveal"><h2>{title}</h2>{children}</section>
}
function MediaList({items=[], featured=false, limit, summary}: {items?:Media[]; featured?: boolean; limit?: number; summary?: {stage: string; title: string}}) {
  const [selected, setSelected] = useState<Media>()
  const opener = useRef<HTMLButtonElement>(null)
  const source = selected && (selected.localPath || selected.url)
  const [loaded,setLoaded] = useState(false)
  const [failed,setFailed] = useState(false)
  const images = items.filter(entry => entry.kind === 'image' && available(entry))
  const imageIndex = selected ? images.indexOf(selected) : -1
  const visibleImages = new Set(images.slice(0,limit))
  const readyItems = items.filter(entry => available(entry) && (entry.kind !== 'image' || visibleImages.has(entry)))
  return <>
    {readyItems.length > 0 && <ul className={summary ? 'internship-evidence-list' : featured || readyItems.length === 1 ? 'evidence-gallery evidence-feature' : 'evidence-gallery'} data-count={readyItems.length}>{readyItems.map((entry,index)=>{
      const url = entry.localPath || entry.url
      const thumbnail = entry.thumbnail || (entry.kind === 'image' ? url : undefined)
      const label = { image: 'Photo', pdf: 'PDF', video: 'Video', link: 'Link', slides: 'PowerPoint' }[entry.kind]
      const Icon = entry.kind === 'video' ? Play : entry.kind === 'image' ? ImageIcon : FileText
      const card = summary ? <>
        <span className="internship-evidence-icon"><Icon size={24} aria-hidden="true"/></span>
        <span className="internship-evidence-copy">
          <small>{summary.stage} · {entry.kind === 'image' ? 'Photos' : label}</small>
          <strong>{summary.title}</strong>
          <span className="evidence-action">{entry.kind === 'image' ? `View gallery (${images.length})` : 'Preview PDF'} <ArrowRight size={15} aria-hidden="true"/></span>
        </span>
      </> : <><span className={entry.kind === 'pdf' || /certificate/i.test(entry.title) ? 'evidence-visual document-preview-art' : 'evidence-visual'} aria-hidden="true">
        {thumbnail ? <img src={thumbnail} alt="" loading="lazy" decoding="async"/> : <Icon size={32}/>}
        {thumbnail && entry.kind === 'video' && <span className="evidence-play"><Play size={18} fill="currentColor"/></span>}
      </span><span className="evidence-card-copy"><small data-document={entry.kind === 'pdf' || undefined}>{label}{entry.duration && ` · ${entry.duration}`}</small><strong>{entry.title}</strong>
        {entry.caption && <span className="evidence-caption">{entry.caption}</span>}
        <span className="evidence-action">{entry.kind === 'video' ? 'Watch video' : entry.kind === 'slides' ? 'Download presentation' : entry.kind === 'link' ? 'Open link' : entry.kind === 'pdf' ? 'Preview PDF' : 'View photo'} <ArrowRight size={15} aria-hidden="true"/></span>
      </span></>
      return <li key={entry.id ?? index}>{entry.kind === 'link' || entry.kind === 'slides' || entry.provider === 'external'
          ? <a className="evidence-card" href={url} download={entry.kind === 'slides' || undefined} rel="noreferrer" target="_blank">{card}</a>
          : <button className="evidence-card" type="button" onClick={event=>{opener.current=event.currentTarget;setLoaded(false);setFailed(false);setSelected(entry)}}>{card}</button>}</li>
    })}</ul>}
    {!summary && limit && images.length > limit && <button className="button green gallery-open" type="button" onClick={event=>{opener.current=event.currentTarget;setLoaded(false);setFailed(false);setSelected(images[0])}}>View photo gallery ({images.length}) <ArrowRight size={16}/></button>}
    {imageIndex >= 0 && <Suspense fallback={<p role="status">Opening photo gallery…</p>}><PhotoViewer items={images} index={imageIndex} onClose={()=>{
      setSelected(undefined)
      opener.current?.focus()
    }}/></Suspense>}
    <Dialog.Root open={Boolean(selected && imageIndex < 0)} onOpenChange={open=>{if(!open)setSelected(undefined)}}>
      <Dialog.Portal><Dialog.Overlay className="dialog-overlay"/>
        <Dialog.Content className={selected?.kind === 'pdf' ? 'media-dialog pdf-dialog' : 'media-dialog'} onCloseAutoFocus={event=>{event.preventDefault();opener.current?.focus()}}>
          <div className="dialog-head"><Dialog.Title>{selected?.title}</Dialog.Title><Dialog.Close aria-label="Close media preview"><X/></Dialog.Close></div>
          <Dialog.Description className={selected?.caption?'':'sr-only'}>{selected?.caption || 'Preview this approved portfolio evidence.'}</Dialog.Description>
          {selected?.kind !== 'pdf' && !loaded && !failed && <p role="status">Loading preview…</p>}
          {failed && <p role="status">The preview could not be loaded.</p>}
          {selected && source && !failed && (selected.kind==='pdf'
            ? <Suspense fallback={<p role="status">Opening document…</p>}><DocumentPreview source={source} key={source}/></Suspense>
            : selected.kind==='video' && (selected.provider==='local'||/\.mp4(?:$|\?)/i.test(source))
              ? <video src={source} poster={selected.thumbnail} controls playsInline preload="metadata" onLoadedMetadata={()=>setLoaded(true)} onError={()=>setFailed(true)}>{selected.captions && <track kind="captions" src={selected.captions.url} srcLang={selected.captions.language} label={selected.captions.label}/>}</video>
              : <iframe src={source} title={selected.title} allowFullScreen loading="lazy" onLoad={()=>setLoaded(true)}/>)}
          {selected?.transcript && <details className="media-transcript"><summary>Transcript</summary><p>{selected.transcript}</p></details>}
          <div className="viewer-actions">
            {source && <><a className="text-link" href={source} target="_blank" rel="noreferrer">{selected?.kind==='image'?'Open full-size photo':'Open original'} <ArrowRight size={16}/></a><a className="text-link" href={source} download><Download size={16}/> Download</a></>}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </>
}

const artefactIcons = [Compass,BookOpen,Users,Sigma,Layers,Play,Award,FileText]
const artefactPath = '/teaching-artefacts'
function artefactLink(slug: string) {
  return artefactPath + '#' + slug
}

const evidenceKeys: Record<string, string[]> = {
  'visual-teaching-aids': ['visual-teaching-aids','paper-models','classroom-activities'],
  'past-paper-program': ['self-assessment'],
}

const artefactCoverFiles: Record<string, string> = {
  'classroom-progression': 'img-6666-students-blurred.jpg',
  'visual-teaching-aids': 'img-6325-students-blurred.jpg',
}

function artefactMedia(slug: string, media: Record<string, Media[]>) {
  return (evidenceKeys[slug] ?? [slug]).flatMap(key => media[key] ?? []).filter(available)
}

function Artefacts() {
  const media = useContext(PortfolioMedia)
  const { hash } = useLocation()
  const active = artefacts.find(item => '#' + item.slug === hash)
  const activeIndex = active ? artefacts.indexOf(active) : -1
  return <Page title="Teaching Artefacts" category="Teaching practice" intro="Eight collections of classroom evidence and four-part reflections.">
    {!active && <nav className="artefact-index" id="artefact-index" aria-label="Browse teaching artefacts">{artefacts.map((item, index) => {
      const Icon = artefactIcons[index]
      const items = artefactMedia(item.slug, media)
      const coverFile = artefactCoverFiles[item.slug]
      const preferredCover = coverFile ? items.find(entry => entry.localPath?.endsWith('/' + coverFile) && entry.thumbnail) : undefined
      const cover = preferredCover ?? items.find(entry => entry.thumbnail)
      return <Link className="artefact-tile" to={artefactLink(item.slug)} key={item.slug}>
        <span className={`artefact-cover${cover?.kind === 'pdf' ? ' document-cover' : ''}`}>{cover ? <img src={cover.thumbnail} alt="" loading="lazy"/> : <Icon size={36} aria-hidden="true"/>}</span>
        <span className="artefact-tile-copy"><small>Artefact {String(index + 1).padStart(2,'0')} · {item.category}</small><strong>{item.title}</strong><span>{item.description}</span>
        {items.length > 0 && <small>{items.length} evidence {items.length === 1 ? 'file' : 'files'}</small>}<span className="evidence-action">View evidence &amp; reflection <ArrowRight size={16}/></span></span>
      </Link>
    })}</nav>}
    {active && <section className="artefact-workspace" id={active.slug} aria-labelledby="selected-artefact-title" key={active.slug}>
      <Link className="text-link" to={artefactLink('artefact-index')}><ArrowLeft size={16}/> All artefacts</Link>
      <p className="eyebrow">Artefact {String(activeIndex + 1).padStart(2,'0')} · {active.category}</p>
      <h2 id="selected-artefact-title">{active.title}</h2>
      <p className="lead">{active.description}</p>
      <ArtefactEvidence item={active}/>
      <nav className="artefact-pagination" aria-label="Adjacent teaching artefacts">
        {activeIndex > 0 && <Link className="text-link" to={artefactLink(artefacts[activeIndex-1].slug)}><ArrowLeft size={16}/> Previous artefact</Link>}
        {activeIndex < artefacts.length-1 && <Link className="text-link" to={artefactLink(artefacts[activeIndex+1].slug)}>Next artefact <ArrowRight size={16}/></Link>}
      </nav>
    </section>}
  </Page>
}

function LegacyArtefact() {
  const { slug } = useParams()
  const item = artefacts.find(candidate => candidate.slug === slug)
  return item ? <Navigate to={artefactLink(item.slug)} replace/> : <NotFound/>
}

function ArtefactEvidence({item}: {item: typeof artefacts[number]}) {
  const media = useContext(PortfolioMedia)
  const details=artefactDetails[item.slug]
  const sourceReflection=draftArtefactReflections[item.slug]
  const entries=artefactMedia(item.slug, media)
  const isModels=item.slug==='visual-teaching-aids'
  const documents=['past-paper-program','geometry-textbook-analysis'].includes(item.slug)
  const pairedModels = [
    ['Water-level model', 'Use the marked scale to compare water levels and explain a measurement.', ['img-6875.webp','img-6876.mp4']],
    ['Fraction Demonstration', 'Use the equal pieces to show how each piece represents a fraction of the whole.', ['img-6877.webp','img-6878.mp4']],
    ['Handmade balance', 'Compare the two sides of a model balance and discuss what would make them equal.', ['img-6880.webp','img-6883.mp4']],
  ] as const
  const metadata = [['Grade level', details?.grade], ['Topic', details?.topic], ['Syllabus', details?.syllabus], ['Date', details?.date]].filter(([, value]) => value)
  return <>
    <Panel title={item.evidenceHeading}>
      {metadata.length > 0 && <dl className="stage-grid">{metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      {item.slug==='past-paper-program' && <><p>The weekly register records marks from the assessment routine. The internship report describes how recurring errors informed targeted reviews.</p><Link className="text-link" to="/learning-goals#smart-goals">Read the internship SMART goals report <ArrowRight size={16}/></Link></>}
      {item.slug==='geometry-textbook-analysis' && <p>The proposal and presentation describe the questions and planned comparison. The supplied work is at proposal stage.</p>}
      {entries.length === 0 ? <p>The written account below explains what this artefact documents. Supporting files are available for local review while release is being confirmed.</p>
        : !isModels && <MediaList items={entries} featured={documents}/>}
    </Panel>
    {isModels && <>
      <div className="card-grid model-groups">{pairedModels.map(([title,description,files])=><article className="card" key={title}><h3>{title}</h3><p>{description}</p>
        <MediaList items={entries.filter(entry=>files.some(file=>entry.localPath?.endsWith('/'+file)))}/></article>)}</div>
      <Panel title="Additional Models"><MediaList items={media['visual-teaching-aids'].filter(entry=>!pairedModels.some(([, ,files])=>files.some(file=>entry.localPath?.endsWith('/'+file))))} limit={4}/></Panel>
      {media['paper-models'].length > 0 && <Panel title="Work with Equations using Boats"><MediaList items={media['paper-models']} limit={4}/></Panel>}
      {media['classroom-activities'].length > 0 && <Panel title="Hands-on Mathematics activities"><MediaList items={media['classroom-activities']}/></Panel>}
    </>}
    <h2>Reflection</h2>
    <div className="card-grid two reflection-grid">{['What this artefact is','Why it was chosen','What I learned — theory and pupil learning','What I would do differently next time'].map((title,index)=>
      <article className="card" key={title}><h3>{title}</h3><p>{details?.reflections?.[index] || sourceReflection?.[index]}</p></article>)}</div>
    {(details?.goalIndexes?.length || details?.theories?.length || details?.references?.length) ? <Panel title="Connections to practice"><p>{details.theories?.join(' · ')}</p>{details.goalIndexes?.map(goalIndex=><p key={goalIndex}><Link className="text-link" to="/learning-goals">{goals[goalIndex].title}</Link></p>)}{details.references?.map(reference=><p key={reference}>{reference}</p>)}</Panel> : null}
  </>
}

const internshipStages = [
  [ClipboardList, 'Start of internship', 'Reviewed diagnostic marks, early classwork and lesson observations.'],
  [ChartNoAxesColumnIncreasing, 'Mid-internship', 'Used common paper errors to plan mini-reviews and set clearer roles during group activities.'],
  [CircleCheck, 'End of internship', 'The report describes stronger marks and engagement after combining weekly practice with hands-on tasks.'],
] as const

function InternshipProgress() {
  const media = useContext(PortfolioMedia)
  const assessment = media['self-assessment']
  const photos = media['end-of-internship']
  return <section className="internship-progress" aria-labelledby="internship-progress-title">
    <h3 id="internship-progress-title">My Internship Progress</h3>
    <ol className="review-timeline" aria-labelledby="internship-progress-title">
      {internshipStages.map(([Icon, title, description], index) => <li key={title}>
        <span className="internship-step" aria-hidden="true">0{index + 1}</span>
        <div className="internship-stage">
          <Icon size={26} aria-hidden="true"/>
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </li>)}
    </ol>
    {(assessment.some(available) || photos.some(available)) && <section className="internship-evidence" aria-labelledby="internship-evidence-title">
      <h4 id="internship-evidence-title">Supporting Evidence</h4>
      <div className="internship-evidence-grid">
        <MediaList items={assessment} summary={{stage: 'Mid-internship', title: 'Weekly assessment records'}}/>
        <MediaList items={photos} limit={1} summary={{stage: 'End of internship', title: 'Marked Mathematics papers'}}/>
      </div>
    </section>}
  </section>
}

function LearningGoals() {
  const media = useContext(PortfolioMedia)
  const internshipMedia = media['learning-goals']
  const evidenceLabels = ['View lesson plans', 'View weekly past-paper evidence', 'View visual support materials']
  return <Page title="Learning Goals & Progress" category="Professional learning" intro="Three goals connecting university training with classroom practice at i-GATE College.">
    <nav className="section-links jump-nav" aria-label="Learning goals sections">
      <Link to="/learning-goals#smart-goals">My Growth &amp; SMART Goals</Link>
      {goals.map((goal,index)=><Link key={goal.title} to={'/learning-goals#goal-' + (index + 1)}>Goal {index + 1}</Link>)}
    </nav>
    <section id="smart-goals" className="card smart-goals">
      <h2>My Growth &amp; SMART Goals</h2>
      <p>The internship report records two priorities for Grades 9–11 Mathematics and reviews progress at the start, midpoint, and end of the placement.</p>
      <div className="smart-layout">
        <div>
          <MediaList items={internshipMedia.filter(entry => entry.kind === 'pdf')}/>
        </div>
        <div className="smart-priorities">
          <article><h3>Raise marks through weekly past papers</h3><p>Track weekly scores against the baseline and use recurring errors to plan short review activities.</p><Link className="text-link" to={artefactLink('past-paper-program')}>Weekly past papers and assessment PDF <ArrowRight size={16}/></Link></article>
          <article><h3>Build interest through active learning</h3><p>Use hands-on models and group tasks, then review participation, task completion and student feedback.</p><Link className="text-link" to={artefactLink('visual-teaching-aids')}>Teaching aid photos and videos <ArrowRight size={16}/></Link></article>
        </div>
        <MediaList items={internshipMedia.filter(entry => entry.kind === 'image')}/>
      </div>
      <InternshipProgress/>
    </section>
    <h2>Portfolio Goals &amp; Progress</h2>
    <p>The weekly-paper priority carries into Portfolio Goal 2. Active learning also informs the lesson design and visual supports in Goals 1 and 3. The three sections below track the broader goals alongside the two internship priorities.</p>
    {goals.map((goal,index)=>{
      const reflection = finalGoalReflections[index]
      return <section id={'goal-' + (index + 1)} key={goal.title} className="card goal-card reveal">
        <div className="goal-heading"><Compass aria-hidden="true"/><div><p className="eyebrow">Goal {index + 1}</p><h3>{goal.title}</h3></div></div>
        <dl className="stage-grid goal-stages">{[['Initial goal',goal.initial],['Mid-semester review',goal.review],['Thoughtful revision',goal.revision],['End-of-semester outcome',reflection?.outcome || guideGoalOutcomes[index]]].map(([label,copy])=><div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}</dl>
        {reflection?.reflection && <p><strong>End-of-semester reflection</strong> {reflection.reflection}</p>}
        <Link className="button green" to={artefactLink(goal.artefactSlug)}>{evidenceLabels[index]} <ArrowRight size={16}/></Link>
      </section>
    })}
    <Panel title="Looking ahead"><p>My internship report identifies weekly diagnostic review and active, student-centred Mathematics lessons as routines to carry into future teaching.</p><Link className="text-link" to="/professional-identity#professional-development-plan">Read my development plan <ArrowRight size={16}/></Link></Panel>
  </Page>
}

function Assessment() {
  const total = weightedTotal(rubric.map(([, , weight, score]) => ({ weight, score })))
  const levels = ['Weak', 'Fair', 'Good', 'Very Good', 'Outstanding']
  return <Page title="Self-Assessment" category="ED4023 assessment" intro="Proposed self-scores against the official ED4023 criteria and weightings.">
    <div className="assessment-summary card">
      <div className="score-ring"><Suspense fallback={null}><RubricRing total={total}/></Suspense><div className="score-label"><strong>{total}</strong><span>out of 100</span></div></div>
      <div><p className="eyebrow">ED4023 weighted rubric</p><h2>Proposed self-assessment</h2><p>The blueprint proposes {total}/100 across eight criteria. Final scores require owner confirmation against the submitted evidence.</p></div>
    </div>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="ED4023 rubric table"><table className="assessment-table"><caption>Scores and supporting evidence</caption><thead><tr><th scope="col">Criterion and evidence</th><th scope="col">Score</th><th scope="col">Weight</th><th scope="col">Mark</th></tr></thead><tbody>
      {rubric.map(([name,,weight,score],index)=><tr key={name}><th scope="row"><strong>{name}</strong><p>{draftRubricJustifications[index]}</p><Link className="text-link" to={rubricEvidence[index][1]}>Review evidence <ArrowRight size={15}/></Link></th><td>{score} / 5<progress value={score} max={5} aria-label={name}/></td><td>{weight}</td><td>{weightedMark(score,weight)} / {5*weight}</td></tr>)}
    </tbody><tfoot><tr><th scope="row" colSpan={3}>Weighted total</th><td>{total} / 100</td></tr></tfoot></table></div>
    <details className="card rubric-details"><summary>Official performance descriptors</summary>{rubric.map(([name],index)=><section key={name}><h3>{name}</h3><dl className="stage-grid">{rubricDescriptors[index].map((description,level)=><div key={description}><dt>{5-level} / {levels[4-level]}</dt><dd>{description}</dd></div>)}</dl></section>)}</details>
    <section id="assessment-evidence" className="portfolio-section"><h2>Classroom assessment evidence</h2><p>Weekly tracking belongs with the past-paper programme.</p><Link className="text-link" to={artefactLink('past-paper-program')}>Open the weekly past-paper artefact <ArrowRight size={16}/></Link></section>
    <div className="card-grid two"><Panel title="Strengths"><p>The portfolio connects written lesson plans, hands-on materials and assessment to my teaching goals.</p></Panel><Panel title="Areas for improvement"><p>Extend the Physical Sciences evidence and use anonymized learning records to substantiate classroom and feedback outcomes.</p></Panel></div>
  </Page>
}

const experience = [
  ['University Micro-Teaching','SLIIT','Micro-teaching modules, instructional design, classroom explanations and reflective improvement.'],
  ['School Teaching Practice','i-GATE College, Thalawathugoda','Secondary Mathematics teaching, lesson planning, assessment, classroom management and mentor guidance.'],
  ['Private and Institute Teaching','English and Sinhala','Mathematics and Physical Sciences instruction across Sri Lankan Local, Cambridge and Pearson Edexcel curricula.'],
  ['Permanent O/L Mathematics Teaching','G.C.E. Ordinary Level','Following classroom observations during teaching practice, I was offered a permanent Mathematics teaching appointment. My teaching priorities include weekly past papers, diagnostic feedback, hands-on activities and assistant teacher collaboration.'],
]
function Experience() {
  return <><ol className="timeline">{experience.map(([title,context,copy])=><li key={title} className="reveal"><h3>{title}</h3><p className="eyebrow">{context}</p><p>{copy}</p></li>)}</ol>
    <Link className="text-link" to={artefactLink('classroom-progression')}>Classroom progression and evidence <ArrowRight size={16}/></Link></>
}

const teachingApproach = [
  [Compass, 'Engage through prior knowledge', 'I open lessons with a familiar phenomenon, visual puzzle or physical model. Learners’ initial explanations guide what I revisit.'],
  [BookOpen, 'Explore through language and inquiry', 'I combine Gagné’s Nine Events with CLIL. Vocabulary, sentence frames and English–Sinhala conceptual bridges help learners describe proofs and observations in their own words.'],
  [ChartNoAxesColumnIncreasing, 'Excel through formative feedback', 'Guided practice, weekly assessment and diagnostic feedback help me identify misconceptions. Hands-on activities give learners another way to test their ideas.'],
  [Users, 'Support participation', 'I collaborate with assistant teachers to adapt instructions, use visual scaffolds and differentiate activities when learners struggle to follow a task.'],
] as const

function LeadershipCards() {
  return <div className="card-grid"><Panel title="Senior School Prefect"><p>{academicDetails.secondarySchool}</p><p>School leadership provided opportunities to practice responsibility and support others.</p></Panel><Panel title="Kyokushin Karate"><p>Green belt and championship experience encouraged discipline and composure.</p></Panel><Panel title="Competitive Chess"><p>Championship experience developed strategic thinking and perseverance.</p></Panel></div>
}
function Identity() {
  const media = useContext(PortfolioMedia)
  const sections = [['qualifications','Qualifications'],['teaching-experience','Teaching Experience'],['achievements','Achievements'],['school-community','School Community'],['university-life','University Life'],['leadership','Leadership'],['concluding-reflection','Concluding Reflection'],['professional-development-plan','Development Plan'],['academic-integrity','Academic Integrity']]
  const school = media['school-community']
  const community = [
    ['School events and performances', media['school-events']],
    ['Teacher appreciation', school.filter(entry => /appreciation|plant gift/.test(entry.title.toLowerCase()))],
    ['Teachers’ Day and colleagues', school.filter(entry => !/appreciation|plant gift/.test(entry.title.toLowerCase()))],
  ] as const
  const cv = media.cv.find(available)
  const extracurricular = media['university-extracurricular']
  return <Page title="Professional Identity" category="Professional profile">
    <nav className="section-links jump-nav" aria-label="Professional identity sections">{sections.map(([id,label])=><Link key={id} to={'/professional-identity#'+id}>{label}</Link>)}</nav>
    <section id="qualifications" className="portfolio-section"><h2>Academic qualifications</h2><div className="card-grid two"><article className="card"><p className="eyebrow">2023–present</p><h3>SLIIT</h3><p>{profile.degree}<br/>Year 4, Semester 2 · GPA 3.71 · Dean’s List</p></article><article className="card"><p className="eyebrow">2020</p><h3>G.C.E. Advanced Level</h3><p>Swarnapali Balika National College, Anuradhapura<br/>Combined Mathematics, Physics and Chemistry</p></article></div></section>
    <section id="teaching-experience" className="portfolio-section"><h2>Teaching experience</h2><p className="lead">Secondary Mathematics and Physical Sciences education in English and Sinhala, across Local, Cambridge and Pearson Edexcel curricula.</p><Experience/></section>
    <section id="achievements" className="portfolio-section"><h2>Achievements and certificates</h2><p>Dean’s List recognition and a cumulative GPA of 3.71 are recorded in my CV.</p><MediaList items={media['academic-excellence'].filter(entry=>entry.kind==='image')} limit={3}/><Link className="text-link" to={artefactLink('academic-excellence')}>View all academic evidence <ArrowRight size={16}/></Link></section>
    <section id="school-community" className="portfolio-section"><h2>School community and internship</h2>
      {community.some(([,items])=>items.length) ? community.filter(([,items])=>items.length).map(([title,items])=><article className="card community-group" key={title}><h3>{title}</h3><MediaList items={items} limit={3}/></article>) : <p>My internship included classroom teaching, school events and collaboration with mentors and assistant teachers at i-GATE College.</p>}
    </section>
    <section id="university-life" className="portfolio-section">
      <h2>University life at SLIIT</h2>
      <p>My Physical Sciences cohort supported my growth through shared academic work, micro-teaching and university activities.</p>
      <MediaList items={media['university-life']} limit={3}/>
      {extracurricular.some(available) && <Panel title="Extracurricular Activity"><MediaList items={extracurricular}/></Panel>}
    </section>
    <section id="leadership" className="portfolio-section"><h2>Leadership and extracurricular development</h2><LeadershipCards/></section>
    <Development/>
    <Panel title="Academic referee"><p>{academicDetails.refereeName}<br/>{academicDetails.refereeTitle}</p>{cv && <a className="text-link" href={cv.localPath} download="Nethma-Janson-CV.pdf"><Download size={16}/> Download CV</a>}</Panel>
    <EmbeddedSection id="academic-integrity"><Information section="integrity"/></EmbeddedSection>
    <CurriculumTools/>
  </Page>
}

const mentor = [
  { title: 'School leadership and mentor observations', source: 'i-GATE College, Thalawathugoda', feedback: 'School leaders and mentors observed several lessons during teaching practice before offering the permanent O/L Mathematics role. They commended board organization, CLIL vocabulary support and classroom rapport. They suggested tighter pacing during hands-on transitions and stretch tasks for fast finishers.', response: 'The blueprint reports that I added timed activity checkpoints, introduced weekly past papers with individual feedback, and added extension challenges to worksheets.', links: [['Lesson plans', 'clil-lesson-plans'], ['Weekly assessment records', 'past-paper-program']] },
  { title: 'SLIIT faculty supervision', source: 'Dr. Iresha Ratnayake, Dr. Harsha, Dr. Susil, Mrs. Lanka and Ms. Chathuri Samarasinghe', feedback: 'Supervisors recognized alignment between curriculum objectives, micro-teaching structure and task design. They asked me to use observable pupil learning in the reflections.', response: 'The blueprint describes revisions that connect weekly paper scores, exit tickets and SEN task completion to Gagné’s events and CLIL. The assessment records and visual supports below are the related materials supplied for this portfolio.', links: [['Weekly assessment records', 'past-paper-program'], ['Inclusive teaching materials', 'inclusive-sen-collaboration']] },
]
const peerGiven = [
  ['Peer 1 · Newton’s Laws micro-teaching','The coin-and-card inertia demonstration and vector diagrams made the lesson clear. I suggested a two-column “Same Object vs. Different Objects” check before calculations to help learners distinguish action–reaction forces acting on separate bodies.'],
  ['Peer 2 · Quadratic graphs lesson plan','The progression from tables of values to plotting was clear. I suggested plotting one parabola by hand and comparing two more with a GeoGebra slider so learners could examine how coefficient a affects width and orientation within 40 minutes.'],
]
const peerReceived = [
  ['Worked-example lesson slides','Two slides presented dense text and several equations at once, making it hard to take notes.','The blueprint reports that multi-step derivations were split across slides and the transformations were annotated with colour-coded CLIL cues.'],
  ['Portfolio navigation and document context','Embedded PDFs took extra clicks to reach and needed context.','The portfolio now gives evidence a title and a preview, then places the four reflection prompts beneath each artefact’s evidence.'],
]
function Feedback({peer=false}:{peer?:boolean}) {
  const media = useContext(PortfolioMedia)
  const evidence = media[peer ? 'peer-evaluation' : 'mentor-feedback']
  const mentorDocuments = peer ? [] : media['mentor-master-teacher-feedback'].filter(available)
  return <Page title={peer?'Peer Evaluation':'Lecturer & Mentor Feedback'} category="Feedback & Peer Review">
    {peer ? <>
      <h3 id="feedback-given" className="home-anchor">Feedback given to two peers</h3>
      <div className="feedback-grid">{peerGiven.map(([title,copy])=><article className="card" key={title}><h4>{title}</h4><p>{copy}</p></article>)}</div>
      <h3 id="feedback-received" className="home-anchor">Feedback received and actions taken</h3>
      <div className="feedback-grid">{peerReceived.map(([title,feedback,response])=><article className="card" key={title}><h4>{title}</h4><dl className="feedback-response"><dt>Feedback received</dt><dd>{feedback}</dd><dt>Response</dt><dd>{response}</dd></dl></article>)}</div>
    </> : <>
      <p>These summaries follow the ED4023 portfolio blueprint. The links lead to the related classroom materials.</p>
      {mentor.map(({title, source, feedback, response, links})=><article className="card feedback-mentor" key={title}>
        <h3>{title}</h3><p className="eyebrow">{source}</p>
        <dl className="feedback-response"><dt>Feedback received</dt><dd>{feedback}</dd><dt>Response described in the blueprint</dt><dd>{response}</dd></dl>
        <div className="actions">{links.map(([label,slug])=><Link key={slug} className="text-link" to={artefactLink(slug)}>{label} <ArrowRight size={16}/></Link>)}</div>
      </article>)}
    </>}
    {(evidence.some(available) || mentorDocuments.length > 0) && <Panel title={peer ? 'Peer Evaluation Evidence' : 'Supervisor Feedback Evidence'}>
      {mentorDocuments.length > 0 ? <div className="mentor-evidence-grid">
        <MediaList items={evidence}/>
        <section aria-labelledby="mentor-master-feedback-title">
          <h3 id="mentor-master-feedback-title">Mentor Master Teachers’ Feedback</h3>
          <MediaList items={mentorDocuments} featured/>
        </section>
      </div> : <MediaList items={evidence}/>}
    </Panel>}
  </Page>
}

const roadmap=[
  ['Year 1','O/L Classroom Mastery & Data-Driven Remediation','Expand weekly past-paper practice, provide diagnostic feedback and develop CLIL worksheets and hands-on Mathematics activities.','Term-by-term progress, examination readiness and reduction in recurring errors where supported by data.'],
  ['Year 2','Inclusive & Digital Pedagogy','Collaborate with assistant teachers to develop tactile and visual resources, explore GeoGebra and PhET, and conduct classroom action research.','A documented teaching toolkit, completed inquiry and professional sharing.'],
  ['Year 3+','Leadership & Postgraduate Development','Mentor incoming student-teachers, contribute to assessment moderation and explore M.Ed or M.Sc studies in Science or Mathematics Education.','Mentoring participation, leadership contributions and progress toward postgraduate study.'],
]
function Development() {
  const icons = [BookOpen, Layers, Award]
  return <>
    <EmbeddedSection id="concluding-reflection"><Information section="reflection"/></EmbeddedSection>
    <section id="professional-development-plan" className="portfolio-section"><h2>Professional Development Plan</h2>
      <ol className="roadmap">{roadmap.map(([year,title,action,indicator],index)=>{
        const Icon=icons[index]
        return <li className="card reveal" key={year}><Icon size={24} aria-hidden="true"/><p className="eyebrow">{year}</p><h3>{title}</h3><p>{action}</p><p><strong>Indicators of success</strong><br/>{indicator}</p></li>
      })}</ol>
    </section>
  </>
}

function SwotAnalysis() {
  const icons = [Award, Compass, BookOpen, ShieldCheck]
  return <Page title="Professional SWOT Analysis" category="SWOT Analysis" intro="Nethma Sewmini Janson | Secondary Mathematics & Physical Science Educator">
    <p className="eyebrow">B.ED. (HONS) IN PHYSICAL SCIENCES | ED4023 TEACHING E-PORTFOLIO</p>
    <p className="lead">{swotIntro}</p>
    <section className="portfolio-section" aria-labelledby="swot-matrix-title">
      <h2 id="swot-matrix-title">1. Four-Quadrant SWOT Matrix</h2>
      <div className="card-grid two swot-grid">
        {swotQuadrants.map(({factor, title, points}, index) => {
          const Icon = icons[index]
          return <article className="card swot-quadrant" key={title}>
            <p className="eyebrow">{factor}</p>
            <h3><Icon size={22} aria-hidden="true"/>{title}</h3>
            <ul>{points.map(([label, description]) => <li key={label}><strong>{label}:</strong> {description}</li>)}</ul>
          </article>
        })}
      </div>
    </section>
    <section className="portfolio-section" aria-labelledby="swot-actions-title">
      <h2 id="swot-actions-title">2. Strategic Action Plan (Turning Reflection into Practice)</h2>
      <div className="card-grid two swot-grid">
        {swotStrategies.map(([title, pairing, action, evidence]) => <article className="card swot-strategy" key={title}>
          <h3>{title}</h3>
          <p>{pairing}</p>
          <dl>
            <dt>Concrete Action Strategy</dt><dd>{action}</dd>
            <dt>Evidence in e-Portfolio</dt><dd>{evidence}</dd>
          </dl>
        </article>)}
      </div>
    </section>
    <Panel title="Reflective Synthesis"><p>{swotSynthesis}</p></Panel>
    <Link className="text-link" to="/professional-identity#professional-development-plan">Read my Professional Development Plan <ArrowRight size={16} aria-hidden="true"/></Link>
  </Page>
}

const curriculumTools = [
  [BookOpen, 'Sri Lankan curriculum', 'National Institute of Education syllabuses', 'https://nie.lk/selesyll'],
  [GraduationCap, 'Cambridge International', 'Cambridge IGCSE Mathematics resources', 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/endorsed-resources/'],
  [BookOpen, 'Pearson Edexcel', 'International GCSE qualifications', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses.html'],
  [Calculator, 'GeoGebra', 'Graphing, geometry and calculator tools', 'https://www.geogebra.org/calculator'],
  [Play, 'PhET Interactive Simulations', 'Interactive science and mathematics activities', 'https://phet.colorado.edu/'],
] as const

function CurriculumTools() {
  return <section id="curriculum-tools" className="portfolio-section" aria-labelledby="curriculum-tools-title">
    <h2 id="curriculum-tools-title">Curriculum and teaching tools</h2>
    <p>The curriculum links relate to my teaching contexts. GeoGebra and PhET are resources identified for future development.</p>
    <div className="card-grid curriculum-cards">{curriculumTools.map(([Icon, title, description, href])=>
      <a className="card curriculum-card" key={href} href={href}>
        <span className="home-detail-icon"><Icon size={22} aria-hidden="true"/></span>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="evidence-action">Open resource <ArrowRight size={16} aria-hidden="true"/></span>
      </a>
    )}</div>
  </section>
}
function Information({section}:{section:string}) {
  if (section==='reflection') return <Page title="Concluding Reflection" category="Assessment & PDP"><Panel title="From micro-teaching to the O/L classroom"><p>I progressed from university micro-teaching to a permanent O/L Mathematics role after teaching practice at i-GATE College. That journey helped me connect structured lesson design and CLIL language support with careful observation of individual learners.</p><p>Weekly assessment, constructive feedback and collaboration with assistant teachers are central to the inclusive classroom I want to build. I plan to refine diagnostic assessment and extend hands-on inquiry across Mathematics and Physical Sciences.</p></Panel></Page>
  if (section==='integrity') return <Page title="Academic Integrity & Pupil Consent" category="Ethical practice"><div className="card-grid two"><Panel title="Original work and attribution"><BookOpen/><p>I reference the theories, materials and curricula that inform my teaching. Each artefact includes its context and the evidence it supports.</p></Panel><Panel title="Pupil privacy and permission"><ShieldCheck/><p>Identifiable classroom material requires institutional permission and parental consent where applicable. Pupil names, admission numbers and sensitive records are kept private.</p></Panel></div></Page>
  if (section==='thanks') return <Page title="Acknowledgements" category="Portfolio information">
    <div className="acknowledgement-copy">
      <p>I want to thank Dr. Iresha Ratnayake, Dr. Harsha, Dr. Susil, Mrs. Lanka, Ms. Chathuri Samarasinghe, and the SLIIT School of Education academic panel and lecturers for their guidance in pedagogy, micro-teaching and research.</p>
      <p>I am grateful to the principal, mentor teachers and assistant teachers at i-GATE College, Thalawathugoda, for supporting me during teaching practice, and to my family for their encouragement throughout my studies.</p>
    </div>
    <img className="acknowledgement-art" src={acknowledgementsArt} alt="" loading="lazy" decoding="async"/>
  </Page>
  return null
}

function NotFound() {return <Page title="Page not found" category="Navigation"><Link className="button green" to="/"><ArrowLeft size={17}/> Return home</Link></Page>}

const legacyRoutes = {
  '/about': '/about-me',
  '/acknowledgements': '/#acknowledgements',
  '/teaching-experience': '/professional-identity',
  '/recorded-lessons': artefactLink('classroom-teaching-videos'),
  '/teaching-resources': '/teaching-artefacts',
  '/certificates': artefactLink('academic-excellence'),
  '/leadership': '/professional-identity',
  '/feedback-peer-review': '/feedback',
  '/peer-evaluation': '/feedback#peer-evaluation',
  '/research': artefactLink('geometry-textbook-analysis'),
  '/concluding-reflection': '/professional-identity#concluding-reflection',
  '/professional-development': '/professional-identity#professional-development-plan',
  '/professional-development-plan': '/professional-identity#professional-development-plan',
  '/academic-integrity': '/professional-identity#academic-integrity',
  '/references': '/professional-identity#curriculum-tools',
}

function Layout() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef(new Map<string,number>())
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  useEffect(()=>{
    window.scrollTo(0,navigationType === "POP" ? scrollPositions.current.get(location.key) ?? 0 : 0)
    if (!first.current) main.current?.focus({preventScroll:true})
    first.current=false
    const label=location.pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-',' ')
    document.title=label ? label.replace(/\b\w/g,character=>character.toUpperCase())+' | Nethma Janson' : 'Nethma Janson | Teaching e-Portfolio'
    const summary=main.current?.querySelector('.page-banner p, .hero .quote')?.textContent
    const description=summary || 'Explore Nethma Janson’s ED4023 teaching portfolio for Mathematics and Physical Sciences education.'
    document.querySelector('meta[name="description"]')?.setAttribute('content',description)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title)
    if (profile.canonicalOrigin) {
      const canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link')
      canonical.rel='canonical'
      canonical.href=new URL(location.pathname,profile.canonicalOrigin).href
      document.head.append(canonical)
    }
    const positions=scrollPositions.current
    const remember=()=>positions.set(location.key,window.scrollY)
    window.addEventListener("scroll",remember,{passive:true})
    return ()=>window.removeEventListener("scroll",remember)
  },[location.key,location.pathname,navigationType])
  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    if (target instanceof HTMLDetailsElement) target.open = true
    target.scrollIntoView()
    const focusTarget = target.querySelector<HTMLElement>('summary, h2, h3') ?? target
    if (focusTarget.tagName !== 'SUMMARY') focusTarget.tabIndex = -1
    focusTarget.focus({ preventScroll: true })
  }, [location.key, location.hash])
  usePortfolioMotion(main, location.pathname)
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" ref={main} tabIndex={-1}><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about-me" element={<AboutMe/>}/>
    <Route path="/teaching-philosophy" element={<TeachingPhilosophy/>}/>
    <Route path="/learning-goals" element={<LearningGoals/>}/>
    <Route path={artefactPath} element={<Artefacts/>}/>
    <Route path={artefactPath + '/:slug'} element={<LegacyArtefact/>}/>
    <Route path="/feedback" element={<Page title="Feedback & Peer Review" category="Reflective practice">
      <nav className="section-links jump-nav" aria-label="Feedback sections"><Link to="/feedback#mentor-feedback">Lecturer & mentor feedback</Link><Link to="/feedback#feedback-given">Feedback given</Link><Link to="/feedback#feedback-received">Feedback received and actions</Link></nav>
      <EmbeddedSection id="mentor-feedback"><Feedback/></EmbeddedSection>
      <EmbeddedSection id="peer-evaluation"><Feedback peer/></EmbeddedSection>
    </Page>}/>
    <Route path="/self-assessment" element={<Assessment/>}/>
    <Route path="/swot-analysis" element={<SwotAnalysis/>}/>
    <Route path="/future-pdp" element={<Navigate to={{pathname: '/professional-identity', hash: location.hash || '#concluding-reflection'}} replace/>}/>
    <Route path="/professional-identity" element={<Identity/>}/>
    {Object.entries(legacyRoutes).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace/>}/>)}
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></>
}
export default function App() {
  const [portfolioMedia, setPortfolioMedia] = useState(media)

  useEffect(() => {
    if (import.meta.env.DEV) return
    const controller = new AbortController()
    void fetch('/api/lecturer?action=status', { signal: controller.signal, cache: 'no-store' })
      .then(async response => {
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return
        const { files } = await response.json() as { files?: Record<string, string | null> }
        if (files && Object.keys(files).length && !controller.signal.aborted) {
          setPortfolioMedia(buildResourceMedia(files))
        }
      })
      .catch(() => {
        // The public portfolio remains usable when lecturer access is unavailable.
      })
    return () => controller.abort()
  }, [])

  return <PortfolioMedia.Provider value={portfolioMedia}><BrowserRouter><Layout/></BrowserRouter></PortfolioMedia.Provider>
}










