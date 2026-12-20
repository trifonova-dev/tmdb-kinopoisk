import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import { errorToast, isErrorWithProperty } from "@/common/utils"

export const handleErrors = (error: FetchBaseQueryError) => {
  switch (error.status) {
    case "TIMEOUT_ERROR":
    case "PARSING_ERROR":
    case "CUSTOM_ERROR":
      errorToast(error.error)
      break

    case "FETCH_ERROR":
      errorToast("Network error. Check your internet connection.")
      break

    case 404:
    case 401:
      if (isErrorWithProperty(error.data, "status_message")) {
        errorToast(error.data.status_message)
      } else {
        errorToast(JSON.stringify(error.data))
      }
      break

    default:
      if (error.status >= 500 && error.status < 600) {
        errorToast("Server error occurred. Please try again later.")
      } else {
        errorToast("Some error occurred")
      }
  }
}
