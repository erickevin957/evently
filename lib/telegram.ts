export async function telegramRequest(
  method: string,
  body: Record<string, unknown>,
) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is not defined");
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.description || "Telegram request failed");
  }

  return result;
}

export async function notifyTelegram(visitorId: string, source: string) {
  return telegramRequest("sendMessage", {
    chat_id: process.env.TELEGRAM_CHAT_ID,

    text: [
      "👤 New Visitor",
      "",
      `Visitor ID: ${visitorId}`,
      `Source: ${source}`,
      `Time: ${new Date().toISOString()}`,
    ].join("\n"),

    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "💬 Support",
            callback_data: `support:${visitorId}`,
          },
          {
            text: "🔄 Refresh",
            callback_data: `refresh:${visitorId}`,
          },
        ],
        [
          {
            text: "📢 Notice",
            callback_data: `notice:${visitorId}`,
          },
          {
            text: "🚪 End Support",
            callback_data: `end:${visitorId}`,
          },
        ],
      ],
    },
  });
}

export async function answerCallback(callbackQueryId: string, message: string) {
  try {
    return await telegramRequest("answerCallbackQuery", {
      callback_query_id: callbackQueryId,
      text: message,
    });
  } catch (error) {
    // Callback query might already be answered or expired (>30s); safe to ignore
    console.warn("Could not answer callback query (likely expired):", (error as any)?.message);
    return null;
  }
}
