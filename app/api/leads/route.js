import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { validateLead } from "@/lib/validation";

// Lead intake. Configure at least one destination in the server environment:
//   LEAD_WEBHOOK_URL     POSTs the lead as JSON (Google Apps Script → Sheet, Zapier, Make, CRM…)
//   LEAD_WEBHOOK_SECRET  optional, sent as the X-Lead-Secret header
//   GMAIL_USER + GMAIL_APP_PASSWORD (+ LEAD_NOTIFY_EMAIL)  email via Gmail SMTP
//   RESEND_API_KEY + LEAD_NOTIFY_EMAIL (+ LEAD_FROM_EMAIL)  email notification via Resend
//   LEADS_FILE           local NDJSON file (used automatically in development; on a
//                        VPS set it to a path outside the web root)
// None of these are exposed to the browser.

const MAX_BODY = 4 * 1024;
const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map(); // best-effort, per server instance

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function clientIp(req) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host"));
  } catch {
    return false;
  }
}

async function toWebhook(lead) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Lead-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`webhook ${res.status}`);
  return true;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function leadRows(lead) {
  return [
    ["Name", lead.name],
    ["Mobile", `+91 ${lead.phone}`],
    ["Travel date", lead.travelDate],
    ["Travellers", lead.travellers],
    ["Days", lead.days],
    ["Interested in", lead.interest || "Not specified"],
    ["Form", lead.source],
    ["Page", lead.page],
    ["Received", lead.receivedAt],
  ];
}

const leadSubject = (lead) => `New Kashmir tour enquiry: ${lead.name}, ${lead.travellers} travellers`;
const leadHtml = (lead) =>
  `<table>${leadRows(lead).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`;

// Gmail SMTP using an App Password (Google account → Security → 2-Step Verification → App passwords).
async function toGmail(lead) {
  const user = process.env.GMAIL_USER;
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  if (!user || !pass) return null;
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    socketTimeout: 8000,
  });
  await transport.sendMail({
    from: `Kashmir Holiday Lab Website <${user}>`,
    to: process.env.LEAD_NOTIFY_EMAIL || user,
    subject: leadSubject(lead),
    html: leadHtml(lead),
  });
  return true;
}

async function toEmail(lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || "Kashmir Holiday Lab <onboarding@resend.dev>",
      to: [to],
      subject: leadSubject(lead),
      html: leadHtml(lead),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`email ${res.status}`);
  return true;
}

async function toFile(lead) {
  const file = process.env.LEADS_FILE || (process.env.NODE_ENV !== "production" ? ".data/leads.ndjson" : "");
  if (!file) return null;
  const abs = path.resolve(/*turbopackIgnore: true*/ process.cwd(), file);
  await mkdir(path.dirname(abs), { recursive: true });
  await appendFile(abs, JSON.stringify(lead) + "\n", { encoding: "utf8", mode: 0o600 });
  return true;
}

export async function POST(req) {
  if (!sameOrigin(req)) return json({ ok: false, message: "This request was blocked." }, 403);
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return json({ ok: false, message: "Unsupported request format." }, 415);
  }

  let body;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ ok: false, message: "The enquiry is too large." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "The enquiry could not be read. Please try again." }, 400);
  }

  // Spam signals: honeypot filled or form submitted implausibly fast. Respond as if
  // successful (so bots learn nothing) but store nothing and return no leadId, so no
  // conversion is recorded.
  if (body?.website || Number(body?.elapsed) < MIN_FILL_MS) return json({ ok: true });

  if (rateLimited(clientIp(req))) {
    return json(
      { ok: false, message: "Too many enquiries were sent from this connection. Please call or WhatsApp us instead." },
      429
    );
  }

  const { ok, errors, data } = validateLead(body);
  if (!ok) return json({ ok: false, errors, message: "Please correct the highlighted fields." }, 422);

  const lead = {
    id: crypto.randomUUID(),
    ...data,
    source: String(body.source || "").slice(0, 40),
    page: String(body.page || "").slice(0, 300),
    receivedAt: new Date().toISOString(),
  };

  const results = await Promise.allSettled([toWebhook(lead), toGmail(lead), toEmail(lead), toFile(lead)]);
  const stored = results.some((r) => r.status === "fulfilled" && r.value === true);
  results.forEach((r) => {
    // Log failures without personal data.
    if (r.status === "rejected") console.error(`[leads] delivery failed (${lead.id}):`, r.reason?.message);
  });

  if (!stored) {
    console.error(`[leads] no lead destination configured or all failed (${lead.id})`);
    return json(
      {
        ok: false,
        message: "We couldn't receive your enquiry right now. Please call +91 70064 64948 or message us on WhatsApp.",
      },
      503
    );
  }

  return json({ ok: true, leadId: lead.id });
}
