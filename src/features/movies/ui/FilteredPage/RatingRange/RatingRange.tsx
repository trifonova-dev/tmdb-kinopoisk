import { type ChangeEvent, useState } from "react"
import styles from "./RatingRange.module.css"
import { useDebouncedCallback } from "@/common/hooks"

const sliderProps = {
  className: styles.slider,
  type: "range",
  min: 0,
  max: 10,
  step: 0.1,
}

type RatingRangeProps = {
  initialRatingFrom: number
  initialRatingTo: number
  onRatingChange: (rating: { ratingFrom: number; ratingTo: number }) => void
}

export const RatingRange = ({
  initialRatingTo,
  initialRatingFrom,
  onRatingChange,
}: RatingRangeProps) => {
  const [ratingFrom, setRatingFrom] = useState(initialRatingFrom)
  const [ratingTo, setRatingTo] = useState(initialRatingTo)

  const [prevInitialRatingFrom, setPrevInitialRatingFrom] = useState(initialRatingFrom)
  const [prevInitialRatingTo, setPrevInitialRatingTo] = useState(initialRatingTo)

  if (
    initialRatingFrom !== prevInitialRatingFrom ||
    initialRatingTo !== prevInitialRatingTo
  ) {
    setPrevInitialRatingFrom(initialRatingFrom)
    setPrevInitialRatingTo(initialRatingTo)
    setRatingFrom(initialRatingFrom)
    setRatingTo(initialRatingTo)
  }

  const changeRatingWithDelay = useDebouncedCallback(onRatingChange, 200)

  const fillStart = ratingFrom * 10
  const fillWidth = (ratingTo - ratingFrom) * 10

  const handleRatingFromChange = (
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const newRatingFrom = Math.min(Number(event.target.value), ratingTo)
    setRatingFrom(newRatingFrom)
    changeRatingWithDelay({ ratingFrom: newRatingFrom, ratingTo })
  }

  const handleRatingToChange = (
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const newRatingTo = Math.max(Number(event.target.value), ratingFrom)
    setRatingTo(newRatingTo)
    changeRatingWithDelay({ ratingFrom, ratingTo: newRatingTo })
  }

  return (
    <div className={styles.ratingRange}>
      <div className={styles.header}>
        <span>Rating</span>
        <span className={styles.values}>
          {ratingFrom.toFixed(1)} – {ratingTo.toFixed(1)}
        </span>
      </div>

      <div className={styles.sliders}>
        <div className={styles.track} />
        <div
          className={styles.fill}
          style={{
            left: `${fillStart}%`,
            width: `${fillWidth}%`,
          }}
        />
        <input {...sliderProps} value={ratingFrom} onChange={handleRatingFromChange} />
        <input {...sliderProps} value={ratingTo} onChange={handleRatingToChange} />
      </div>
    </div>
  )
}
