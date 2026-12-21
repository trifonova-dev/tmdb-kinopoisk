import { useAppSelector } from "@/common/hooks/useAppSelector"

export const useGlobalLoading = () => {
  return useAppSelector((state) =>
    Object.values(state.baseApi.queries).some((query) => query?.status === "pending"),
  )
}
