/**
 * api/enquiry.js — consultation request endpoint (Vercel Serverless Function, zero dependencies).
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY    Your Resend API key.
 *   ENQUIRY_TO_EMAIL  Inbox that receives consultation requests (e.g. reception@yourclinic.co.uk). Comma-separate for several.
 *   ENQUIRY_FROM_EMAIL Optional. Sender, e.g. "Clinic Website <website@yourdomain.co.uk>".
 *                      The domain must be verified in Resend. Defaults to "Website Enquiries <beth.t@example.com>".
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in DEMO mode:
 * it validates the request and returns HTTP 200 { ok: true, mode: "demo" } without sending anything.
 */
"use strict";

const MAX = { name: 120, phone: 40, email: 160, notes: 2000, short: 120 };

function clean(v, max) {
  if (v === undefined || v === null) return "";
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || MAX.short);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function readBody(req) {
  return new Promise((resolve) => {
    if (req.body !== undefined && req.body !== null) {
      if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) return resolve(req.body);
      const raw = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : String(req.body);
      return resolve(parseRaw(raw, req.headers["content-type"]));
    }
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; if (raw.length > 20000) req.destroy(); });
    req.on("end", () => resolve(parseRaw(raw, req.headers["content-type"])));
    req.on("error", () => resolve({}));
  });
}
function parseRaw(raw, type) {
  if (!raw) return {};
  if ((type || "").includes("application/x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(raw));
  try { return JSON.parse(raw); } catch (e) { return {}; }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") { res.setHeader("Allow", "POST, OPTIONS"); return res.status(204).end(); }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed. Please POST your enquiry." });
  }

  const body = (await readBody(req)) || {};

  // Honeypot: bots fill hidden fields. Pretend success so they don't retry.
  if (clean(body._hp, 200)) return res.status(200).json({ ok: true, mode: "ignored" });

  const data = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    email: clean(body.email, MAX.email),
    treatment: clean(body.treatment),
    patientType: clean(body.patientType),
    nervous: body.nervous === true || body.nervous === "true" || body.nervous === "on" || body.nervous === "Yes",
    preferredTime: clean(body.preferredTime),
    notes: clean(body.notes, MAX.notes),
    whatsappOk: body.whatsappOk === true || body.whatsappOk === "true" || body.whatsappOk === "on",
    clinic: clean(body.clinic),
    page: clean(body.page, 300)
  };

  const errors = [];
  if (data.name.length < 2) errors.push("Please enter your name.");
  if (data.phone.replace(/\D/g, "").length < 10) errors.push("Please enter a valid phone number.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("Please enter a valid email address.");
  if (errors.length) return res.status(400).json({ ok: false, error: errors.join(" ") });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Demo mode: the enquiry was validated but not emailed, because RESEND_API_KEY and/or ENQUIRY_TO_EMAIL is not set."
    });
  }

  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "—"],
    ["Treatment", data.treatment || "—"],
    ["Patient", data.patientType || "—"],
    ["Nervous patient support", data.nervous ? "Yes" : "No"],
    ["Preferred time", data.preferredTime || "—"],
    ["Happy to use WhatsApp", data.whatsappOk ? "Yes" : "No"],
    ["Notes", data.notes || "—"]
  ];
  const clinic = data.clinic || "Website";
  const html = '<!doctype html><html><body style="margin:0;background:#FAF9F6;font-family:Arial,Helvetica,sans-serif;color:#1E2B2A">' +
    '<div style="max-width:600px;margin:0 auto;padding:24px">' +
    '<div style="background:#163332;color:#FAF9F6;padding:22px 26px;border-radius:14px 14px 0 0">' +
    '<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#C29D67">New consultation request</div>' +
    '<div style="font-size:24px;margin-top:6px">' + esc(clinic) + "</div></div>" +
    '<table role="presentation" style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #E6E1D6;border-top:0">' +
    rows.map(([k, v]) => '<tr><td style="padding:11px 16px;border-bottom:1px solid #EFEAE0;color:#5C6B69;width:40%;vertical-align:top">' + esc(k) +
      '</td><td style="padding:11px 16px;border-bottom:1px solid #EFEAE0;font-weight:bold;white-space:pre-wrap">' + esc(v) + "</td></tr>").join("") +
    "</table>" +
    '<p style="font-size:13px;color:#5C6B69;margin:16px 4px">Call back on <a href="tel:' + esc(data.phone.replace(/[^\d+]/g, "")) + '" style="color:#163332">' + esc(data.phone) + "</a>." +
    (data.page ? " Sent from " + esc(data.page) + "." : "") + "</p></div></body></html>";
  const text = "New consultation request — " + clinic + "\n\n" + rows.map(([k, v]) => k + ": " + v).join("\n");

  const payload = {
    from: process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <beth.t@example.com>",
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject: (data.treatment && /emergency/i.test(data.treatment) ? "URGENT emergency request: " : "Consultation request: ") + data.name + (data.treatment ? " — " + data.treatment : ""),
    html,
    text
  };
  if (data.email) payload.reply_to = data.email;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("[enquiry] Resend error", r.status, detail.slice(0, 300));
      return res.status(502).json({ ok: false, error: "Sorry, we couldn't send your request just now. Please call us instead." });
    }
    const out = await r.json().catch(() => ({}));
    return res.status(200).json({ ok: true, mode: "live", id: out.id || null });
  } catch (e) {
    console.error("[enquiry] send failed", e && e.message);
    return res.status(502).json({ ok: false, error: "Sorry, we couldn't send your request just now. Please call us instead." });
  }
};
