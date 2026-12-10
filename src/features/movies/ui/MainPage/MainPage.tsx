import { useFetchPopularMoviesQuery } from "@/features/movies/api/moviesApi"
import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"

export const MainPage = () => {
  const { data } = useFetchPopularMoviesQuery()

  return (
    <div>
      <div>Main</div>
      <ul>
        {data?.results.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </ul>
    </div>
  )
}
