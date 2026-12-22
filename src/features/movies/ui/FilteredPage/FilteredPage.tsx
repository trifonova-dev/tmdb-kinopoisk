import { useFetchFilteredMoviesQuery } from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { usePageParam } from "@/common/hooks"
import { getPagesCount } from "@/features/movies/lib"
import styles from "./FilteredPage.module.css"
import { Pagination } from "@/common/components"
import { useMovieFilters } from "@/features/movies/hooks/useMovieFilters"
import { MoviesGridSkeleton } from "@/features/movies/ui/MoviesGrid/MoviesGridSkeleton/MoviesGridSkeleton"
import { MovieFiltersPanel } from "@/features/movies/ui/FilteredPage/MovieFiltersPanel/MovieFiltersPanel"

export const FilteredPage = () => {
  const { page, setPage } = usePageParam()

  const { sortBy, ratingFrom, ratingTo, genreIds } = useMovieFilters()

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
        <MovieFiltersPanel />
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
