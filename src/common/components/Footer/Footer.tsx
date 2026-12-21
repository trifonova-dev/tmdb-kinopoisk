import styles from "./Footer.module.css"
export const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      © {currentYear} Kinopoisk Demo · Data courtesy of TMDB.
      <p className={styles.notice}>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  )
}
