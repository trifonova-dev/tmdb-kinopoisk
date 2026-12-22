import { useFetchGenresQuery } from "@/features/movies/api/moviesApi"
import { Button } from "@/common/components"
import styles from "./GenreFilter.module.css"
import { GenreFilterSkeleton } from "@/features/movies/ui/FilteredPage/GenreFilter/GenreFilterSkeleton/GenreFilterSkeleton"

type GenreFilterProps = {
  selectedGenreIds: number[]
  onGenreToggle: (id: number) => void
}

export const GenreFilter = ({ selectedGenreIds, onGenreToggle }: GenreFilterProps) => {
  const { data } = useFetchGenresQuery()
  return (
    <div className={styles.genreFilter}>
      <span className={styles.label}>Genres</span>
      <div className={styles.genres}>
        {data ? (
          data.genres.map((genre) => (
            <Button
              key={genre.id}
              onClick={() => onGenreToggle(genre.id)}
              variant={selectedGenreIds.includes(genre.id) ? "primary" : "secondary"}
              className={styles.genreButton}
            >
              {genre.name}
            </Button>
          ))
        ) : (
          <GenreFilterSkeleton />
        )}
      </div>
    </div>
  )
}
