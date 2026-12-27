"use client"

import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { Box } from "@react-three/drei"
import { useState, useRef } from "react"

const GATE_COUNT = 8
const LOOP_SECONDS = 6

function GateLoop() {
  const ref = useRef<THREE.Mesh>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [gateColor, setGateColor] = useState(0x14213d)

  useFrame((state, delta) => {
    const t = (state.clock.getElapsedTime() % LOOP_SECONDS) / LOOP_SECONDS
    const index = Math.floor(t * GATE_COUNT) % GATE_COUNT
    if (index !== activeIndex) {
      setActiveIndex(index)
      setGateColor(0xffb000)
      setTimeout(() => setGateColor(0x14213d), 600)
    }
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.getElapsedTime() * 4) * 0.5
      ref.current.rotation.z += delta
    }
  })

  return (
    <>
      {Array.from({ length: GATE_COUNT }).map((_, i) => {
        const angle = (i * (360 / GATE_COUNT) * Math.PI) / 180
        const x = 6.5 * Math.cos(angle)
        const z = 6.5 * Math.sin(angle)
        const isActive = i === activeIndex
        return (
          <Box
            key={i}
            position={[x, 0, z]}
            rotation={[0, angle, 0]}
            args={[0.6, 2.2, 0.05]}
          >
            <meshStandardMaterial color={isActive ? gateColor : 0x14213d} />
          </Box>
        )
      })}
      <Box position={[0, 0, 0]} args={[1.4, 2.6, 0.12]}>
        <meshStandardMaterial color={0xf7f8fa} />
      </Box>
      <Box position={[0, 0, 0.07]} args={[1.1, 2.2, 0.01]}>
        <meshStandardMaterial color={0x14213d} />
      </Box>
      <Box
        ref={ref}
        position={[6.5 * Math.cos((activeIndex * 360 / GATE_COUNT) * Math.PI) / 180, 0, 6.5 * Math.sin((activeIndex * 360 / GATE_COUNT) * Math.PI) / 180]}
        args={[0.3, 0.3, 0.3]}
      >
        <meshStandardMaterial color={0xffb000} />
      </Box>
    </>
  )
}

export function LoopholeScene({
  className,
  role,
  "aria-label": ariaLabel,
}: {
  className?: string
  role?: string
  "aria-label"?: string
}) {
  return (
    <div className={className} role={role} aria-label={ariaLabel}>
      <Canvas camera={{ position: [0, 4, 9], fov: 45 }} shadows>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <GateLoop />
      </Canvas>
    </div>
  )
}
