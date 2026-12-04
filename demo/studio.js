/* AI Studio demo engine.
   Composes a personalised 9:16 "Headliner" video in the browser (canvas + MediaRecorder),
   from the customer's selfie, the fitted Lucci Locs shades and the template footage.
   In production this step is replaced by the AI provider call in the Shopify app. */
{
const $ = s => document.querySelector(s);
const W = 540, H = 960;
const st = {selfies: [], fit: {x: .5, y: .4, size: .52, tilt: 0}, credits: 0, busy: false};
const shades = new Image(); shades.src = 'assets/shades-cutout.png';
const logo = new Image(); logo.src = 'assets/logo.png';
const toast = m => window.LL.toast(m);

/* ---------- step 1: selfies ---------- */
const input = $('#selfieInput'), drop = $('#drop');
input.addEventListener('change', () => { addFiles(input.files); input.value = ''; });
['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));

function addFiles(files) {
  [...files].forEach(f => {
    if (st.selfies.length >= 2) return toast('Two photos max');
    if (!/^image\//.test(f.type) && !/\.hei[cf]$/i.test(f.name)) return toast(f.name + ' is not a photo');
    if (f.size > 10 * 1024 * 1024) return toast(f.name + ' is over 10 MB');
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { st.selfies.push({im, url}); renderThumbs(); drawFit(); validate(); };
    im.onerror = () => toast('This browser can\'t open ' + f.name + '. Please use a JPG or PNG. (The live store converts HEIC automatically.)');
    im.src = url;
  });
}
function renderThumbs() {
  $('#thumbs').innerHTML = st.selfies.map((s, i) => `<div class="thumb"><img src="${s.url}" alt="Selfie ${i + 1}"><button data-rm="${i}" aria-label="Remove photo ${i + 1}">&times;</button></div>`).join('');
  $('#p1').classList.toggle('done', st.selfies.length > 0);
}
$('#thumbs').addEventListener('click', e => { const i = e.target.dataset.rm; if (i == null) return; st.selfies.splice(+i, 1); renderThumbs(); drawFit(); validate(); });

/* ---------- step 2: fit the shades ---------- */
const fitC = $('#fitCanvas'), fctx = fitC.getContext('2d');
function cover(ctx, im, x, y, w, h, zoom = 1, fx = .5, fy = .4) {
  const sw = im.videoWidth || im.width, sh = im.videoHeight || im.height; if (!sw || !sh) return;
  const r = Math.max(w / sw, h / sh) * zoom, iw = sw * r, ih = sh * r;
  ctx.drawImage(im, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih);
}
/* portrait 3:4 face card: selfie + fitted shades. Everything downstream uses this. */
function faceCard(w = 600, h = 800) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  paintFace(x, w, h); return c;
}
function paintFace(x, w, h) {
  const s = st.selfies[0];
  if (!s) { x.fillStyle = '#efebe7'; x.fillRect(0, 0, w, h); x.fillStyle = '#8b817b'; x.font = `600 ${w * .045}px Inter, sans-serif`; x.textAlign = 'center'; x.fillText('Add a selfie to start', w / 2, h / 2); return; }
  cover(x, s.im, 0, 0, w, h);
  if (!shades.complete) return;
  const f = st.fit, sw = f.size * w, sh = sw * shades.height / shades.width;
  x.save(); x.translate(f.x * w, f.y * h); x.rotate(f.tilt * Math.PI / 180);
  x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = w * .02; x.shadowOffsetY = w * .01;
  x.drawImage(shades, -sw / 2, -sh / 2, sw, sh); x.restore();
}
function drawFit() { paintFace(fctx, fitC.width, fitC.height); }
let dragging = false;
const setPos = e => { const r = fitC.getBoundingClientRect(); st.fit.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); st.fit.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); drawFit(); };
fitC.addEventListener('pointerdown', e => { if (!st.selfies.length) return; dragging = true; fitC.setPointerCapture(e.pointerId); setPos(e); });
fitC.addEventListener('pointermove', e => dragging && setPos(e));
fitC.addEventListener('pointerup', () => dragging = false);
fitC.addEventListener('keydown', e => { const d = {ArrowLeft: [-.01, 0], ArrowRight: [.01, 0], ArrowUp: [0, -.01], ArrowDown: [0, .01]}[e.key]; if (!d) return; e.preventDefault(); st.fit.x += d[0]; st.fit.y += d[1]; drawFit(); });
fitC.tabIndex = 0;
$('#fitSize').addEventListener('input', e => { st.fit.size = e.target.value / 100; drawFit(); });
$('#fitTilt').addEventListener('input', e => { st.fit.tilt = +e.target.value; drawFit(); });
shades.onload = drawFit;

/* ---------- step 3: consent + pay ---------- */
['#c18', '#cConsent'].forEach(s => $(s).addEventListener('change', validate));
$('#paybox').addEventListener('change', () => { document.querySelectorAll('.payopt').forEach(l => l.classList.toggle('on', l.querySelector('input').checked)); validate(); });
function validate() {
  const ok = st.selfies.length && $('#c18').checked && $('#cConsent').checked;
  $('#genBtn').disabled = !ok || st.busy;
  const pack = document.querySelector('input[name=pay]:checked').value === 'pack';
  $('#genBtn').textContent = st.credits ? `Use 1 credit (${st.credits} left) and generate` : pack ? 'Pay $45 for 3 and generate (demo)' : 'Pay $19 and generate (demo)';
  $('#genHint').textContent = ok ? 'Demo payment: no card is charged.' : 'Add a selfie and tick both boxes to continue. No card is charged in this demo.';
}

/* ---------- the render ---------- */
let srcVid, audio;
function sourceVideo() {
  if (srcVid) return srcVid;
  srcVid = document.createElement('video'); srcVid.src = srcVid.canPlayType('video/webm; codecs="vp9, opus"') ? 'assets/template-headliner.webm' : 'assets/template-headliner.mp4'; srcVid.playsInline = true; srcVid.preload = 'auto'; srcVid.crossOrigin = 'anonymous';
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const node = ac.createMediaElementSource(srcVid), dest = ac.createMediaStreamDestination(), gain = ac.createGain();
    gain.gain.value = .7; node.connect(dest); node.connect(gain); gain.connect(ac.destination);
    audio = {ac, dest};
  } catch (e) { audio = null; srcVid.muted = true; }
  return srcVid;
}
function pickMime() {
  const opts = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return opts.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}

const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
function hands(x, t, H, W) {
  // crowd silhouette: a row of heads and shoulders, a few arms up on the beat
  x.fillStyle = '#0a0608'; x.strokeStyle = '#0a0608'; x.lineCap = 'round';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const cx = (i + .5) * W / n + Math.sin(i * 5.1) * 14, bob = Math.sin(t * 6 + i) * 5, hy = H - 120 + (i % 2) * 26 + bob;
    if (i % 2 === 0) {
      const up = Math.max(0, Math.sin(t * 3.2 + i * 1.3)), side = i % 4 ? 1 : -1, ax = cx + side * 40, ay = hy - 40;
      const hx = ax + side * 26, hyy = ay - 120 - up * 70;
      x.lineWidth = 26; x.beginPath(); x.moveTo(ax, ay + 40); x.quadraticCurveTo(ax + side * 6, ay - 40, hx, hyy + 26); x.stroke();
      x.beginPath(); x.ellipse(hx, hyy + 8, 17, 22, side * .2, 0, Math.PI * 2); x.fill();
      x.lineWidth = 8; [-11, -3, 5, 12].forEach((o, k) => { x.beginPath(); x.moveTo(hx + o, hyy); x.lineTo(hx + o * 1.2, hyy - 18 - (k % 2) * 6); x.stroke(); });
    }
    x.beginPath(); x.ellipse(cx, hy, 34, 40, 0, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.moveTo(cx - 74, H + 10); x.quadraticCurveTo(cx - 70, hy + 34, cx, hy + 34); x.quadraticCurveTo(cx + 70, hy + 34, cx + 74, H + 10); x.fill();
  }
  const g = x.createLinearGradient(0, H - 200, 0, H); g.addColorStop(0, 'rgba(10,6,8,0)'); g.addColorStop(1, 'rgba(10,6,8,.6)'); x.fillStyle = g; x.fillRect(0, H - 200, W, 200);
}
function beams(x, t, W, H, a = 1) {
  x.save(); x.globalCompositeOperation = 'lighter';
  [['255,47,125', -1], ['41,208,223', 1], ['255,170,80', .4]].forEach(([c, dir], i) => {
    const sx = W * (.2 + i * .3), ang = Math.sin(t * 1.4 * dir + i) * .5, len = H * 1.1;
    const g = x.createLinearGradient(sx, 0, sx, len); g.addColorStop(0, `rgba(${c},${.45 * a})`); g.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = g; x.beginPath(); x.moveTo(sx - 8, -10); x.lineTo(sx + Math.sin(ang) * len - 110, len); x.lineTo(sx + Math.sin(ang) * len + 110, len); x.lineTo(sx + 8, -10); x.fill();
  });
  x.restore();
}
function label(x, text, size, y, color = '#fff', align = 'center', xpos = W / 2, font = 'Anton') {
  x.font = `${font === 'Anton' ? '' : '700 '}${size}px ${font}, Impact, sans-serif`; x.textAlign = align; x.fillStyle = color; x.fillText(text, xpos, y);
}
function fitText(x, text, max, start) { let s = start; x.font = `${s}px Anton, Impact`; while (x.measureText(text).width > max && s > 30) { s -= 4; x.font = `${s}px Anton, Impact`; } return s; }

function frame(x, v, t, face, name) {
  const D = v.duration || 12.7;
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  const cuts = [0, 1.6, 4.2, 8.4, 10.6];
  if (t < 1.6) {                                    // A: marquee title over the arena
    cover(x, v, 0, 0, W, H, 1.15 - t * .05);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(18,13,20,.55)'); g.addColorStop(.6, 'rgba(18,13,20,.75)'); g.addColorStop(1, 'rgba(255,47,125,.6)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const a = ease(t / .6); x.globalAlpha = a;
    label(x, 'LUCCI LOCS PRESENTS', 26, H * .38, '#ffd0a8', 'center', W / 2, 'Inter');
    const s = fitText(x, name, W - 60, 120); x.save(); x.translate(W / 2, H * .38 + 20 + s); x.scale(1 + (1 - a) * .2, 1 + (1 - a) * .2); label(x, name, s, 0, '#fff', 'center', 0); x.restore();
    const gl = x.createLinearGradient(W * .3, 0, W * .7, 0); gl.addColorStop(0, '#ff7a2f'); gl.addColorStop(1, '#ff2f7d');
    label(x, 'LIVE', 90, H * .38 + 40 + s + 100, gl); x.globalAlpha = 1;
  } else if (t < 4.2) {                             // B: crowd footage + jumbotron
    cover(x, v, 0, 0, W, H);
    const jx = 34, jy = 70, jw = W - 68, jh = 330, p = ease((t - 1.6) / .5);
    x.save(); x.globalAlpha = p; x.shadowColor = 'rgba(255,47,125,.8)'; x.shadowBlur = 40; x.fillStyle = '#000'; x.fillRect(jx - 8, jy - 8, jw + 16, jh + 16); x.restore();
    x.save(); x.globalAlpha = p; x.beginPath(); x.rect(jx, jy, jw, jh); x.clip();
    cover(x, face, jx, jy, jw, jh, 1.05 + (t - 1.6) * .03, .5, st.fit.y * .9);
    x.fillStyle = 'rgba(0,0,0,.18)'; for (let yy = jy; yy < jy + jh; yy += 4) x.fillRect(jx, yy, jw, 1.5);
    x.restore();
    x.globalAlpha = p; x.fillStyle = '#ff2f7d'; x.fillRect(jx, jy + jh + 8, jw, 52); label(x, name + ' IN LUCCI LOCS', fitText(x, name + ' IN LUCCI LOCS', jw - 30, 36), jy + jh + 49, '#fff'); x.globalAlpha = 1;
  } else if (t < 8.4) {                             // C: you on stage
    const k = (t - 4.2) / 4.2;
    cover(x, face, 0, 0, W, H, 1.02 + k * .14, .5, st.fit.y);
    const vg = x.createRadialGradient(W / 2, H * .4, H * .2, W / 2, H * .5, H * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,6,12,.85)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(200,100,43,.16)'; x.fillRect(0, 0, W, H);
    beams(x, t, W, H, .45);
    hands(x, t, H, W);
    const lp = ease((t - 4.6) / .5); x.globalAlpha = lp;
    x.fillStyle = 'rgba(14,12,11,.85)'; x.fillRect(28, H * .1, W - 56, 106);
    label(x, name, fitText(x, name, W - 100, 56), H * .1 + 60, '#fff', 'left', 48);
    label(x, 'ON STAGE IN SIGNATURE LOCS', 18, H * .1 + 90, '#ffd0a8', 'left', 48, 'Inter'); x.globalAlpha = 1;
  } else if (t < 10.6) {                            // D: merch moment from the template
    cover(x, v, 0, 0, W, H, 1.04 + (t - 8.4) * .02);
    const p = ease((t - 8.6) / .4); x.globalAlpha = p;
    const r = 96, cx = W - 30 - r, cy = 60 + r;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.clip(); cover(x, face, cx - r, cy - r, r * 2, r * 2, 1.6, .5, st.fit.y); x.restore();
    x.lineWidth = 6; x.strokeStyle = '#ff2f7d'; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#fff'; x.fillRect(28, H - 220, 330, 96);
    label(x, 'STAGE PLAID FLANNEL', 30, H - 178, '#0e0c0b', 'left', 44); label(x, '+ SIGNATURE LOCS', 22, H - 146, '#ff2f7d', 'left', 44); x.globalAlpha = 1;
  } else {                                          // E: end card
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120d14'); g.addColorStop(.55, '#6b2378'); g.addColorStop(.8, '#ff2f7d'); g.addColorStop(1, '#ff7a2f'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const p = ease((t - 10.6) / .5), fw = 300, fh = 400, fx = (W - fw) / 2, fy = 90 + (1 - p) * 40;
    x.globalAlpha = p; x.save(); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 30; x.fillStyle = '#fff'; x.fillRect(fx - 10, fy - 10, fw + 20, fh + 20); x.restore();
    x.drawImage(face, fx, fy, fw, fh);
    if (logo.complete) { const lw = 220, lh = lw * logo.height / logo.width; x.drawImage(logo, (W - lw) / 2, fy + fh + 40, lw, lh); }
    label(x, 'GET THE LOOK AT LUCCILOCS.COM', 22, H - 80, '#fff', 'center', W / 2, 'Inter'); x.globalAlpha = 1;
  }
  const since = Math.min(...cuts.filter(c => t >= c).map(c => t - c));
  if (since < .18 && t > .1) { x.fillStyle = `rgba(255,255,255,${.55 * (1 - since / .18)})`; x.fillRect(0, 0, W, H); }
  // watermark: bottom right, ~80% opacity, scaled to width
  x.save(); x.globalAlpha = .8; x.font = `700 ${Math.round(W * .036)}px Inter, sans-serif`; x.textAlign = 'right'; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 6; x.fillStyle = '#fff'; x.fillText('luccilocs.com', W - 18, H - 22); x.restore();
  return t / D;
}

const STAGES = [0, .12, .33, .66, .9];
function setStage(p) {
  [...document.querySelectorAll('#stagelist li')].forEach((li, i) => {
    li.className = p >= (STAGES[i + 1] ?? 1.01) ? 'ok' : p >= STAGES[i] ? 'on' : '';
  });
  $('#bar').style.width = Math.round(p * 100) + '%';
}

async function generate() {
  if (st.busy) return;
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) { toast('This browser can\'t record video. Try Chrome, Edge or Safari 17+.'); return; }
  const pack = document.querySelector('input[name=pay]:checked').value === 'pack';
  if (st.credits) st.credits--; else if (pack) { st.credits = 2; toast('3 credits added. 1 used, 2 left (demo).'); }
  st.busy = true; validate();
  $('#p4').hidden = false; $('#resultActions').hidden = true; $('#p4title').textContent = 'Rendering your video';
  $('#p4').scrollIntoView({behavior: 'smooth', block: 'center'});
  await document.fonts.load('80px Anton').catch(() => {});
  await document.fonts.load('700 20px Inter').catch(() => {});
  const name = (($('#stageName').value || 'YOU').trim() || 'YOU').toUpperCase();
  const face = faceCard();
  const cv = $('#renderCanvas'), x = cv.getContext('2d');
  $('#tplVideo').pause(); $('#tplVideo').hidden = true; $('#resultVideo').hidden = true; cv.hidden = false; $('#screenLabel').textContent = 'Rendering live';
  const v = sourceVideo();
  if (audio?.ac.state === 'suspended') await audio.ac.resume().catch(() => {});
  v.currentTime = 0;
  if (v.readyState < 2) await new Promise(r => v.addEventListener('canplay', r, {once: true}));
  const stream = cv.captureStream(30);
  if (audio) audio.dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
  const mime = pickMime(), chunks = [];
  const rec = new MediaRecorder(stream, mime ? {mimeType: mime, videoBitsPerSecond: 5e6} : {videoBitsPerSecond: 5e6});
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(r => rec.onstop = r);
  frame(x, v, 0, face, name);
  rec.start(250);
  try { await v.play(); } catch (e) { v.muted = true; await v.play(); }
  await new Promise(res => {
    const loop = () => { const p = frame(x, v, v.currentTime, face, name); setStage(p); if (v.ended) res(); else requestAnimationFrame(loop); };
    v.onended = () => res();
    requestAnimationFrame(loop);
  });
  frame(x, v, (v.duration || 12.7) - .01, face, name);
  await new Promise(r => setTimeout(r, 200));
  rec.stop(); await done;
  const type = (mime || 'video/webm').split(';')[0], blob = new Blob(chunks, {type}), url = URL.createObjectURL(blob);
  const ext = type.includes('mp4') ? 'mp4' : 'webm';
  const rv = $('#resultVideo'); rv.src = url; rv.hidden = false; cv.hidden = true; rv.play().catch(() => {});
  $('#screenLabel').textContent = 'Your video';
  $('#dlBtn').href = url; $('#dlBtn').download = `lucci-locs-headliner.${ext}`;
  st.file = new File([blob], `lucci-locs-headliner.${ext}`, {type});
  setStage(1); $('#p4title').textContent = 'Your video is ready'; $('#p4').classList.add('done'); $('#resultActions').hidden = false;
  st.busy = false; validate();
}
$('#genBtn').addEventListener('click', generate);
$('#shareBtn').addEventListener('click', async () => {
  try {
    if (st.file && navigator.canShare?.({files: [st.file]})) await navigator.share({files: [st.file], title: 'My Lucci Locs Headliner', text: 'Made with Lucci Locs AI Studio. luccilocs.com'});
    else toast('Sharing files isn\'t supported here. Download the video and post it.');
  } catch (e) { if (e.name !== 'AbortError') toast('Sharing didn\'t work. Download the video instead.'); }
});
$('#againBtn').addEventListener('click', () => {
  $('#resultVideo').pause(); $('#resultVideo').hidden = true; $('#tplVideo').hidden = false; $('#tplVideo').play().catch(() => {}); $('#screenLabel').textContent = 'Template preview';
  $('#p4').hidden = true; $('#p4').classList.remove('done'); $('#p1').scrollIntoView({behavior: 'smooth'});
});

/* ---------- template gallery ---------- */
const soon = (t, s, a, b, k) => {
  const bars = [0, 1, 2, 3, 4].map(i => `<rect x="0" y="${84 + i * 6}" width="90" height="${1 + i * .6}" fill="url(#s${k})"/>`).join('');
  return `<div class="tpl soon" aria-disabled="true"><svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="s${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="u${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#ff5d7a"/></linearGradient></defs><rect width="90" height="160" fill="url(#s${k})"/><circle cx="45" cy="86" r="26" fill="url(#u${k})"/>${bars}<rect y="112" width="90" height="48" fill="#120d14"/><path d="M0 112h90" stroke="#ff2f7d" stroke-width=".8"/></svg><span class="pill">Coming soon</span><div class="cap"><b>${t}</b><span>${s}</span></div></div>`;
};
$('#tplGrid').innerHTML = `<a class="tpl" href="#studio-headliner"><video src="assets/template-headliner.mp4" poster="assets/still_0.3.jpg" autoplay muted loop playsinline preload="metadata"></video><span class="pill">$19</span><div class="cap"><b>Headliner</b><span>You on the arena stage. 12 sec.</span></div></a>`
  + soon('Night Drive', 'Sunset cruise in Locs. 10 sec.', '#3a1450', '#ff7a2f', 1)
  + soon('Cover Shoot', 'Your face on a 90s magazine. 8 sec.', '#0b1a33', '#29d0df', 2)
  + soon('Back Print', 'Flannel reveal, slow turn. 8 sec.', '#120d14', '#c8642b', 3);

validate(); drawFit();
}
