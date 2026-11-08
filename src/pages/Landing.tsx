import { motion } from 'framer-motion'
import gsap from 'gsap'
import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { ArrowRight, BookOpen, FileText, Menu, MessageSquare, ScrollText, ShieldCheck, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo, ThemeBtn } from '../components/layout/Shell'
import { subjects } from '../data/mock'
const Hero3D = lazy(() => import('../components/animations/Hero3D'))
const links = [['Home', '#top'], ['Features', '#features'], ['How It Works', '#how'], ['AI Assistant', '#ai']]
const float = (d: number) => ({ animate: { y: [0, -12, 0] }, transition: { duration: 5, repeat: Infinity, delay: d, ease: 'easeInOut' as const } })
const stats = [['24+', 'Subjects'], ['8', 'Semesters'], ['200+', 'Documents'], ['100%', 'Cited answers']]
const tile = 'mb-4 grid h-11 w-11 place-items-center rounded-xl border border-brand/30 bg-brand/15 text-brand'
export default function Landing() {
  const [m, setM] = useState(false)
  const show3d = window.innerWidth >= 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useLayoutEffect(() => { const c = gsap.context(() => { gsap.from('.hero-in', { y: 24, opacity: 0, duration: 0.7, stagger: 0.12 }) }); return () => c.revert() }, [])
  return (<div id="top" className="relative">
    <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" aria-hidden />
    <header className="mx-auto flex max-w-[88rem] items-center justify-between px-4 py-4 sm:px-8"><Logo />
      <nav className="pill !hidden gap-6 !px-5 !py-2 text-sm md:!flex">{links.map(([l, h]) => <a key={l} href={h} className="muted transition hover:text-brand">{l}</a>)}</nav>
      <div className="flex gap-2"><ThemeBtn /><Link to="/login" className="btn">Login</Link><button aria-label="Menu" className="btn-ghost !px-2.5 md:hidden" onClick={() => setM(!m)}>{m ? <X size={16} /> : <Menu size={16} />}</button></div></header>
    {m && <div className="card muted mx-4 mb-2 flex flex-col gap-3 text-sm md:hidden">{links.map(([l, h]) => <a key={l} href={h} onClick={() => setM(false)}>{l}</a>)}</div>}
    <section className="mx-auto grid max-w-[88rem] items-center gap-8 px-4 py-8 sm:px-8 lg:grid-cols-2 lg:py-12">
      <div>
        <h1 className="hero-in mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">Academic Journey, <span className="gradient-text">BMSCE</span></h1>
        <p className="hero-in muted mt-5 max-w-lg text-lg">Access academic resources, explore subject materials, find previous year question papers, and get intelligent answers from your academic documents in one unified platform.</p>
        <div className="hero-in mt-8 flex flex-wrap gap-3"><Link to="/login" className="btn !px-6 !py-3">Get Started<ArrowRight size={16} /></Link><a href="#features" className="btn-ghost !px-6 !py-3">Explore Platform</a></div></div>
      <div className="relative mx-auto w-full max-w-lg">
        <div className="relative grid h-72 place-items-center overflow-hidden sm:h-[30rem]" aria-hidden>
          {show3d ? <Suspense fallback={null}><div className="h-full w-full"><Hero3D /></div></Suspense> : <>
            <div className="drift absolute h-56 w-56 rounded-full bg-brand/40 blur-3xl" /><div className="drift absolute h-40 w-40 translate-x-16 translate-y-10 rounded-full bg-peach/70 blur-3xl" />
            <motion.div {...float(0)} className="relative grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br from-brand to-amber-300 text-white shadow-2xl shadow-brand/40"><Sparkles size={44} /></motion.div>
            {([['Notes', 'left-0 top-6', 0.5], ['PYQ', 'right-0 top-16', 1], ['PDF', 'left-6 bottom-6', 1.5]] as const).map(([t, pos, d]) => <motion.div key={t} {...float(d)} className={`card absolute ${pos} !p-3 text-sm font-semibold`}>{t}</motion.div>)}</>}</div></div></section>
    <section className="mx-auto max-w-[88rem] px-4"><div className="card grid grid-cols-2 gap-4 !p-6 text-center hover:translate-y-0 md:grid-cols-4">{stats.map(([n, l]) => <div key={l}><p className="gradient-text text-3xl font-extrabold">{n}</p><p className="muted text-sm">{l}</p></div>)}</div>
      <div className="relative mt-4 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"><div className="marquee flex gap-3">{[...subjects, ...subjects].map((s, i) => <span key={i} className="pill whitespace-nowrap">{s.name}</span>)}</div></div></section>
    <section id="features" className="mx-auto max-w-[88rem] px-4 py-14"><h2 className="text-3xl font-bold">Everything for your <span className="gradient-text">subjects</span></h2><p className="muted mb-8 mt-2">One place for notes, papers, documents and answers.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div id="ai" className="card md:col-span-2"><div className={tile}><MessageSquare size={20} /></div><h3 className="text-lg font-semibold">Academic AI with source citations</h3><p className="muted mt-1 text-sm">Ask a question and get an answer grounded in your subject’s documents, with the document name, page number and excerpt.</p>
          </div>
        <div className="card"><div className={tile}><BookOpen size={20} /></div><h3 className="font-semibold">Unit-wise notes</h3><p className="muted mt-1 text-sm">Every subject organised unit by unit.</p></div>
        <div className="card"><div className={tile}><ScrollText size={20} /></div><h3 className="font-semibold">Previous year papers</h3><p className="muted mt-1 text-sm">Question papers grouped by year.</p></div>
        <div className="card"><div className={tile}><FileText size={20} /></div><h3 className="font-semibold">Official documents</h3><p className="muted mt-1 text-sm">Syllabus, regulations and guidelines.</p></div>
        <div className="card"><div className={tile}><ShieldCheck size={20} /></div><h3 className="font-semibold">Role-based access</h3><p className="muted mt-1 text-sm">Separate views for students, faculty and admins.</p></div></div></section>
    <section id="how" className="mx-auto max-w-[88rem] px-4 py-10"><h2 className="mb-8 text-3xl font-bold">How it works</h2>
      <ol className="grid gap-4 md:grid-cols-3">{['Sign in with your BMSCE email', 'Pick your semester and subject', 'Read materials or ask the AI'].map((s, i) => <li key={s} className="card"><span className="grid h-10 w-10 place-items-center rounded-full border border-brand/40 bg-brand/15 font-bold text-brand">{i + 1}</span><p className="mt-4 font-medium">{s}</p></li>)}</ol></section>
    <section className="mx-auto max-w-[88rem] px-4 py-14"><div className="card overflow-hidden !border-brand/30 bg-gradient-to-br from-brand/20 via-brand/5 to-transparent !p-10 text-center hover:translate-y-0"><div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand/25 blur-3xl" />
      <h2 className="relative text-3xl font-bold">Ready to study smarter?</h2><p className="muted relative mt-2">Jump in with a login in one click.</p><Link to="/login" className="btn relative mt-6 !px-6 !py-3">Get Started<ArrowRight size={16} /></Link></div></section>
    <footer className="muted pb-10 text-center text-sm">BMSCE Academic AI · College mini-project</footer></div>)
}
