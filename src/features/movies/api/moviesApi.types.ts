import type { MovieSortBy } from "@/features/movies/lib"

export type MovieCategory =
  "popular" | "top_rated" | "upcoming" | "now_playing"

export type FetchMoviesByCategoryArgs = {
  category: MovieCategory
  page: number
}

export type SearchMoviesArgs = {
  page: number
  searchQuery: string
}

export type FetchFilteredMoviesArgs = {
  sortBy: MovieSortBy
  ratingFrom: number
  ratingTo: number
  genres: string
  page: number
}
