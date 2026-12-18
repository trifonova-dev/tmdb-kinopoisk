export const getRating = ({
  ratingParam,
  defaultRating,
}: {
  ratingParam: string | null
  defaultRating: number
}): number => {
  const rating = Number(ratingParam)
  if (ratingParam && rating >= 0 && rating <= 10) {
    return rating
  } else return defaultRating
}
