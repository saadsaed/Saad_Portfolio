import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  glowColor = 'primary',
  gradient = false,
  onClick,
  as: Tag = 'div',
}) {
  const glowStyles = {
    primary: 'shadow-[0_0_30px_rgba(0,74,198,0.25)]',
    secondary: 'shadow-[0_0_30px_rgba(113,42,226,0.25)]',
    gold: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
  }

  return (
    <Tag
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl',
        hover && 'cursor-pointer',
        glow && glowStyles[glowColor],
        gradient && 'gradient-border',
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function AnimatedGlassCard({
  children,
  className,
  hover = true,
  glow = false,
  glowColor = 'primary',
  delay = 0,
  direction = 'up',
  onClick,
}) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
      x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.6, delay, ease: 'easeOut' },
    },
  }

  const glowStyles = {
    primary: 'shadow-[0_0_30px_rgba(0,74,198,0.25)]',
    secondary: 'shadow-[0_0_30px_rgba(113,42,226,0.25)]',
    gold: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={variants}
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl',
        hover && 'cursor-pointer',
        glow && glowStyles[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  )
}
