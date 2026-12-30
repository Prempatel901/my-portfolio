'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from '@/libs/gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const labelRef = useRef(null)
  const [cursorMode, setCursorMode] = useState('default') // 'default' | 'pointer' | 'view'
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const cursor = cursorRef.current
    if (!cursor) return

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e) => {
      setVisible(true)
      xTo(e.clientX)
      yTo(e.clientY)

      const target = e.target
      if (!(target instanceof Element)) return

      const viewEl = target.closest('[data-cursor="view"]')
      if (viewEl) {
        setCursorMode('view')
        return
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select')
      if (interactive) {
        setCursorMode('pointer')
        return
      }

      setCursorMode('default')
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`
        pointer-events-none fixed top-0 left-0 z-[200]
        -translate-x-1/2 -translate-y-1/2
        hidden md:flex items-center justify-center
        rounded-full
        transition-[width,height,background-color,border-color,opacity] duration-300 ease-out
        ${!visible ? 'opacity-0' : 'opacity-100'}
        ${
          cursorMode === 'view'
            ? 'w-16 h-16 bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-lg'
            : cursorMode === 'pointer'
              ? 'w-9 h-9 border border-[var(--text-primary)] bg-[var(--text-primary)]/10 backdrop-blur-[2px]'
              : 'w-3.5 h-3.5 bg-[var(--text-primary)]/80'
        }
      `}
    >
      <span
        ref={labelRef}
        className={`
          font-mono text-[9px] tracking-[0.16em] uppercase font-medium
          transition-opacity duration-200
          ${cursorMode === 'view' ? 'opacity-100' : 'opacity-0'}
        `}
      >
        VIEW
      </span>
    </div>
  )
}
