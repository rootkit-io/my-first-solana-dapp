// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, getBase58Decoder, SolanaClient } from 'gill'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Firstdapp, FIRSTDAPP_DISCRIMINATOR, FIRSTDAPP_PROGRAM_ADDRESS, getFirstdappDecoder } from './client/js'
import FirstdappIDL from '../target/idl/firstdapp.json'

export type FirstdappAccount = Account<Firstdapp, string>

// Re-export the generated IDL and type
export { FirstdappIDL }

export * from './client/js'

export function getFirstdappProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getFirstdappDecoder(),
    filter: getBase58Decoder().decode(FIRSTDAPP_DISCRIMINATOR),
    programAddress: FIRSTDAPP_PROGRAM_ADDRESS,
  })
}
