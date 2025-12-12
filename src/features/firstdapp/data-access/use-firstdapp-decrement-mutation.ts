import { FirstdappAccount, getDecrementInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { toastTx } from '@/components/toast-tx'
import { useFirstdappAccountsInvalidate } from './use-firstdapp-accounts-invalidate'

export function useFirstdappDecrementMutation({
  account,
  firstdapp,
}: {
  account: UiWalletAccount
  firstdapp: FirstdappAccount
}) {
  const invalidateAccounts = useFirstdappAccountsInvalidate()
  const signer = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async () => await signAndSend(getDecrementInstruction({ firstdapp: firstdapp.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
