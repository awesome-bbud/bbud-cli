# @bbud/cli

Terminal companion for **bbud.dev — Web3 Venture OS**.

> Status: **v0.1.0 scaffold** — command surface is wired via commander, network/RPC calls are stubbed. Not yet published to npm.

## Install (local dev)

```bash
cd docs/cortexdev/bbud-cli
npm install
npm run build
npm link          # exposes `bbud` on your PATH
```

Or run without building:

```bash
npm run dev -- status
```

## Commands

| Command | Purpose |
|---------|---------|
| `bbud login` | Wallet SSO via `verify-wallet-signature` |
| `bbud status` | Neural Node level, trust score, pending rewards |
| `bbud bounties` | List active bounties (`--difficulty`, `--min-reward`, `--tag`) |
| `bbud submit` | Link a PR to a bounty (`--pr <url> --bounty <id>`) |
| `bbud claim` | Trigger Anchor escrow payout (`--bounty <id>`) |
| `bbud profile` | Contribution history and Soulbound badges |

Full spec: [`../CLI.md`](../CLI.md). Internal architecture: [`../CLI-ARCHITECTURE.md`](../CLI-ARCHITECTURE.md).

## Config

Session and endpoints live in `~/.bbud/config.json`:

```json
{
  "wallet": null,
  "session_token": null,
  "session_expires": null,
  "rpc_url": "https://api.mainnet-beta.solana.com",
  "portal_url": "https://bbud.dev",
  "api_url": "https://api.bbud.eu"
}
```

## Layout

```
bbud-cli/
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── index.ts        # commander entrypoint
    ├── config.ts       # ~/.bbud/config.json loader / writer
    └── commands/
        ├── login.ts
        ├── status.ts
        ├── bounties.ts
        ├── submit.ts
        ├── claim.ts
        └── profile.ts
```

## Distribution (planned)

| Channel | Package |
|---------|---------|
| npm | `@bbud/cli` |
| Homebrew | `brew install bbud` |
| Binary | `bbud.dev/install.sh` |
| Docker | `ghcr.io/bbud/cli` |
