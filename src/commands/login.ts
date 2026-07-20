import chalk from "chalk";
import ora from "ora";
import open from "open";
import { loadConfig, saveConfig } from "../config.js";

export interface LoginOpts {
  wallet?: string;
  signature?: string;
  message?: string;
}

/**
 * Two-step wallet login:
 *   1. `bbud login`                       → prints the challenge message to sign
 *      and opens the portal for wallet signing.
 *   2. `bbud login --wallet <pk> \        → posts the signed payload to the
 *      --signature <sig> --message <msg>`   `verify-wallet-signature` edge
 *                                           function and persists the session.
 *
 * The edge function returns `{ success, expiresAt }`. No JWT is minted at this
 * layer — the CLI stores the verified wallet + expiry, and later requests to
 * `api.bbud.eu` sign per-call challenges. Enough to prove the wire is real.
 */
export async function login(opts: LoginOpts): Promise<void> {
  const cfg = loadConfig();

  // Step 2 — user pasted signed payload from the wallet.
  if (opts.wallet && opts.signature && opts.message) {
    return submitSignature(cfg.supabase_url, cfg.supabase_anon_key, {
      wallet: opts.wallet,
      signature: opts.signature,
      message: opts.message,
    });
  }

  // Step 1 — issue challenge, open portal.
  const message = `Verify wallet ownership for BrainyBuddies: ${Date.now()}`;
  const url = `${cfg.portal_url}/cli-login?message=${encodeURIComponent(message)}`;

  console.log(chalk.cyan("🧠 BBUD-CLI wallet login\n"));
  console.log("   1. Open your wallet (Phantom / Solflare) and sign this message:\n");
  console.log(chalk.white(`      ${message}\n`));
  console.log("   2. Then run:\n");
  console.log(
    chalk.dim(
      `      bbud login --wallet <PUBKEY> --signature <BASE58_SIG> --message "${message}"\n`,
    ),
  );
  console.log(`   Portal helper: ${chalk.dim(url)}\n`);

  try {
    await open(url);
  } catch {
    /* headless envs — ignore */
  }
}

async function submitSignature(
  supabaseUrl: string,
  anonKey: string,
  opts: { wallet: string; signature: string; message: string },
): Promise<void> {
  const spinner = ora("Verifying signature with verify-wallet-signature...").start();

  try {
    const res = await fetch(`${supabaseUrl}/functions/v1/verify-wallet-signature`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${anonKey}`,
        apikey: anonKey,
      },
      body: JSON.stringify({
        walletAddress: opts.wallet,
        signature: opts.signature,
        message: opts.message,
      }),
    });

    const body = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      expiresAt?: string;
      error?: string;
    };

    if (!res.ok || !body.success) {
      spinner.fail(chalk.red(`Verification failed [${res.status}]: ${body.error ?? "unknown"}`));
      process.exitCode = 1;
      return;
    }

    saveConfig({
      wallet: opts.wallet,
      session_token: null, // no JWT minted by this endpoint yet
      session_expires: body.expiresAt ?? null,
    });

    spinner.succeed(chalk.green("Wallet signature verified"));
    console.log(`   Wallet:  ${chalk.white(opts.wallet)}`);
    console.log(`   Expires: ${chalk.dim(body.expiresAt ?? "n/a")}`);
    console.log(chalk.dim("   Session persisted to ~/.bbud/config.json"));
  } catch (err) {
    spinner.fail(chalk.red(`Network error: ${err instanceof Error ? err.message : String(err)}`));
    process.exitCode = 1;
  }
}
