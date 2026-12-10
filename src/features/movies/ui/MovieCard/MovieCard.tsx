import type { Movie } from "@/features/movies/model/movies.schemas"
import { IMAGE_BASE_URL, NO_IMAGE_BASE_URL } from "@/common/constants"
import styles from "./MovieCard.module.css"

export type MovieCardProps = {
  movie: Movie
}

export type RatingLevel = "high" | "medium" | "low"

const getRatingLevel = (voteAverage: number): RatingLevel => {
  if (voteAverage >= 7) {
    return "high"
  } else if (voteAverage >= 5) {
    return "medium"
  } else {
    return "low"
  }
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const { title, poster_path, vote_average } = movie

  const posterUrl = poster_path
    ? `${IMAGE_BASE_URL}/w500${poster_path}`
    : NO_IMAGE_BASE_URL

  return (
    <div className={styles.card}>
      <div className={styles.posterWrapper}>
        <img src={posterUrl} alt={title} className={styles.poster} />
        <span className={`${styles.badge} ${styles[getRatingLevel(vote_average)]}`}>
          {vote_average.toFixed(1)}
        </span>
      </div>
      <h3 className={styles.title}>{title}</h3>
    </div>
  )
}
