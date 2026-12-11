import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types"
import { Link } from "react-router"
import { Path } from "@/common/routing"
import styles from "./MoviesSection.module.css"

export type MoviesSectionProps = {
  title: string
  category: MovieCategory
}

export const MoviesSection = ({ title, category }: MoviesSectionProps) => {
  const { data } = useFetchMoviesByCategoryQuery(category)
  const viewMoreUrl = `${Path.CategoryPage}?category=${category}`

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <Link to={viewMoreUrl} className={styles.viewMore}>
          View More
        </Link>
      </div>
      <div className={styles.grid}>
        {data?.results.slice(0, 6).map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </section>
  )
}
