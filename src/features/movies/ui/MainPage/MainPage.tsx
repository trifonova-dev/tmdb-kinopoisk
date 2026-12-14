import styles from "./MainPage.module.css"
import { MoviesSection } from "@/features/movies/ui/MainPage/MoviesSection/MoviesSection"

export const MainPage = () => {
  return (
    <div>
      <div className={styles.page}>
        <MoviesSection
          title={"Popular Movies"}
          category={"popular"}
        />
        <MoviesSection
          title={"Top Rated Movies"}
          category={"top_rated"}
        />
        <MoviesSection
          title={"Upcoming Movies"}
          category={"upcoming"}
        />
        <MoviesSection
          title={"Now Playing Movies"}
          category={"now_playing"}
        />
      </div>
    </div>
  )
}
