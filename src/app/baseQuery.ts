import { fetchBaseQuery } from "@reduxjs/toolkit/query"

export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL,
  prepareHeaders: (headers) => {
    headers.set("Authorization", `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`)
    return headers
  },
})