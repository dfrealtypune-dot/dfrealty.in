# DF Realty Website

A responsive multi-page static website for DF Realty, a Pune-based real estate company.

## Pages
- `index.html` — Home
- `about.html` — About DF Realty
- `services.html` — Buying, selling, renting/leasing and commercial real estate
- `projects.html` — Pune focus locations and enquiry links
- `contact.html` — Contact details and WhatsApp enquiry form
- `styles.css` — Shared responsive styling
- `script.js` — Mobile navigation and WhatsApp enquiry handling

## Before publishing
1. Confirm the business phone number in `script.js` and the HTML files.
2. Add the official business email and office address if available.
3. Replace stock photos with DF Realty's own approved photos if desired.
4. Add confirmed project listings only after verifying project names, builder, pricing, availability and applicable MahaRERA details. The Projects page currently shows service locations, not live property inventory.
5. Review all content and links.

## Publish with GitHub Pages
1. Extract the ZIP.
2. Upload all files and folders inside `dfrealty_website` to the root of your GitHub repository.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Keep `CNAME` in the repository root for `dfrealty.in`.
6. In GoDaddy, configure the DNS records required by GitHub Pages and wait for DNS propagation.
7. In GitHub Pages, enable **Enforce HTTPS** once available.

## Notes
- This is a static website; no server or paid CMS is required.
- The contact form opens WhatsApp with a pre-filled message; it does not store submissions.
- Images are loaded from Unsplash and therefore require an internet connection.
