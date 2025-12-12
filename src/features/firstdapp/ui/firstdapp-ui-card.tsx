import { FirstdappAccount } from '@project/anchor'
import { ellipsify, UiWalletAccount } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { FirstdappUiButtonClose } from './firstdapp-ui-button-close'
import { FirstdappUiButtonDecrement } from './firstdapp-ui-button-decrement'
import { FirstdappUiButtonIncrement } from './firstdapp-ui-button-increment'
import { FirstdappUiButtonSet } from './firstdapp-ui-button-set'

export function FirstdappUiCard({ account, firstdapp }: { account: UiWalletAccount; firstdapp: FirstdappAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Firstdapp: {firstdapp.data.count}</CardTitle>
        <CardDescription>
          Account: <AppExplorerLink address={firstdapp.address} label={ellipsify(firstdapp.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <FirstdappUiButtonIncrement account={account} firstdapp={firstdapp} />
          <FirstdappUiButtonSet account={account} firstdapp={firstdapp} />
          <FirstdappUiButtonDecrement account={account} firstdapp={firstdapp} />
          <FirstdappUiButtonClose account={account} firstdapp={firstdapp} />
        </div>
      </CardContent>
    </Card>
  )
}
