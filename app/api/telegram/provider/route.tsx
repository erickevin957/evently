import { NextResponse } from "next/server";
import axios from "axios";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

let visitorCounter = 0;

function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip) return true;
  const cleanIp = ip.trim().toLowerCase();
  if (
    cleanIp === "127.0.0.1" ||
    cleanIp === "::1" ||
    cleanIp === "localhost" ||
    cleanIp.startsWith("fe80:") ||
    cleanIp.startsWith("fc00:")
  ) {
    return true;
  }

  const parts = cleanIp.split(".").map(Number);
  if (parts.length === 4 && parts.every((p) => !isNaN(p) && p >= 0 && p <= 255)) {
    if (parts[0] === 10) return true;
    if (parts[0] === 127) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    return false;
  }

  return false;
}

function detectBrowser(userAgent: string): string {
  if (!userAgent || userAgent === "Unknown") return "Handheld Browser";
  if (/Edg/i.test(userAgent)) return "Microsoft Edge";
  if (/Chrome/i.test(userAgent) && !/Chromium|Edg/i.test(userAgent))
    return "Google Chrome";
  if (/Mobile|iPhone|Android/i.test(userAgent)) return "Handheld Browser";
  if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent))
    return "Apple Safari";
  if (/Firefox/i.test(userAgent)) return "Mozilla Firefox";
  return "Desktop Browser";
}

function detectPlatform(userAgent: string): string {
  if (!userAgent || userAgent === "Unknown") return "iPhone";
  if (/iPhone/i.test(userAgent)) return "iPhone";
  if (/iPad/i.test(userAgent)) return "iPad";
  if (/Android/i.test(userAgent)) return "Android";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macOS";
  if (/Windows/i.test(userAgent)) return "Windows";
  if (/Linux/i.test(userAgent)) return "Linux";
  return "Unknown Platform";
}

function formatTimestamp(date: Date = new Date()): string {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${month} ${day}, ${year} ${hours}:${minutes} ${ampm}`;
}

export async function POST(request: Request) {
  try {
    let body: Record<string, any> = {};
    try {
      body = await request.json();
    } catch {
      // Body is optional or empty
    }

    let ip =
      body.ip ||
      request.headers.get("x-client-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("fastly-client-ip") ||
      request.headers.get("true-client-ip") ||
      request.headers.get("x-real-ip") ||
      request.headers.get("ip") ||
      "";

    let city = body.city || request.headers.get("x-vercel-ip-city") || "";
    let region =
      body.region || request.headers.get("x-vercel-ip-country-region") || "";
    let country =
      body.country || request.headers.get("x-vercel-ip-country") || "";
    let isp = body.isp || request.headers.get("isp") || "";
    const userAgent =
      body.userAgent || request.headers.get("user-agent") || "Unknown";

    const queryIp = isPrivateOrLocalIp(ip) ? "" : ip;

    // 1. Try ipwho.is first (reliable HTTPS)
    try {
      const res = await axios.get(`https://ipwho.is/${queryIp}`, {
        timeout: 4000,
      });
      if (res.data && res.data.success) {
        if (!city && res.data.city) city = res.data.city;
        if (!region && res.data.region) region = res.data.region;
        if (!country && res.data.country) country = res.data.country;
        if (!isp && res.data.connection?.isp) isp = res.data.connection.isp;
        if ((!ip || isPrivateOrLocalIp(ip)) && res.data.ip) {
          ip = res.data.ip;
        }
      }
    } catch {
      // Fallback to ip-api.com
    }

    // 2. Try ip-api.com (HTTP fallback)
    if (!country || country === "Unknown") {
      try {
        const res = await axios.get(`http://ip-api.com/json/${queryIp}`, {
          timeout: 4000,
        });
        if (res.data && res.data.status === "success") {
          if (!city && res.data.city) city = res.data.city;
          if (!region) region = res.data.regionName || res.data.region || "";
          if (!country) country = res.data.country || "";
          if (!isp && res.data.isp) isp = res.data.isp;
          if ((!ip || isPrivateOrLocalIp(ip)) && res.data.query) {
            ip = res.data.query;
          }
        }
      } catch {
        // Fallback failed
      }
    }

    const locationParts = [city, region, country].filter(
      (part) => part && part !== "Unknown" && part !== "N/A",
    );
    const location =
      body.location ||
      (locationParts.length > 0
        ? locationParts.join(" | ")
        : "Unknown | N/A | Testing");

    if (!isp) {
      isp = "Localhost Testing";
    }

    const rawProvider =
      body.provider || body.providerName || body.name || "Gmail";
    const providerKey = String(rawProvider)
      .toLowerCase()
      .replace(/[\s_-]+/g, "");
    const providerTitles: Record<string, string> = {
      gmail: "GMAIL",
      google: "GMAIL",
      outlook: "OUTLOOK",
      office365: "OFFICE365",
      yahoo: "YAHOO",
      aol: "AOL",
    };
    const providerHeader =
      providerTitles[providerKey] || String(rawProvider).toUpperCase();

    const browser = body.browser || detectBrowser(userAgent);
    const platform = body.platform || detectPlatform(userAgent);
    const visitorNumber =
      body.visitorNumber || body.visitor_number || ++visitorCounter;
    const visitorId =
      body.visitorId ||
      body.visitor_id ||
      (crypto.randomUUID().replace(/-/g, "") +
        crypto.randomUUID().replace(/-/g, ""));
    const currentPage =
      body.currentPage || body.current_page || "Identifier (Initial)";
    const formattedDate = formatTimestamp(new Date());

    // Format the message exactly as specified
    const message = `🌐 ${providerHeader} VISITOR DETECTED 🌐
─────────────────────────

👤 VISITOR DETAILS
🌐 *IP ADDRESS:* <code>${ip || "Unknown"}</code>
🔗 *IP CHECK:* http://www.geoiptool.com/?IP=${ip}

📍 *LOCATION:* <code>${location}</code>
🏢 *ISP:* <code>${isp}</code>

💻 DEVICE INFO
• Browser: <code>${browser}</code>
• Platform: <code>${platform}</code>

🔑 SESSION INFO
• Visitor Number: #${visitorNumber}
• Visitor ID:
<code>${visitorId}</code>
• Current Page: <code>${currentPage}</code>
─────────────────────────
⏰ ${formattedDate}`;

    // Send the message to Telegram
    await axios.post(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      },
    );

    return NextResponse.json({ message: "Notification sent" }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to send notification" },
      { status: 500 },
    );
  }
}
