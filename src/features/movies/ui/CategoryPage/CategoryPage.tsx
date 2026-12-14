import { useSearchParams } from "react-router"
import { Button } from "@/common/components"
import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import {
  getMovieCategory,
  movieCategories,
} from "@/features/movies/lib"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import styles from "./CategoryPage.module.css"
import { getPageNumber } from "@/common/utils"
import { Pagination } from "@/common/components/Pagination/Pagination"
import { TMDB_MAX_PAGE } from "@/common/constants"

export const CategoryPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = getMovieCategory(searchParams.get("category"))
  const page = getPageNumber(searchParams.get("page"))

  const { data } = useFetchMoviesByCategoryQuery({
    category,
    page,
  })

  const pagesCount = Math.min(data?.total_pages ?? 0, TMDB_MAX_PAGE)

  const categoryTitle = movieCategories.find(
    (movieCategory) => movieCategory.value === category,
  )?.label

  const handlePageChange = (newPage: number) => {
    setSearchParams({ category, page: String(newPage) })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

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
        setCurrentPage={handlePageChange}
        pagesCount={pagesCount}
      />
    </div>
  )
}
