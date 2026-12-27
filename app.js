// Paste your channel link between the quotes and a "Join our channel" button appears.
const CHANNEL_URL = 'https://whatsapp.com/channel/0029VbETX76HVvTjrecvpg3a'
{
const { products: P, currency } = window.NW, by = Object.fromEntries(P.map((p) => [p.id, p])), SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], money = (n) => currency + n
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const src = (id, c, back) => `img/${id}-${c}${back ? '-back' : ''}.webp`
const grad = (c) => (c.a === c.b ? c.a : `linear-gradient(100deg,${c.a} 50%,${c.b} 50%)`)
const sw = (p, on, k) => `<div class="sw" role="group" aria-label="${p.name} colour">${p.colors.map((c, i) => `<button type="button" data-${k}="${p.id},${i}" aria-pressed="${i === on}" aria-label="${c.name}" title="${c.name}"><i style="background:${grad(c)}"></i></button>`).join('')}</div>`
const sizes = (on, k) => `<div class="sizes" role="group" aria-label="Size">${SIZES.map((s) => `<button type="button" data-${k}="${s}" aria-pressed="${s === on}">${s}</button>`).join('')}</div>`
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
const again = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c) }

/* ---------- hero ---------- */
const S = [
  { bg: '#ffa011', sh: '#f58a00', fg: '#0c0c0d', a: 'look-1', b: 'look-2', n: 'Core Hoodie and Cargo Trouser', set: ['m', 'core-hoodie', 0, 'cargo-trouser', 0] },
  { bg: '#0c0c0d', sh: '#ffa011', fg: '#ffffff', a: 'look-3', b: 'look-4', n: 'Varsity Jacket and Straight Trouser', set: ['m', 'varsity-jacket', 0, 'straight-trouser', 0], lt: 1 },
  { bg: '#efe9dd', sh: '#ffa011', fg: '#0c0c0d', a: 'look-5', b: 'look-6', n: 'Core Hoodie and Daily Jogger', set: ['m', 'core-hoodie', 0, 'daily-jogger', 0] },
]
let L = 0
const letters = (t) => [...t].map((c) => `<i style="--i:${L++}">${c}</i>`).join('')
$('#slides').innerHTML = S.map((s, i) => { L = 0; return `<div class="slide" style="--bg:${s.bg};--sh:${s.sh};--fg:${s.fg}"><div class="big" aria-hidden="true"><span>${letters('Wear')}</span><span>${letters('your')}</span><span>${letters('style')}</span></div><img class="model m2" src="img/${s.b}.webp" alt="" width="860" height="1660"><img class="model m1" src="img/${s.a}.webp" alt="Mannequin wearing the ${s.n}" width="860" height="1660"><div class="cap"><button type="button" class="btn ${s.lt ? 'o' : ''}" data-look="${i}">Try this look</button><p>${s.n}<span>${money(by[s.set[1]].price + by[s.set[3]].price)}</span></p></div></div>` }).join('')
$('#pause').insertAdjacentHTML('beforebegin', S.map((_, i) => `<button type="button" class="d" data-slide="${i}" aria-label="Look ${i + 1}"></button>`).join(''))
const slides = $$('.slide'), dots = $$('.d'); let at = 0, prog = 0, paused = calm, heroSeen = true
slides[0].classList.add('on', 'first'); slides.forEach((s, i) => (s.inert = i > 0)); $('#pause').classList.toggle('stopped', paused)
function show(i) { if (i === at) { prog = 0; return } slides.forEach((s) => s.classList.remove('prev', 'first')); slides[at].classList.replace('on', 'prev'); slides[i].classList.add('on'); slides.forEach((s, j) => (s.inert = j !== i)); at = i; prog = 0; $('#dots').classList.toggle('lt', !!S[i].lt) }
$('#pause').onclick = (e) => { paused = !paused; e.currentTarget.classList.toggle('stopped', paused); e.currentTarget.setAttribute('aria-label', paused ? 'Play the slideshow' : 'Pause the slideshow') }
$('#hero').addEventListener('pointermove', (e) => { if (calm || e.pointerType !== 'mouse') return; const s = slides[at].style; s.setProperty('--mx', (e.clientX / innerWidth - .5) * 2); s.setProperty('--my', (e.clientY / innerHeight - .5) * 2) })

/* ---------- bands ---------- */
const mark = $('.brand .logo').outerHTML
$$('.band p').forEach((p, i) => (p.innerHTML = Array(8).fill(i ? ['Hoodies', 'Trousers', 'Shirts', 'Jackets', 'Dresses'].join(mark) + mark : ['Launching soon', 'Wear your style', 'Quality meets style'].join(mark) + mark).join('')))

/* ---------- shop ---------- */
const tint = ['#efe9dd', '#e4e0da', '#f3e2c6', '#e9e6e1'], pick = {}
let filter = 'All'
const types = ['All', ...new Set(P.map((p) => p.type))]
$('#filters').innerHTML = types.map((t) => `<button type="button" data-f="${t}" aria-pressed="${t === filter}">${t}</button>`).join('')
$('#grid').innerHTML = P.map((p, i) => { pick[p.id] = 0; return `<article class="card ${i === 0 || i === 6 ? 'wide' : ''}" data-id="${p.id}" style="--c:${tint[i % 4]};--n:${i % 4}"><button type="button" class="pic" data-q="${p.id}" data-word="${p.name}" aria-label="Look closer at the ${p.name}"><img class="ft" src="${src(p.id, 0)}" alt="${p.name}" loading="lazy" width="640" height="760">${p.back ? `<img class="bk" src="${src(p.id, 0, 1)}" alt="" loading="lazy" width="640" height="760">` : ''}</button><div class="info"><h3>${p.name}</h3><strong>${money(p.price)}</strong>${sw(p, 0, 'card')}</div></article>` }).join('')
function setFilter(t) {
  const go = () => { filter = t; $$('#filters button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === t)); $$('.card').forEach((c) => { c.hidden = t !== 'All' && by[c.dataset.id].type !== t; c.classList.add('in') }) }
  if (!document.startViewTransition || calm) return go()
  $$('.card').forEach((c) => (c.style.viewTransitionName = 'c-' + c.dataset.id)); document.startViewTransition(go).finished.finally(() => $$('.card').forEach((c) => (c.style.viewTransitionName = '')))
}
$('#grid').addEventListener('pointermove', (e) => { const c = e.target.closest('.pic'); if (!c || calm || e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(); c.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 2); c.style.setProperty('--ry', ((e.clientY - r.top) / r.height - .5) * 2) })

/* ---------- build a look ---------- */
const kinds = (k) => P.filter((p) => p.kind === k)
const O = { m: { mode: 'two', top: ['core-hoodie', 0], bottom: ['cargo-trouser', 0], size: 'M' }, f: { mode: 'two', top: ['split-hoodie', 1], bottom: ['daily-jogger', 1], dress: ['bloom-dress', 0], size: 'S' } }
let who = 'm'
const slots = (s) => (O[s].mode === 'dress' ? ['dress'] : ['bottom', 'top'])
$('#stage').innerHTML = ['m', 'f'].map((s) => `<div class="dummy ${s} ${s === who ? 'act' : ''}" data-who="${s}"><img src="img/fit-${s}.webp" alt="${s === 'm' ? 'Male' : 'Female'} mannequin" loading="lazy"></div>`).join('')
const seq = {}
async function dress(s, drop) {
  const d = $(`.dummy.${s}`), my = (seq[s] = (seq[s] || 0) + 1), want = slots(s).map((k) => [k, `img/fit-${s}-${O[s][k].join('-')}.webp`])
  const add = []
  for (const [k, u] of want) { const cur = $(`img[data-k=${k}]:not(.lift)`, d); if (cur?.getAttribute('src') === u) continue; const im = new Image(); im.src = u; im.alt = ''; im.dataset.k = k; im.style.zIndex = k === 'bottom' ? 1 : 2; add.push([im, cur]) }
  await Promise.all(add.map(([im]) => im.decode().catch(() => {}))); if (my !== seq[s]) return
  const off = (el) => { if (!el) return; if (!drop || calm) return el.remove(); el.classList.add('lift'); setTimeout(() => el.remove(), 330) }
  $$('img[data-k]:not(.lift)', d).forEach((el) => { if (!want.some(([k]) => k === el.dataset.k)) off(el) })
  add.forEach(([im, cur]) => { off(cur); if (drop) im.classList.add('drop'); d.append(im) }); if (add.length && drop) again(d, 'wob')
}
const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M16 3L7 12l9 9' : 'M8 3l9 9-9 9'}"/></svg>`
function ctl() {
  const f = document.activeElement?.closest?.('#ctl') && Object.entries(document.activeElement.dataset)[0], o = O[who], sum = slots(who).reduce((a, k) => a + by[o[k][0]].price, 0), nm = { top: 'top', bottom: 'trousers', dress: 'dress' }
  $('#ctl').innerHTML = `<div class="seg" role="group" aria-label="Who"><button type="button" data-w="m" aria-pressed="${who === 'm'}">Him</button><button type="button" data-w="f" aria-pressed="${who === 'f'}">Her</button></div>
  ${who === 'f' ? `<div class="seg sm" role="group" aria-label="Outfit"><button type="button" data-mode="two" aria-pressed="${o.mode === 'two'}">Top and trousers</button><button type="button" data-mode="dress" aria-pressed="${o.mode === 'dress'}">Dress</button></div>` : ''}
  ${[...slots(who)].reverse().map((k) => { const p = by[o[k][0]]; return `<div class="rail"><button type="button" data-step="${k},-1" aria-label="Previous ${nm[k]}">${arrow(-1)}</button><div><h3>${p.name}</h3><p>${p.colors[o[k][1]].name}, ${money(p.price)}</p>${sw(p, o[k][1], 'fit')}</div><button type="button" data-step="${k},1" aria-label="Next ${nm[k]}">${arrow(1)}</button></div>` }).join('')}
  <div class="sum">${sizes(o.size, 'fs')}</div><div class="acts"><button type="button" class="btn o" data-addlook>Add look, ${money(sum)}</button><button type="button" class="btn wh" data-mix>Surprise me</button></div>`
  $$('.dummy').forEach((d) => d.classList.toggle('act', d.dataset.who === who)); if (f) $$('#ctl button').find((b) => b.dataset[f[0]] === f[1])?.focus({ preventScroll: true })
}
const wear = (s, k, v) => { if (k === 'dress') O.f.mode = 'dress'; else O[s].mode = 'two'; O[s][k] = v; who = s; dress(s, true); ctl() }
let mixing = 0
async function mix() { if (mixing) return; mixing = 1; const r = (k) => { const L = kinds(k), p = L[Math.random() * L.length | 0]; return [p.id, Math.random() * p.colors.length | 0] }, s = who; for (let i = 0; i < (calm ? 1 : 4); i++) { if (s === 'f') O.f.mode = Math.random() < .3 ? 'dress' : 'two'; for (const k of slots(s)) O[s][k] = r(k); if (who === s) ctl(); await dress(s, true); await new Promise((q) => setTimeout(q, 190 + i * 90)) } mixing = 0 }
dress('m'); dress('f'); ctl()

/* ---------- quick view and bag ---------- */
let bag = [], Q = null
try { bag = JSON.parse(localStorage.getItem('nextwear-2d-bag') || '[]').filter((b) => by[b.id]?.colors[b.c]) } catch {}
const save = () => { try { localStorage.setItem('nextwear-2d-bag', JSON.stringify(bag)) } catch {} count() }
const count = () => { const n = bag.reduce((a, b) => a + b.n, 0); $('#bagn').textContent = n; $('#bagb').setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`) }
const put = (id, c, s) => { const h = bag.find((b) => b.id === id && b.c === c && b.s === s); h ? h.n++ : bag.push({ id, c, s, n: 1 }); save() }
let tt; const toast = (t) => { const e = $('#toast'); ($('dialog[open]') || document.body).append(e); e.textContent = t; void e.offsetWidth; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2200) }
function fly(from, u) {
  $('#top').classList.remove('up'); if (calm || !from) return
  const a = from.getBoundingClientRect(), b = $('#bagn').getBoundingClientRect(), i = new Image(); i.src = u; i.className = 'fly'; const w = Math.min(a.width, 260), h = w * 1.18
  Object.assign(i.style, { width: w + 'px', height: h + 'px', left: a.left + a.width / 2 - w / 2 + 'px', top: a.top + a.height / 2 - h / 2 + 'px' }); ($('dialog[open]') || document.body).append(i)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
  i.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px,${dy * .35 - 90}px) rotate(-14deg) scale(.7)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) rotate(24deg) scale(.06)` }], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.finally(() => { i.remove(); again($('#bagn'), 'bump') })
}
function quick(id, c) {
  const p = by[id]; Q = { id, c, s: 'M', back: false }
  $('#quick').innerHTML = `<button type="button" class="x" data-x aria-label="Close">${X}</button><div class="qv"><div class="qp"><img src="${src(id, c)}" alt="${p.name}" width="640" height="760">${p.back ? '<button type="button" class="btn" data-turn>See the back</button>' : ''}</div><div class="qi"><h2>${p.name}</h2><p class="pr">${money(p.price)} <small>sample price</small></p><p>${p.note} ${p.fabric}.</p><h3>Colour: <span id="cn">${p.colors[c].name}</span></h3>${sw(p, c, 'qc')}<h3>Size</h3>${sizes('M', 'qs')}<div class="acts"><button type="button" class="btn o" style="--fill:#0c0c0d;--on:#fff;flex-basis:100%" data-add>Add to bag</button>${p.kind === 'dress' ? '' : '<button type="button" class="btn" data-try="m">Try on him</button>'}<button type="button" class="btn" data-try="f">Try on her</button></div></div></div>`
  $('#quick').showModal(); again($('.qp img'), 'pop')
}
const qimg = () => { const i = $('.qp img'); i.src = src(Q.id, Q.c, Q.back); again(i, 'pop') }
function drawBag() {
  const t = bag.reduce((a, b) => a + b.n * by[b.id].price, 0)
  $('#bag').innerHTML = `<button type="button" class="x" data-x aria-label="Close">${X}</button><h2>Your bag</h2>` + (bag.length ? bag.map((b, i) => { const p = by[b.id]; return `<div class="ln"><img src="${src(b.id, b.c)}" alt="" width="78" height="92"><div><b>${p.name}</b><span>${p.colors[b.c].name}, size ${b.s}</span><div class="qty"><button type="button" data-n="${i},-1" aria-label="One fewer ${p.name}">−</button>${b.n}<button type="button" data-n="${i},1" aria-label="One more ${p.name}">+</button></div></div><b>${money(p.price * b.n)}</b></div>` }).join('') + `<div class="tot"><span>Total</span><span>${money(t)}</span></div><button type="button" class="btn o" style="--fill:#0c0c0d;--on:#fff" data-copy>Copy my list</button><p class="fine">Prices are samples. Checkout opens when the store launches, and your bag stays saved on this device.</p>` : '<p style="margin-bottom:20px">Nothing here yet. Pick a piece from the drop, or build a full look.</p><button type="button" class="btn o" style="--fill:#0c0c0d;--on:#fff" data-x>Keep looking</button>')
}
count(); $('#bagb').onclick = () => { drawBag(); $('#bag').showModal() }
const toFit = () => $('#fit').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
if (CHANNEL_URL) { const a = document.createElement('a'); a.className = 'btn o'; a.href = CHANNEL_URL; a.textContent = 'Join our channel'; $('#chan').append(a) }

document.addEventListener('click', (e) => {
  if (e.target.matches('dialog')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); return }
  const m = e.target.closest('.dummy'); if (m) { who = m.dataset.who; ctl(); return }
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, pr = (v) => { const [a, c] = v.split(','); return [a, +c] }, press = () => $$('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x === b))
  if (d.slide) show(+d.slide)
  else if (d.look) { const [s, t, tc, l, lc] = S[+d.look].set; toFit(); setTimeout(() => { O[s].bottom = [l, lc]; wear(s, 'top', [t, tc]) }, calm ? 0 : 650) }
  else if (d.f) setFilter(d.f)
  else if (d.card) { const [id, c] = pr(d.card), k = b.closest('.card'); pick[id] = c; press(); const f = $('.ft', k), n = new Image(); n.src = src(id, c); n.decode().catch(() => {}).then(() => { if (pick[id] !== c) return; f.src = n.src; const bk = $('.bk', k); if (bk) bk.src = src(id, c, 1); again(f, 'pop') }) }
  else if (d.q) quick(d.q, pick[d.q])
  else if (d.qc) { Q.c = pr(d.qc)[1]; press(); $('#cn').textContent = by[Q.id].colors[Q.c].name; qimg() }
  else if (d.qs) { Q.s = d.qs; press() }
  else if (d.turn !== undefined) { Q.back = !Q.back; b.textContent = Q.back ? 'See the front' : 'See the back'; qimg() }
  else if (d.add !== undefined) { put(Q.id, Q.c, Q.s); fly($('.qp img'), src(Q.id, Q.c)); toast(by[Q.id].name + ' is in your bag') }
  else if (d.try) { const q = Q; $('#quick').close(); toFit(); O[d.try].size = q.s; setTimeout(() => wear(d.try, by[q.id].kind, [q.id, q.c]), calm ? 0 : 650) }
  else if (d.w) { who = d.w; ctl() }
  else if (d.mode) { O.f.mode = d.mode; dress('f', true); ctl() }
  else if (d.step) { const [k, n] = pr(d.step), A = kinds(k), i = A.findIndex((p) => p.id === O[who][k][0]); wear(who, k, [A[(i + n + A.length) % A.length].id, 0]) }
  else if (d.fit) { const [id, c] = pr(d.fit); wear(who, by[id].kind, [id, c]) }
  else if (d.fs) { O[who].size = d.fs; ctl() }
  else if (d.addlook !== undefined) { slots(who).forEach((k, i) => { put(...O[who][k], O[who].size); setTimeout(() => fly($(`.dummy.${who}`), src(...O[who][k])), i * 160) }); toast('The look is in your bag') }
  else if (d.mix !== undefined) mix()
  else if (d.x !== undefined) b.closest('dialog').close()
  else if (d.n) { const [i, n] = pr(d.n); bag[i].n += n; if (bag[i].n < 1) bag.splice(i, 1); save(); drawBag(); ($(`[data-n="${d.n}"]`) || $('#bag .x')).focus() }
  else if (d.copy !== undefined) navigator.clipboard?.writeText('NEXTWEAR list\n' + bag.map((l) => `${l.n} x ${by[l.id].name}, ${by[l.id].colors[l.c].name}, ${l.s}: ${money(by[l.id].price * l.n)}`).join('\n')).then(() => toast('List copied'), () => toast('Could not copy here'))
})

/* ---------- scroll motion ---------- */
$$('.split').forEach((h) => { const t = h.textContent; let i = 0; h.setAttribute('aria-label', t); h.innerHTML = t.split(' ').map((w) => `<span aria-hidden="true" style="white-space:nowrap">${[...w].map((c) => `<span class="c" style="--i:${i++}">${c}</span>`).join('')}</span>`).join(' ') })
const seen = new IntersectionObserver((E) => E.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { threshold: .12 })
$$('.split,.card,.draw').forEach((e) => seen.observe(e))
new IntersectionObserver(([e]) => (heroSeen = e.isIntersecting)).observe($('#hero'))
const bands = $$('.band p').map((p, i) => ({ p, x: 0, d: i ? 1 : -1, w: 0 })), pin = $('#pin'), hold = $('.hold').style, arts = $$('#about article'), disc = $('.disc'), fitS = $('#fit')
const measure = () => bands.forEach((b) => (b.w = b.p.scrollWidth / 8)); measure(); addEventListener('resize', measure); document.fonts?.ready.then(measure)
let ly = scrollY, v = 0, last = 0
function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(50, now - last) / 1000; last = now
  const y = scrollY, dy = y - ly; ly = y; v += (dy - v) * .12
  if (heroSeen && !paused && !document.hidden && !$('dialog[open]')) { prog += dt / 6.5; if (prog >= 1) show((at + 1) % S.length) }
  dots.forEach((d, i) => d.style.setProperty('--p', i === at ? (paused ? 100 : prog * 100) + '%' : '0%'))
  if (Math.abs(dy) > 3 && !$('dialog[open]')) $('#top').classList.toggle('up', dy > 0 && y > innerHeight * .8)
  if (calm) return
  for (const b of bands) { b.x += b.d * dt * (90 + Math.abs(v) * 26); if (b.w) b.x = ((b.x % b.w) - b.w) % b.w; b.p.style.transform = `translateX(${b.x}px) skewX(${clamp(-v * .35, -16, 16)}deg)` }
  const h = innerHeight, r = pin.getBoundingClientRect()
  if (r.top < h && r.bottom > 0) { const t = clamp((h * .45 - r.top) / (r.height - h * .9)), a = clamp(t / .48), e = 1 - (1 - a) ** 3; hold.setProperty('--a', e); hold.setProperty('--b', clamp((t - .4) / .2)); hold.setProperty('--z', t) }
  for (const a of arts) { const q = a.getBoundingClientRect(); if (q.top < h && q.bottom > 0) a.style.setProperty('--t', 1 - clamp(q.top / h)) }
  const q = fitS.getBoundingClientRect(); if (q.top < h && q.bottom > 0) disc.style.setProperty('--ds', .35 + .65 * clamp((h - q.top) / (h * .85)))
}
requestAnimationFrame(tick)
}
