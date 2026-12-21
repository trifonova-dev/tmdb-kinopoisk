import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types"
import { Link } from "react-router"
import { Path } from "@/common/routing"
import styles from "./MoviesSection.module.css"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"
import { MoviesGridSkeleton } from "@/features/movies/ui/MoviesGrid/MoviesGridSkeleton/MoviesGridSkeleton"

export type MoviesSectionProps = {
  title: string
  category: MovieCategory
}

export const MoviesSection = ({ title, category }: MoviesSectionProps) => {
  const { data } = useFetchMoviesByCategoryQuery({
    category,
    page: 1,
  })
  const viewMoreUrl = `${Path.CategoryPage}?category=${category}`

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <Link to={viewMoreUrl} className={styles.viewMore}>
          View More
        </Link>
      </div>
      {data ? <MoviesGrid movies={data.results.slice(0, 6)} /> : <MoviesGridSkeleton />}
    </section>
  )
}
