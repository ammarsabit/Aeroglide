'use client'

import { cn } from '@/lib/utils'

interface AeroglidLogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export function AeroglideLogo({ className, size = 'md', showText = true }: AeroglidLogoProps) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg' },
    md: { icon: 32, text: 'text-xl' },
    lg: { icon: 48, text: 'text-3xl' }
  }

  const { icon, text } = sizes[size]

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* Aviation-inspired wing/speed logo */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Wing shape */}
        <path
          d="M4 28C4 28 12 24 24 24C36 24 44 20 44 20L40 24C40 24 32 28 24 28C16 28 8 32 8 32L4 28Z"
          fill="currentColor"
          className="text-primary"
        />
        {/* Speed lines */}
        <path
          d="M8 20H20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-primary/60"
        />
        <path
          d="M12 16H24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-primary/40"
        />
        {/* Car silhouette hint */}
        <ellipse
          cx="24"
          cy="32"
          rx="8"
          ry="3"
          fill="currentColor"
          className="text-primary/30"
        />
      </svg>
      
      {showText && (
        <span className={cn('font-bold tracking-tight', text)}>
          <span className="text-primary">Aero</span>
          <span className="text-foreground">glide</span>
        </span>
      )}
    </div>
  )
}
