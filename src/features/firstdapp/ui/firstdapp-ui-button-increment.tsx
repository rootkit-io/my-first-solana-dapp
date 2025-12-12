import { FirstdappAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useFirstdappIncrementMutation } from '../data-access/use-firstdapp-increment-mutation'

export function FirstdappUiButtonIncrement({ account, firstdapp }: { account: UiWalletAccount; firstdapp: FirstdappAccount }) {
  const incrementMutation = useFirstdappIncrementMutation({ account, firstdapp })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}
