import { Button } from "@/common/components"
import { type SubmitEvent, useState } from "react"
import { useNavigate } from "react-router"
import styles from "./SearchForm.module.css"
import { Path } from "@/common/routing"

export const SearchForm = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const navigate = useNavigate()

  const encodedQuery = encodeURIComponent(searchQuery.trim())
  const searchPageUrl = `${Path.SearchPage}?query=${encodedQuery}`

  const handleSearchSubmit = (
    event: SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    navigate(searchPageUrl)
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
      <input
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search for a movie"
        className={styles.searchInput}
      />

      <Button type="submit" disabled={searchQuery.trim() === ""}>
        Search
      </Button>
    </form>
  )
}
