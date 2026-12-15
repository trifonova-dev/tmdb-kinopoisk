import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"
import { useSearchParams } from "react-router"
import { getPageNumber } from "@/common/utils"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { skipToken } from "@reduxjs/toolkit/query"

export const SearchPage = () => {
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get("query") ?? ""
  const page = getPageNumber(searchParams.get("page"))
  const { data } = useSearchMoviesQuery(
    searchQuery ? { page, searchQuery } : skipToken,
  )

  return (
    <div>
      {data ? (
        <MoviesGrid movies={data.results} />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}
