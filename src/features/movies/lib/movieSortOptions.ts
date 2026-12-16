export const movieSortOptions = [
  { value: "popularity.desc", label: "Popularity ↓" },
  { value: "popularity.asc", label: "Popularity ↑" },
  { value: "vote_average.desc", label: "Rating ↓" },
  { value: "vote_average.asc", label: "Rating ↑" },
  { value: "primary_release_date.desc", label: "Release Date ↓" },
  { value: "primary_release_date.asc", label: "Release Date ↑" },
  { value: "title.asc", label: "Title A–Z" },
  { value: "title.desc", label: "Title Z–A" },
] as const

export type MovieSortBy = (typeof movieSortOptions)[number]["value"]

export const getMovieSortBy = (
  sortByFromUrl: string | null,
): MovieSortBy => {
  const sortOption = movieSortOptions.find(
    (option) => option.value === sortByFromUrl,
  )
  if (!sortOption) return "popularity.desc"
  return sortOption.value
}
