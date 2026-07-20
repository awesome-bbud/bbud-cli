import chalk from "chalk";
import Table from "cli-table3";
import { loadConfig } from "../config.js";

interface BountiesOpts {
  difficulty?: string;
  minReward?: number;
  tag?: string;
}

export async function bounties(opts: BountiesOpts): Promise<void> {
  const cfg = loadConfig();
  const qs = new URLSearchParams();
  if (opts.difficulty) qs.set("difficulty", opts.difficulty);
  if (opts.minReward) qs.set("min_reward", String(opts.minReward));
  if (opts.tag) qs.set("tag", opts.tag);

  console.log(chalk.dim(`GET ${cfg.api_url}/cli/bounties?${qs.toString()}  [scaffold]`));

  const table = new Table({
    head: [chalk.bold("#"), chalk.bold("Title"), chalk.bold("Reward"), chalk.bold("Difficulty"), chalk.bold("Expires")],
    colWidths: [4, 34, 10, 12, 12],
  });
  table.push(["—", chalk.dim("live feed pending API endpoint"), "—", "—", "—"]);
  console.log(table.toString());
}
