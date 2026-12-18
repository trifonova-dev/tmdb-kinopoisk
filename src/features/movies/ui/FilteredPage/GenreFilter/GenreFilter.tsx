import { useFetchGenresQuery } from "@/features/movies/api/moviesApi"
import { Button } from "@/common/components"
import styles from "./GenreFilter.module.css"

export const GenreFilter = () => {
  const { data } = useFetchGenresQuery()
  return (
    <div className={styles.genreFilter}>
      <span className={styles.label}>Genres</span>
      <div className={styles.genres}>
        {data ? (
          data.genres.map((genre) => (
            <Button key={genre.id} variant="secondary" className={styles.genreButton}>
              {genre.name}
            </Button>
          ))
        ) : (
          <span>Loading...</span>
        )}
      </div>
    </div>
  )
}
