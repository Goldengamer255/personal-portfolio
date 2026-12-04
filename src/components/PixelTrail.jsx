import { useEffect, useRef } from 'react'

const CELL = 16 // size of one "pixel" square
const LIFE = 550 // how long a square takes to fade, in milliseconds

// A digital trail: grid squares (and the odd 0 or 1) light up around the cursor.
export default function PixelTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    // Skip on touch screens and when the user prefers reduced motion.
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
    const cells = new Map()
    let frame = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      cells.forEach((cell, key) => {
        const left = 1 - (now - cell.born) / LIFE
        if (left <= 0) return cells.delete(key)
        ctx.globalAlpha = left * cell.strength
        ctx.fillStyle = color
        if (cell.digit) ctx.fillText(cell.digit, cell.x + CELL / 2, cell.y + CELL / 2)
        else ctx.fillRect(cell.x + 1, cell.y + 1, CELL - 2, CELL - 2)
      })
      ctx.font = '700 12px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      frame = cells.size ? requestAnimationFrame(draw) : 0
    }

    const add = (event) => {
      const col = Math.floor(event.clientX / CELL)
      const row = Math.floor(event.clientY / CELL)
      // The square under the cursor, plus a couple of random neighbours.
      const spots = [[0, 0]]
      for (let i = 0; i < 2; i++) {
        spots.push([Math.round(Math.random() * 4 - 2), Math.round(Math.random() * 4 - 2)])
      }
      spots.forEach(([dx, dy], i) => {
        cells.set(`${col + dx},${row + dy}`, {
          x: (col + dx) * CELL,
          y: (row + dy) * CELL,
          born: performance.now(),
          strength: i === 0 ? 0.5 : 0.3,
          digit: i > 0 && Math.random() < 0.5 ? (Math.random() < 0.5 ? '0' : '1') : null,
        })
      })
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', add)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', add)
    }
  }, [])

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen" />
  )
}
