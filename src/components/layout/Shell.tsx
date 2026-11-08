import { AnimatePresence, motion } from 'framer-motion'
import { Bot, LayoutDashboard, Landmark, LogOut, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { home } from '../../utils/roles'
import LogoMark from '../ui/LogoMark'
import CommandPalette from './CommandPalette'
import Notifications from './Notifications'
export const Logo = () => (
  <Link to="/" aria-label="BMSCE Academic AI home" className="flex items-center gap-3"><motion.span whileHover={{ rotate: -6, scale: 1.08 }} className="block"><LogoMark size={38} /></motion.span>
    <span className="leading-none"><span className="block text-[17px] font-extrabold tracking-[.18em]">BMSCE</span><span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.32em] text-brand">Academic AI</span></span></Link>)
export const ThemeBtn = () => { const { dark, toggleTheme } = useApp(); return <button aria-label="Toggle theme" onClick={toggleTheme} className="btn-ghost !px-2.5">{dark ? <Sun size={16} /> : <Moon size={16} />}</button> }
function SideNav({ onGo }: { onGo?: () => void }) {
  const { user } = useApp()
  const items: [typeof Bot, string, string][] = [[LayoutDashboard, 'Dashboard', home(user!.role)], [Landmark, 'Academic Details', '/academic'], [Bot, 'AI Assistant', '/subject/ai501/ai']]
  return <nav className="space-y-1">{items.map(([I, l, to]) => <NavLink key={l} to={to} onClick={onGo} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${isActive ? 'border border-brand/30 bg-brand/15 text-brand' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}><I size={16} />{l}</NavLink>)}</nav>
}
export default function Shell() {
  const { user, logout } = useApp(); const nav = useNavigate(); const loc = useLocation(); const [drawer, setDrawer] = useState(false)
  return (<div className="min-h-screen">
    <header className="sticky top-0 z-30 border-b border-[#F1E6D8] bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0604]/70">
      <div className="mx-auto flex max-w-[110rem] items-center justify-between gap-3 px-4 py-3 sm:px-8"><div className="flex items-center gap-2"><button className="btn-ghost !px-2.5 md:hidden" aria-label="Open menu" onClick={() => setDrawer(true)}><Menu size={16} /></button><Logo /></div>
        <div className="flex items-center gap-2"><span className="muted hidden text-sm lg:block">{user?.name} · {user?.role}</span><CommandPalette /><Notifications /><ThemeBtn />
          <button className="btn-ghost" aria-label="Sign out" onClick={() => { logout(); nav('/') }}><LogOut size={16} /></button></div></div></header>
    <AnimatePresence>{drawer && <><motion.div className="fixed inset-0 z-40 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
      <motion.aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white p-4 dark:bg-[#120C08]" initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} transition={{ type: 'tween', duration: 0.2 }}>
        <div className="mb-4 flex items-center justify-between"><Logo /><button aria-label="Close menu" onClick={() => setDrawer(false)}><X size={18} /></button></div><SideNav onGo={() => setDrawer(false)} /></motion.aside></>}</AnimatePresence>
    <div className="mx-auto flex max-w-[110rem] gap-8 px-4 py-8 sm:px-8"><aside className="sticky top-24 hidden h-fit w-56 shrink-0 md:block"><SideNav /><div className="card mt-6 !p-3 text-xs hover:translate-y-0"><p className="text-sm font-semibold">{user?.name}</p><p className="muted capitalize">{user?.role} · BMSCE</p><p className="muted mt-2">Press <kbd className="rounded border px-1">Ctrl K</kbd> to search</p></div></aside>
      <motion.main key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="min-w-0 flex-1"><Outlet /></motion.main></div></div>)
}
