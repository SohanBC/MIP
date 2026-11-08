// API abstraction layer. Each method mirrors a future Express endpoint.
import { documents, reply, seedNotices, subjects, users } from '../data/mock'
import { Doc, Msg, Notice, Role, Subject, User } from '../types'
const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms))
let docs = [...documents]
const readNotices = (): Notice[] => { try { const r = localStorage.getItem('notices'); if (r) return JSON.parse(r) } catch { /* ignore */ } return seedNotices }
const writeNotices = (n: Notice[]) => { localStorage.setItem('notices', JSON.stringify(n)); window.dispatchEvent(new Event('storage')) }
export const api = {
  async login(email: string, _password: string): Promise<User> { // POST /api/auth/login
    await wait(600); const u = users.find((x) => x.email === email.trim().toLowerCase())
    if (!u) throw new Error('Use a registered @bmsce.ac.in account.'); return u },
  async getSubjects(semester?: number): Promise<Subject[]> { // GET /api/subjects/:semesterId
    await wait(); return semester ? subjects.filter((s) => s.semester === semester) : subjects },
  async getDocuments(subjectId?: string, all = false): Promise<Doc[]> { // GET /api/documents
    await wait(); const v = all ? docs : docs.filter((d) => d.status !== 'Hidden'); return subjectId ? v.filter((d) => d.subjectId === subjectId) : v },
  async addDocument(d: Doc): Promise<Doc> { await wait(1200); docs = [d, ...docs]; return d }, // POST /api/documents
  async updateDocument(d: Doc): Promise<void> { await wait(600); docs = docs.map((x) => (x.id === d.id ? d : x)) }, // PUT /api/documents/:id
  async getNotices(role: Role): Promise<Notice[]> { const n = readNotices(); return role === 'admin' ? n : n.filter((x) => x.audience === 'all' || x.audience === role) }, // GET /api/notifications
  async sendNotice(n: Pick<Notice, 'title' | 'audience'>): Promise<Notice> { const m: Notice = { ...n, id: Date.now(), createdAt: Date.now() }; writeNotices([m, ...readNotices()]); return m }, // POST /api/notifications (admin only on the server)
  async deleteNotice(id: number): Promise<void> { writeNotices(readNotices().filter((x) => x.id !== id)) }, // DELETE /api/notifications/:id
  async addSubject(s: Subject): Promise<Subject> { await wait(400); subjects.push(s); return s }, // POST /api/subjects
  async deleteDocument(id: string): Promise<void> { await wait(300); docs = docs.filter((d) => d.id !== id) },
  async chat(subjectId: string, q: string): Promise<Omit<Msg, 'id' | 'role'>> { await wait(1400); return reply(subjectId, q) } // POST /api/chat
}
