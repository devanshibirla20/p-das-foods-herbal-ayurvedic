import type { PropsWithChildren } from 'react'
import { useInView } from '../hooks/useInView'

export function Reveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const revealClass = `reveal${isInView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`

  return (
    <div ref={ref} className={revealClass}>
      {children}
    </div>
  )
}
