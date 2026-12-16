import { useState } from "react"
import styles from "./RatingRange.module.css"

const sliderProps = {
  className: styles.slider,
  type: "range",
  min: 0,
  max: 10,
  step: 0.1,
}

export const RatingRange = () => {
  const [ratingFrom, setRatingFrom] = useState(0)
  const [ratingTo, setRatingTo] = useState(10)

  const fillStart = ratingFrom * 10
  const fillWidth = (ratingTo - ratingFrom) * 10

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
        <input
          {...sliderProps}
          value={ratingFrom}
          onChange={(event) =>
            setRatingFrom(Math.min(Number(event.target.value), ratingTo))
          }
        />
        <input
          {...sliderProps}
          value={ratingTo}
          onChange={(event) =>
            setRatingTo(Math.max(Number(event.target.value), ratingFrom))
          }
        />
      </div>
    </div>
  )
}
