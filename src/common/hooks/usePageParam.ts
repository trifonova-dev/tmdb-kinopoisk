import { getPageNumber } from "@/common/utils"
import { useSearchParams } from "react-router"

export const usePageParam = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const page = getPageNumber(searchParams.get("page"))

  const setPage = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams)
    newParams.set("page", String(newPage))
    setSearchParams(newParams)
  }
  return { page, setPage }
}
