import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export interface BbudConfig {
  wallet: string | null;
  session_token: string | null;
  session_expires: string | null;
  rpc_url: string;
  portal_url: string;
  api_url: string;
  supabase_url: string;
  supabase_anon_key: string;
}

const CONFIG_DIR = join(homedir(), ".bbud");
export const CONFIG_FILE = join(CONFIG_DIR, "config.json");

const DEFAULTS: BbudConfig = {
  wallet: null,
  session_token: null,
  session_expires: null,
  rpc_url: "https://api.mainnet-beta.solana.com",
  portal_url: "https://bbud.dev",
  api_url: "https://api.bbud.eu",
  // Public Supabase project — anon key is safe to ship (RLS + edge fn checks apply).
  supabase_url: "https://dtgbltppjwkegnmrpnvd.supabase.co",
  supabase_anon_key:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0Z2JsdHBwandrZWdubXJwbnZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyNjcyNzYsImV4cCI6MjA3Mzg0MzI3Nn0.75ZGtXXqH1eimFGIOJWiE8f1FT6q55-3xD8Ze4KMMkk",
};

export function loadConfig(): BbudConfig {
  if (!existsSync(CONFIG_DIR)) mkdirSync(CONFIG_DIR, { recursive: true });
  if (!existsSync(CONFIG_FILE)) {
    writeFileSync(CONFIG_FILE, JSON.stringify(DEFAULTS, null, 2));
    return { ...DEFAULTS };
  }
  try {
    return { ...DEFAULTS, ...JSON.parse(readFileSync(CONFIG_FILE, "utf8")) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveConfig(patch: Partial<BbudConfig>): BbudConfig {
  const next = { ...loadConfig(), ...patch };
  writeFileSync(CONFIG_FILE, JSON.stringify(next, null, 2));
  return next;
}
