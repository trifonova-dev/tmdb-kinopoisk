import { useFetchSimilarMoviesQuery } from "@/features/movies/api/moviesApi"
import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"
import styles from "./SimilarMovies.module.css"

export type SimilarMoviesProps = {
  movieId: string
}

export const SimilarMovies = ({ movieId }: SimilarMoviesProps) => {
  const { data } = useFetchSimilarMoviesQuery(movieId)
  return (
    <div className={styles.similar}>
      <h2 className={styles.title}>Similar Movies</h2>
      <ul className={styles.list}>
        {data?.results.slice(0, 6).map((similarMovie) => (
          <li key={similarMovie.id}>
            <MovieCard movie={similarMovie} />
          </li>
        ))}
      </ul>
    </div>
  )
}
