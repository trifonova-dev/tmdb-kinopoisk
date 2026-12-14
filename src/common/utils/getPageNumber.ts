export const getPageNumber = (pageFromUrl: string | null): number => {
  const pageNumber = Number(pageFromUrl)
  if (Number.isInteger(pageNumber) && pageNumber > 0) {
    return pageNumber
  } else return 1
}
