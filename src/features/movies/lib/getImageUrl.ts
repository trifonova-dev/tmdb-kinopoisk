import { IMAGE_BASE_URL, NO_IMAGE_BASE_URL } from "@/common/constants"

type GetImageUrlParams = {
  path: string | null
  width: string
  fallbackUrl?: string
}

export const getImageUrl = ({
  path,
  width,
  fallbackUrl = NO_IMAGE_BASE_URL,
}: GetImageUrlParams) => {
  return path ? `${IMAGE_BASE_URL}/${width}${path}` : fallbackUrl
}
