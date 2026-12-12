import type { Movie } from "@/features/movies/model/movies.schemas"
import styles from "./MovieCard.module.css"
import { generatePath, Link } from "react-router"
import { Path } from "@/common/routing"
import { Button } from "@/common/components"
import { useFavorite } from "@/features/favorites/lib/useFavorite"
import { getPosterUrl } from "@/features/movies/lib"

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
  const { title, poster_path, vote_average, id } = movie

  const { isFavorite, toggleFavorite } = useFavorite(movie)

  const posterUrl = getPosterUrl(poster_path, "w500")

  return (
    <div className={styles.card}>
      <Link
        to={generatePath(Path.MovieDetailsPage, { movieId: String(id) })}
        className={styles.link}
      >
        <div className={styles.posterWrapper}>
          <img src={posterUrl} alt={title} className={styles.poster} />
          <span className={`${styles.badge} ${styles[getRatingLevel(vote_average)]}`}>
            {vote_average.toFixed(1)}
          </span>
        </div>
        <h3 className={styles.title}>{title}</h3>
      </Link>
      <Button
        variant="icon"
        onClick={toggleFavorite}
        className={
          isFavorite ? `${styles.favorite} ${styles.favoriteActive}` : styles.favorite
        }
      >
        {isFavorite ? "♥" : "♡"}
      </Button>
    </div>
  )
}
