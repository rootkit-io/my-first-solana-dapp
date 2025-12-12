import { useSolana } from '@/components/solana/use-solana'

export function useFirstdappAccountsQueryKey() {
  const { cluster } = useSolana()

  return ['firstdapp', 'accounts', { cluster }]
}
