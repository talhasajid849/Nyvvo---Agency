"use client"

import { useEffect, useRef } from "react"

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  tone: "blue" | "cyan" | "indigo" | "emerald"
  pulsePhase: number
}

interface Connection {
  from: number
  to: number
  active: boolean
  particles: { progress: number; speed: number }[]
}

const TONE_MAP: Record<Node["tone"], string> = {
  blue: "59, 130, 246",
  cyan: "56, 189, 248",
  indigo: "129, 140, 248",
  emerald: "52, 211, 153",
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let animationId = 0
    let width = 0
    let height = 0
    let nodes: Node[] = []
    let connections: Connection[] = []
    let time = 0
    const mouse = { x: -9999, y: -9999, active: false }

    const initNodes = () => {
      nodes = []
      connections = []
      const area = width * height
      const nodeCount = Math.min(42, Math.max(18, Math.floor(area / 52000)))
      const tones: Node["tone"][] = ["blue", "blue", "cyan", "indigo", "emerald"]

      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          radius: Math.random() * 1.6 + 1.2,
          tone: tones[i % tones.length],
          pulsePhase: Math.random() * Math.PI * 2,
        })
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.hypot(dx, dy)
          if (distance < 260 && Math.random() > 0.55) {
            connections.push({
              from: i,
              to: j,
              active: Math.random() > 0.45,
              particles: Array.from({ length: 2 }, () => ({
                progress: Math.random(),
                speed: 0.0018 + Math.random() * 0.0024,
              })),
            })
          }
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initNodes()
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    const drawNode = (node: Node) => {
      const pulse = Math.sin(time * 0.02 + node.pulsePhase) * 0.25 + 0.75
      const rgb = TONE_MAP[node.tone]

      const mouseDist = mouse.active ? Math.hypot(node.x - mouse.x, node.y - mouse.y) : 9999
      const boost = mouseDist < 220 ? (1 - mouseDist / 220) * 0.45 : 0

      const glowRadius = node.radius * (5 + boost * 4) * pulse
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowRadius)
      gradient.addColorStop(0, `rgba(${rgb}, ${(0.32 + boost) * pulse})`)
      gradient.addColorStop(0.5, `rgba(${rgb}, ${0.08 * pulse})`)
      gradient.addColorStop(1, `rgba(${rgb}, 0)`)

      ctx.beginPath()
      ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${rgb}, ${(0.7 + boost * 0.3) * pulse})`
      ctx.fill()

      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius * 0.42, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${0.55 * pulse})`
      ctx.fill()
    }

    const drawConnection = (conn: Connection) => {
      const from = nodes[conn.from]
      const to = nodes[conn.to]
      const distance = Math.hypot(to.x - from.x, to.y - from.y)
      if (distance > 310) return

      const opacity = Math.max(0, 1 - distance / 310)
      const midX = (from.x + to.x) / 2
      const midY = (from.y + to.y) / 2 - 18

      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.quadraticCurveTo(midX, midY, to.x, to.y)
      ctx.strokeStyle = `rgba(96, 165, 250, ${0.075 * opacity})`
      ctx.lineWidth = 1
      ctx.stroke()

      if (conn.active && !reducedMotion) {
        conn.particles.forEach((particle) => {
          const t = particle.progress
          const x = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * midX + t * t * to.x
          const y = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * midY + t * t * to.y

          const pg = ctx.createRadialGradient(x, y, 0, x, y, 6)
          pg.addColorStop(0, `rgba(56, 189, 248, ${0.65 * opacity})`)
          pg.addColorStop(1, "rgba(56, 189, 248, 0)")

          ctx.beginPath()
          ctx.arc(x, y, 6, 0, Math.PI * 2)
          ctx.fillStyle = pg
          ctx.fill()

          ctx.beginPath()
          ctx.arc(x, y, 1.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * opacity})`
          ctx.fill()
        })
      }
    }

    const renderFrame = () => {
      time++
      ctx.clearRect(0, 0, width, height)

      connections.forEach((conn) => {
        if (conn.active && !reducedMotion) {
          conn.particles.forEach((particle) => {
            particle.progress += particle.speed
            if (particle.progress > 1) particle.progress = 0
          })
        } else if (!conn.active && Math.random() > 0.998) {
          conn.active = true
        }
        drawConnection(conn)
      })

      nodes.forEach((node) => {
        if (!reducedMotion) {
          node.x += node.vx
          node.y += node.vy
          if (node.x < 16 || node.x > width - 16) node.vx *= -1
          if (node.y < 16 || node.y > height - 16) node.vy *= -1
        }
        drawNode(node)
      })

      if (!reducedMotion) {
        animationId = requestAnimationFrame(renderFrame)
      }
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseleave", handleMouseLeave)
    renderFrame()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.18] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black,transparent)]" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-75" />
    </div>
  )
}
