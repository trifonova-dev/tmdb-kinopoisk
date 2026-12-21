import { useNavigate, useParams } from "react-router"
import { useFetchMovieDetailsQuery } from "@/features/movies/api/moviesApi"
import { skipToken } from "@reduxjs/toolkit/query"
import styles from "./MovieDetailsPage.module.css"
import { formatRuntime, getImageUrl } from "@/features/movies/lib"
import { RatingBadge } from "@/features/movies/ui/RatingBadge/RatingBadge"
import { MovieCast } from "@/features/movies/ui/MovieDetailsPage/MovieCast/MovieCast"
import { SimilarMovies } from "@/features/movies/ui/MovieDetailsPage/SimilarMovies/SimilarMovies"
import { Button } from "@/common/components"
import { MovieDetailsSkeleton } from "@/features/movies/ui/MovieDetailsPage/MovieDetailsSkeleton/MovieDetailsSkeleton"

export const MovieDetailsPage = () => {
  const { movieId } = useParams()
  const { data, error } = useFetchMovieDetailsQuery(movieId ?? skipToken)
  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }
  const isNotFound = error && "status" in error && error.status === 404

  if (error) {
    return (
      <div className={styles.errorState}>
        <p className={styles.errorMessage}>
          {isNotFound
            ? "Sorry...Movie not found..."
            : "Failed to load the movie. Try again later."}
        </p>
        <Button
          onClick={handleBackClick}
          className={styles.errorMessage}
          variant="primary"
        >
          ← Back
        </Button>
      </div>
    )
  }

  if (!data || !movieId) return <MovieDetailsSkeleton />

  const posterUrl = getImageUrl({
    path: data.poster_path,
    width: "w780",
  })

  return (
    <div className={styles.page}>
      <Button onClick={handleBackClick} className={styles.back} variant="secondary">
        ← Back
      </Button>
      <img src={posterUrl} alt={data.title} className={styles.poster} />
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
      <MovieCast movieId={movieId} />
      <SimilarMovies movieId={movieId} />
    </div>
  )
}
