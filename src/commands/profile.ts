import chalk from "chalk";
import { loadConfig } from "../config.js";

export async function profile(): Promise<void> {
  const cfg = loadConfig();
  if (!cfg.wallet) {
    console.log(chalk.yellow("⚠  Not authenticated. Run `bbud login` first."));
    return;
  }

  // TODO: GET ${cfg.api_url}/cli/profile
  console.log(chalk.cyan(`🧠 CortexDev Profile: ${cfg.wallet}`));
  console.log("   Contributions:      [pending API]");
  console.log("   Bounties Completed: [pending API]");
  console.log("   Governance Votes:   [pending API]");
  console.log("   Total Earned:       [pending API] $BBUD");
  console.log(`\n   View full profile: ${cfg.portal_url}/profile/${cfg.wallet}`);
}
