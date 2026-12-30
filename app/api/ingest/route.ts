import { timingSafeEqual } from "node:crypto";

import { NextResponse, type NextRequest } from "next/server";

import { createAdmin } from "@/lib/db/admin";

import { classifyTransaction } from "@/lib/ingest/classify";

export const maxDuration = 30;

// 1 * 60_000 = 300_000 ms = 1 minuto
const DEDUP_WINDOW_MS = 1 * 60_000;

type IngestBody = {
  user_id?: unknown;
  text?: unknown;
  app?: unknown;
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Evita un lookup a GoTrue por cada notificación.
let cachedUserId: string | null = null;

function secretMatches(provided: string): boolean {
  const expected = process.env.INGEST_SECRET ?? "";
  if (!expected || provided.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

export async function POST(request: NextRequest) {
  const bearer = request.headers
    .get("authorization_token")
    ?.replace(/^Bearer\s+/i, "")
    .trim();
  if (!bearer || !secretMatches(bearer)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as IngestBody | null;
  const userId = typeof body?.user_id === "string" ? body.user_id.trim() : "";
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const app =
    typeof body?.app === "string" && body.app.trim() ? body.app.trim() : "";
  const source = app ? "auto" : "voice";

  if (!userId || !UUID_RE.test(userId) || !text) {
    return NextResponse.json(
      { error: "user_id (uuid) and text are required" },
      { status: 400 },
    );
  }

  const db = createAdmin();

  if (!cachedUserId) {
    const { data, error } = await db.auth.admin.getUserById(userId);
    if (error || !data.user) {
      return NextResponse.json(
        { error: `no user found for ${userId}` },
        { status: 404 },
      );
    }
    cachedUserId = data.user.id;
  }

  // MacroDroid puede reintentar si la respuesta tarda (cold start). Si el
  // mismo texto ya entró hace poco, lo damos por procesado.
  const since = new Date(Date.now() - DEDUP_WINDOW_MS).toISOString();
  const { data: duplicate } = await db
    .from("transactions")
    .select("id")
    .eq("user_id", userId)
    .eq("raw_text", text)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (duplicate) {
    return NextResponse.json({ duplicate: true, id: duplicate.id });
  }

  const [{ data: accounts }, { data: categories }] = await Promise.all([
    db
      .from("accounts")
      .select("id,name,type")
      .eq("user_id", userId)
      .eq("is_archived", false)
      .order("name"),
    db
      .from("categories")
      .select("id,name,type")
      .eq("user_id", userId)
      .eq("is_archived", false)
      .order("name"),
  ]);

  if (!accounts?.length || !categories?.length) {
    return NextResponse.json(
      { error: "user has no active accounts or categories" },
      { status: 409 },
    );
  }

  const result = await classifyTransaction({
    text,
    app,
    accounts,
    categories,
  });

  if (!result.ok) {
    console.warn(
      `[ingest] skip: ${result.reason} | source=${source} | app=${app || "voice"} | raw=${text}`,
    );
    return NextResponse.json({ skipped: true, reason: result.reason, text });
  }

  // transaction_date se omite a propósito: el DEFAULT CURRENT_DATE de la
  // columna usa la TimeZone del proyecto. Calcularlo aquí con
  // toLocaleDateString() daba el día siguiente, porque el proceso Node en
  // Vercel corre en UTC.
  const { data: inserted, error } = await db
    .from("transactions")
    .insert({
      user_id: userId,
      account_id: result.accountId,
      category_id: result.categoryId,
      type: result.type,
      amount: result.amount,
      description: result.description,
      source,
      raw_text: text,
    })
    .select("id")
    .single();

  if (error || !inserted) {
    return NextResponse.json(
      { error: error?.message ?? "no se pudo insertar la transacción" },
      { status: 500 },
    );
  }

  return NextResponse.json(
    {
      id: inserted.id,
      account: accounts.find((a) => a.id === result.accountId)?.name,
      category: categories.find((c) => c.id === result.categoryId)?.name,
      type: result.type,
      amount: result.amount,
      description: result.description,
      app: app || "voice",
      source,
    },
    { status: 201 },
  );
}
