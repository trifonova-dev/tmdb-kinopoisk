import { IMAGE_BASE_URL, NO_IMAGE_BASE_URL } from "@/common/constants"

export const getPosterUrl = (poster_path: string | null, posterWidth: string) => {
  return poster_path
    ? `${IMAGE_BASE_URL}/${posterWidth}${poster_path}`
    : NO_IMAGE_BASE_URL
}
