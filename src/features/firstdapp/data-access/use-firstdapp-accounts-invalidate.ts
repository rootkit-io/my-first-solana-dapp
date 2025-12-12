import { useQueryClient } from '@tanstack/react-query'
import { useFirstdappAccountsQueryKey } from './use-firstdapp-accounts-query-key'

export function useFirstdappAccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useFirstdappAccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}
