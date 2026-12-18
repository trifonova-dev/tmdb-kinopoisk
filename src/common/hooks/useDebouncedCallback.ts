import { useRef } from "react"

export const useDebouncedCallback = <T>(callback: (value: T) => void, delay: number) => {
  const timerRef = useRef<number | undefined>(undefined)

  return (value: T) => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      callback(value)
    }, delay)
  }
}
