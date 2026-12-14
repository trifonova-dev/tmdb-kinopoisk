import { useFetchSimilarMoviesQuery } from "@/features/movies/api/moviesApi"
import styles from "./SimilarMovies.module.css"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"

export type SimilarMoviesProps = {
  movieId: string
}

export const SimilarMovies = ({ movieId }: SimilarMoviesProps) => {
  const { data } = useFetchSimilarMoviesQuery(movieId)
  return (
    <div className={styles.similar}>
      <h2 className={styles.title}>Similar Movies</h2>
      {data ? (
        <MoviesGrid movies={data.results.slice(0, 6)} />
      ) : (
        <span>Loading...</span>
      )}
    </div>
  )
}
