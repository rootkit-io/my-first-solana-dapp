import { FIRSTDAPP_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function FirstdappUiProgramExplorerLink() {
  return <AppExplorerLink address={FIRSTDAPP_PROGRAM_ADDRESS} label={ellipsify(FIRSTDAPP_PROGRAM_ADDRESS)} />
}
