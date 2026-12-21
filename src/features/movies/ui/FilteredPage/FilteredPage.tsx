import { useFetchFilteredMoviesQuery } from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { usePageParam } from "@/common/hooks"
import { getPagesCount, movieSortOptions } from "@/features/movies/lib"
import styles from "./FilteredPage.module.css"
import { RatingRange } from "@/features/movies/ui/FilteredPage/RatingRange/RatingRange"
import { GenreFilter } from "@/features/movies/ui/FilteredPage/GenreFilter/GenreFilter"
import { Button, Pagination } from "@/common/components"
import { useMovieFilters } from "@/features/movies/hooks/useMovieFilters"
import { MoviesGridSkeleton } from "@/features/movies/ui/MoviesGrid/MoviesGridSkeleton/MoviesGridSkeleton"

export const FilteredPage = () => {
  const { page, setPage } = usePageParam()

  const {
    sortBy,
    ratingFrom,
    ratingTo,
    genreIds,
    changeRating,
    changeSortBy,
    toggleGenre,
    resetFilters,
  } = useMovieFilters()

  const { data } = useFetchFilteredMoviesQuery({
    sortBy,
    ratingFrom,
    ratingTo,
    genres: genreIds.join(","),
    page,
  })

  const pagesCount = getPagesCount(data?.total_pages)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Filtered movies</h1>
      <div className={styles.layout}>
        <aside className={styles.filters}>
          <h2>Filters / Sort</h2>
          <label className={styles.field}>
            Sort by
            <select className={styles.select} value={sortBy} onChange={changeSortBy}>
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
            onRatingChange={changeRating}
          />
          <GenreFilter selectedGenreIds={genreIds} onGenreToggle={toggleGenre} />
          <Button onClick={resetFilters}>Reset filters</Button>
        </aside>
        <section className={styles.results}>
          {data ? (
            <MoviesGrid movies={data.results} />
          ) : (
            <MoviesGridSkeleton cardsCount={20} />
          )}
          <Pagination
            currentPage={page}
            setCurrentPage={setPage}
            pagesCount={pagesCount}
          />
        </section>
      </div>
    </div>
  )
}
