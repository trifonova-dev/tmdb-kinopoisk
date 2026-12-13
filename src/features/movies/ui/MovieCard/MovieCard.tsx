import type { Movie } from "@/features/movies/model/movies.schemas"
import styles from "./MovieCard.module.css"
import { generatePath, Link } from "react-router"
import { Path } from "@/common/routing"
import { Button } from "@/common/components"
import { useFavorite } from "@/features/favorites/lib/useFavorite"
import { getImageUrl } from "@/features/movies/lib"
import { RatingBadge } from "@/features/movies/ui/RatingBadge/RatingBadge"

export type MovieCardProps = {
  movie: Movie
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const { title, poster_path, vote_average, id } = movie

  const { isFavorite, toggleFavorite } = useFavorite(movie)

  const posterUrl = getImageUrl({ path: poster_path, width: "w500" })

  return (
    <div className={styles.card}>
      <Link
        to={generatePath(Path.MovieDetailsPage, {
          movieId: String(id),
        })}
        className={styles.link}
      >
        <div className={styles.posterWrapper}>
          <img
            src={posterUrl}
            alt={title}
            className={styles.poster}
          />
          <RatingBadge
            vote_average={vote_average}
            className={styles.badge}
          />
        </div>
        <h3 className={styles.title}>{title}</h3>
      </Link>
      <Button
        variant="icon"
        onClick={toggleFavorite}
        className={
          isFavorite
            ? `${styles.favorite} ${styles.favoriteActive}`
            : styles.favorite
        }
      >
        {isFavorite ? "♥" : "♡"}
      </Button>
    </div>
  )
}
