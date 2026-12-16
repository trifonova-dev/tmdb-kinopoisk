import { useFetchFilteredMoviesQuery } from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { usePageParam } from "@/common/hooks"

export const FilteredPage = () => {
  const { page } = usePageParam()

  const { data } = useFetchFilteredMoviesQuery({
    sortBy: "popularity.desc",
    ratingFrom: 0,
    ratingTo: 10,
    genres: "",
    page,
  })

  return (
    <div>
      <h1>Filtered movies</h1>
      {data ? (
        <MoviesGrid movies={data.results} />
      ) : (
        <span>Loading...</span>
      )}
    </div>
  )
}
