import { baseApi } from "@/app/baseApi"
import {
  type MoviesResponse,
  moviesResponseSchema,
} from "@/features/movies/model/movies.schemas"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    fetchPopularMovies: build.query<MoviesResponse, void>({
      query: () => ({
        url: "/movie/popular",
      }),
      responseSchema: moviesResponseSchema,
    }),
  }),
})
export const { useFetchPopularMoviesQuery } = moviesApi
