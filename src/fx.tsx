import { useEffect, useRef, useState } from 'react'
import logo from './assets/summit-logo.png'

// Full-screen loader: gradient progress bar, fades out after ~2s.
export function Loader() {
  const [st, setSt] = useState(0)
  useEffect(() => { const a = setTimeout(() => setSt(1), 2000), b = setTimeout(() => setSt(2), 2800); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  if (st === 2) return null
  return <div className={'loader' + (st ? ' out' : '')} role="status" aria-label="Loading SUMMIT"><div className="lcol"><div className="bchip lchip"><img src={logo} alt="" /></div><div className="lgo">SUMMIT</div><div className="lbar"><i /></div></div></div>
}

// Particle network (Canvas): multi-colour dots, fine connecting lines, capped count for mobile.
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, cx = cv.getContext('2d')!; const cols = ['#7c5cff', '#ff3d9a', '#22d3ee', '#ffb020']
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, pts: { x: number; y: number; vx: number; vy: number; c: string }[] = []
    const D = 130
    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(innerWidth < 700 ? 32 : 70, Math.round(w * h / 22000))
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, c: cols[Math.floor(Math.random() * 4)] }))
    }
    const draw = () => {
      if (!document.hidden) {
        cx.clearRect(0, 0, w, h)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i]
          if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1 }
          cx.globalAlpha = 0.85; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 6.283); cx.fill()
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy
            if (d < D * D) { cx.globalAlpha = (1 - Math.sqrt(d) / D) * 0.3; cx.strokeStyle = p.c; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke() }
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    init(); draw(); addEventListener('resize', init)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', init) }
  }, [])
  return <canvas ref={ref} className="pc" aria-hidden="true" />
}

// Glowing dot + trailing ring, mouse devices only.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.body.classList.add('cur'); let x = -100, y = -100, rx = -100, ry = -100, raf = 0
    const mv = (e: MouseEvent) => { x = e.clientX; y = e.clientY; dot.current!.style.transform = `translate(${x}px,${y}px)` }
    const loop = () => { rx += (x - rx) * 0.15; ry += (y - ry) * 0.15; ring.current!.style.transform = `translate(${rx}px,${ry}px)`; raf = requestAnimationFrame(loop) }
    const over = (e: MouseEvent) => ring.current!.classList.toggle('big', !!(e.target as Element).closest('a,button,summary,input,select,textarea,label'))
    addEventListener('mousemove', mv); addEventListener('mouseover', over); loop()
    return () => { removeEventListener('mousemove', mv); removeEventListener('mouseover', over); cancelAnimationFrame(raf); document.body.classList.remove('cur') }
  }, [])
  return <><div ref={ring} className="cring" aria-hidden="true" /><div ref={dot} className="cdot" aria-hidden="true" /></>
}
