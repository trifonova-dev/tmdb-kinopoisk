import { z } from "zod"

export const movieSchema = z.object({
  id: z.number().int().nonnegative(),
  poster_path: z.string().nullable(),
  title: z.string(),
  vote_average: z.number().nonnegative().catch(0),
  backdrop_path: z.string().nullable(),
})

export const moviesResponseSchema = z.object({
  page: z.number().int().positive(),
  results: z.array(movieSchema),
  total_pages: z.number().int().nonnegative(),
  total_results: z.number().int().nonnegative(),
})

export const genreSchema = z.object({
  id: z.number().int().nonnegative(),
  name: z.string(),
})

export const genresResponseSchema = z.object({ genres: z.array(genreSchema) })

export const movieDetailsSchema = z.object({
  title: z.string(),
  poster_path: z.string().nullable(),
  release_date: z.string(),
  vote_average: z.number().nonnegative(),
  genres: z.array(genreSchema),
  runtime: z.number().int().nullable(),
  overview: z.string(),
})

export const castMemberSchema = z.object({
  id: z.number().int().nonnegative(),
  name: z.string(),
  character: z.string(),
  profile_path: z.string().nullable(),
})

export const creditsResponseSchema = z.object({
  id: z.number().int().nonnegative(),
  cast: z.array(castMemberSchema),
})

export type Movie = z.infer<typeof movieSchema>
export type MoviesResponse = z.infer<typeof moviesResponseSchema>

export type Genre = z.infer<typeof genreSchema>
export type GenresResponse = z.infer<typeof genresResponseSchema>
export type MovieDetails = z.infer<typeof movieDetailsSchema>

export type CastMember = z.infer<typeof castMemberSchema>
export type CreditsResponse = z.infer<typeof creditsResponseSchema>
