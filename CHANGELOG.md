
## Unreleased

- `login` now posts to the deployed `verify-wallet-signature` Supabase edge
  function. Two-step flow: `bbud login` prints the challenge; user signs in a
  Solana wallet, then re-runs with `--wallet --signature --message`. On success
  the verified wallet and `expiresAt` are persisted to `~/.bbud/config.json`.
  No JWT is minted at this layer yet — that arrives with the `api.bbud.eu`
  session endpoint.
# @bbud/cli — Changelog

All notable changes to the BBUD-CLI scaffold. Dates reflect kickoff of the
bbud.dev — Web3 Venture OS reference implementation track.

## v0.1.0 — Scaffold (kickoff)

- Initial `@bbud/cli` project skeleton (ESM, TypeScript, commander).
- Command surface wired: `login`, `status`, `bounties`, `submit`, `claim`, `profile`.
- `~/.bbud/config.json` loader/writer with defaults for `rpc_url`, `portal_url`, `api_url`.
- Network / Anchor RPC calls stubbed pending live endpoints on `api.bbud.eu`.
- License: `UNLICENSED` (proprietary — see repository IP terms).