import chalk from "chalk";
import ora from "ora";
import { loadConfig } from "../config.js";

interface ClaimOpts { bounty: number; }

export async function claim(opts: ClaimOpts): Promise<void> {
  const cfg = loadConfig();
  if (!cfg.session_token) {
    console.log(chalk.yellow("⚠  Not authenticated. Run `bbud login` first."));
    return;
  }

  const spinner = ora(`Checking escrow status for bounty #${opts.bounty}...`).start();
  // TODO: call `verify-bounty` edge function, then release Anchor escrow PDA.
  await new Promise((r) => setTimeout(r, 400));
  spinner.info("Escrow release wired to Anchor Cerebrum Vault — [scaffold, not signed].");
  console.log(chalk.dim(`   RPC: ${cfg.rpc_url}`));
}
