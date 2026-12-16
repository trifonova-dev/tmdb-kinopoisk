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
