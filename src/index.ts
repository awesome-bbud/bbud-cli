#!/usr/bin/env node
/**
 * @bbud/cli — entrypoint
 *
 * Scaffold: command surface is wired via commander; each handler is a
 * stub that prints the intended flow. Replace stubs with real fetches
 * to `api.bbud.eu` and Anchor RPC calls once endpoints are live.
 */
import { Command } from "commander";
import chalk from "chalk";
import { loadConfig } from "./config.js";
import { login } from "./commands/login.js";
import { status } from "./commands/status.js";
import { bounties } from "./commands/bounties.js";
import { submit } from "./commands/submit.js";
import { claim } from "./commands/claim.js";
import { profile } from "./commands/profile.js";

const program = new Command();

program
  .name("bbud")
  .description("BBUD-CLI — terminal bridge to bbud.dev Web3 Venture OS")
  .version("0.1.0");

program
  .command("login")
  .description("Wallet SSO — sign a challenge and store a verified session")
  .option("--wallet <pubkey>", "Solana wallet public key (base58)")
  .option("--signature <sig>", "Base58 signature of the challenge message")
  .option("--message <msg>", "The exact challenge message that was signed")
  .action(login);
program.command("status").description("Neural Node level, trust score, pending rewards").action(status);

program
  .command("bounties")
  .description("List active bounties")
  .option("--difficulty <level>", "low | medium | high | critical")
  .option("--min-reward <n>", "minimum $BBUD reward", (v) => parseInt(v, 10))
  .option("--tag <tags>", "comma-separated tag filter")
  .action(bounties);

program
  .command("submit")
  .description("Link a PR to a bounty")
  .requiredOption("--pr <url>", "pull request URL")
  .requiredOption("--bounty <id>", "bounty id", (v) => parseInt(v, 10))
  .action(submit);

program
  .command("claim")
  .description("Trigger Anchor escrow payout for an approved bounty")
  .requiredOption("--bounty <id>", "bounty id", (v) => parseInt(v, 10))
  .action(claim);

program.command("profile").description("Contribution history and Soulbound badges").action(profile);

program.hook("preAction", () => {
  loadConfig();
});

program.parseAsync(process.argv).catch((err) => {
  console.error(chalk.red("✖ CLI error:"), err instanceof Error ? err.message : err);
  process.exit(1);
});
