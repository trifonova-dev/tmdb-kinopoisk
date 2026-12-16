import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"
import { useSearchParams } from "react-router"
import { SearchForm } from "@/features/movies/ui/SearchForm/SearchForm"
import { skipToken } from "@reduxjs/toolkit/query"
import styles from "./SearchPage.module.css"
import { SearchResults } from "@/features/movies/ui/SearchPage/SearchResults/SearchResults"
import { Pagination } from "@/common/components"
import { usePageParam } from "@/common/hooks"
import { TMDB_MAX_PAGE } from "@/common/constants"

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("query") ?? ""
  const { page, setPage } = usePageParam()

  const { data, isFetching } = useSearchMoviesQuery(
    searchQuery ? { page, searchQuery } : skipToken,
  )

  const pagesCount = Math.min(data?.total_pages ?? 0, TMDB_MAX_PAGE)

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
      <Pagination
        currentPage={page}
        setCurrentPage={setPage}
        pagesCount={pagesCount}
      />
    </div>
  )
}
