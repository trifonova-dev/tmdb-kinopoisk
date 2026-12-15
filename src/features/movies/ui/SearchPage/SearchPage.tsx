import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"
import { useSearchParams } from "react-router"
import { getPageNumber } from "@/common/utils"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { SearchForm } from "@/features/movies/ui/SearchForm/SearchForm"
import { skipToken } from "@reduxjs/toolkit/query"
import styles from "./SearchPage.module.css"

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("query") ?? ""
  const page = getPageNumber(searchParams.get("page"))
  const { data, isFetching } = useSearchMoviesQuery(
    searchQuery ? { page, searchQuery } : skipToken,
  )

  const renderSearchResults = () => {
    if (searchQuery === "")
      return (
        <p className={styles.message}>
          Enter a movie title to start searching
        </p>
      )
    if (isFetching)
      return <p className={styles.message}>Loading...</p>
    if (data?.results.length === 0)
      return (
        <p className={styles.message}>
          No match is found for "{searchQuery}".
        </p>
      )
    if (data)
      return (
        <>
          <h2 className={styles.resultsTitle}>
            Results for "{searchQuery}"
          </h2>
          <MoviesGrid movies={data.results} />
        </>
      )
    return <p className={styles.message}>Loading...</p>
  }

  const handleSearchClear = () => {
    setSearchParams({})
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Search Movies</h1>
      <SearchForm
        initialQuery={searchQuery}
        onClear={handleSearchClear}
      />
      {renderSearchResults()}
    </div>
  )
}
