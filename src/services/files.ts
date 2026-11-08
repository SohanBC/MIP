// PDF storage. Browser IndexedDB for now; swap for upload/download endpoints
// (POST/GET /api/academic/:key, /api/documents/:id/file) when the backend exists.
export interface FileMeta { name: string; updatedAt: number }
const MK = 'acad-meta'
export const getMeta = (): Record<string, FileMeta> => { try { return JSON.parse(localStorage.getItem(MK) || '{}') } catch { return {} } }
const open = () => new Promise<IDBDatabase>((res, rej) => { const r = indexedDB.open('bmsce', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdfs'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) })
export async function savePdf(key: string, file: Blob, name?: string): Promise<void> {
  const db = await open()
  await new Promise<void>((res, rej) => { const t = db.transaction('pdfs', 'readwrite'); t.objectStore('pdfs').put(file, key); t.oncomplete = () => res(); t.onerror = () => rej(t.error) })
  if (!key.startsWith('doc:')) localStorage.setItem(MK, JSON.stringify({ ...getMeta(), [key]: { name: name ?? (file instanceof File ? file.name : key), updatedAt: Date.now() } }))
}
export async function getPdf(key: string): Promise<Blob | undefined> {
  const db = await open()
  return new Promise((res, rej) => { const r = db.transaction('pdfs').objectStore('pdfs').get(key); r.onsuccess = () => res(r.result as Blob | undefined); r.onerror = () => rej(r.error) })
}
export async function removePdf(key: string): Promise<void> {
  const db = await open()
  await new Promise<void>((res, rej) => { const t = db.transaction('pdfs', 'readwrite'); t.objectStore('pdfs').delete(key); t.oncomplete = () => res(); t.onerror = () => rej(t.error) })
  const m = getMeta(); delete m[key]; localStorage.setItem(MK, JSON.stringify(m))
}
// Builds a tiny valid one-page PDF so demo documents can be opened and downloaded.
export function makePdf(title: string, lines: string[]): Blob {
  const esc = (s: string) => s.replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '\\$&')
  let c = `BT /F1 20 Tf 60 780 Td (${esc(title)}) Tj /F1 12 Tf 0 -36 Td`
  lines.forEach((l) => { c += ` (${esc(l)}) Tj 0 -22 Td` }); c += ' ET'
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 5 0 R /Resources << /Font << /F1 4 0 R >> >> >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${c.length} >>\nstream\n${c}\nendstream`]
  let pdf = '%PDF-1.4\n'; const off: number[] = []
  objs.forEach((o, i) => { off.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n` })
  const x = pdf.length
  pdf += `xref\n0 6\n0000000000 65535 f \n${off.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`
  return new Blob([pdf], { type: 'application/pdf' })
}
export async function seedDemo(): Promise<void> {
  if (localStorage.getItem('acad-seeded')) return
  localStorage.setItem('acad-seeded', '1')
  const { academicItems } = await import('../data/academic')
  for (const it of academicItems) await savePdf(it.key, makePdf(it.title, [it.desc, '', 'Demo placeholder.', 'The admin can replace this with the official PDF.']), 'Demo placeholder.pdf')
}
