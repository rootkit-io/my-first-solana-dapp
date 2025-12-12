import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getFirstdappProgramAccounts } from '@project/anchor'
import { useFirstdappAccountsQueryKey } from './use-firstdapp-accounts-query-key'

export function useFirstdappAccountsQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useFirstdappAccountsQueryKey(),
    queryFn: async () => await getFirstdappProgramAccounts(client.rpc),
  })
}
