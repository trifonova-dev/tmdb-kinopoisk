import { createApi } from "@reduxjs/toolkit/query/react"
import { baseQueryWithErrors } from "@/app/baseQueryWithErrors"

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithErrors,
  endpoints: () => ({}),
})
