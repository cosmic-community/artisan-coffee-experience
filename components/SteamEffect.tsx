'use client'

import { useEffect, useRef } from 'react'

export default function SteamEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    // Steam particles
    const particles: Array<{
      x: number
      y: number
      size: number
      speed: number
      opacity: number
      wobble: number
    }> = []
    
    // Create particles
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 100,
        size: Math.random() * 60 + 20,
        speed: Math.random() * 1 + 0.5,
        opacity: Math.random() * 0.3 + 0.1,
        wobble: Math.random() * Math.PI * 2,
      })
    }
    
    // Animation loop
    let animationId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach((particle) => {
        // Update position
        particle.y -= particle.speed
        particle.wobble += 0.02
        const wobbleAmount = Math.sin(particle.wobble) * 20
        
        // Reset particle when it goes off screen
        if (particle.y < -particle.size) {
          particle.y = canvas.height + particle.size
          particle.x = Math.random() * canvas.width
        }
        
        // Draw particle
        ctx.save()
        ctx.globalAlpha = particle.opacity
        ctx.fillStyle = 'white'
        ctx.beginPath()
        ctx.arc(particle.x + wobbleAmount, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      
      animationId = requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.4 }}
    />
  )
}