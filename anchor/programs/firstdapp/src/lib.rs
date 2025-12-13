#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("4f9nFpAcfrM7HmGEzyXhJjTpjYjyu6sT3uqB8gVx4gXm");

#[program]
pub mod bobby0x01 {
    use super::*;

    pub fn close(_ctx: Context<CloseFirstdapp>) -> Result<()> {
        Ok(())
    }

    pub fn decrement(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.firstdapp.count = ctx.accounts.firstdapp.count.checked_sub(1).unwrap();
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.firstdapp.count = ctx.accounts.firstdapp.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn initialize(_ctx: Context<InitializeFirstdapp>) -> Result<()> {
        Ok(())
    }

    pub fn set(ctx: Context<Update>, value: u8) -> Result<()> {
        ctx.accounts.firstdapp.count = value.clone();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeFirstdapp<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  init,
  space = 8 + Firstdapp::INIT_SPACE,
  payer = payer
    )]
    pub firstdapp: Account<'info, Firstdapp>,
    pub system_program: Program<'info, System>,
}
#[derive(Accounts)]
pub struct CloseFirstdapp<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  mut,
  close = payer, // close account and return lamports to payer
    )]
    pub firstdapp: Account<'info, Firstdapp>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub firstdapp: Account<'info, Firstdapp>,
}

#[account]
#[derive(InitSpace)]
pub struct Firstdapp {
    count: u8,
}
