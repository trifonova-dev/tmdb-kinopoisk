import { useAppDispatch, useAppSelector } from "@/common/hooks"
import {
  selectFavoriteMovies,
  toggleFavoriteAC,
} from "@/features/favorites/model/favorites-slice"
import type { Movie } from "@/features/movies/model/movies.schemas"

export const useFavorite = (movie: Movie) => {
  const favoritesMovies = useAppSelector(selectFavoriteMovies)
  const dispatch = useAppDispatch()

  const isFavorite = favoritesMovies.some(
    (favoriteMovie) => favoriteMovie.id === movie.id,
  )

  const toggleFavorite = () => {
    const newFavoriteMovies = isFavorite
      ? favoritesMovies.filter((favoriteMovie) => favoriteMovie.id !== movie.id)
      : [...favoritesMovies, movie]

    dispatch(toggleFavoriteAC({ movie }))
    localStorage.setItem("favorites", JSON.stringify(newFavoriteMovies))
  }
  return { isFavorite, toggleFavorite }
}
