export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'

  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)

  const paddedMinutes = h > 0 ? String(m).padStart(2, '0') : String(m)
  const paddedSeconds = String(s).padStart(2, '0')

  if (h > 0) {
    return `${h}:${paddedMinutes}:${paddedSeconds}`
  }

  return `${paddedMinutes}:${paddedSeconds}`
}
