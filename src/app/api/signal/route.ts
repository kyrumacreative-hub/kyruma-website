import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enforcePublicRequestGuard, PublicRateLimitError } from "@/features/security/server/publicRequestGuard";
import { PublicRequestError, assertPublicMutationEnvironment, readLimitedJson } from "@/features/security/server/publicRequestPolicy";

export const runtime = "nodejs";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    assertPublicMutationEnvironment(process.env);
    await enforcePublicRequestGuard(request, { route: "signal", limit: 4, windowMs: 30 * 60 * 1000 });
    const body = await readLimitedJson(request, 8 * 1024) as Record<string, unknown>;
    const email = text(body.email, 180).toLowerCase();
    const firstName = text(body.firstName, 80) || null;
    const locale = body.locale === "en" ? "en" : "es";
    const source = text(body.source, 80) || "signal_page";
    const consent = body.consent === true;
    const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
    if (text(body.website, 120) || !startedAt || Date.now() - startedAt < 3000) return NextResponse.json({ ok: true });
    if (!EMAIL_RE.test(email) || !consent) return NextResponse.json({ ok: false, code: "INVALID" }, { status: 400 });
    const now = new Date();
    await prisma.newsletterSubscription.upsert({
      where: { email },
      create: { id: randomUUID(), email, firstName, locale, source, status: "subscribed", consentedAt: now, updatedAt: now },
      update: { firstName, locale, source, status: "subscribed", consentedAt: now, updatedAt: now },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof PublicRateLimitError) return NextResponse.json({ ok: false, code: "RATE_LIMITED" }, { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(error.retryAfterSeconds) } });
    if (error instanceof PublicRequestError) return NextResponse.json({ ok: false, code: error.code }, { status: error.status, headers: { "Cache-Control": "no-store" } });
    console.error("SIGNAL_SUBSCRIPTION_FAILED", error instanceof Error ? error.name : "UNKNOWN");
    return NextResponse.json({ ok: false }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
