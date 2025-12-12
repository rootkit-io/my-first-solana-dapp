import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { FirstdappUiButtonInitialize } from './ui/firstdapp-ui-button-initialize'
import { FirstdappUiList } from './ui/firstdapp-ui-list'
import { FirstdappUiProgramExplorerLink } from './ui/firstdapp-ui-program-explorer-link'
import { FirstdappUiProgramGuard } from './ui/firstdapp-ui-program-guard'

export default function FirstdappFeature() {
  const { account } = useSolana()

  return (
    <FirstdappUiProgramGuard>
      <AppHero
        title="Firstdapp"
        subtitle={
          account
            ? "Initialize a new firstdapp onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <FirstdappUiProgramExplorerLink />
        </p>
        {account ? (
          <FirstdappUiButtonInitialize account={account} />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <FirstdappUiList account={account} /> : null}
    </FirstdappUiProgramGuard>
  )
}
