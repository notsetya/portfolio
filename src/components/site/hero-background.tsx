'use client'

import { useEffect, useRef } from 'react'

/**
 * 3D background hero — wireframe dot-sphere + perspective grid floor.
 * Canvas 2D vanilla, monokrom dari var(--foreground), mengikuti tema (MutationObserver),
 * respect prefers-reduced-motion (frame statis), cleanup penuh saat unmount.
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1

    const getInk = () => {
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue('--foreground')
        .trim()
      return color || '#1a1a1a'
    }

    // Distribusi Fibonacci di permukaan bola
    const dotCount = 90
    const dots = Array.from({ length: dotCount }, (_, i) => {
      const golden = Math.PI * (3 - Math.sqrt(5))
      const y = 1 - (i / (dotCount - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r }
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // Parallax: sphere bergeser pelan mengikuti kursor
    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth - 0.5
      mouseY = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('mousemove', onMove)

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      const ink = getInk()
      const time = reduced ? 0 : t / 1000

      // Lerp parallax
      cursorX += (mouseX - cursorX) * 0.03
      cursorY += (mouseY - cursorY) * 0.03

      // ===== Wireframe dot-sphere (kanan-atas) =====
      const radius = Math.min(width * 0.22, 200)
      const sphereX = width * 0.72 + cursorX * 40
      const sphereY = height * 0.28 + cursorY * 24
      const rotation = time * 0.18
      const tilt = Math.sin(time * 0.1) * 0.15 + 0.3

      for (const d of dots) {
        const rotX = d.x * Math.cos(rotation) - d.z * Math.sin(rotation)
        const rotZ = d.x * Math.sin(rotation) + d.z * Math.cos(rotation)
        const yRot = d.y * Math.cos(tilt) - rotZ * Math.sin(tilt)
        const zRot = d.y * Math.sin(tilt) + rotZ * Math.cos(tilt)

        const perspective = 4 / (4 - zRot)
        const px = sphereX + rotX * radius * perspective
        const py = sphereY + yRot * radius * perspective

        const depth = (zRot + 1) / 2
        ctx.globalAlpha = 0.05 + depth * 0.18
        ctx.fillStyle = ink
        ctx.beginPath()
        ctx.arc(px, py, 0.6 + depth * 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // ===== Perspective grid floor (sepertiga bawah) =====
      const horizon = height * 0.72
      const vanishingX = width * 0.5
      const gridAlpha = 0.06 + Math.sin(time * 0.4) * 0.02
      ctx.strokeStyle = ink
      ctx.lineWidth = 1

      // Garis vertikal menyatu ke vanishing point
      const spacing = Math.max(width * 0.055, 40)
      for (let x = vanishingX; x < width + spacing; x += spacing) {
        ctx.globalAlpha = gridAlpha
        ctx.beginPath()
        ctx.moveTo(x, height)
        ctx.lineTo(vanishingX, horizon)
        ctx.stroke()
      }
      for (let x = vanishingX - spacing; x > -spacing; x -= spacing) {
        ctx.globalAlpha = gridAlpha
        ctx.beginPath()
        ctx.moveTo(x, height)
        ctx.lineTo(vanishingX, horizon)
        ctx.stroke()
      }

      // Garis horizontal mengalir ke viewer
      const floorRows = 8
      const flow = (time * 0.35) % 1
      for (let i = 0; i <= floorRows; i++) {
        const p = ((i + flow) / floorRows) ** 2
        const y = horizon + (height - horizon) * p
        ctx.globalAlpha = gridAlpha * (1 - p)
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    // Observasi .dark class agar warna ink ikut tema (tanpa reload)
    const themeObserver = new MutationObserver(() => draw(performance.now()))
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      ref={canvasRef}
    />
  )
}
