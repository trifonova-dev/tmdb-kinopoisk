import { Button } from "@/common/components"
import { type ChangeEvent, type SubmitEvent, useState } from "react"
import { useNavigate } from "react-router"
import styles from "./SearchForm.module.css"
import { Path } from "@/common/routing"

export type SearchFormProps = {
  initialQuery?: string
  onClear?: () => void
}

export const SearchForm = ({
  initialQuery = "",
  onClear,
}: SearchFormProps) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const navigate = useNavigate()

  const encodedQuery = encodeURIComponent(searchQuery.trim())
  const searchPageUrl = `${Path.SearchPage}?query=${encodedQuery}`

  const handleSearchSubmit = (
    event: SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    navigate(searchPageUrl)
  }

  const handleSearchChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchQuery(event.target.value)
    if (event.target.value === "") onClear?.()
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
      <input
        type="search"
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Search for a movie"
        className={styles.searchInput}
      />

      <Button type="submit" disabled={searchQuery.trim() === ""}>
        Search
      </Button>
    </form>
  )
}
