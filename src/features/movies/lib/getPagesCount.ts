import { TMDB_MAX_PAGE } from "@/common/constants"

export const getPagesCount = (totalPages: number | undefined): number => {
  if (totalPages) {
    return Math.min(totalPages, TMDB_MAX_PAGE)
  }
  return 0
}
