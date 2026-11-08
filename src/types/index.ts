export type Role = 'admin' | 'faculty' | 'student'
export interface User { id: string; name: string; email: string; role: Role }
export interface Subject { id: string; code: string; name: string; semester: number; description: string }
export type DocType = 'Notes' | 'PYQ' | 'Syllabus' | 'Regulation' | 'Guidelines'
export interface Doc { id: string; title: string; subjectId: string; semester: number; unit: number | null; type: DocType; date: string; status: 'Published' | 'Processing' | 'Hidden'; source?: string }
export interface Source { doc: string; page: number; excerpt: string }
export interface Msg { id: number; role: 'user' | 'ai'; text: string; sources?: Source[] }
export interface Notice { id: number; title: string; audience: 'all' | 'student' | 'faculty'; createdAt: number }
