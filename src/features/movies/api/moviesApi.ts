import { baseApi } from "@/app/baseApi"
import {
  type CreditsResponse,
  creditsResponseSchema,
  type GenresResponse,
  genresResponseSchema,
  type MovieDetails,
  movieDetailsSchema,
  type MoviesResponse,
  moviesResponseSchema,
} from "@/features/movies/model/movies.schemas"
import type {
  FetchFilteredMoviesArgs,
  FetchMoviesByCategoryArgs,
  SearchMoviesArgs,
} from "@/features/movies/api/moviesApi.types"
import { withZodCatch } from "@/common/utils"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    fetchMoviesByCategory: build.query<MoviesResponse, FetchMoviesByCategoryArgs>({
      query: ({ category, page }) => ({
        url: `/movie/${category}`,
        params: { page },
      }),
      ...withZodCatch(moviesResponseSchema),
    }),
    fetchGenres: build.query<GenresResponse, void>({
      query: () => ({ url: `/genre/movie/list` }),
      ...withZodCatch(genresResponseSchema),
    }),
    searchMovies: build.query<MoviesResponse, SearchMoviesArgs>({
      query: ({ searchQuery, page }) => ({
        url: `/search/movie`,
        params: { page, query: searchQuery },
      }),
      ...withZodCatch(moviesResponseSchema),
    }),
    fetchFilteredMovies: build.query<MoviesResponse, FetchFilteredMoviesArgs>({
      query: ({ sortBy, page, genres, ratingFrom, ratingTo }) => ({
        url: `/discover/movie`,
        params: {
          sort_by: sortBy,
          "vote_average.gte": ratingFrom,
          "vote_average.lte": ratingTo,
          with_genres: genres,
          page,
        },
      }),
      ...withZodCatch(moviesResponseSchema),
    }),
    fetchMovieDetails: build.query<MovieDetails, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}`,
      }),
      ...withZodCatch(movieDetailsSchema),
    }),
    fetchMovieCredits: build.query<CreditsResponse, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}/credits`,
      }),
      ...withZodCatch(creditsResponseSchema),
    }),
    fetchSimilarMovies: build.query<MoviesResponse, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}/similar`,
      }),
      ...withZodCatch(moviesResponseSchema),
    }),
  }),
})
export const {
  useFetchMoviesByCategoryQuery,
  useFetchMovieDetailsQuery,
  useFetchMovieCreditsQuery,
  useFetchSimilarMoviesQuery,
  useSearchMoviesQuery,
  useFetchFilteredMoviesQuery,
  useFetchGenresQuery,
} = moviesApi
