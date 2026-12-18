import { TMDB_MAX_PAGE } from "@/common/constants"

export const getPagesCount = (totalPages: number | undefined): number => {
  return Math.min(totalPages ?? 0, TMDB_MAX_PAGE)
}
