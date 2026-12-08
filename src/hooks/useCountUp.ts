import { useEffect, useState } from 'react'
import { useInView } from './useInView'

export function useCountUp(target: number, duration = 900) {
  const { ref, isInView } = useInView<HTMLSpanElement>()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCount(target)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.round(target * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, isInView, target])

  return { ref, count }
}
