import { Sprout } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  showText = true,
  tone = 'brand',
}: {
  className?: string
  showText?: boolean
  tone?: 'brand' | 'plain'
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'grid size-7 place-items-center rounded-md',
          tone === 'brand'
            ? 'bg-white/15 text-white'
            : 'bg-primary text-primary-foreground',
        )}
      >
        <Sprout className="size-4" />
      </span>
      {showText && (
        <span
          className={cn(
            'text-lg font-bold tracking-tight',
            tone === 'brand' ? 'text-white' : 'text-foreground',
          )}
        >
          ORGFLOW
        </span>
      )}
    </span>
  )
}
