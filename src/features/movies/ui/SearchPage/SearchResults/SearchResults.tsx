import type { MoviesResponse } from "@/features/movies/model/movies.schemas"
import styles from "./SearchResults.module.css"
import { MoviesGrid } from "@/features/movies/ui"
import { MoviesGridSkeleton } from "@/features/movies/ui/MoviesGrid/MoviesGridSkeleton/MoviesGridSkeleton"

export type SearchResultsProps = {
  searchQuery: string
  isFetching: boolean
  data: MoviesResponse | undefined
}

export const SearchResults = ({ searchQuery, isFetching, data }: SearchResultsProps) => {
  if (searchQuery === "")
    return <p className={styles.message}>Enter a movie title to start searching</p>
  if (isFetching) return <MoviesGridSkeleton cardsCount={20} />
  if (data?.results.length === 0)
    return <p className={styles.message}>No match is found for "{searchQuery}".</p>
  if (data)
    return (
      <>
        <h2 className={styles.resultsTitle}>Results for "{searchQuery}"</h2>
        <MoviesGrid movies={data.results} />
      </>
    )
  return null
}
