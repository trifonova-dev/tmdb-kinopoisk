import { useParams } from "react-router"
import { useFetchMovieDetailsQuery } from "@/features/movies/api/moviesApi"
import { skipToken } from "@reduxjs/toolkit/query"
import styles from "./MovieDetailsPage.module.css"
import { formatRuntime, getPosterUrl } from "@/features/movies/lib"
import { RatingBadge } from "@/features/movies/ui/RatingBadge/RatingBadge"

export const MovieDetailsPage = () => {
  const { movieId } = useParams()
  const { data } = useFetchMovieDetailsQuery(movieId ?? skipToken)

  if (!data) return <p>Loading...</p>
  const posterUrl = getPosterUrl(data.poster_path, "w780")

  return (
    <div className={styles.page}>
      <img
        src={posterUrl}
        alt={data.title}
        className={styles.poster}
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{data.title}</h1>

        <div className={styles.meta}>
          <span>Release year: {data.release_date.slice(0, 4)}</span>
          <RatingBadge vote_average={data.vote_average} />
          <span>Runtime: {formatRuntime(data.runtime)}</span>
        </div>

        <p className={styles.overview}>{data.overview}</p>

        <h2 className={styles.subtitle}>Genres</h2>
        <ul className={styles.genres}>
          {data.genres.map((genre) => (
            <li key={genre.id} className={styles.genre}>
              {genre.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
  //   <div className={styles.page}>
  //     <img
  //       src={posterUrl}
  //       alt={data.title}
  //       className={styles.poster}
  //     />
  //
  //     <div className={styles.info}>
  //       <h1 className={styles.title}>{data.title}</h1>
  //       <span>{data.release_date}</span>
  //       <RatingBadge vote_average={data.vote_average} />
  //       <span>{data.runtime}</span>
  //     </div>
  //
  //     <ul className={styles.genres}>
  //       {data.genres.map((genre) => (
  //         <li key={genre.id} className={styles.genre}>
  //           {genre.name}
  //         </li>
  //       ))}
  //     </ul>
  //
  //     <p className={styles.overview}>{data.overview}</p>
  //   </div>
  // )
}
