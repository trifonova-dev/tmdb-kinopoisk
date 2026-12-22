import styles from "./MovieFiltersPanel.module.css"
import { useMovieFilters } from "@/features/movies/hooks/useMovieFilters"
import { movieSortOptions } from "@/features/movies/lib"
import { RatingRange } from "@/features/movies/ui/FilteredPage/RatingRange/RatingRange"
import { GenreFilter } from "@/features/movies/ui/FilteredPage/GenreFilter/GenreFilter"
import { Button } from "@/common/components"

export const MovieFiltersPanel = () => {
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
  return (
    <aside className={styles.filters}>
      <h2 className={styles.title}>Filters / Sort</h2>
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
  )
}
