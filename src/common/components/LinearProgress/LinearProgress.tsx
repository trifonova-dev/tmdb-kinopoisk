import styles from "./LinearProgress.module.css"

type LinearProgressProps = {
  height?: number
}

export const LinearProgress = ({ height = 3 }: LinearProgressProps) => {
  return (
    <div className={styles.track} style={{ height }}>
      <div className={`${styles.bar} ${styles.barFirst}`} />
      <div className={`${styles.bar} ${styles.barSecond}`} />
    </div>
  )
}
