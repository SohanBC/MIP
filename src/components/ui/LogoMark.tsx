import { useId } from 'react'
// BMSCE Academic AI mark: graduation cap (academics) with an AI spark in its centre.
export default function LogoMark({ size = 36 }: { size?: number }) {
  const id = useId().replace(/:/g, '')
  return (<svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="BMSCE Academic AI logo" className="shrink-0 drop-shadow-[0_6px_14px_rgba(255,138,0,.45)]">
    <defs><linearGradient id={`g${id}`} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse"><stop stopColor="#FFB340" /><stop offset="1" stopColor="#FF7A00" /></linearGradient>
      <linearGradient id={`s${id}`} x1="20" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
    <rect width="40" height="40" rx="11" fill={`url(#g${id})`} /><rect width="40" height="20" rx="11" fill={`url(#s${id})`} />
    <path d="M12 19.2v5.6c0 2.1 3.6 3.7 8 3.7s8-1.6 8-3.7v-5.6l-8 3.9z" fill="#1A0E04" />
    <path d="M20 8.5 35 16 20 23.5 5 16z" fill="#1A0E04" />
    <path d="M20 11.8l1.4 2.8 2.8 1.4-2.8 1.4-1.4 2.8-1.4-2.8-2.8-1.4 2.8-1.4z" fill="#FFB340" />
    <path d="M33 16.8v8" stroke="#1A0E04" strokeWidth="1.8" strokeLinecap="round" /><circle cx="33" cy="26.4" r="1.8" fill="#1A0E04" /></svg>)
}
