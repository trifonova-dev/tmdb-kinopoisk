export const getGenreIds = (genresParam: string | null): number[] => {
  if (genresParam) {
    return genresParam
      .split(",")
      .map(Number)
      .filter((genre) => Number.isInteger(genre) && genre > 0)
  } else return []
}
