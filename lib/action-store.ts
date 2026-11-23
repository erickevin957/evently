// Store for visitor actions from Telegram callbacks
// Uses Supabase REST API when SUPABASE_URL & SUPABASE_KEY are provided (for serverless on Vercel)
// Otherwise falls back to globalThis in-memory store for local development

export interface ActionPayload {
  action: string;
  data?: Record<string, any>;
  timestamp: number;
}

export interface PendingInput {
  visitorId: string;
  type: string;
  timestamp: number;
}

const globalStore = globalThis as unknown as {
  __visitorActions?: Map<string, ActionPayload>;
  __pendingInputs?: Map<string, PendingInput>;
};

if (!globalStore.__visitorActions) {
  globalStore.__visitorActions = new Map<string, ActionPayload>();
}

if (!globalStore.__pendingInputs) {
  globalStore.__pendingInputs = new Map<string, PendingInput>();
}

function getSupabaseConfig() {
  const url =
    process.env.EVENTLY_SUPABASE_URL ||
    process.env.ENVITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_EVENTLY_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_ENVITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.EVENTLY_SUPABASE_SERVICE_ROLE_KEY ||
    process.env.ENVITE_SUPABASE_SERVICE_ROLE_KEY ||
    process.env.EVENTLY_SUPABASE_KEY ||
    process.env.ENVITE_SUPABASE_KEY ||
    process.env.SUPABASE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_EVENTLY_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_ENVITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return {
    url: url.replace(/\/$/, ""),
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
  };
}

export async function setVisitorAction(
  visitorId: string,
  action: string,
  data?: Record<string, any>,
) {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      await fetch(`${supabase.url}/rest/v1/visitor_actions`, {
        method: "POST",
        headers: {
          ...supabase.headers,
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify({
          visitor_id: visitorId,
          action,
          data: data || null,
          created_at: new Date().toISOString(),
        }),
      });
      return;
    } catch (err) {
      console.error("Supabase setVisitorAction error:", err);
    }
  }

  // In-memory fallback
  globalStore.__visitorActions!.set(visitorId, {
    action,
    data,
    timestamp: Date.now(),
  });
}

export async function getAndClearVisitorAction(
  visitorId: string,
): Promise<ActionPayload | null> {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      const res = await fetch(
        `${supabase.url}/rest/v1/visitor_actions?visitor_id=eq.${encodeURIComponent(visitorId)}`,
        {
          method: "DELETE",
          headers: {
            ...supabase.headers,
            Prefer: "return=representation",
          },
        },
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          const item = rows[0];
          return {
            action: item.action,
            data: item.data || undefined,
            timestamp: new Date(item.created_at).getTime(),
          };
        }
      }
      return null;
    } catch (err) {
      console.error("Supabase getAndClearVisitorAction error:", err);
    }
  }

  // In-memory fallback
  const store = globalStore.__visitorActions!;
  const item = store.get(visitorId);
  if (item) {
    store.delete(visitorId);
    return item;
  }
  return null;
}

export async function setPendingInput(
  chatId: string,
  visitorId: string,
  type: string,
) {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      await fetch(`${supabase.url}/rest/v1/pending_inputs`, {
        method: "POST",
        headers: {
          ...supabase.headers,
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify({
          chat_id: String(chatId),
          visitor_id: visitorId,
          type,
          created_at: new Date().toISOString(),
        }),
      });
      return;
    } catch (err) {
      console.error("Supabase setPendingInput error:", err);
    }
  }

  // In-memory fallback
  globalStore.__pendingInputs!.set(chatId, {
    visitorId,
    type,
    timestamp: Date.now(),
  });
}

export async function getPendingInput(chatId: string): Promise<PendingInput | null> {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      const res = await fetch(
        `${supabase.url}/rest/v1/pending_inputs?chat_id=eq.${encodeURIComponent(String(chatId))}&select=*`,
        {
          headers: supabase.headers,
        },
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return {
            visitorId: rows[0].visitor_id,
            type: rows[0].type,
            timestamp: new Date(rows[0].created_at).getTime(),
          };
        }
      }
    } catch (err) {
      console.error("Supabase getPendingInput error:", err);
    }
  }

  return globalStore.__pendingInputs?.get(chatId) ?? null;
}

export async function getLastPendingInput(): Promise<PendingInput | null> {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      const res = await fetch(
        `${supabase.url}/rest/v1/pending_inputs?order=created_at.desc&limit=1&select=*`,
        {
          headers: supabase.headers,
        },
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return {
            visitorId: rows[0].visitor_id,
            type: rows[0].type,
            timestamp: new Date(rows[0].created_at).getTime(),
          };
        }
      }
    } catch (err) {
      console.error("Supabase getLastPendingInput error:", err);
    }
  }

  // In-memory fallback
  const store = globalStore.__pendingInputs;
  if (!store || store.size === 0) return null;
  let latest: PendingInput | null = null;
  for (const item of store.values()) {
    if (!latest || item.timestamp > latest.timestamp) {
      latest = item;
    }
  }
  return latest;
}

export async function clearPendingInput(chatId?: string, visitorId?: string) {
  const supabase = getSupabaseConfig();
  if (supabase) {
    try {
      if (chatId) {
        await fetch(
          `${supabase.url}/rest/v1/pending_inputs?chat_id=eq.${encodeURIComponent(String(chatId))}`,
          { method: "DELETE", headers: supabase.headers },
        );
      }
      if (visitorId) {
        await fetch(
          `${supabase.url}/rest/v1/pending_inputs?visitor_id=eq.${encodeURIComponent(visitorId)}`,
          { method: "DELETE", headers: supabase.headers },
        );
      }
    } catch (err) {
      console.error("Supabase clearPendingInput error:", err);
    }
  }

  if (chatId) {
    globalStore.__pendingInputs?.delete(chatId);
  }
  const now = Date.now();
  for (const [key, item] of globalStore.__pendingInputs?.entries() || []) {
    if (visitorId && item.visitorId === visitorId) {
      globalStore.__pendingInputs?.delete(key);
    } else if (now - item.timestamp > 15 * 60 * 1000) {
      globalStore.__pendingInputs?.delete(key);
    }
  }
}
