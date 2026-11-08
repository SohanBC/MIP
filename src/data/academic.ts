import { CalendarClock, CalendarDays, ClipboardList, Clock, FileCheck2, TrendingUp, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
export interface AcademicItem { key: string; title: string; desc: string; icon: LucideIcon }
export const academicItems: AcademicItem[] = [
  { key: 'cie', title: 'CIE Paper Pattern', desc: 'Continuous Internal Evaluation question paper format and marks split.', icon: ClipboardList },
  { key: 'see', title: 'SEE Paper Pattern', desc: 'Semester End Examination question paper pattern.', icon: FileCheck2 },
  { key: 'holidays', title: 'Holiday List', desc: 'Official academic year holidays.', icon: CalendarDays },
  { key: 'events', title: 'Events and Exam List', desc: 'Upcoming college events and examination schedule.', icon: CalendarClock },
  { key: 'placements', title: 'Placement Statistics', desc: 'Placement records, companies and packages.', icon: TrendingUp },
  { key: 'timetable', title: 'Time Table', desc: 'Class timetables for the semester.', icon: Clock },
  { key: 'faculty', title: 'Faculty Details', desc: 'Faculty members, departments and contact details.', icon: Users }]
