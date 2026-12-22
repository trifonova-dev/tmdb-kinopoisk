import styles from "./Footer.module.css"
export const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <p> © {currentYear} Kinopoisk Demo · Data courtesy of TMDB.</p>
      <p className={styles.notice}>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
      <div className={styles.links}>
        <a
          href="https://github.com/trifonova-dev"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          GitHub
        </a>
      </div>
    </footer>
  )
}
