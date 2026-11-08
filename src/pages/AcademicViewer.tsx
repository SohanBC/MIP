import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Viewer from '../components/documents/Viewer'
import { academicItems } from '../data/academic'
import { getMeta, getPdf, seedDemo } from '../services/files'
export default function AcademicViewer() {
  const key = useParams().key!; const item = academicItems.find((i) => i.key === key)
  const [blob, setBlob] = useState<Blob | null | undefined>(undefined)
  useEffect(() => { seedDemo().then(() => getPdf(key)).then((b) => setBlob(b ?? null)) }, [key])
  if (!item) return <Viewer title="Not found" blob={null} fileName="" emptyText="This academic document does not exist." />
  if (blob === undefined) return <div className="grid h-screen place-items-center"><Loader2 className="animate-spin text-brand" /></div>
  const m = getMeta()[key]
  return <Viewer title={item.title} subtitle={m ? `Updated ${new Date(m.updatedAt).toLocaleDateString()}` : undefined} blob={blob} fileName={`${item.title}.pdf`} emptyText="This PDF has not been uploaded yet. Please check back later." />
}
