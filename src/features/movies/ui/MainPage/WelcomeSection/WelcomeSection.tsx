import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { type SubmitEvent, useState } from "react"
import { getImageUrl } from "@/features/movies/lib"
import { Button } from "@/common/components"
import styles from "./WelcomeSection.module.css"
import { useNavigate } from "react-router"
import { Path } from "@/common/routing"

export const WelcomeSection = () => {
  const { data } = useFetchMoviesByCategoryQuery({
    category: "popular",
    page: 1,
  })
  const [randomValue] = useState(() => Math.random())
  const [searchQuery, setSearchQuery] = useState("")
  const navigate = useNavigate()
  const randomMovie = data
    ? data.results[Math.floor(randomValue * data.results.length)]
    : undefined

  const backdropUrl = randomMovie?.backdrop_path
    ? getImageUrl({ path: randomMovie.backdrop_path, width: "w1280" })
    : undefined

  const encodedQuery = encodeURIComponent(searchQuery.trim())
  const searchPageUrl = `${Path.SearchPage}?query=${encodedQuery}`

  const handleSearchSubmit = (
    event: SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    navigate(searchPageUrl)
  }

  return (
    <section
      className={styles.welcome}
      style={
        backdropUrl
          ? { backgroundImage: `url(${backdropUrl})` }
          : undefined
      }
    >
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome</h1>
        <p className={styles.subtitle}>
          Browse highlighted titles from TMDB
        </p>
        <form
          className={styles.searchForm}
          onSubmit={handleSearchSubmit}
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search for a movie"
            className={styles.searchInput}
          />
          <Button type="submit" disabled={searchQuery.trim() === ""}>
            Search
          </Button>
        </form>
      </div>
    </section>
  )
}
