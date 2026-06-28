import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, animate } from 'framer-motion'

export function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 2.5,
  className = '',
  decimals = 0,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [hasAnimated, setHasAnimated] = useState(false)
  const motionValue = useMotionValue(0)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true)
      const controls = animate(motionValue, target, {
        duration,
        ease: [0.2, 0.05, 0.3, 1],
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = prefix + latest.toFixed(decimals) + suffix
          }
        },
      })
      return () => controls.stop()
    }
  }, [isInView, hasAnimated, motionValue, target, duration, prefix, suffix, decimals])

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  )
}
