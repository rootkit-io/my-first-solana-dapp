import { Button } from '@/components/ui/button'
import { UiWalletAccount } from '@wallet-ui/react'

import { useFirstdappInitializeMutation } from '@/features/firstdapp/data-access/use-firstdapp-initialize-mutation'

export function FirstdappUiButtonInitialize({ account }: { account: UiWalletAccount }) {
  const mutationInitialize = useFirstdappInitializeMutation({ account })

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Firstdapp {mutationInitialize.isPending && '...'}
    </Button>
  )
}
