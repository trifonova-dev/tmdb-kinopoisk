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

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    fetchMoviesByCategory: build.query<MoviesResponse, FetchMoviesByCategoryArgs>({
      query: ({ category, page }) => ({
        url: `/movie/${category}`,
        params: { page },
      }),
      responseSchema: moviesResponseSchema,
    }),
    fetchGenres: build.query<GenresResponse, void>({
      query: () => ({ url: `/genre/movie/list` }),
      responseSchema: genresResponseSchema,
    }),
    searchMovies: build.query<MoviesResponse, SearchMoviesArgs>({
      query: ({ searchQuery, page }) => ({
        url: `/search/movie`,
        params: { page, query: searchQuery },
      }),
      responseSchema: moviesResponseSchema,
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
      responseSchema: moviesResponseSchema,
    }),
    fetchMovieDetails: build.query<MovieDetails, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}`,
      }),
      responseSchema: movieDetailsSchema,
    }),
    fetchMovieCredits: build.query<CreditsResponse, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}/credits`,
      }),
      responseSchema: creditsResponseSchema,
    }),
    fetchSimilarMovies: build.query<MoviesResponse, string>({
      query: (movieId) => ({
        url: `/movie/${movieId}/similar`,
      }),
      responseSchema: moviesResponseSchema,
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
