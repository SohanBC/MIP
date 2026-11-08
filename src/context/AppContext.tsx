import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { api } from '../services/api'
import { User } from '../types'
interface Ctx { user: User | null; dark: boolean; login: (e: string, p: string) => Promise<User>; logout: () => void; toggleTheme: () => void }
const C = createContext<Ctx>(null!)
export const useApp = () => useContext(C)
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => JSON.parse(localStorage.getItem('user') || 'null'))
  const [dark, setDark] = useState(() => localStorage.getItem('dark') !== '0')
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('dark', dark ? '1' : '0') }, [dark])
  const login = async (e: string, p: string) => { const u = await api.login(e, p); setUser(u); localStorage.setItem('user', JSON.stringify(u)); return u }
  const logout = () => { setUser(null); localStorage.removeItem('user') }
  return <C.Provider value={{ user, dark, login, logout, toggleTheme: () => setDark((d) => !d) }}>{children}</C.Provider>
}
