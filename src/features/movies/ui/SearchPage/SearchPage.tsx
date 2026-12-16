import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"
import { useSearchParams } from "react-router"
import { getPageNumber } from "@/common/utils"
import { SearchForm } from "@/features/movies/ui/SearchForm/SearchForm"
import { skipToken } from "@reduxjs/toolkit/query"
import styles from "./SearchPage.module.css"
import { SearchResults } from "@/features/movies/ui/SearchPage/SearchResults/SearchResults"

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("query") ?? ""
  const page = getPageNumber(searchParams.get("page"))

  const { data, isFetching } = useSearchMoviesQuery(
    searchQuery ? { page, searchQuery } : skipToken,
  )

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
      <SearchResults
        searchQuery={searchQuery}
        isFetching={isFetching}
        data={data}
      />
    </div>
  )
}
