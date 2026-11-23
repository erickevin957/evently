import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!token) {
    return NextResponse.json({ error: "Missing TELEGRAM_BOT_TOKEN" }, { status: 500 });
  }

  // Determine current host from incoming request
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
  const proto = request.headers.get("x-forwarded-proto") || "https";

  let webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;
  if (!webhookUrl && host) {
    webhookUrl = `${proto}://${host}/api/telegram/webhook`;
  }

  if (!webhookUrl) {
    return NextResponse.json({ error: "Could not determine webhook URL" }, { status: 400 });
  }

  const payload: Record<string, any> = {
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
    return NextResponse.json({
      setup: "Telegram Webhook",
      registeredUrl: webhookUrl,
      telegramResponse: data,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
