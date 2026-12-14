import { useAppSelector } from "@/common/hooks"
import { selectFavoriteMovies } from "@/features/favorites/model/favorites-slice"
import styles from "./FavoritesPage.module.css"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid"

export const FavoritesPage = () => {
  const favoritesMovies = useAppSelector(selectFavoriteMovies)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Favorites</h1>
      {favoritesMovies.length === 0 ? (
        <p className={styles.empty}>No favorite movies yet</p>
      ) : (
        <MoviesGrid movies={favoritesMovies} />
      )}
    </div>
  )
}
