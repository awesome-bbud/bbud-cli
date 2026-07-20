# bbud-cli

> **GitHub About:** Terminal companion for `bbud.dev` — wallet login, bounty listing, submission, claim, and Neural Profile from your shell.

## What this repo is

`@bbud/cli` is the official command-line client for the BBUD ecosystem. It lets developers stay in their IDE and terminal while every action (login, bounty claim, submission, profile read) is routed through the same wallet-native, on-chain-anchored stack as `bbud.dev`.

> **Status:** `v0.1.x` scaffold — `login` is functional against the devnet Supabase project; `bounties`, `submit`, `claim`, and `profile` are wired as commands and land in lockstep with the Bounty Escrow rollout.

## Install

```bash
npm install -g @bbud/cli
```

## Commands

| Command | Purpose |
|---------|---------|
| `bbud login` | Wallet SSO via `verify-wallet-signature` (challenge → sign → session) |
| `bbud status` | Neural Node level, trust score, pending rewards |
| `bbud bounties` | List active bounties (`--difficulty`, `--min-reward`, `--tag`) |
| `bbud submit` | Link a PR to a bounty (`--pr <url> --bounty <id>`) |
| `bbud claim` | Trigger the Anchor escrow payout (`--bounty <id>`) |
| `bbud profile` | Contribution history and Soulbound badges |

## Config

Session and endpoints live in `~/.bbud/config.json`:

```json
{
  "wallet": null,
  "session_token": null,
  "session_expires": null,
  "rpc_url": "https://api.devnet.solana.com",
  "portal_url": "https://bbud.dev",
  "api_url": "https://api.bbud.eu"
}
```

## Genesis Wave 1

The first 50 contributors who log in **and** land a merged PR, an accepted bounty submission, or an accepted doc patch mint a **Genesis Soulbound Badge** with a public ordinal (`#1`–`#50`). Cap and eligibility are locked once the Genesis window opens. Full spec: `GENESIS_WAVE_AND_REPUTATION.md`.

## Related repos

- `bbud-sdk` — TypeScript client the CLI is built on
- `examples` — runnable integration snippets
- `resources` — API docs, brand assets, whitepapers

## License

MIT. Trademarks and brand assets remain © BrainyBuddies.
