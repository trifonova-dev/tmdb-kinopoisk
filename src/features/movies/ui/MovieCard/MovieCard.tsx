import type { Movie } from "@/features/movies/model/movies.schemas"
import { IMAGE_BASE_URL } from "@/common/constants"

export type MovieCardProps = {
  movie: Movie
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <div>
      <li>{movie.title}</li>
      <img src={`${IMAGE_BASE_URL}/w500${movie.poster_path}`} alt={movie.title} />
    </div>
  )
}
