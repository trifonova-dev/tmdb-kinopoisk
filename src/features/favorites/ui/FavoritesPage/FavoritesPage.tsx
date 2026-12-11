import { useAppSelector } from "@/common/hooks"
import { selectFavoriteMovies } from "@/features/favorites/model/favorites-slice"
import { MovieCard } from "@/features/movies/ui/MovieCard/MovieCard"
import styles from "./FavoritesPage.module.css"

export const FavoritesPage = () => {
  const favoritesMovies = useAppSelector(selectFavoriteMovies)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Favorites</h1>
      <div className={styles.grid}>
        {favoritesMovies?.length === 0 ? (
          <p className={styles.empty}>No favorite movies yet</p>
        ) : (
          favoritesMovies.map((movie) => <MovieCard movie={movie} key={movie.id} />)
        )}
      </div>
    </div>
  )
}
