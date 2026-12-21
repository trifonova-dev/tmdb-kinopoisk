import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import styles from "./MovieCastSkeleton.module.css"

type MovieCastSkeletonProps = {
  actorsCount?: number
}

export const MovieCastSkeleton = ({ actorsCount = 6 }: MovieCastSkeletonProps) => {
  return (
    <SkeletonTheme
      baseColor="var(--color-surface)"
      highlightColor="var(--color-surface-hover)"
    >
      <ul className={styles.list}>
        {Array.from({ length: actorsCount }, (_, index) => (
          <li key={index} className={styles.item}>
            <Skeleton className={styles.photo} />
            <Skeleton className={styles.name} />
            <Skeleton className={styles.character} />
          </li>
        ))}
      </ul>
    </SkeletonTheme>
  )
}
