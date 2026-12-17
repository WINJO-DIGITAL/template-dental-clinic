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
| `vercel.json`, `robots.txt`, `sitemap.xml`, `llms.txt` | Hosting and SEO/AI-search files. |

## Rebranding for a new clinic (about 15 minutes)

1. Open `site-config.js` and update:
   - `brand` — name, short name, tagline, logo initials or `logoUrl`, town, region, `siteUrl`.
   - `theme` — colours and fonts (defaults: eucalyptus `#163332`, ivory `#FAF9F6`, champagne gold `#C29D67`; Instrument Serif + Inter).
   - `contact` — phone, WhatsApp, email, address, opening hours.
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
- Responsive, keyboard accessible, respects reduced motion. All artwork is inline SVG, so there are no broken images.

## Making the form send enquiries

The preview does **not** send data anywhere. To go live, add a form endpoint (for example a Vercel Function or a form service) and POST the request inside the `submit` handler in `app.js` (see the *TEMPLATE NOTE* comment).

## Local preview

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Deploy

Static site on Vercel — no build command, output directory is the project root.

## Compliance note

UK dental and aesthetic advertising is regulated (GDC, CQC, ASA/CAP). Before launch, make sure fees, reviews, qualifications, registration numbers and any "before and after" claims are genuine and compliant.
