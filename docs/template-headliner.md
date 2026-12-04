# Template 1: "Headliner"

Source: the client's reference video (12.7 s, 720x1280, 9:16, with music). The demo copy is in `demo/assets/template-headliner.mp4`.

## Shot by shot
| Time | Shot | Wardrobe / product on screen |
|---|---|---|
| 0.0–1.0 s | Medium close-up of the performer rapping into a mic on a warm, amber-lit stage | Black Lucci Locs beanie, black Locs sunglasses, black/white plaid flannel with chest patch, gold chain |
| 1.0–4.0 s | From inside the crowd: performer on the stage edge under the light rig, raised hands in the foreground | Same, plus light-wash jeans |
| 4.0–6.0 s | Low angle from behind, deep blue stage light, the performer leaning to the crowd's hands | Flannel back print |
| 6.0–8.5 s | Close-up again, mic to mouth, hand gestures | Locs, beanie, flannel |
| 8.5–10.5 s | Performer turns away: slow push-in on the "LUCCI LOCS" back print | Back print hero shot |
| 10.5–12.7 s | Wide high angle of a full wooden concert hall, single blue spotlight on the performer | Establishing shot |

## Generation prompt (for reference-to-video models)
Inputs: `{{person}}` = the customer's 1–2 selfies; `{{product}}` = Signature Locs product image plus the beanie and flannel back-print images.

> Vertical 9:16 concert video, 12 seconds, handheld documentary style. {{person}} performs as a hip hop headliner on a large wooden concert-hall stage with warm amber lighting and a steel light rig. They wear black flat-top wraparound sunglasses exactly like {{product}}, a black knit beanie with a white woven "LUCCI LOCS" patch, an oversized black and white plaid flannel shirt with a large white "LUCCI LOCS" back print, a gold chain and light-wash jeans. Shot 1: medium close-up rapping into a handheld microphone. Shot 2: from inside the crowd, raised hands in the foreground, performer at the stage edge. Shot 3: low angle from behind under deep blue light, reaching to the crowd. Shot 4: slow push-in on the flannel back print as they turn away. Shot 5: wide high-angle view of the packed hall with one blue spotlight on the performer. Keep the person's face, skin tone and hairline identical to the reference photos. Realistic, film grain, shallow depth of field, no on-screen text.

Negative: extra fingers, warped logo text, different face, cartoon, text overlays, other brand logos.

## Production notes
- Most models output 5–10 s per call, so generate it as 2 clips (shots 1–3, shots 4–5), join them with ffmpeg and lay the original music over the top. Music rights must be cleared by the client.
- AI won't render the logo text reliably. Composite the real back-print and patch artwork in post, or use the face-swap route: keep the original footage and swap only the face. That gives the most faithful result for this template.
- Add the watermark last: "luccilocs.com", bottom-right, ~80% opacity, 3.6% of the video width.
