import { FirstdappAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useFirstdappCloseMutation } from '@/features/firstdapp/data-access/use-firstdapp-close-mutation'

export function FirstdappUiButtonClose({ account, firstdapp }: { account: UiWalletAccount; firstdapp: FirstdappAccount }) {
  const closeMutation = useFirstdappCloseMutation({ account, firstdapp })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}
