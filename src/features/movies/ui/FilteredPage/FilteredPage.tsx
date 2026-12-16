import { useFetchFilteredMoviesQuery } from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { usePageParam } from "@/common/hooks"
import {
  getMovieSortBy,
  movieSortOptions,
} from "@/features/movies/lib"
import { useSearchParams } from "react-router"
import type { ChangeEvent } from "react"
import styles from "./FilteredPage.module.css"
import { RatingRange } from "@/features/movies/ui/FilteredPage/RatingRange/RatingRange"

export const FilteredPage = () => {
  const { page } = usePageParam()

  const [searchParams, setSearchParams] = useSearchParams()
  const sortBy = getMovieSortBy(searchParams.get("sortBy"))

  const { data } = useFetchFilteredMoviesQuery({
    sortBy,
    ratingFrom: 0,
    ratingTo: 10,
    genres: "",
    page,
  })

  const handleSortChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    const newSearchParams = new URLSearchParams(searchParams)
    newSearchParams.delete("page")
    newSearchParams.set("sortBy", event.target.value)
    setSearchParams(newSearchParams)
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Filtered movies</h1>
      <div className={styles.layout}>
        <aside className={styles.filters}>
          <h2>Filters / Sort</h2>
          <label className={styles.field}>
            Sort by
            <select
              className={styles.select}
              value={sortBy}
              onChange={handleSortChange}
            >
              {movieSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <RatingRange />
        </aside>
        <section className={styles.results}>
          {data ? (
            <MoviesGrid movies={data.results} />
          ) : (
            <span>Loading...</span>
          )}
        </section>
      </div>
    </div>
  )
}
