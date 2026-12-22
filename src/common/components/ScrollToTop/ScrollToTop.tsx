import { useEffect } from "react"
import { useLocation } from "react-router"

export const ScrollToTop = () => {
  const { pathname, search: urlParams } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, urlParams])

  return null
}
