import { ReactElement } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Shell from './components/layout/Shell'
import { useApp } from './context/AppContext'
import { Role } from './types'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Semester from './pages/Semester'
import SubjectPage from './pages/SubjectPage'
import Assistant from './pages/Assistant'
import Admin from './pages/Admin'
import CustomCursor from './components/animations/CustomCursor'
import Academic from './pages/Academic'
import AcademicViewer from './pages/AcademicViewer'
import Faculty from './pages/Faculty'
import DocumentPage from './pages/DocumentPage'
import { home } from './utils/roles'
function Guard({ roles, children }: { roles?: Role[]; children: ReactElement }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to={home(user.role)} replace />
  return children
}
export default function App() {
  return (<><CustomCursor /><Routes>
    <Route path="/" element={<Landing />} /><Route path="/login" element={<Login />} />
    <Route element={<Guard><Shell /></Guard>}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/semester/:n" element={<Semester />} />
      <Route path="/subject/:id" element={<SubjectPage />} />
      <Route path="/subject/:id/ai" element={<Assistant />} />
      <Route path="/faculty" element={<Guard roles={['faculty']}><Faculty /></Guard>} />
      <Route path="/academic" element={<Academic />} />
      <Route path="/admin" element={<Guard roles={['admin']}><Admin /></Guard>} />
    </Route>
    <Route path="/document/:id" element={<Guard><DocumentPage /></Guard>} />
    <Route path="/academic/:key" element={<Guard><AcademicViewer /></Guard>} />
    <Route path="*" element={<Navigate to="/" replace />} /></Routes></>)
}
