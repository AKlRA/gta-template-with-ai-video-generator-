# Lucci Locs: clickable demo (no backend)

A static preview of the storefront and the AI Studio flow to show the client before we have Shopify access.
It is plain HTML, CSS and JS. Every page in it maps to a Shopify theme section or template in the real build.

## Run it
The video engine needs the page served over http (not opened as a file):

```
cd demo
python3 -m http.server 8000     # then open http://localhost:8000
```
To share a link: drag the `demo/` folder onto https://app.netlify.com/drop (free), or any static host.

## What's in it
| Page | Hash | Shopify equivalent |
|---|---|---|
| Home | `#home` | `templates/index.json` sections |
| Shop, filters, search, sort | `#shop`, `#shop-hats` | collection template + Search & Discovery |
| Product (variants, sizes, sold-out size, size guide, express buttons) | `#p-stage-flannel` | `product.json` |
| Cart drawer, demo checkout | cart icon, `#checkout` | Horizon cart drawer, Shopify Checkout |
| AI Studio grid | `#studio` | `page.ai-studio.json` + `ai_template` metaobjects |
| Headliner template: upload, fit, consent, pay, render, download, share | `#studio-headliner` | `product.ai-template.json` (Phase 1), app block (Phase 2) |
| Lookbook with shoppable hotspots, reviews | `#lookbook` | `page.lookbook.json` + reviews app |
| QR Hub per episode, countdown, unlock code, QR SVG download | `#hub-ep1`, `#hub-ep2` | `page.hub.json` + `hub_episode` metaobjects |
| About, Contact | `#about`, `#contact` | page templates + contact form |

## The AI video in this demo
`studio.js` composes a real 9:16 video in the browser (canvas + MediaRecorder) from the customer's selfie, the
fitted Lucci Locs shades and the client's template footage, with the luccilocs.com watermark. It downloads as MP4
(Chrome, Edge, Safari) or WebM. It **does not** swap the customer's face onto the performer: that needs a video model
(Kling 4.0 Reference, Gemini Omni Flash or a face-swap API) called from the Phase 2 Shopify app.

Sample content: prices other than the $25 Signature Locs, product art for jersey/shorts/snapback/case, reviews,
support details and brand copy are placeholders and are labelled as such on the page.
