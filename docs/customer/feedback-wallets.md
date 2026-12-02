# User feedback: wallet signing

Conversations with five potential users (Participants 1–5) who tried joining a circle on the
live testnet app ([halkawebapp.vercel.app](https://halkawebapp.vercel.app)), held before
2 December 2026. Participants are not named, to protect their privacy.

## What they tried

Participants connected a wallet through the Stellar Wallets Kit picker and tried to sign a
circle transaction with Albedo and Hana. They also tried Freighter.

## What we observed

| Wallet | Opened the wallet | Signed a transaction | Feedback |
| --- | --- | --- | --- |
| Albedo | 5 of 5 | 0 of 5 | Found it hard to use; could not complete the signing step |
| Hana | 5 of 5 | 0 of 5 | Found it hard to use; could not complete the signing step |
| Freighter | Yes | Not recorded | Easier to use; the interface was clearer than Albedo and Hana |

All five participants opened Albedo and Hana without trouble. They got stuck at the signing
step: approving a transaction in a separate wallet window. Albedo runs in the browser without
installing anything, so the barrier is not only installing an extension; the signing step in an
external wallet is itself where users get stuck. Participants described the overall wallet
integration as difficult.

## What this means for Halka

- Supports hypothesis H3 (wallet onboarding is the main barrier to joining a circle).
- Month Three replaces this step for new members with passkey onboarding through Smart Account
  Kit: Face ID or fingerprint, no separate wallet window and no XLM. Freighter, Albedo and Hana
  stay available for users who already have them.
