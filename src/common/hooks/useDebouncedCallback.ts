import { useEffect, useRef } from "react"

export const useDebouncedCallback = <T>(callback: (value: T) => void, delay: number) => {
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])

  return (value: T) => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      callback(value)
    }, delay)
  }
}
