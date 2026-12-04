# Lucci Locs: Shopify Redesign + AI Video Templates
## Proposal, Quotation & Cost Estimate (draft v1, 4 Dec 2026)

> **Internal note (delete before sending):** prices are **suggested** figures in USD for a small-agency rate. Adjust them to your own rates before sending. Sections marked ⚠️ need your input (portfolio links, company details).

---

### 1. Summary

We will redesign the existing **Shopify store** (luccilocs.com). It stays on Shopify, and the products, customers, orders and domain stay where they are. The new design combines a premium streetwear layout (in the style of Shaka Wear) with a **Vice City / 80s Miami** look: sunset gradients, neon pink and cyan, palm silhouettes, film grain and bold condensed type.

We will also add an **AI Studio**. Customers pick a viral video template, upload 1–2 selfies and pay, and they receive a personalised video featuring Lucci Locs sunglasses and a subtle luccilocs.com watermark.

It is a **Shopify website, not a custom-coded site.** All storefront pages are a custom Shopify theme that the client edits in the normal Shopify theme editor. Only the automated AI generation, which Shopify cannot do on its own, runs in a small **private Shopify app** installed on the client's store and owned by the client.

---

### 2. Quotation

#### A. Website redesign & development (Shopify theme)

| Item | Included |
|---|---|
| Design system | Colours, typography, buttons, cards, grain/gradient effects, mobile-first |
| Home | GTA-style hero (video/image, separate mobile media), new drops, featured products, shop by category, brand showcase, AI Studio promo, social strip, newsletter |
| Shop / Catalog | Collections (sunglasses, hats, jerseys, basketball shorts, accessories), filters & sorting, predictive search, product page with variants, swatches, size guide, zoom, "complete the look", cart drawer, Shop Pay / Apple Pay / Google Pay |
| Lookbook & Reviews | Editorial gallery, shoppable looks (hotspots), verified reviews (reviews app, styled to match) |
| QR / Interactive Hub | One page that changes per video episode, early-access drops with a countdown, unlock/discount reveal, exclusive video, print-ready QR code files |
| About Us, Contact Us | Brand story; contact form, FAQ, support info, social links |
| Global | Header + mega menu, mobile menu, announcement bar, footer, 404, search, account pages, policy pages |
| Technical | Responsive (mobile/tablet/desktop), basic SEO (meta, Open Graph, structured data, redirects), speed optimisation, accessibility basics |
| Shopify setup | Payments, Shop Pay, shipping zones/rates, taxes, domain, notification emails (configured with the client) |
| **Price** | **$2,800** |

#### B. AI Video Template feature

| Option | What it is | Price | Time |
|---|---|---|---|
| **B1. MVP: manual fulfilment** | Template gallery page, template product pages with preview video, selfie upload (1–2 photos), 18+ and consent checkboxes, pay per video via normal Shopify checkout. Orders arrive tagged `ai-video` with the selfies attached. Our team (or the client's) generates the video with an AI tool, adds the watermark and emails it to the customer. Includes a step-by-step fulfilment guide and email templates. | **$700** | 4–5 days (runs alongside the website) |
| **B2. Fully automated platform** | Private Shopify app: secure selfie upload, automatic generation on payment, watermarking, private download/share page, automatic delivery email, admin dashboard (job queue, retry, manual override, cost per order), templates added from Shopify admin without code, auto-deletion of selfies after 7 days. Switchable AI provider. | **$3,200** | +2–3 weeks after the MVP |
| B3. Credits system (add-on to B2) | Credit packs (e.g. 1 / 3 / 5 videos) sold as Shopify products, balance on the customer account, one credit per video | **$600** | +3–4 days |
| Extra templates | Each new template after the first: prompt engineering, testing and the product page | **$150 / template** | 1–2 days |

The **first template**, built from the client's reference video, is included in B1 and B2.

#### Packages

| Package | Includes | Price |
|---|---|---|
| **Launch** | A + B1 | **$3,500** |
| **Full** | A + B1 + B2 | **$6,500** (save $200) |
| **Full + Credits** | A + B1 + B2 + B3 | **$7,000** |

**Our recommendation:** launch with A + B1 in 2–3 weeks. This tests demand with real orders at almost no running cost. Then switch on B2 once the template is proven. The storefront is built so that B2 plugs in without a redesign.

---

### 3. Timeline

| Week | Deliverable |
|---|---|
| Week 1 | Design system, header/footer, **Home**, **AI Studio MVP** (first priority), first template from the reference video |
| Week 2 | Catalog, product pages, search, cart; Lookbook & Reviews; QR Hub and QR files; About; Contact |
| Week 3 | Revisions, SEO, speed, mobile QA, payments/shipping setup, **launch** |
| Weeks 4–6 (B2) | Automated AI app, provider integration, testing with real orders, handover |

The client reviews a private preview link at the end of each week. Nothing goes live until the client approves it.

---

### 4. Payment milestones

**Package A + B1 (Launch)**
- 40% to start
- 30% on approval of the design (Home + AI Studio preview)
- 30% at launch

**B2 Automated platform (if ordered)**
- 40% to start
- 40% when automated generation works end to end on test orders
- 20% at handover

---

### 5. Estimated running costs (paid directly by the client, no fees to us)

| Service | Cost | Notes |
|---|---|---|
| Shopify plan | from ~$39/mo (Basic, monthly) | Already being paid. Lower on annual billing |
| Payment processing | ~2.9% + 30¢ per online order (Basic plan, US cards) | Standard Shopify Payments rate |
| Reviews app | $0–15/mo | e.g. Judge.me free tier |
| Domain | ~$15–20/yr | Already owned |
| **MVP (B1)** | **$0 extra** | AI tool credits only, about $1–5 per video (see below) |
| **Automated (B2): hosting** | ~$5–25/mo | Railway / Render / Fly.io |
| Automated (B2): video storage | ~$0–5/mo | Cloudflare R2. Files auto-deleted after 7 days |
| Automated (B2): email delivery | $0–20/mo | Resend / Postmark free tiers cover low volume |
| AI generation | **~$1–4 per video** | Pay as you go, see section 6 |

**No recurring management fee from us.** Optional maintenance or support can be quoted separately if the client wants it later.

---

### 6. AI models and estimated generation cost

All accounts (AI provider, hosting, storage) will be opened **in the client's name**. The app can switch providers with one setting, so the client is never locked in.

Prices are the providers' published rates as of late 2026. They change often and will be re-checked before launch.

| Model (provider) | Strength for this template | Price | Est. per 10-sec 9:16 video* |
|---|---|---|---|
| **Kling 4.0 Reference-to-Video** (fal.ai) | Best face likeness from selfies, takes product images as references | $0.157/s at 720p, $0.235/s at 1080p | ~$1.60–2.40 |
| **Gemini Omni 1.2 Flash** (Google Gemini API) | Takes the person and the product as reference images | ~$0.07/s at 720p, ~$0.10/s at 1080p | ~$0.70–1.00 |
| **Veo 3.1 Lite** (Google, also on fal.ai) | Cheapest; animates a prepared first frame (selfie + sunglasses composited by an image model) | $0.03–0.05/s at 720p, $0.05–0.08/s at 1080p | ~$0.40–0.80 + ~$0.05–0.10 image step |
| **Magic Hour API** | Face-swap onto a fixed template video. Most faithful to the original video | Credit-based (shared with the web app) | ~$1–3 (to confirm by test) |

\*Allowing for one retry, a realistic **all-in cost is about $1–4 per video**. At a **$15–20** selling price that leaves a large margin after Shopify fees.

**Recommended approach:** start with **Kling 4.0 Reference** for quality, with Gemini Omni Flash as the cheaper fallback. For templates that must copy the reference video exactly (same shots and moves), use a **face-swap** model such as Magic Hour. We will run all of them on the reference video and choose based on the results.

---

### 7. Technical limitations and risks (please read)

1. **AI isn't 100% consistent.** Likeness, hands and small logo details can vary between runs. We handle this with good prompts, photo tips for customers, a quality check (manual in the MVP, with a retry button in the automated app) and adding the brand logo and watermark *after* generation rather than relying on the AI to draw them.
2. **Clip length.** Current models generate about 5–15 seconds per clip. Longer videos are made by joining several clips, which costs more and is slower.
3. **Generation time** is 1–5 minutes per video, so delivery is by email or link, not instant.
4. **Provider content filters** may reject some photos (for example minors, celebrities, or unclear faces). The customer is asked to re-upload, or the order is refunded.
5. **"GTA-inspired" only.** We cannot use Rockstar/GTA logos, names, fonts (Pricedown), characters or screenshots, in the site or in AI prompts. That is an IP and trademark risk. The look is built from original 80s Miami-style design elements.
6. **Commercial rights.** The client must own or license the reference video, any music, and any footage used in templates. Viral templates copied from other platforms or creators may not be cleared for commercial use. Please confirm the rights for each template.
7. **Privacy and biometrics.** Selfies are biometric-adjacent data (for example under Illinois BIPA and some other US state laws). We include explicit consent, 18+ confirmation, auto-deletion after 7 days and privacy policy wording. We recommend the client has the policy reviewed by their lawyer.
8. **Current store content.** The live store currently shows mainly sunglasses. Products, photos and variants for hats, jerseys, shorts and accessories need to be supplied or created. Product photography is not included.
9. **"Unlimited reasonable revisions"** is understood as unlimited small changes within the agreed scope during the project. New pages or features outside this scope are quoted separately.

---

### 8. Ownership

On completion the client owns everything: the theme (in their store), the private app (installed on their store), all source code (Git repository handed over), the domain, the store, all design assets, and every third-party account (AI provider, hosting, storage, email), opened in the client's name.

---

### 9. What we need from the client to start

- Collaborator access to the Shopify store
- Logo, brand fonts if any, product photos, campaign and lifestyle images
- The **AI template reference video** (and confirmation of its rights)
- Brand story text, support email, social links
- List of products and categories to launch with
- Approval of the package and the first payment

---

### 10. Our previous work

⚠️ *Add 2–3 live e-commerce sites here.*
1. …
2. …
3. …

*Quotation valid for 30 days. Third-party costs are estimates and are billed by the providers, not by us.*
