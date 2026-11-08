import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Bot, Eye, EyeOff, GraduationCap, Loader2, Lock, Mail, ScrollText, ShieldCheck, Users } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Logo, ThemeBtn } from '../components/layout/Shell'
import { useApp } from '../context/AppContext'
import { Role } from '../types'
import { home } from '../utils/roles'
const roles: [Role, typeof Users, string][] = [['student', GraduationCap, 'Student'], ['faculty', Users, 'Faculty'], ['admin', ShieldCheck, 'Admin']]
const feats = [[BookOpen, 'Unit-wise notes', '5 units for every subject'], [ScrollText, 'Question papers', 'Grouped by year, 2024–2026'], [Bot, 'Cited AI answers', 'Document name and page number']] as const
const stats = [['24+', 'Subjects'], ['200+', 'Documents'], ['8', 'Semesters']]
export default function Login() {
  const { user, login } = useApp(); const nav = useNavigate()
  const [role, setRole] = useState<Role>('student'); const [email, setEmail] = useState('student@bmsce.ac.in'); const [pw, setPw] = useState('')
  const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState('')
  if (user) return <Navigate to={home(user.role)} replace />
  const go = async (em: string) => {
    setBusy(true); setErr('')
    try { const u = await login(em, pw || 'demo'); nav(home(u.role)) } catch (x) { setErr((x as Error).message); setBusy(false) } }
  const pick = (r: Role) => { setRole(r); setEmail(`${r}@bmsce.ac.in`) }
  const submit = (e: FormEvent) => { e.preventDefault(); go(email) }
  return (<div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
    <aside className="relative hidden overflow-hidden border-r border-white/10 bg-[#0A0604] p-12 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="drift absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand/25 blur-3xl" /><div className="drift absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-orange-500/25 blur-3xl" /><div className="grid-bg absolute inset-0 opacity-30" />
      <div className="relative"><Logo /></div>
      <div className="relative">
        <h2 className="text-4xl font-extrabold leading-tight xl:text-5xl">Study smarter with answers that <span className="text-peach">cite their sources.</span></h2>
        <div className="mt-8 max-w-sm space-y-3">{feats.map(([I, t, d], i) => (
          <motion.div key={t} animate={{ y: [0, -6, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }} style={{ marginLeft: i === 1 ? 40 : i === 2 ? 16 : 0 }}
            className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-xl"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/20"><I size={20} /></span><div><p className="font-semibold">{t}</p><p className="text-xs text-white/70">{d}</p></div></motion.div>))}</div></div>
      <div className="relative flex gap-3">{stats.map(([n, l]) => <div key={l} className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur"><p className="text-2xl font-extrabold">{n}</p><p className="text-xs text-white/70">{l}</p></div>)}</div></aside>
    <div className="relative grid place-items-center px-4 py-10"><div className="absolute right-4 top-4"><ThemeBtn /></div>
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="card w-full max-w-md space-y-5 !p-8 shadow-2xl hover:translate-y-0">
        <div className="lg:hidden"><Logo /></div>
        <div><h1 className="text-3xl font-extrabold">Welcome <span className="gradient-text">back</span></h1><p className="muted mt-1 text-sm">Sign in using your BMSCE College Account</p></div>
        <div role="tablist" aria-label="Choose role" className="grid grid-cols-3 gap-1 rounded-2xl bg-black/5 p-1 dark:bg-white/10">{roles.map(([r, I, l]) => (
          <button type="button" role="tab" aria-selected={role === r} key={r} onClick={() => pick(r)} className={`flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-medium transition ${role === r ? 'border border-brand/40 bg-brand/15 text-brand' : 'muted hover:text-brand'}`}><I size={14} />{l}</button>))}</div>
        <div className="space-y-3">
          <div className="relative"><Mail size={16} className="muted absolute left-3.5 top-3.5" /><input className="input !py-3 !pl-10" type="email" required placeholder="you@bmsce.ac.in" aria-label="College email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="relative"><Lock size={16} className="muted absolute left-3.5 top-3.5" /><input className="input !py-3 !pl-10 !pr-10" type={show ? 'text' : 'password'} placeholder="Password" aria-label="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <button type="button" aria-label="Show or hide password" onClick={() => setShow(!show)} className="muted absolute right-3.5 top-3.5 transition hover:text-brand">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></div>
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-[#FF8A00]" />Remember me</label><button type="button" className="font-medium text-brand" onClick={() => setErr('Password reset is disabled in demo mode. Any password works.')}>Forgot password?</button></div>
        {err && <p role="alert" className="rounded-xl bg-red-500/10 px-3 py-2 text-sm text-red-500">{err}</p>}
        <button className="btn w-full !py-3" disabled={busy}>{busy ? <Loader2 size={16} className="animate-spin" /> : null}Sign in<ArrowRight size={16} /></button>
        <div className="flex items-center gap-3 text-xs"><span className="h-px flex-1 bg-black/10 dark:bg-white/10" /><span className="muted">or</span><span className="h-px flex-1 bg-black/10 dark:bg-white/10" /></div>
        <button type="button" className="btn-ghost w-full !py-3" disabled={busy} onClick={() => go(`${role}@bmsce.ac.in`)}>Continue as demo {role}</button>
        <p className="muted text-center text-xs"> <Link to="/" className="text-brand">Back to home</Link></p></motion.form></div></div>)
}
