import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"
import type { Movie } from "@/features/movies/model/movies.schemas"
import styles from "./MoviesGrid.module.css"

export type MoviesGridProps = { movies: Movie[] }

export const MoviesGrid = ({ movies }: MoviesGridProps) => {

  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  )
}
