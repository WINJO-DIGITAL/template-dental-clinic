# Private Dental & Aesthetics Clinic — Website Template

A calm, luxury-clinical website template for UK private dental and aesthetics clinics, built by **WINJO Digital**.

- **Live preview:** https://template-dental-clinic-three.vercel.app
- **Stack:** static HTML5, modern CSS, vanilla JavaScript. No build step, no dependencies.
- **Demo brand:** *Clifton Park Dental & Aesthetics* (Lytham St Annes). Everything is example data: phone `01253 496008` and WhatsApp `07700 900108` are Ofcom drama/demo numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you normally edit.** Brand, theme, contact, treatments, clinicians, fees, reviews, areas, FAQs, feature switches. |
| `index.html` | Page structure, SEO meta tags, JSON-LD (`Dentist` + `FAQPage`). |
| `styles.css` | Design system. Reads colours/fonts/radius from CSS variables set by the config. |
| `app.js` | Renders content from the config and powers the interactive parts. |
| `favicon.svg` | Logo-mark favicon. |
| `assets/images/` | Local photography (hero + clinic gallery), optimised JPEGs. |
| `og-image.png` | 1200×630 social share image (`og:image` / `twitter:image`). |
| `api/enquiry.js` | Serverless endpoint that emails consultation requests via Resend. |
| `vercel.json`, `robots.txt`, `sitemap.xml`, `llms.txt` | Hosting and SEO/AI-search files. |

## Rebranding for a new clinic (about 15 minutes)

1. Open `site-config.js` and update:
   - `brand` — name, short name, tagline, logo initials or `logoUrl`, town, region, `siteUrl`.
   - `theme` — colours and fonts (defaults: eucalyptus `#163332`, ivory `#FAF9F6`, champagne gold `#C29D67`; Instrument Serif + Inter).
   - `contact` — phone, WhatsApp, email, address, opening hours.
   - `images` — hero photo and gallery photos (paths relative to the site root), plus `gallery` headings.
   - `treatments` / `treatmentCategories`, `clinicians` (add real GDC numbers), `fees`, `reviews`, `areas`, `faqs`.
   - `features` — switch whole sections on or off (`true`/`false`).
   - `template.isPreview` — set to `false` to hide the "Template Preview" banner on a live client site.
2. For best SEO, also update the static bits in `index.html`: `<title>`, meta description, canonical/OG URLs and the two JSON-LD blocks (these are in the HTML so they work even without JavaScript).
3. Update the domain in `robots.txt`, `sitemap.xml` and `llms.txt`.
4. Replace the placeholder portraits (initials on a gradient) by adding a `photo` path to a clinician, e.g. `photo: "assets/dr-smith.jpg"`.

## Features

- Calm, reassuring hero with **Book a Consultation** and **Emergency Dental Appointment** CTAs (emergency pre-selects the emergency option in the form).
- **Treatment Explorer** with accessible filter tabs (Cosmetic / Implants & Restorative / General & Hygiene / Facial Aesthetics), showing duration, comfort notes and guide price. **Enquire About This Treatment** pre-selects the treatment and jumps to the booking form.
- **Consultation Request Wizard**: treatment → new/existing patient → nervous patient support toggle → preferred time → contact details last, with WhatsApp opt-in. On submit it shows a summary and a "Send via WhatsApp" button.
- Meet the Clinicians, transparent Fee Guide, CQC / GDC trust bar, reviews, areas served, FAQ accordion, contact & opening hours, sticky mobile action bar (Call / WhatsApp / Book).
- Responsive, keyboard accessible, respects reduced motion. Real royalty-free photography is stored locally in `assets/images/` and displayed with `object-fit: cover`; decorative artwork is inline SVG.

## Consultation form & email (Resend)

The booking wizard POSTs the request as JSON to `/api/enquiry` (`api/enquiry.js`, a zero-dependency Vercel Serverless Function). Call and WhatsApp buttons stay available throughout.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send | Your [Resend](https://resend.com) API key. |
| `ENQUIRY_TO_EMAIL` | Yes, to send | Inbox that receives requests, e.g. `reception@yourclinic.co.uk` (comma-separate for several). |
| `ENQUIRY_FROM_EMAIL` | No | Sender, e.g. `Clinic Website <website@yourdomain.co.uk>`. The domain must be verified in Resend. Defaults to `Website Enquiries <beth.t@example.com>`. |

Add them in **Vercel → Project → Settings → Environment Variables**, then redeploy.

- **Demo mode:** if `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is missing, the endpoint validates the request and returns HTTP 200 `{ "ok": true, "mode": "demo" }` without sending anything. The confirmation message tells visitors it's a preview.
- **Live mode:** sends a branded HTML email (with plain-text fallback) and returns `{ "ok": true, "mode": "live" }`. If the visitor gave an email, it is set as the reply-to.
- **Spam protection:** a hidden honeypot field `_hp`; submissions that fill it are silently ignored.
- **Validation:** name (2+ characters), phone (10+ digits) and email format if provided. Invalid requests get HTTP 400.

Test it:

```bash
curl -X POST https://template-dental-clinic-three.vercel.app/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Person","phone":"07700900123","treatment":"Check-up"}'
```

## Photography credits

Demo photos are from [Unsplash](https://unsplash.com) (free to use under the Unsplash Licence) and are placeholders. Swap in the clinic's own photos before launch, and don't present stock models as the clinic's real staff or patients.

## Local preview

```bash
npx serve .
# or
python3 -m http.server 8080
```

Note: static servers don't run `/api/enquiry`, so the form will show its "couldn't send" message with call/WhatsApp options. Use `npx vercel dev` to test the endpoint locally.

## Deploy

Static site on Vercel with one serverless function in `api/` — no build command, output directory is the project root.

## Compliance note

UK dental and aesthetic advertising is regulated (GDC, CQC, ASA/CAP). Before launch, make sure fees, reviews, qualifications, registration numbers and any "before and after" claims are genuine and compliant.
