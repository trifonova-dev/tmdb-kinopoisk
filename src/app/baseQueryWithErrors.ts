import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query"
import { handleErrors } from "@/common/utils"
import { baseQuery } from "@/app/baseQuery"

export const baseQueryWithErrors: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions)
  if (result.error) {
    handleErrors(result.error)
  }
  return result
}
