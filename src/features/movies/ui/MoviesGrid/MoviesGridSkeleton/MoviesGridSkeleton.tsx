import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import styles from "./MoviesGridSkeleton.module.css"

type MoviesGridSkeletonProps = {
  cardsCount?: number
}

export const MoviesGridSkeleton = ({ cardsCount = 6 }: MoviesGridSkeletonProps) => {
  return (
    <SkeletonTheme
      baseColor="var(--color-surface)"
      highlightColor="var(--color-surface-hover)"
    >
      <ul className={styles.list}>
        {Array.from({ length: cardsCount }, (_, index) => (
          <li key={index} className={styles.card}>
            <Skeleton className={styles.poster} />
            <Skeleton className={styles.title} />
          </li>
        ))}
      </ul>
    </SkeletonTheme>
  )
}
