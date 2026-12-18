import { useState } from "react"

export const useSyncedState = <T>(value: T) => {
  const [state, setState] = useState(value)
  const [prevValue, setPrevValue] = useState(value)

  if (value !== prevValue) {
    setPrevValue(value)
    setState(value)
  }
  return [state, setState] as const
}
