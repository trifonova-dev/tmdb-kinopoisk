export const formatRuntime = (minutes: number | null): string => {
  if (minutes === null) return "—"
  const hours = Math.floor(minutes / 60)
  const restMinutes = minutes % 60
  return `${hours}h ${restMinutes}m`
}
