import { baseApi } from "@/app/baseApi"
import {
  type MoviesResponse,
  moviesResponseSchema,
} from "@/features/movies/model/movies.schemas"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    fetchMoviesByCategory: build.query<MoviesResponse, MovieCategory>({
      query: (category) => ({
        url: `/movie/${category}`,
      }),
      responseSchema: moviesResponseSchema,
    }),
  }),
})
export const { useFetchMoviesByCategoryQuery } = moviesApi
