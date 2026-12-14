import { getPaginationPages } from "@/common/utils"
import styles from "./Pagination.module.css"

type PaginationProps = {
  currentPage: number
  setCurrentPage: (page: number) => void
  pagesCount: number
}

export const Pagination = ({
  currentPage,
  setCurrentPage,
  pagesCount,
}: PaginationProps) => {
  if (pagesCount <= 1) return null

  const pages = getPaginationPages(currentPage, pagesCount)

  return (
    <div className={styles.pagination}>
      {pages.map((page, index) =>
        page === "..." ? (
          <span className={styles.ellipsis} key={`ellipsis-${index}`}>
            ...
          </span>
        ) : (
          <button
            key={page}
            className={
              page === currentPage
                ? `${styles.pageButton} ${styles.pageButtonActive}`
                : styles.pageButton
            }
            type="button"
            onClick={() => setCurrentPage(page)}
            disabled={page === currentPage}
          >
            {page}
          </button>
        ),
      )}
    </div>
  )
}
