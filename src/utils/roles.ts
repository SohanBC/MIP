import { Role } from '../types'
export const home = (r: Role) => (r === 'admin' ? '/admin' : r === 'faculty' ? '/faculty' : '/dashboard')
