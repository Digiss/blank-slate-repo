'use client'

import { cn } from '@/lib/utils'

import { formatTime } from './utils'

type ProgressBarProps = {
  currentTime: number
  duration: number
  buffered: number
  className?: string
}

/**
 * Barra de progresso somente-leitura.
 * Serve apenas como indicador visual do avanço do vídeo — o usuário
 * não pode clicar, arrastar ou buscar por ela.
 */
export function ProgressBar({
  currentTime,
  duration,
  buffered,
  className,
}: ProgressBarProps) {
  const safeDuration = duration > 0 ? duration : 0
  const progress = safeDuration > 0 ? currentTime / safeDuration : 0
  const bufferProgress = safeDuration > 0 ? buffered : 0

  return (
    <div className={cn('relative flex flex-col justify-center', className)}>
      <div
        role="progressbar"
        aria-label="Progresso do vídeo"
        aria-valuemin={0}
        aria-valuemax={Math.round(safeDuration)}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} de ${formatTime(safeDuration)}`}
        className="relative h-1.5 w-full overflow-hidden rounded-full bg-foreground/15"
      >
        {/* Buffer bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-foreground/10"
          style={{ width: `${bufferProgress * 100}%` }}
        />

        {/* Progress fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-150 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  )
}
