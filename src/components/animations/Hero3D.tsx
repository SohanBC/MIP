import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group, Mesh } from 'three'
function Orb() {
  const w = useRef<Mesh>(null)
  useFrame((_, d) => { if (w.current) { w.current.rotation.y += d * 0.4; w.current.rotation.x += d * 0.2 } })
  return (<group>
    <mesh><sphereGeometry args={[0.75, 32, 32]} /><meshStandardMaterial color="#FFB340" emissive="#FF8A00" emissiveIntensity={0.9} /></mesh>
    <mesh ref={w}><icosahedronGeometry args={[1.1, 1]} /><meshStandardMaterial color="#FFB340" emissive="#FF8A00" emissiveIntensity={0.7} wireframe /></mesh></group>)
}
const lines = [0.3, 0.1, -0.1, -0.3]
function Cards() {
  const g = useRef<Group>(null)
  useFrame((s) => { if (g.current) { g.current.rotation.y = s.clock.elapsedTime * 0.25; g.current.children.forEach((c, i) => { c.position.y = Math.sin(s.clock.elapsedTime + i) * 0.25 }) } })
  return (<group ref={g}>{[0, 1, 2, 3].map((i) => { const a = (i / 4) * Math.PI * 2
    return (<group key={i} position={[Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1]} rotation={[0, Math.PI / 2 - a, 0]}>
      <mesh><boxGeometry args={[0.85, 1.1, 0.04]} /><meshStandardMaterial color={i % 2 ? '#FFD6A5' : '#ffffff'} /></mesh>
      {lines.map((y, k) => <mesh key={k} position={[0, y, 0.025]}><boxGeometry args={[k === 0 ? 0.5 : 0.6, 0.04, 0.005]} /><meshStandardMaterial color="#FF8A00" /></mesh>)}</group>) })}</group>)
}
export default function Hero3D() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.2, 8], fov: 42 }}><ambientLight intensity={0.9} /><pointLight position={[4, 4, 4]} intensity={60} /><Orb /><Cards /></Canvas>
}
