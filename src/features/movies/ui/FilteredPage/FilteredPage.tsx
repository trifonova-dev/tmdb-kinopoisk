import { useFetchFilteredMoviesQuery } from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { usePageParam } from "@/common/hooks"
import {
  getGenreIds,
  getMovieSortBy,
  getRating,
  movieSortOptions,
} from "@/features/movies/lib"
import { useSearchParams } from "react-router"
import { type ChangeEvent } from "react"
import styles from "./FilteredPage.module.css"
import { RatingRange } from "@/features/movies/ui/FilteredPage/RatingRange/RatingRange"
import { GenreFilter } from "@/features/movies/ui/FilteredPage/GenreFilter/GenreFilter"
import { Button } from "@/common/components"

export const FilteredPage = () => {
  const { page } = usePageParam()

  const [searchParams, setSearchParams] = useSearchParams()

  const sortBy = getMovieSortBy(searchParams.get("sortBy"))

  const ratingFrom = getRating({
    ratingParam: searchParams.get("ratingFrom"),
    defaultRating: 0,
  })
  const ratingTo = getRating({
    ratingParam: searchParams.get("ratingTo"),
    defaultRating: 10,
  })

  const genreIds = getGenreIds(searchParams.get("genres"))

  const { data } = useFetchFilteredMoviesQuery({
    sortBy,
    ratingFrom,
    ratingTo,
    genres: genreIds.join(","),
    page,
  })

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const newSearchParams = new URLSearchParams(searchParams)
    newSearchParams.delete("page")
    newSearchParams.set("sortBy", event.target.value)
    setSearchParams(newSearchParams)
  }

  const handleRatingChange = ({
    ratingFrom,
    ratingTo,
  }: {
    ratingFrom: number
    ratingTo: number
  }) => {
    const newRatingParams = new URLSearchParams(searchParams)
    newRatingParams.delete("page")
    newRatingParams.set("ratingFrom", String(ratingFrom))
    newRatingParams.set("ratingTo", String(ratingTo))
    setSearchParams(newRatingParams)
  }

  const handleGenreToggle = (genreId: number) => {
    const newGenreIds = genreIds.includes(genreId)
      ? genreIds.filter((id) => id !== genreId)
      : [...genreIds, genreId]
    const newGenreParams = new URLSearchParams(searchParams)
    newGenreParams.delete("page")
    newGenreParams.set("genres", newGenreIds.join(","))
    setSearchParams(newGenreParams)
  }

  const handleFiltersReset = () => {
    setSearchParams({})
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Filtered movies</h1>
      <div className={styles.layout}>
        <aside className={styles.filters}>
          <h2>Filters / Sort</h2>
          <label className={styles.field}>
            Sort by
            <select className={styles.select} value={sortBy} onChange={handleSortChange}>
              {movieSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <RatingRange
            initialRatingFrom={ratingFrom}
            initialRatingTo={ratingTo}
            onRatingChange={handleRatingChange}
          />
          <GenreFilter selectedGenreIds={genreIds} onGenreToggle={handleGenreToggle} />
          <Button onClick={handleFiltersReset}>Reset filters</Button>
        </aside>
        <section className={styles.results}>
          {data ? <MoviesGrid movies={data.results} /> : <span>Loading...</span>}
        </section>
      </div>
    </div>
  )
}
