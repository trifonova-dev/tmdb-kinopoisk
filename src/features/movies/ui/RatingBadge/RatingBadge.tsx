import { getRatingLevel } from "@/features/movies/lib"
import styles from "./RatingBadge.module.css"

export type RatingBadgeProps = {
  vote_average: number
  className?: string
}

export const RatingBadge = ({
  vote_average,
  className,
}: RatingBadgeProps) => {
  return (
    <span
      className={`${styles.badge} ${styles[getRatingLevel(vote_average)]} ${className}`}
    >
      {vote_average.toFixed(1)}
    </span>
  )
}
