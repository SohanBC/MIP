// Centralised mock data. Replace with API responses later (see services/api.ts).
import { Doc, Msg, Notice, Subject, User } from '../types'
export const users: User[] = [
  { id: '1', name: 'Dr. Admin', email: 'admin@bmsce.ac.in', role: 'admin' },
  { id: '2', name: 'Prof. Rao', email: 'faculty@bmsce.ac.in', role: 'faculty' },
  { id: '3', name: 'Sohan', email: 'student@bmsce.ac.in', role: 'student' }]
const raw: [number, string, string][] = [
  [1,'MA101','Engineering Mathematics I'],[1,'PH101','Engineering Physics'],[1,'CS101','Programming in C'],
  [2,'MA201','Engineering Mathematics II'],[2,'EE201','Basic Electrical Engineering'],[2,'CS201','Data Structures'],
  [3,'CS301','Discrete Mathematics'],[3,'CS302','Digital Design'],[3,'CS303','Object Oriented Programming'],
  [4,'CS401','Design and Analysis of Algorithms'],[4,'CS402','Operating Systems'],[4,'CS403','Microcontrollers'],
  [5,'AI501','Artificial Intelligence'],[5,'CS502','Database Management Systems'],[5,'CS503','Computer Networks'],[5,'CS504','Software Engineering'],
  [6,'CS601','Machine Learning'],[6,'CS602','Compiler Design'],[6,'CS603','Cloud Computing'],
  [7,'CS701','Deep Learning'],[7,'CS702','Big Data Analytics'],[7,'CS703','Cyber Security'],
  [8,'CS801','Internship'],[8,'CS802','Project Work']]
export const subjects: Subject[] = raw.map(([semester, code, name]) => ({
  id: code.toLowerCase(), code, name, semester, description: `Course material, unit notes and past papers for ${name}.` }))
export const unitTitles = ['Foundations','Core Concepts','Techniques','Advanced Topics','Applications']
export const documents: Doc[] = subjects.flatMap((s) => [
  ...[1,2,3,4,5].map((u): Doc => ({ id: `${s.id}-n${u}`, title: `${s.name} – Unit ${u} Notes`, subjectId: s.id, semester: s.semester, unit: u, type: 'Notes', date: `2026-0${u}-12`, status: 'Published' })),
  ...[2024,2025,2026].map((y): Doc => ({ id: `${s.id}-p${y}`, title: `${y} Question Paper`, subjectId: s.id, semester: s.semester, unit: null, type: 'PYQ', date: `${y}-06-01`, status: 'Published' })),
  { id: `${s.id}-syl`, title: `${s.name} Syllabus`, subjectId: s.id, semester: s.semester, unit: null, type: 'Syllabus', date: '2026-01-05', status: 'Published' } as Doc])
export const suggested = ['Explain Alpha-Beta Pruning.','What are the topics in Unit 4?','Give me a summary of this unit.','What questions are repeated in previous year papers?']
// Mock RAG reply – swap for POST /api/chat
export const reply = (subjectId: string, q: string): Omit<Msg, 'id' | 'role'> => {
  const name = subjects.find((s) => s.id === subjectId)?.name ?? 'this subject'
  if (/alpha|beta|prun/i.test(q)) return { text: 'Alpha-Beta pruning is an optimisation of minimax that skips branches which cannot change the final decision. Alpha tracks the best value the maximiser can guarantee, and beta the best for the minimiser. When alpha ≥ beta, the remaining children are pruned. With good move ordering it searches about O(b^(d/2)) nodes.',
    sources: [{ doc: `${name} – Unit 2 Notes`, page: 12, excerpt: 'If alpha becomes greater than or equal to beta, the remaining successors of the node need not be examined…' }, { doc: '2025 Question Paper', page: 2, excerpt: 'Q3. Apply alpha-beta pruning to the given game tree and list the pruned nodes. (10 marks)' }] }
  return { text: `Based on the ${name} materials: this topic appears in Units 3 and 4 and is a frequent exam question. Start with the definitions, then work through the worked examples in the notes. This is a mock answer – a real RAG backend will replace it.`,
    sources: [{ doc: `${name} – Unit 4 Notes`, page: 7, excerpt: 'The key idea is to decompose the problem and reason over the resulting structure step by step…' }] }
}
export const seedNotices: Notice[] = [
  { id: 1, title: 'New PYQ added: 2026 Question Paper (Artificial Intelligence)', audience: 'all', createdAt: Date.now() - 2 * 3600e3 },
  { id: 2, title: 'Unit 4 notes for Database Management Systems were updated', audience: 'student', createdAt: Date.now() - 26 * 3600e3 },
  { id: 3, title: 'Semester 5 syllabus is now available', audience: 'all', createdAt: Date.now() - 72 * 3600e3 }]
