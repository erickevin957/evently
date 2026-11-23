import { NextResponse } from "next/server";
import axios from "axios";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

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
      // Fallback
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

    // Extract device information (e.g., mobile, desktop)
    const deviceType = detectDevice(userAgent);

    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    // Format the message
    const message = `
      👁️ <b>New Visit</b>
      ───────────────────────────────
      🎟️ Host: <code>Evently Guest Host</code>
      🎉 Service: <code>Evently</code>

      🌐 IP: <code>${ip || "Unknown"}</code>
      🔗 Lookup: http://www.geoiptool.com/?IP=${ip}

      📍 Location: <code>${location}</code>
      🏢 ISP: <code>${isp}</code>

      ⏰ Time: <code>${time}</code>
      💻 Device: <code>${deviceType} / ${userAgent}</code>
      👩‍💻 Source: Direct
      ───────────────────────────────
    `;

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

function detectDevice(userAgent: string): string {
  if (/Mobile|Android/i.test(userAgent)) return "Mobile";
  else if (/Mac|iPod|iPhone|iPad/i.test(userAgent)) return "iOS Device";
  else if (
    /Windows NT 10.0/i.test(userAgent) ||
    /Windows NT 6.2/i.test(userAgent)
  )
    return "Desktop (Windows)";
  else if (/Darwin|Linux/i.test(userAgent)) return "Desktop (Other)";
  else return "Unknown Device";
}
