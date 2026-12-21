import { useFetchMovieCreditsQuery } from "@/features/movies/api/moviesApi"
import { getImageUrl } from "@/features/movies/lib"
import { NO_PROFILE_IMAGE_URL } from "@/common/constants"
import styles from "./MovieCast.module.css"
import { MovieCastSkeleton } from "@/features/movies/ui/MovieDetailsPage/MovieCast/MovieCastSkeleton/MovieCastSkeleton"

export type MovieCastProps = {
  movieId: string
}

export const MovieCast = ({ movieId }: MovieCastProps) => {
  const { data, isFetching } = useFetchMovieCreditsQuery(movieId)

  return (
    <div className={styles.cast}>
      <h2 className={styles.title}>Cast</h2>
      {isFetching ? (
        <MovieCastSkeleton />
      ) : (
        <ul className={styles.list}>
          {data?.cast.slice(0, 6).map((actor) => (
            <li key={actor.id} className={styles.actor}>
              <img
                src={getImageUrl({
                  path: actor.profile_path,
                  width: "w185",
                  fallbackUrl: NO_PROFILE_IMAGE_URL,
                })}
                alt={actor.name}
                className={styles.photo}
              />
              <span className={styles.name}>{actor.name}</span>
              <span className={styles.character}>{actor.character}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
