# Checkpoint 1: Plan (for PM review)

Status: **waiting for go-ahead.** No theme or app code yet. The repo has the folder skeleton, `.gitignore` and `.env.example` only.

## 1. Findings on the current store
- luccilocs.com runs on **Shopify** (theme name not exposed). The nav is just Home / Catalog. The catalog shows **sunglasses** (e.g. "Signature Men's Fashion Sunglasses", $25, pre-order). Instagram is the only social link. Tagline: "Home of the LUCCI LOCS"; story: shades worn by OGs and hip hop artists in the 80s/early 90s.
- So hats, jerseys, shorts and accessories **probably don't exist as products yet**. The client needs to supply products and photos, otherwise those collections launch empty.

## 2. Base theme recommendation: **Horizon**
| | Horizon | Skeleton | Dawn |
|---|---|---|---|
| Built-in cart drawer, variant picker, predictive search, filters, quick add | ✅ | ❌ (build all) | ✅ |
| Current / maintained by Shopify | ✅ (v4.x, 2026) | ✅ | legacy, superseded by Horizon |
| Theme Store eligible | ❌ (not needed: private merchant theme) | ✅ | n/a |
| Fits 2–3 weeks | ✅ | ❌ | ✅ |

**Why Horizon:** we're building one store's own theme, not a Theme Store theme, so Horizon's Theme Store restriction doesn't apply. Its cart, checkout buttons, variants and search are already solid and fast, which leaves our time for the design layer, the AI Studio and the QR Hub. Skeleton would mean rebuilding commerce basics, which isn't realistic in 2–3 weeks. *To do before starting:* read Horizon's LICENSE in full and confirm with the Dev MCP that using it on a single merchant store is allowed.

## 3. Theme file map (on top of Horizon)
```
theme/
  assets/      lucci-tokens.css (colours, type, spacing), lucci-effects.css (grain, gradient text, neon), ai-studio.js, hub.js, lookbook-hotspots.js, selfie-upload.js
  sections/    lucci-hero.liquid, lucci-new-drops.liquid, lucci-category-grid.liquid, lucci-brand-strip.liquid,
               lucci-ai-promo.liquid, lucci-ugc-strip.liquid, ai-template-grid.liquid, ai-template-detail.liquid,
               lookbook.liquid, reviews-showcase.liquid, hub-episode.liquid, hub-drop-countdown.liquid, hub-unlock.liquid,
               about-story.liquid, contact-info.liquid, faq-accordion.liquid
  snippets/    selfie-upload.liquid, consent-checkboxes.liquid, video-preview.liquid, json-ld-*.liquid
  templates/   index.json, collection.json, product.json, product.ai-template.json, page.ai-studio.json,
               page.lookbook.json, page.hub.json, page.about.json, page.contact.json
```
**Metaobjects:** `ai_template` (name, preview video, description, duration, featured product, product/variant, prompt, aspect ratio, active, sort), `lookbook_look` (image, hotspots → products), `hub_episode` (ep id, video, drop collection, drop date, unlock code, CTA).
**Fonts:** Anton (display) + Inter (body). **No** Pricedown or GTA/Rockstar assets anywhere.

## 4. AI Studio Phase 1 upload method (recommendation)
- **Primary:** native `<input type="file" name="properties[Selfie 1]">` inside a **non-AJAX, full multipart form post** to `/cart/add` on the `product.ai-template` template, which then redirects to `/cart`. Shopify hosts the file and shows the link on the order in admin. No backend, no cost.
- Before the post, the browser validates type and size, converts HEIC to JPEG and resizes to ~2048px, so uploads stay small on mobile.
- Consent and 18+ are stored as `properties[_consent]` / `properties[_age_18]`. Orders get the `ai-video` tag via Shopify Flow (free) on product type `AI Video`.
- **Fallback** if testing shows problems: upload to a free file service and store the URL as a property. Decide after an end-to-end test order.
- Phase 2 replaces this snippet with the app block (`_ai_upload_id`). Page layout and products stay the same.

## 5. Phase 2 app architecture
Shopify CLI app (current Remix/React Router template, to confirm via the Dev MCP) on **Railway**, Postgres (Prisma) and **Cloudflare R2**.
- Theme app extension: upload + consent block.
- App Proxy `/apps/studio/*` (HMAC signature verified): `POST upload`, `GET status/:job`, video page with Download + Web Share.
- Webhook `orders/paid` (HMAC, idempotent on order id), then job queue (DB-backed, retries with back-off, resumes after restart), then provider adapter, then **ffmpeg** watermark (luccilocs.com, bottom-right, 80% opacity, width-relative), then upload to R2, then email the customer a signed link.
- Admin: job list, selfies, status/error, retry, switch provider, manual upload fallback, cost per job.
- Adapters in `app/providers/*.js`: `generate({selfies, productImage, template}) → videoFile`, `estimateCost(template)`. First `mock` (ffmpeg Ken Burns on the selfie with a product overlay), then the real provider(s).
- Cron: delete selfies and raw videos N days (default 7) after delivery.

## 6. Day-by-day timeline (15 working days + Phase 2)
| Day | Work |
|---|---|
| 1 | Backup live theme into `backup/`, Horizon base, design tokens, fonts, effects |
| 2 | Header, mega menu, mobile drawer, announcement bar, footer |
| 3–4 | Home sections + **checkpoint 2** preview |
| 5–6 | **AI Studio MVP**: template metaobject, grid, template product page, uploads, consent, test order, SOP. First template from the reference video |
| 7–8 | Collection, filters, product page, size guide, cart drawer, search + **checkpoint 3** |
| 9 | Lookbook + reviews app styling |
| 10–11 | QR Hub (episodes, countdown, unlock), QR SVG/PNG files |
| 12 | About, Contact, 404, account and policy pages |
| 13–14 | SEO, JSON-LD, performance (Lighthouse ≥ 85), accessibility, device QA, Theme Check clean |
| 15 | Admin checklist, revisions, launch prep |
| +10–15 | Phase 2 app (mock first, then the real provider), handover docs |

## 7. Blocking questions
1. **AI provider.** The key we were given is for cleanapis.com. I checked its `/v1/models` list: it only has text/chat models (GPT, Claude, Gemini, Qwen and similar) and **no video or image generation** endpoints, so it can't make the videos. It also looks like an unofficial token reseller, which makes it a poor fit for production or for customer selfies. Next step: open a fal.ai account (Kling 4.0 Reference, Veo 3.1 Lite) or a Gemini API key in the client's name. The key is not in the repo.
2. **Reference video:** received. It's 12.7 s at 9:16: a stage close-up, the crowd, a blue-lit back view, the mic close-up, the flannel back print, then a wide arena shot. It's the first template ("Headliner").
3. **Store access:** a collaborator request for the live store, or should I start on a development store?
4. **Pricing:** are the suggested figures in `docs/AXORAA_Quotation_Lucci_Locs.pdf` in line with our rates? Who handles MVP fulfilment, us or the client's team?
5. **Portfolio links** for section 10 of the quotation.
6. Is a **reviews app** (Judge.me free) OK to install later?

## 8. Not possible in this sandbox
The Shopify CLI and Dev MCP need store login and network access to Shopify. I'll set them up once store access is confirmed. All Theme Check validation runs at that point.
