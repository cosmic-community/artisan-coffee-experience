'use client'

import { useEffect, useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingBeansProps {
  enabled?: boolean
}

function Bean({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const speed = Math.random() * 0.5 + 0.2
  const rotationSpeed = Math.random() * 0.01 + 0.005
  
  useFrame((state) => {
    if (!meshRef.current) return
    
    const time = state.clock.getElapsedTime()
    meshRef.current.position.y = position[1] + Math.sin(time * speed) * 0.3
    meshRef.current.rotation.x += rotationSpeed
    meshRef.current.rotation.y += rotationSpeed
  })
  
  return (
    <Sphere ref={meshRef} args={[0.15, 16, 16]} position={position}>
      <meshStandardMaterial
        color="#4B2E05"
        roughness={0.7}
        metalness={0.3}
      />
    </Sphere>
  )
}

function BeansScene() {
  const beanPositions: Array<[number, number, number]> = [
    [-3, 2, -2],
    [3, -1, -3],
    [-2, -2, -1],
    [4, 1, -2],
    [-4, -1, -3],
    [1, 3, -1],
  ]
  
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      {beanPositions.map((position, index) => (
        <Bean key={index} position={position} />
      ))}
    </>
  )
}

export default function FloatingBeans({ enabled = true }: FloatingBeansProps) {
  if (!enabled) return null
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.4 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Suspense fallback={null}>
          <BeansScene />
        </Suspense>
      </Canvas>
    </div>
  )
}