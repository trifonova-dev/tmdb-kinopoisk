import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import styles from "./MovieDetailsSkeleton.module.css"

export const MovieDetailsSkeleton = () => {
  return (
    <SkeletonTheme
      baseColor="var(--color-surface)"
      highlightColor="var(--color-surface-hover)"
    >
      <div className={styles.page}>
        <Skeleton
          width={90}
          className={styles.back}
          containerClassName={styles.backContainer}
        />
        <Skeleton className={styles.poster} />

        <div className={styles.info}>
          <Skeleton width="60%" className={styles.title} />
          <Skeleton
            count={3}
            inline
            width={110}
            className={styles.metaItem}
            containerClassName={styles.meta}
          />
          <Skeleton
            count={4}
            className={styles.overviewLine}
            containerClassName={styles.overviewContainer}
          />
          <Skeleton width={90} className={styles.subtitle} />
          <Skeleton
            count={4}
            inline
            width={80}
            className={styles.genre}
            containerClassName={styles.genres}
          />
        </div>
      </div>
    </SkeletonTheme>
  )
}
