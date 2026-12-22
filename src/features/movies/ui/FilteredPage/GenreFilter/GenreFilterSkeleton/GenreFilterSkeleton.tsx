import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import styles from "./GenreFilterSkeleton.module.css"

export const GenreFilterSkeleton = () => {
  return (
    <SkeletonTheme
      baseColor="var(--color-surface)"
      highlightColor="var(--color-surface-hover)"
    >
      <Skeleton
        count={12}
        inline
        className={styles.genre}
        containerClassName={styles.genres}
      />
    </SkeletonTheme>
  )
}
