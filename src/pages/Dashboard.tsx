import { ArrowRight, BookOpen, Bot, FileText, History, ScrollText } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { subjects } from '../data/mock'
import { home } from '../utils/roles'
import { tileStyle } from '../utils/theme'
const hello = () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening' }
const actions = [[BookOpen, 'Browse Subjects', 'Explore every semester', '/semester/5'], [History, 'Continue Learning', 'Pick up where you left off', '/subject/ai501'], [ScrollText, 'Previous Year Questions', 'Practise with real papers', '/subject/ai501'], [Bot, 'Ask Academic AI', 'Cited answers in seconds', '/subject/ai501/ai']] as const
const explored = [100, 100, 85, 65, 40, 20, 10, 0]
export default function Dashboard() {
  const { user } = useApp()
  const recent: { id: string; title: string }[] = JSON.parse(localStorage.getItem('recent') || '[]')
  const chats = Object.keys(localStorage).filter((k) => k.startsWith('chats:')).flatMap((k) => { try { return (JSON.parse(localStorage.getItem(k) || '[]') as { title: string }[]).map((c) => c.title) } catch { return [] } }).slice(0, 3)
  if (user && user.role !== 'student') return <Navigate to={home(user.role)} replace />
  return (<div className="space-y-10">
    <div className="card overflow-hidden !border-brand/30 bg-gradient-to-br from-brand/20 via-brand/5 to-transparent !p-8 hover:translate-y-0"><div className="drift absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
      <h1 className="relative text-3xl font-bold sm:text-4xl">{hello()}, {user?.name} </h1><p className="muted relative mt-1">What would you like to learn today?</p>
      <Link to="/subject/ai501/ai" className="btn relative mt-6"><Bot size={16} />Ask Academic AI</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{actions.map(([I, t, d, to]) => <Link key={t} to={to} className="card group"><span className="mb-4 grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg" style={tileStyle(t)}><I size={20} /></span>
      <p className="font-semibold">{t}</p><p className="muted text-xs">{d}</p><ArrowRight size={16} className="mt-3 text-brand transition group-hover:translate-x-1" /></Link>)}</div>
    <section><h2 className="mb-4 text-xl font-bold">Select semester</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <Link key={n} to={`/semester/${n}`} className={`card ${n === 5 ? '!border-brand/50' : ''}`}>{n === 5 && <span className="pill absolute right-3 top-3 !py-0.5 text-[10px] text-brand">Current</span>}
          <p className="gradient-text text-4xl font-extrabold">{n}</p><p className="text-sm font-medium">Semester {n}</p><p className="muted text-xs">{subjects.filter((s) => s.semester === n).length} subjects</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"><div className="btn-grad h-full rounded-full" style={{ width: `${explored[n - 1]}%` }} /></div></Link>))}</div></section>
    <section className="grid gap-4 md:grid-cols-2">
      {[['Recently viewed', FileText, recent.length ? recent.map((r) => r.title) : ['Open any document and it will show up here']], ['Recent AI conversations', Bot, chats.length ? chats : ['Your AI conversations will appear here']]].map(([t, I, items]) => {
        const Icon = I as typeof Bot; return <div key={t as string} className="card hover:translate-y-0"><h3 className="mb-3 font-semibold">{t as string}</h3>
          {(items as string[]).map((x) => <div key={x} className="flex items-center gap-3 border-t border-black/5 py-2.5 text-sm first:border-0 dark:border-white/10"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand/10 text-brand"><Icon size={14} /></span>{x}</div>)}</div> })}</section></div>)
}
