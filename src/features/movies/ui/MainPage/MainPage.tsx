import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"
import styles from "./MainPage.module.css"

export const MainPage = () => {
  const { data } = useFetchMoviesByCategoryQuery("popular")

  return (
    <div>
      <div>Main</div>
      <div className={styles.grid}>
        {data?.results.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  )
}
