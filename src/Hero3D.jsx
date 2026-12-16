import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import * as THREE from 'three'

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Medallion architecture as a 3D object: raw data enters the bronze layer, is
// cleaned in silver, and arrives in gold as ordered rows.
const TIERS = [
  { y: -1.5, color: '#6e4524', edge: '#cd8b52' },
  { y: 0, color: '#566170', edge: '#c9d1db' },
  { y: 1.5, color: '#8a6a17', edge: '#f4c653' },
]
const C_BRONZE = new THREE.Color('#cd8b52')
const C_SILVER = new THREE.Color('#c9d1db')
const C_GOLD = new THREE.Color('#f4c653')
const N = 280
const smooth = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

function Flow() {
  const ref = useRef()
  const data = useMemo(() => {
    const d = []
    for (let i = 0; i < N; i++) {
      d.push({
        x0: (Math.random() - 0.5) * 4.6,
        z0: (Math.random() - 0.5) * 2.8,
        gx: ((i % 14) - 6.5) * 0.3,
        gz: (Math.floor((i / 14) % 6) - 2.5) * 0.4,
        speed: 0.05 + Math.random() * 0.06,
        t: Math.random(),
      })
    }
    return d
  }, [])
  const positions = useMemo(() => new Float32Array(N * 3), [])
  const colors = useMemo(() => new Float32Array(N * 3), [])
  const tmp = useMemo(() => new THREE.Color(), [])

  const update = (dt) => {
    data.forEach((p, i) => {
      p.t = (p.t + dt * p.speed) % 1
      const e = smooth(0.3, 0.95, p.t)
      positions[i * 3] = p.x0 + (p.gx - p.x0) * e
      positions[i * 3 + 1] = -1.5 + p.t * 3
      positions[i * 3 + 2] = p.z0 + (p.gz - p.z0) * e
      if (p.t < 0.5) tmp.copy(C_BRONZE).lerp(C_SILVER, p.t * 2)
      else tmp.copy(C_SILVER).lerp(C_GOLD, (p.t - 0.5) * 2)
      colors[i * 3] = tmp.r
      colors[i * 3 + 1] = tmp.g
      colors[i * 3 + 2] = tmp.b
    })
    const g = ref.current.geometry
    g.attributes.position.needsUpdate = true
    g.attributes.color.needsUpdate = true
  }

  useFrame((_, dt) => {
    if (ref.current && !reduceMotion) update(Math.min(dt, 0.05))
  })

  return (
    <points
      ref={ref}
      onUpdate={(self) => {
        if (reduceMotion) update(0)
        self.geometry.computeBoundingSphere()
      }}
    >
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.075} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Assembly() {
  const group = useRef()
  const viewport = useThree((s) => s.viewport)
  const s = Math.min(0.82, viewport.width / 9.5)
  const x = viewport.width * 0.22

  useFrame(({ pointer }) => {
    if (!group.current) return
    const scroll = Math.min(window.scrollY / 900, 1)
    const ty = 0.6 + pointer.x * 0.35 + scroll * 0.8
    const tx = 0.18 - pointer.y * 0.15
    group.current.rotation.y += (ty - group.current.rotation.y) * 0.05
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.05
  })

  return (
    <group ref={group} position={[x, 0, 0]} scale={s} rotation={[0.18, 0.6, 0]}>
      {TIERS.map((t) => (
        <mesh key={t.y} position={[0, t.y, 0]}>
          <boxGeometry args={[5, 0.16, 3.2]} />
          <meshStandardMaterial color={t.color} metalness={0.6} roughness={0.5} transparent opacity={0.88} />
          <Edges threshold={15} color={t.edge} />
        </mesh>
      ))}
      <Flow />
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 2.2, 9], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-5, 1, 4]} intensity={30} color="#f4c653" />
      <Assembly />
    </Canvas>
  )
}
