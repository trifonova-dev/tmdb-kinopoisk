import { useFetchMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { useState } from "react"
import { getImageUrl } from "@/features/movies/lib"
import styles from "./WelcomeSection.module.css"
import { SearchForm } from "@/features/movies/ui"
import { WelcomeSectionSkeleton } from "@/features/movies/ui/MainPage/WelcomeSection/WelcomeSectionSkeleton/WelcomeSectionSkeleton"

export const WelcomeSection = () => {
  const { data } = useFetchMoviesByCategoryQuery({
    category: "popular",
    page: 1,
  })
  const [randomValue] = useState(() => Math.random())

  const randomMovie = data
    ? data.results[Math.floor(randomValue * data.results.length)]
    : undefined

  const backdropUrl = randomMovie?.backdrop_path
    ? getImageUrl({ path: randomMovie.backdrop_path, width: "w1280" })
    : undefined

  if (!data) return <WelcomeSectionSkeleton />

  return (
    <section
      className={styles.welcome}
      style={backdropUrl ? { backgroundImage: `url(${backdropUrl})` } : undefined}
    >
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome</h1>
        <p className={styles.subtitle}>Browse highlighted titles from TMDB</p>
        <SearchForm />
      </div>
    </section>
  )
}
