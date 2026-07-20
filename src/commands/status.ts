import chalk from "chalk";
import { loadConfig } from "../config.js";

export async function status(): Promise<void> {
  const cfg = loadConfig();
  if (!cfg.wallet || !cfg.session_token) {
    console.log(chalk.yellow("⚠  Not authenticated. Run `bbud login` first."));
    return;
  }

  // TODO: GET ${cfg.api_url}/cli/status with Authorization: Bearer <session_token>
  console.log(chalk.cyan(`🧠 Neural Node: ${cfg.wallet}`));
  console.log("   Level:            [pending API]");
  console.log("   Trust Score:      [pending API]");
  console.log("   Pending Rewards:  [pending API] $BBUD");
  console.log("   Active Bounties:  [pending API]");
  console.log("   Soulbound Badges: [pending API]");
}
