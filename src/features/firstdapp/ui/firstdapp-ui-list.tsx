import { FirstdappUiCard } from './firstdapp-ui-card'
import { useFirstdappAccountsQuery } from '@/features/firstdapp/data-access/use-firstdapp-accounts-query'
import { UiWalletAccount } from '@wallet-ui/react'

export function FirstdappUiList({ account }: { account: UiWalletAccount }) {
  const firstdappAccountsQuery = useFirstdappAccountsQuery()

  if (firstdappAccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!firstdappAccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {firstdappAccountsQuery.data?.map((firstdapp) => (
        <FirstdappUiCard account={account} key={firstdapp.address} firstdapp={firstdapp} />
      ))}
    </div>
  )
}
