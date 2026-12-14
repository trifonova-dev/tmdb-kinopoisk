import type { MovieCategory } from "@/features/movies/api/moviesApi.types"

export const movieCategories: {
  value: MovieCategory
  label: string
}[] = [
  { value: "popular", label: "Popular Movies" },
  { value: "top_rated", label: "Top Rated Movies" },
  { value: "upcoming", label: "Upcoming Movies" },
  { value: "now_playing", label: "Now Playing Movies" },
]

export const getMovieCategory = (
  categoryFromUrl: string | null,
): MovieCategory => {
  const category = movieCategories.find(
    (movieCategory) => movieCategory.value === categoryFromUrl,
  )
  if (!category) return "popular"
  return category.value
}
