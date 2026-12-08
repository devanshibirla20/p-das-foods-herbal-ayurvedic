import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = cursorRef.current
    if (!node) return
    const move = (event: PointerEvent) => {
      node.style.setProperty('--cursor-x', `${event.clientX}px`)
      node.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    const hover = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea')) node.classList.add('is-hovering')
      else node.classList.remove('is-hovering')
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', hover, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', hover)
    }
  }, [])

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><i /></div>
}
