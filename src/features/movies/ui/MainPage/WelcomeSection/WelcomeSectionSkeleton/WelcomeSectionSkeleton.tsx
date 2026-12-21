import Skeleton, { SkeletonTheme } from "react-loading-skeleton"
import styles from "./WelcomeSectionSkeleton.module.css"

export const WelcomeSectionSkeleton = () => {
  return (
    <SkeletonTheme
      baseColor="var(--color-surface-hover)"
      highlightColor="var(--color-surface)"
    >
      <section className={styles.welcome}>
        <div className={styles.content}>
          <Skeleton className={styles.title} />
          <Skeleton className={styles.subtitle} />

          <div className={styles.search}>
            <Skeleton className={styles.input} />
            <Skeleton className={styles.button} />
          </div>
        </div>
      </section>

      <Skeleton className={styles.backdrop} containerClassName={styles.inputContainer} />
    </SkeletonTheme>
  )
}
