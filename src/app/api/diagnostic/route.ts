import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { diagnosticQuestions, diagnosticResult } from "@/data/perceptionDiagnostic";
import { capturePublicLead } from "@/features/operating-layer/server/leadFunnel";
import { sendMetaConversion } from "@/features/marketing/metaCapi";
import { enforcePublicRequestGuard, PublicRateLimitError } from "@/features/security/server/publicRequestGuard";
import { PublicRequestError, assertPublicMutationEnvironment, readLimitedJson } from "@/features/security/server/publicRequestPolicy";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_ENDPOINT = "https://api.resend.com/emails";
type Payload = Record<string, unknown>;
const text = (value: unknown, max = 1000) => typeof value === "string" ? value.trim().slice(0, max) : "";
const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char] ?? char);

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const response = await fetch(RESEND_ENDPOINT, { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!response.ok) throw new Error(`RESEND_${response.status}`);
}

function shell(content: string) {
  return `<!doctype html><html><body style="margin:0;background:#f7f7f5;color:#111;font-family:Arial,sans-serif"><table role="presentation" width="100%"><tr><td align="center" style="padding:28px 16px"><table role="presentation" width="100%" style="max-width:640px;background:#fff;border:1px solid #e8e8e5"><tr><td style="padding:36px 42px 16px;font-size:18px;letter-spacing:.18em;font-weight:600">KYRUMA<span style="color:#ff5a00">.</span></td></tr><tr><td style="padding:36px 42px 48px">${content}</td></tr></table></td></tr></table></body></html>`;
}

export async function POST(request: NextRequest) {
  try {
    assertPublicMutationEnvironment(process.env);
    await enforcePublicRequestGuard(request, { route: "diagnostic", limit: 4, windowMs: 30 * 60 * 1000 });
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ ok: false }, { status: 500 });
    const body = await readLimitedJson(request, 24 * 1024) as Payload;
    const honeypot = text(body.website, 200);
    const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
    if (honeypot || !startedAt || Date.now() - startedAt < 5000) return NextResponse.json({ ok: true });

    const submissionId = text(body.submissionId, 80);
    const name = text(body.name, 100);
    const company = text(body.company, 140);
    const email = text(body.email, 180).toLowerCase();
    const language = body.language === "en" ? "en" : "es";
    const privacy = body.privacy === true;
    const newsletter = body.newsletter === true;
    const rawAnswers = body.answers && typeof body.answers === "object" ? body.answers as Record<string, unknown> : {};
    const answers = diagnosticQuestions.map(question => Number(rawAnswers[question.id]));
    if (!submissionId || !name || !company || !EMAIL_RE.test(email) || !privacy || answers.some(value => !Number.isInteger(value) || value < 0 || value > 2)) return NextResponse.json({ ok: false, code: "INVALID" }, { status: 400 });
    const score = answers.reduce((total, value) => total + value, 0);
    const result = diagnosticResult(score, language);
    await capturePublicLead({ submissionId, email, contactName: name, company, serviceInterest: "Diagnóstico de percepción", collaboration: "Por definir" });
    if (newsletter) {
      const now = new Date();
      await prisma.newsletterSubscription.upsert({
        where: { email },
        create: { id: randomUUID(), email, firstName: name, locale: language, source: "diagnostic", status: "subscribed", consentedAt: now, updatedAt: now },
        update: { firstName: name, locale: language, source: "diagnostic", status: "subscribed", consentedAt: now, updatedAt: now },
      });
    }

    const safe = { name: escapeHtml(name), company: escapeHtml(company), email: escapeHtml(email), title: escapeHtml(result.title), body: escapeHtml(result.body) };
    const internalRows = diagnosticQuestions.map((question, index) => `<tr><td style="padding:8px 0;color:#737373">${escapeHtml(question.title.es)}</td><td style="padding:8px 0;text-align:right">${answers[index]} / 2</td></tr>`).join("");
    await sendEmail(apiKey, { from: "KYRUMA <hello@kyruma.com>", to: ["hello@kyruma.com"], reply_to: email, subject: `Diagnóstico · ${company} · ${score}/20`, html: shell(`<p style="font-size:11px;letter-spacing:.16em;color:#ff5a00">NUEVO DIAGNÓSTICO</p><h1 style="font-weight:400">${safe.company} · ${score}/20</h1><p>${safe.name} · ${safe.email}</p><table width="100%" style="border-collapse:collapse">${internalRows}</table><p>Newsletter: ${newsletter ? "Sí, consentimiento indicado" : "No"}</p>`) });
    await sendEmail(apiKey, { from: "KYRUMA <hello@kyruma.com>", to: [email], reply_to: "hello@kyruma.com", subject: language === "es" ? `Tu diagnóstico de percepción · ${score}/20` : `Your perception diagnostic · ${score}/20`, html: shell(`<p style="font-size:11px;letter-spacing:.16em;color:#ff5a00">KYRUMA · ${score}/20</p><h1 style="font-weight:400;line-height:1.1">${safe.title}</h1><p style="font-size:16px;line-height:1.8;color:#555">${safe.body}</p><p style="margin-top:32px"><a href="https://www.kyruma.com/express" style="color:#ff5a00">KYRUMA EXPRESS →</a> &nbsp; <a href="https://www.kyruma.com/#contact" style="color:#ff5a00">Hablar con KYRUMA →</a></p>`) });
    await sendMetaConversion({ eventName: "Lead", email, eventSourceUrl: text(body.landingPage, 500), consent: body.marketingConsent === true }).catch(error => console.error("META_CAPI_DIAGNOSTIC_FAILED", error instanceof Error ? error.name : "UNKNOWN"));
    return NextResponse.json({ ok: true, score });
  } catch (error) {
    if (error instanceof PublicRateLimitError) return NextResponse.json({ ok: false, code: "RATE_LIMITED" }, { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(error.retryAfterSeconds) } });
    if (error instanceof PublicRequestError) return NextResponse.json({ ok: false, code: error.code }, { status: error.status, headers: { "Cache-Control": "no-store" } });
    console.error("DIAGNOSTIC_SUBMISSION_FAILED", error instanceof Error ? error.name : "UNKNOWN");
    return NextResponse.json({ ok: false }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
