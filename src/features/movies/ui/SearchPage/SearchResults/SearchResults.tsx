import type { MoviesResponse } from "@/features/movies/model/movies.schemas"
import styles from "./SearchResults.module.css"
import { MoviesGrid } from "@/features/movies/ui"

export type SearchResultsProps = {
  searchQuery: string
  isFetching: boolean
  data: MoviesResponse | undefined
}

export const SearchResults = ({
  searchQuery,
  isFetching,
  data,
}: SearchResultsProps) => {
  if (searchQuery === "")
    return (
      <p className={styles.message}>
        Enter a movie title to start searching
      </p>
    )
  if (isFetching) return <p className={styles.message}>Loading...</p>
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
