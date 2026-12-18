import { useSearchParams } from "react-router"
import { getGenreIds, getMovieSortBy, getRating } from "@/features/movies/lib"
import type { ChangeEvent } from "react"

export const useMovieFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const sortBy = getMovieSortBy(searchParams.get("sortBy"))

  const ratingFrom = getRating({
    ratingParam: searchParams.get("ratingFrom"),
    defaultRating: 0,
  })
  const ratingTo = getRating({
    ratingParam: searchParams.get("ratingTo"),
    defaultRating: 10,
  })

  const genreIds = getGenreIds(searchParams.get("genres"))

  const changeSortBy = (event: ChangeEvent<HTMLSelectElement>) => {
    const newSearchParams = new URLSearchParams(searchParams)
    newSearchParams.delete("page")
    newSearchParams.set("sortBy", event.target.value)
    setSearchParams(newSearchParams)
  }

  const changeRating = ({
    ratingFrom,
    ratingTo,
  }: {
    ratingFrom: number
    ratingTo: number
  }) => {
    const newRatingParams = new URLSearchParams(searchParams)
    newRatingParams.delete("page")
    newRatingParams.set("ratingFrom", String(ratingFrom))
    newRatingParams.set("ratingTo", String(ratingTo))
    setSearchParams(newRatingParams)
  }

  const toggleGenre = (genreId: number) => {
    const newGenreIds = genreIds.includes(genreId)
      ? genreIds.filter((id) => id !== genreId)
      : [...genreIds, genreId]
    const newGenreParams = new URLSearchParams(searchParams)
    newGenreParams.delete("page")
    newGenreParams.set("genres", newGenreIds.join(","))
    setSearchParams(newGenreParams)
  }

  const resetFilters = () => {
    setSearchParams({})
  }
  return {
    sortBy,
    ratingFrom,
    ratingTo,
    genreIds,
    changeSortBy,
    changeRating,
    toggleGenre,
    resetFilters,

  }
}
