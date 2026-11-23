import { readFile } from "node:fs/promises";

// Load .env locally if present
try {
  const envFile = await readFile(new URL("../.env", import.meta.url), "utf8");
  for (const line of envFile.split(/\r?\n/)) {
    const match = line.match(
      /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/,
    );
    if (!match || process.env[match[1]]) continue;

    const value = match[2].replace(
      /^(?:"([\s\S]*)"|'([\s\S]*)')$/,
      (_whole, doubleQuoted, singleQuoted) => doubleQuoted ?? singleQuoted,
    );
    process.env[match[1]] = value;
  }
} catch (e) {
  // Ignore missing .env (e.g. in Vercel production)
}

const token = process.env.TELEGRAM_BOT_TOKEN;
const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

if (!token) {
  console.log("ℹ️ [set-webhook] No TELEGRAM_BOT_TOKEN found in environment; skipping.");
  process.exit(0);
}

// 1. Check custom configured webhook URL
let webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;

// 2. Auto-detect Vercel domain if running in Vercel CI/CD
if (!webhookUrl && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  webhookUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/api/telegram/webhook`;
  console.log(`🌐 [set-webhook] Auto-detected Vercel production domain: ${webhookUrl}`);
} else if (!webhookUrl && process.env.VERCEL_URL) {
  webhookUrl = `https://${process.env.VERCEL_URL}/api/telegram/webhook`;
  console.log(`🌐 [set-webhook] Auto-detected Vercel deployment domain: ${webhookUrl}`);
}

// 3. Fallback: check if local ngrok is running
if (!webhookUrl) {
  try {
    const ngrokRes = await fetch("http://127.0.0.1:4040/api/tunnels");
    if (ngrokRes.ok) {
      const ngrokData = await ngrokRes.json();
      const publicUrl = ngrokData?.tunnels?.[0]?.public_url;
      if (publicUrl) {
        webhookUrl = `${publicUrl}/api/telegram/webhook`;
        console.log(`🌐 [set-webhook] Detected active local ngrok tunnel: ${publicUrl}`);
      }
    }
  } catch {
    // ngrok not running
  }
}

if (!webhookUrl) {
  console.log("ℹ️ [set-webhook] No webhook URL configured or detected; skipping.");
  process.exit(0);
}

console.log(`🚀 [set-webhook] Registering Telegram webhook: ${webhookUrl}`);

const payload = {
  url: webhookUrl,
  allowed_updates: ["message", "callback_query"],
};

if (webhookSecret) {
  payload.secret_token = webhookSecret;
}

try {
  const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (data.ok) {
    console.log("✅ [set-webhook] Telegram webhook registered successfully!");
  } else {
    console.warn("⚠️ [set-webhook] Telegram returned error:", data.description);
  }
} catch (err) {
  console.warn("⚠️ [set-webhook] Network error setting webhook:", err.message);
}
