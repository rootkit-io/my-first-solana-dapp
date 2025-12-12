import { FirstdappAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useFirstdappDecrementMutation } from '../data-access/use-firstdapp-decrement-mutation'

export function FirstdappUiButtonDecrement({ account, firstdapp }: { account: UiWalletAccount; firstdapp: FirstdappAccount }) {
  const decrementMutation = useFirstdappDecrementMutation({ account, firstdapp })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}
