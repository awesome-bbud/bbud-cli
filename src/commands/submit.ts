import chalk from "chalk";
import { loadConfig } from "../config.js";

interface SubmitOpts { pr: string; bounty: number; }

export async function submit(opts: SubmitOpts): Promise<void> {
  const cfg = loadConfig();
  if (!cfg.session_token) {
    console.log(chalk.yellow("⚠  Not authenticated. Run `bbud login` first."));
    return;
  }

  // TODO: POST ${cfg.api_url}/cli/submissions { pr, bounty_id }
  console.log(chalk.cyan(`↗ Linking PR ${opts.pr} to bounty #${opts.bounty}`));
  console.log(chalk.dim("   [scaffold] API call not implemented yet."));
  console.log(chalk.green("✅ Submission recorded (stub). Awaiting reviewer verdict."));
}
