import { readFile } from "node:fs/promises";

// Load .env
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
  // Ignore
}

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error("❌ Set TELEGRAM_BOT_TOKEN in .env");
  process.exit(1);
}

try {
  const res = await fetch(`https://api.telegram.org/bot${token}/deleteWebhook`, {
    method: "POST",
  });
  const data = await res.json();
  if (data.ok) {
    console.log("✅ Webhook deleted successfully.");
  } else {
    console.error("❌ Failed to delete webhook:", data.description);
  }
} catch (err) {
  console.error("❌ Error deleting webhook:", err.message);
  process.exit(1);
}
