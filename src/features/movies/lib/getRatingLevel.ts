export type RatingLevel = "high" | "medium" | "low"

export const getRatingLevel = (voteAverage: number): RatingLevel => {
  if (voteAverage >= 7) {
    return "high"
  } else if (voteAverage >= 5) {
    return "medium"
  } else {
    return "low"
  }
}
