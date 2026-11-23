import { answerCallback, telegramRequest } from "@/lib/telegram";
import {
  setVisitorAction,
  setPendingInput,
  getPendingInput,
  getLastPendingInput,
  clearPendingInput,
} from "@/lib/action-store";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const ACTIONS: Record<string, string> = {
  support: "show_support",
  refresh: "refresh_page",
  notice: "show_notice",
  end: "end_support",
  yes_prompt: "yes_prompt",
  sms_1: "sms_1",
  sms_2: "sms_2",
  num_prompt: "num_prompt",
  pass_err: "pass_err",
  block: "block",
  success: "success",
};

export async function POST(request: NextRequest) {
  console.log("POST CALLED in webhook route");
  try {
    const secret = request.headers.get("x-telegram-bot-api-secret-token");
    const host = request.headers.get("host") || "";
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");

    // Enforce secret token only for external requests when TELEGRAM_WEBHOOK_SECRET is set
    if (
      !isLocal &&
      process.env.TELEGRAM_WEBHOOK_SECRET &&
      secret !== process.env.TELEGRAM_WEBHOOK_SECRET
    ) {
      console.warn("Unauthorized webhook request. Secret token mismatch.");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const update = await request.json();
    const expectedChatId = process.env.TELEGRAM_CHAT_ID?.trim();

    // 1. Handle incoming message (when you type the number in Telegram)
    if (update.message) {
      const msg = update.message;
      const chatId = String(msg.chat?.id);
      const text = (msg.text || "").trim();

      console.log("Webhook received message:", text, "from chat:", chatId);

      const pending = (await getPendingInput(chatId)) || (await getLastPendingInput());

      // Extract number from message (e.g. "42", "/num 42", "#42", or "/42")
      const match = text.match(/\d+/);
      const numberValue = match ? match[0] : null;

      if (numberValue && pending && pending.type === "num_prompt") {
        const num = Number(numberValue);

        console.log(`Setting action num_prompt: ${num} for visitor: ${pending.visitorId}`);

        // Send the action and the typed number to the web store
        await setVisitorAction(pending.visitorId, "num_prompt", { number: num });
        await clearPendingInput(chatId, pending.visitorId);

        try {
          await telegramRequest("sendMessage", {
            chat_id: chatId,
            text: `✅ Number <b>${num}</b> sent to visitor screen!`,
            parse_mode: "HTML",
          });
        } catch (err) {
          console.error("Failed to send confirmation to Telegram:", err);
        }

        return NextResponse.json({ ok: true });
      }

      return NextResponse.json({ ok: true });
    }

    // 2. Handle button clicks (callback queries)
    const callback = update.callback_query;

    if (!callback) {
      return NextResponse.json({ ok: true });
    }

    const callbackChatId = String(callback.message?.chat?.id);
    if (expectedChatId && callbackChatId !== expectedChatId) {
      console.warn("Unauthorized callback chat ID:", callbackChatId, "expected:", expectedChatId);
      await answerCallback(callback.id, "Unauthorized");

      return NextResponse.json({ ok: true });
    }

    const data = callback.data;

    if (typeof data !== "string") {
      return NextResponse.json({ ok: true });
    }

    const separator = data.indexOf(":");

    if (separator === -1) {
      return NextResponse.json({ ok: true });
    }

    const command = data.slice(0, separator);
    const visitorId = data.slice(separator + 1);

    console.log("Telegram button clicked -> command:", command, "visitorId:", visitorId);

    if (!/^[a-zA-Z0-9_-]{1,40}$/.test(visitorId)) {
      await answerCallback(callback.id, "Invalid visitor ID");

      return NextResponse.json({ ok: true });
    }

    const action = ACTIONS[command];

    if (!action) {
      await answerCallback(callback.id, "Unknown action");

      return NextResponse.json({ ok: true });
    }

    // When "Number Prompt" is clicked, wait for user to type the number in Telegram
    if (command === "num_prompt") {
      const chatId = String(
        callback.message?.chat?.id || process.env.TELEGRAM_CHAT_ID,
      );
      await setPendingInput(chatId, visitorId, "num_prompt");

      try {
        console.log("Sending prompt reply message to Telegram chat:", chatId);
        await telegramRequest("sendMessage", {
          chat_id: chatId,
          text: `🔢 <b>Type the Challenge Number</b>\n\nReply with the number (e.g. <code>42</code>) to display on visitor <code>${visitorId}</code>'s screen:`,
          parse_mode: "HTML",
          reply_markup: {
            force_reply: true,
            selective: true,
          },
        });
        console.log("Successfully sent prompt message to Telegram");
      } catch (err: any) {
        console.error("Failed to request number from Telegram user:", err?.message || err);
      }

      await answerCallback(callback.id, "Please type the number");

      return NextResponse.json({ ok: true });
    }

    // For other commands (pass_err, success, block, etc.)
    await setVisitorAction(visitorId, action);
    await answerCallback(callback.id, `Action sent: ${action}`);

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Telegram webhook error:", error);

    return NextResponse.json(
      { error: "Webhook processing failed", details: error?.message || String(error) },
      { status: 500 },
    );
  }
}
