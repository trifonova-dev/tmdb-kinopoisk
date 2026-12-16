import { useSearchParams } from "react-router"
import { Button, Pagination } from "@/common/components"
import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import {
  getMovieCategory,
  movieCategories,
} from "@/features/movies/lib"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import styles from "./CategoryPage.module.css"
import { TMDB_MAX_PAGE } from "@/common/constants"
import { usePageParam } from "@/common/hooks"

export const CategoryPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = getMovieCategory(searchParams.get("category"))
  const { page, setPage } = usePageParam()

  const { data } = useFetchMoviesByCategoryQuery({
    category,
    page,
  })

  const pagesCount = Math.min(data?.total_pages ?? 0, TMDB_MAX_PAGE)

  const categoryTitle = movieCategories.find(
    (movieCategory) => movieCategory.value === category,
  )?.label

  return (
    <div className={styles.page}>
      <div className={styles.categories}>
        {movieCategories.map((movieCategory) => (
          <Button
            key={movieCategory.value}
            onClick={() =>
              setSearchParams({ category: movieCategory.value })
            }
            variant={
              movieCategory.value === category
                ? "primary"
                : "secondary"
            }
            className={styles.categoryButton}
          >
            {movieCategory.label}
          </Button>
        ))}
      </div>
      <h1 className={styles.title}>{categoryTitle}</h1>
      {data ? (
        <MoviesGrid movies={data.results} />
      ) : (
        <span>Loading...</span>
      )}
      <Pagination
        currentPage={page}
        setCurrentPage={setPage}
        pagesCount={pagesCount}
      />
    </div>
  )
}
