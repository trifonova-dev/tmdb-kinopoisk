import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"
import { useSearchParams } from "react-router"
import { getPageNumber } from "@/common/utils"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { SearchForm } from "@/features/movies/ui/SearchForm/SearchForm"
import { skipToken } from "@reduxjs/toolkit/query"

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("query") ?? ""
  const page = getPageNumber(searchParams.get("page"))
  const { data } = useSearchMoviesQuery(
    searchQuery ? { page, searchQuery } : skipToken,
  )

  const renderSearchResults = () => {
    if (searchQuery === "")
      return <p>Enter a movie title to start searching</p>
    if (data?.results.length === 0)
      return <p>No match is found for "{searchQuery}".</p>
    if (data) return <MoviesGrid movies={data.results} />
    return <p>Loading...</p>
  }

  return (
    <div>
      <SearchForm initialQuery={searchQuery} />
      {renderSearchResults()}
    </div>
  )
}
