import { useEffect, useRef } from 'react'
// Ring + dot cursor: the dot follows instantly, the ring trails and grows over clickable things.
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null); const dot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement; root.classList.add('has-cursor')
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, big = false
    const show = (v: string) => { if (ring.current) ring.current.style.opacity = v; if (dot.current) dot.current.style.opacity = v }
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; show('1')
      const b = !!(e.target as HTMLElement).closest?.('a,button,select,summary,label,[role=tab],[role=button]')
      if (b !== big) { big = b; ring.current?.classList.toggle('is-big', b) } }
    const hide = () => show('0')
    const tick = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', move); root.addEventListener('mouseleave', hide); raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); root.removeEventListener('mouseleave', hide); root.classList.remove('has-cursor') }
  }, [])
  return (<><div ref={ring} aria-hidden className="cursor-ring" /><div ref={dot} aria-hidden className="cursor-dot" /></>)
}
