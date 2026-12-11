import { createSlice } from "@reduxjs/toolkit"
import type { Movie } from "@/features/movies/model/movies.schemas"

export const getInitialFavorites = (): Movie[] => {
  const savedFavorites = localStorage.getItem("favorites")
  if (savedFavorites) {
    return JSON.parse(savedFavorites)
  } else {
    return []
  }
}

export const favoritesSlice = createSlice({
  name: "favoritesMovie",
  initialState: { movies: getInitialFavorites() },
  selectors: {
    selectFavoriteMovies: (state) => state.movies,
  },
  reducers: (create) => ({
    toggleFavoriteAC: create.reducer<{ movie: Movie }>((state, action) => {
      const index = state.movies.findIndex(
        (favoriteMovie) => favoriteMovie.id === action.payload.movie.id,
      )
      if (index === -1) {
        state.movies.push(action.payload.movie)
      } else {
        state.movies.splice(index, 1)
      }
    }),
  }),
})

export const { toggleFavoriteAC } = favoritesSlice.actions
export const favoritesReducer = favoritesSlice.reducer
export const { selectFavoriteMovies } = favoritesSlice.selectors
