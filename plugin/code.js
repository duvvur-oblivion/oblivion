// ==PICTOS-BEGIN== (copied from pictos.js; edit pictos.js, then re-copy)
// ─────────────────────────────────────────────────────────────
// Oblivion component pictograms: one simple illustration per component,
// drawn as SVG (336 × 189) in the Oblivion palette.
// ─────────────────────────────────────────────────────────────
var PICTO = (function () {
  var W = 336, H = 189, CX = 168, CY = 94
  var G = '#5BE36B', GT = '#1B3A20', TX = '#EDEDED', N1 = '#1F1F1F', N2 = '#333333', N3 = '#5C5C5C', CARD = '#161616', BG = '#0B0B0B', RED = '#FF6B5B'

  function a(o) { var s = ''; for (var k in o) if (o[k] !== undefined && o[k] !== null) s += ' ' + k + '="' + o[k] + '"'; return s }
  function r(x, y, w, h, o) { o = o || {}; return '<rect' + a({ x: x, y: y, width: w, height: h, rx: o.rx === undefined ? 4 : o.rx, fill: o.f || 'none', stroke: o.s, 'stroke-width': o.s ? (o.sw || 1.5) : null, 'stroke-dasharray': o.d }) + '/>' }
  function c(x, y, rad, o) { o = o || {}; return '<circle' + a({ cx: x, cy: y, r: rad, fill: o.f || 'none', stroke: o.s, 'stroke-width': o.s ? (o.sw || 1.5) : null }) + '/>' }
  function p(d, o) { o = o || {}; return '<path' + a({ d: d, fill: o.f || 'none', stroke: o.s, 'stroke-width': o.s ? (o.sw || 1.8) : null, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) + '/>' }
  function bar(x, y, w, col, h) { return r(x, y, w, h || 5, { f: col || N3, rx: (h || 5) / 2 }) }
  function card(x, y, w, h, o) { o = o || {}; return r(x, y, w, h, { f: o.f || CARD, s: o.s || N2, rx: o.rx === undefined ? 8 : o.rx, sw: 1.2 }) }
  function btn(x, y, w, on, h) { h = h || 24; return r(x, y, w, h, { f: on ? G : N1, s: on ? null : N2, rx: 6 }) + bar(x + w * 0.25, y + h / 2 - 2.5, w * 0.5, on ? '#0B3B12' : N3) }
  function input(x, y, w, o) { o = o || {}; var h = o.h || 26; return r(x, y, w, h, { f: N1, s: o.focus ? G : N2, rx: 6 }) + bar(x + 10, y + h / 2 - 2.5, o.tw || w * 0.4, o.focus ? TX : N3) }
  function chev(x, y, dir, col) { var d = dir === 'down' ? 'M' + (x - 4) + ' ' + (y - 2) + ' L' + x + ' ' + (y + 2) + ' L' + (x + 4) + ' ' + (y - 2) : dir === 'up' ? 'M' + (x - 4) + ' ' + (y + 2) + ' L' + x + ' ' + (y - 2) + ' L' + (x + 4) + ' ' + (y + 2) : dir === 'left' ? 'M' + (x + 2) + ' ' + (y - 4) + ' L' + (x - 2) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 4) : 'M' + (x - 2) + ' ' + (y - 4) + ' L' + (x + 2) + ' ' + y + ' L' + (x - 2) + ' ' + (y + 4); return p(d, { s: col || N3, sw: 1.6 }) }
  function check(x, y, s, on) { return r(x, y, s, s, { f: on ? G : N1, s: on ? null : N2, rx: 4 }) + (on ? p('M' + (x + s * 0.25) + ' ' + (y + s * 0.52) + ' L' + (x + s * 0.43) + ' ' + (y + s * 0.7) + ' L' + (x + s * 0.76) + ' ' + (y + s * 0.32), { s: '#0B3B12', sw: 2 }) : '') }
  function radio(x, y, rr, on) { return c(x, y, rr, { f: N1, s: on ? G : N2, sw: 1.6 }) + (on ? c(x, y, rr * 0.45, { f: G }) : '') }
  function toggle(x, y, on, w) { w = w || 34; var h = w * 0.56; return r(x, y, w, h, { f: on ? G : N2, rx: h / 2 }) + c(on ? x + w - h / 2 : x + h / 2, y + h / 2, h / 2 - 3, { f: on ? '#0B0B0B' : TX }) }
  function avatar(x, y, rad, col) { return c(x, y, rad, { f: col || N2 }) + c(x, y - rad * 0.22, rad * 0.32, { f: N3 }) + p('M' + (x - rad * 0.55) + ' ' + (y + rad * 0.62) + ' Q' + x + ' ' + (y + rad * 0.05) + ' ' + (x + rad * 0.55) + ' ' + (y + rad * 0.62), { f: N3 }) }
  function image(x, y, w, h, col) { return r(x, y, w, h, { f: N1, s: N2, rx: 6 }) + c(x + w * 0.3, y + h * 0.35, Math.min(w, h) * 0.08, { f: col || G }) + p('M' + (x + w * 0.12) + ' ' + (y + h * 0.82) + ' L' + (x + w * 0.42) + ' ' + (y + h * 0.5) + ' L' + (x + w * 0.6) + ' ' + (y + h * 0.68) + ' L' + (x + w * 0.72) + ' ' + (y + h * 0.56) + ' L' + (x + w * 0.88) + ' ' + (y + h * 0.82) + ' Z', { f: N3 }) }
  function search(x, y, s, col) { return c(x, y, s, { s: col || N3, sw: 1.8 }) + p('M' + (x + s * 0.7) + ' ' + (y + s * 0.7) + ' L' + (x + s * 1.5) + ' ' + (y + s * 1.5), { s: col || N3 }) }
  function lines(x, y, w, n, gap, col) { var s = ''; for (var i = 0; i < n; i++) s += bar(x, y + i * (gap || 11), i === n - 1 ? w * 0.6 : w, col); return s }
  function dots(x, y, n, gap, on) { var s = ''; for (var i = 0; i < n; i++) s += c(x + i * gap, y, 3.5, { f: i === on ? G : N2 }); return s }
  function kbd(x, y, w) { return r(x, y, w, 22, { f: N1, s: N2, rx: 5 }) + r(x, y + 18, w, 4, { f: N2, rx: 2 }) + bar(x + w * 0.3, y + 8, w * 0.4, TX) }
  function bubble(x, y, w, h, mine) { return r(x, y, w, h, { f: mine ? G : CARD, s: mine ? null : N2, rx: 10 }) + bar(x + 10, y + h / 2 - 2.5, w * 0.6, mine ? '#0B3B12' : N3) }
  function sidebar(x, y, w, h, active) { var s = r(x, y, w, h, { f: CARD, s: N2, rx: 6 }); for (var i = 0; i < 5; i++) s += r(x + 8, y + 12 + i * 18, w - 16, 12, { f: i === active ? GT : 'none', rx: 4 }) + bar(x + 13, y + 15.5 + i * 18, (w - 30) * (0.5 + (i % 3) * 0.15), i === active ? G : N3); return s }
  function browser(x, y, w, h) { return r(x, y, w, h, { f: CARD, s: N2, rx: 8 }) + r(x, y, w, 16, { f: N1, rx: 8 }) + c(x + 9, y + 8, 2.5, { f: RED }) + c(x + 17, y + 8, 2.5, { f: N3 }) + c(x + 25, y + 8, 2.5, { f: G }) }
  function plus(x, y, s, col) { return p('M' + (x - s) + ' ' + y + ' L' + (x + s) + ' ' + y + ' M' + x + ' ' + (y - s) + ' L' + x + ' ' + (y + s), { s: col || TX, sw: 2 }) }
  function xmark(x, y, s, col) { return p('M' + (x - s) + ' ' + (y - s) + ' L' + (x + s) + ' ' + (y + s) + ' M' + (x + s) + ' ' + (y - s) + ' L' + (x - s) + ' ' + (y + s), { s: col || N3, sw: 1.8 }) }
  function sun(x, y, s) { var d = ''; for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4; d += 'M' + (x + Math.cos(an) * s * 1.5) + ' ' + (y + Math.sin(an) * s * 1.5) + ' L' + (x + Math.cos(an) * s * 2) + ' ' + (y + Math.sin(an) * s * 2) + ' ' } return c(x, y, s, { f: G }) + p(d, { s: G, sw: 1.8 }) }
  function moon(x, y, s) { return p('M' + (x + s * 0.4) + ' ' + (y - s) + ' A' + s + ' ' + s + ' 0 1 0 ' + (x + s) + ' ' + (y + s * 0.5) + ' A' + (s * 0.8) + ' ' + (s * 0.8) + ' 0 0 1 ' + (x + s * 0.4) + ' ' + (y - s) + ' Z', { f: TX }) }
  function star(x, y, s, on) { var d = ''; for (var i = 0; i < 10; i++) { var an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? s * 0.45 : s; d += (i ? 'L' : 'M') + (x + Math.cos(an) * rr) + ' ' + (y + Math.sin(an) * rr) + ' ' } return p(d + 'Z', { f: on ? G : N2 }) }

  var R = {}
  // ── Basic ──
  R.button = function () { return btn(118, 58, 100, true, 28) + btn(118, 94, 100, false, 28) + r(118, 130, 100, 28, { s: N2, rx: 6, d: '4 3' }) }
  R.buttongroup = function () { return r(96, 80, 144, 30, { f: N1, s: N2, rx: 7 }) + r(144, 80, 48, 30, { f: G, rx: 0 }) + p('M144 80 L144 110 M192 80 L192 110', { s: N2, sw: 1.2 }) + bar(108, 92.5, 24) + bar(156, 92.5, 24, '#0B3B12') + bar(204, 92.5, 24) }
  R.badge = function () { return r(96, 82, 52, 24, { f: G, rx: 12 }) + bar(108, 91.5, 28, '#0B3B12') + r(158, 82, 40, 24, { f: GT, s: G, rx: 12, sw: 1 }) + bar(168, 91.5, 20, G) + r(208, 82, 36, 24, { f: N1, s: N2, rx: 12 }) + bar(218, 91.5, 16) }
  R.chip = function () { return avatar(160, 94, 26) + c(180, 74, 8, { f: G }) + c(180, 74, 8, { s: BG, sw: 3 }) }
  R.avatar = function () { return avatar(116, 94, 24) + avatar(168, 94, 30, GT) + c(168, 94, 30, { s: G, sw: 2 }) + avatar(222, 94, 24) }
  R.avatargroup = function () { return avatar(132, 94, 24) + c(132, 94, 24, { s: BG, sw: 4 }) + avatar(158, 94, 24, GT) + c(158, 94, 24, { s: BG, sw: 4 }) + avatar(184, 94, 24) + c(184, 94, 24, { s: BG, sw: 4 }) + c(210, 94, 24, { f: N1, s: BG, sw: 4 }) + bar(200, 91.5, 20, G) }
  R.kbd = function () { return kbd(118, 82, 30) + plus(162, 93, 5, N3) + kbd(176, 82, 42) }
  R.link = function () { return p('M150 100 L140 110 A12 12 0 0 1 123 93 L133 83 M186 88 L196 78 A12 12 0 0 0 179 61 L169 71 M152 102 L184 70', { s: G, sw: 3 }) + bar(206, 82, 60, G, 4) + bar(206, 94, 40, N3, 4) }
  R.separator = function () { return lines(98, 54, 140, 2) + bar(98, 92, 140, N2, 2) + c(168, 93, 5, { f: G }) + lines(98, 112, 140, 3) }
  R.skeleton = function () { return c(110, 70, 16, { f: N1 }) + bar(134, 62, 100, N1, 8) + bar(134, 76, 70, N1, 8) + r(94, 100, 148, 56, { f: N1, rx: 8 }) + bar(94, 162, 90, N1, 8) }
  R.icon = function () { return p('M108 104 L128 86 L148 104 M114 99 L114 116 L142 116 L142 99', { s: G, sw: 2.5 }) + p('M160 104 L180 86 L200 104 M166 99 L166 116 L194 116 L194 99', { s: TX, sw: 2.5 }) + p('M212 104 L232 86 L252 104 M218 99 L218 116 L246 116 L246 99', { s: N3, sw: 2.5 }) }
  R.user = function () { return avatar(118, 94, 24, GT) + c(118, 94, 24, { s: G, sw: 2 }) + bar(152, 84, 80, TX, 7) + bar(152, 99, 56) }
  R.banner = function () { return r(48, 70, 240, 36, { f: G, rx: 8 }) + bar(80, 85.5, 120, '#0B3B12') + xmark(270, 88, 5, '#0B3B12') + r(48, 118, 240, 40, { f: CARD, s: N2, rx: 8 }) + lines(64, 128, 160, 2) }
  // ── Feedback ──
  R.alert = function () { return r(64, 66, 208, 58, { f: GT, s: G, rx: 10, sw: 1.2 }) + c(88, 95, 10, { f: G }) + bar(87, 89, 2, '#0B3B12', 8) + bar(108, 82, 110, TX) + bar(108, 96, 140) + bar(108, 106, 90) + xmark(256, 82, 4) }
  R.toast = function () { return card(70, 54, 196, 46) + c(92, 77, 9, { f: G }) + bar(110, 70, 90, TX) + bar(110, 82, 120) + card(82, 108, 172, 40, { f: N1 }) + bar(100, 125, 110) }
  R.tooltip = function () { return btn(138, 120, 60, false, 26) + r(118, 66, 100, 34, { f: G, rx: 8 }) + p('M162 100 L168 108 L174 100 Z', { f: G }) + bar(134, 80.5, 68, '#0B3B12') }
  R.popover = function () { return btn(80, 110, 56, false, 26) + card(146, 54, 120, 84) + p('M146 118 L138 123 L146 128 Z', { f: CARD }) + bar(160, 68, 70, TX) + lines(160, 84, 90, 3) + btn(160, 112, 50, true, 18) }
  R.modal = function () { return r(40, 30, 256, 130, { f: '#080808', rx: 10 }) + card(86, 46, 164, 98) + bar(100, 60, 80, TX, 6) + xmark(234, 62, 4) + lines(100, 78, 136, 3) + btn(150, 116, 40, false, 20) + btn(196, 116, 44, true, 20) }
  R.slideover = function () { return r(40, 30, 256, 130, { f: '#080808', rx: 10 }) + r(196, 30, 100, 130, { f: CARD, s: N2, rx: 10 }) + bar(210, 46, 50, TX, 6) + lines(210, 64, 70, 5) + btn(210, 132, 70, true, 18) + lines(56, 52, 110, 3, 11, N1) }
  R.drawer = function () { return r(40, 30, 256, 130, { f: '#080808', rx: 10 }) + r(60, 92, 216, 68, { f: CARD, s: N2, rx: 12 }) + bar(148, 100, 40, N3, 4) + bar(80, 116, 120, TX) + lines(80, 130, 170, 2) }
  R.progress = function () { return r(68, 70, 200, 10, { f: N1, rx: 5 }) + r(68, 70, 128, 10, { f: G, rx: 5 }) + r(68, 104, 200, 10, { f: N1, rx: 5 }) + r(68, 104, 60, 10, { f: G, rx: 5 }) + bar(206, 124, 62, N3, 4) }
  R.error = function () { return p('M128 112 L128 64 L104 96 L136 96 M188 112 L188 64 L164 96 L196 96', { s: G, sw: 4 }) + c(158, 88, 12, { s: TX, sw: 4 }) + bar(118, 126, 100, N3) + btn(140, 140, 56, true, 20) }
  // ── Forms ──
  R.input = function () { return input(78, 64, 180, { focus: true, tw: 60 }) + input(78, 102, 180) + search(96, 115, 4) }
  R.textarea = function () { return r(78, 50, 180, 90, { f: N1, s: G, rx: 8 }) + lines(92, 64, 150, 4) + p('M248 132 L252 128 M244 132 L252 124', { s: N3, sw: 1.2 }) }
  R.inputnumber = function () { return r(98, 80, 140, 30, { f: N1, s: N2, rx: 7 }) + r(98, 80, 30, 30, { f: CARD, s: N2, rx: 7 }) + r(208, 80, 30, 30, { f: G, rx: 7 }) + bar(108, 92.5, 10, TX, 5) + plus(223, 95, 6, '#0B3B12') + bar(152, 92.5, 32, TX) }
  R.inputtags = function () { return r(68, 78, 200, 34, { f: N1, s: N2, rx: 7 }) + r(76, 85, 50, 20, { f: GT, rx: 5 }) + bar(83, 92.5, 26, G) + xmark(118, 95, 2.5, G) + r(132, 85, 54, 20, { f: GT, rx: 5 }) + bar(139, 92.5, 30, G) + xmark(178, 95, 2.5, G) + bar(194, 92.5, 2, TX, 10) }
  R.inputmenu = function () { return input(88, 50, 160, { focus: true, tw: 50 }) + chev(236, 63, 'down') + card(88, 82, 160, 72) + r(94, 88, 148, 18, { f: GT, rx: 4 }) + bar(102, 94.5, 70, G) + bar(102, 116, 90) + bar(102, 136, 60) }
  R.pininput = function () { var s = ''; for (var i = 0; i < 5; i++) s += r(83 + i * 36, 76, 28, 36, { f: N1, s: i === 2 ? G : N2, rx: 7 }) + (i < 2 ? c(97 + i * 36, 94, 4, { f: TX }) : '') ; return s + bar(166, 86, 2, G, 16) }
  R.select = function () { return input(88, 48, 160, { tw: 60 }) + chev(234, 61, 'down') + card(88, 80, 160, 74) + r(94, 86, 148, 20, { f: GT, rx: 4 }) + bar(102, 93.5, 60, G) + p('M226 92 L230 96 L237 89', { s: G, sw: 1.8 }) + bar(102, 116, 80) + bar(102, 136, 50) }
  R.selectmenu = function () { return input(88, 40, 160, { tw: 60 }) + chev(234, 53, 'down') + card(88, 72, 160, 90) + r(96, 80, 144, 18, { f: N1, s: N2, rx: 4 }) + search(106, 89, 3.5) + r(94, 104, 148, 18, { f: GT, rx: 4 }) + bar(102, 110.5, 60, G) + bar(102, 130, 80) + bar(102, 148, 50) }
  R.checkbox = function () { return check(104, 58, 20, true) + bar(134, 65.5, 90, TX) + check(104, 86, 20, false) + bar(134, 93.5, 70) + check(104, 114, 20, true) + bar(134, 121.5, 100, TX) }
  R.radiogroup = function () { return radio(114, 64, 10, true) + bar(134, 61.5, 90, TX) + radio(114, 94, 10, false) + bar(134, 91.5, 70) + radio(114, 124, 10, false) + bar(134, 121.5, 100) }
  R.switch = function () { return toggle(110, 60, true, 44) + bar(166, 69.5, 70, TX) + toggle(110, 104, false, 44) + bar(166, 113.5, 50) }
  R.slider = function () { return r(68, 92, 200, 6, { f: N1, rx: 3 }) + r(68, 92, 120, 6, { f: G, rx: 3 }) + c(188, 95, 11, { f: TX }) + c(188, 95, 11, { s: G, sw: 3 }) + r(170, 58, 36, 22, { f: G, rx: 6 }) + bar(178, 66.5, 20, '#0B3B12') }
  R.colorpicker = function () { return r(88, 46, 120, 90, { f: G, rx: 8 }) + '<defs><linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="b" y1="0" y2="1" x1="0" x2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs>' + r(88, 46, 120, 90, { f: 'url(#w)', rx: 8 }) + r(88, 46, 120, 90, { f: 'url(#b)', rx: 8 }) + c(176, 70, 7, { s: TX, sw: 2.5 }) + r(220, 46, 14, 90, { f: N2, rx: 7 }) + r(220, 76, 14, 14, { f: TX, rx: 7 }) + r(88, 146, 146, 14, { f: N1, rx: 4 }) }
  R.fileupload = function () { return r(78, 44, 180, 100, { f: N1, s: N3, rx: 12, d: '6 5' }) + c(168, 80, 18, { f: GT }) + p('M168 89 L168 71 M160 78 L168 70 L176 78', { s: G, sw: 2.4 }) + bar(128, 110, 80, TX) + bar(140, 122, 56) }
  R.form = function () { return bar(98, 40, 50, TX) + input(98, 50, 140, { h: 22 }) + bar(98, 82, 60, TX) + input(98, 92, 140, { h: 22 }) + btn(98, 128, 140, true, 24) }
  R.formfield = function () { return bar(88, 56, 60, TX) + bar(232, 56, 16, RED) + input(88, 70, 160, { focus: true, tw: 70 }) + bar(88, 106, 120) }
  R.authform = function () { return card(100, 22, 136, 148) + c(168, 42, 9, { f: G }) + bar(140, 58, 56, TX, 6) + input(114, 74, 108, { h: 20 }) + input(114, 100, 108, { h: 20 }) + btn(114, 130, 108, true, 22) + bar(140, 158, 56, N3, 4) }
  R.colormodeswitch = function () { return toggle(122, 76, true, 64) + moon(166, 94, 9) + sun(140, 94, 5) }
  R.colormodebutton = function () { return r(138, 64, 60, 60, { f: N1, s: N2, rx: 12 }) + moon(168, 94, 14) }
  R.colormodeselect = function () { return input(88, 52, 160, { tw: 50 }) + chev(234, 65, 'down') + card(88, 86, 160, 64) + sun(106, 102, 3.5) + bar(122, 99.5, 50, TX) + moon(106, 132, 6) + bar(122, 129.5, 40) }
  R.colormodeavatar = function () { return c(128, 94, 34, { f: '#EDEDED' }) + avatar(128, 94, 34, '#D4D4D4') + c(208, 94, 34, { f: N1 }) + avatar(208, 94, 34, N1) + c(208, 94, 34, { s: G, sw: 2 }) }
  R.colormodeimage = function () { return image(70, 50, 92, 90, '#F5B544') + r(174, 50, 92, 90, { f: '#050505', s: G, rx: 6 }) + c(200, 78, 7, { f: TX }) + p('M184 128 L212 98 L230 116 L240 106 L256 128 Z', { f: N2 }) }
  R.localeselect = function () { return input(88, 52, 160, { tw: 50 }) + chev(234, 65, 'down') + c(108, 65, 7, { s: G, sw: 1.6 }) + p('M101 65 L115 65 M108 58 Q103 65 108 72 Q113 65 108 58', { s: G, sw: 1.2 }) + card(88, 86, 160, 64) + bar(100, 99.5, 70, TX) + bar(100, 129.5, 90) }
  // ── Navigation ──
  R.breadcrumb = function () { return p('M80 98 L88 90 L96 98 M83 95 L83 104 L93 104 L93 95', { s: N3, sw: 1.6 }) + chev(110, 97, 'right') + bar(122, 94.5, 44) + chev(178, 97, 'right') + bar(190, 94.5, 60, G) }
  R.tabs = function () { return r(68, 60, 200, 32, { f: N1, s: N2, rx: 9 }) + r(72, 64, 64, 24, { f: G, rx: 6 }) + bar(86, 73.5, 36, '#0B3B12') + bar(152, 73.5, 36) + bar(212, 73.5, 36) + card(68, 104, 200, 50) + lines(84, 118, 150, 2) }
  R.pagination = function () { var s = r(66, 80, 28, 28, { f: N1, s: N2, rx: 6 }) + chev(80, 94, 'left'); for (var i = 0; i < 5; i++) s += r(100 + i * 34, 80, 28, 28, { f: i === 1 ? G : N1, s: i === 1 ? null : N2, rx: 6 }) + bar(108 + i * 34, 91.5, 12, i === 1 ? '#0B3B12' : N3); return s + r(270, 80, 28, 28, { f: N1, s: N2, rx: 6 }) + chev(284, 94, 'right') }
  R.stepper = function () { return c(98, 84, 14, { f: G }) + p('M92 84 L97 89 L105 80', { s: '#0B3B12', sw: 2 }) + bar(116, 82, 40, G, 3) + c(168, 84, 14, { f: GT, s: G, sw: 2 }) + bar(165, 79, 6, G, 10) + bar(186, 82, 40, N2, 3) + c(238, 84, 14, { f: N1, s: N2 }) + bar(80, 112, 36, TX) + bar(150, 112, 36, TX) + bar(220, 112, 36) }
  R.navigationmenu = function () { return r(48, 64, 240, 36, { f: CARD, s: N2, rx: 8 }) + c(66, 82, 7, { f: G }) + bar(86, 79.5, 36, TX) + r(132, 72, 52, 20, { f: GT, rx: 5 }) + bar(140, 79.5, 36, G) + bar(194, 79.5, 36) + chev(236, 82, 'down') + card(132, 106, 120, 50) + bar(144, 118, 70, TX) + bar(144, 134, 90) }
  R.dropdownmenu = function () { return btn(98, 40, 70, false, 24) + chev(156, 52, 'down') + card(98, 72, 140, 88) + r(104, 78, 128, 18, { f: GT, rx: 4 }) + bar(112, 84.5, 60, G) + bar(112, 106, 80) + bar(98, 120, 140, N2, 1) + bar(112, 130, 50) + bar(112, 146, 70, RED) }
  R.contextmenu = function () { return r(58, 40, 220, 120, { s: N3, rx: 10, d: '5 4' }) + p('M120 70 L120 90 L125 85 L129 94 L132 92 L128 84 L135 84 Z', { f: TX }) + card(132, 76, 120, 76) + bar(144, 88, 70, TX) + bar(144, 104, 80) + r(138, 114, 108, 18, { f: GT, rx: 4 }) + bar(144, 120.5, 60, G) + bar(144, 140, 50) }
  R.commandpalette = function () { return card(68, 30, 200, 130) + search(86, 49, 5, G) + bar(100, 46.5, 80, TX) + kbd(226, 38, 28) + bar(68, 66, 200, N2, 1) + r(76, 74, 184, 22, { f: GT, rx: 5 }) + bar(86, 82.5, 90, G) + bar(86, 106, 110) + bar(86, 126, 80) + bar(86, 146, 100) }
  R.tree = function () { return chev(84, 52, 'down', G) + bar(94, 49.5, 60, TX) + p('M86 62 L86 140 M86 76 L100 76 M86 104 L100 104 M86 132 L100 132', { s: N2, sw: 1.4 }) + chev(108, 76, 'right') + bar(118, 73.5, 70) + chev(108, 104, 'down', G) + r(116, 96, 90, 16, { f: GT, rx: 4 }) + bar(122, 101.5, 60, G) + bar(118, 129.5, 50) }
  R.contentnavigation = function () { return sidebar(98, 34, 140, 122, 2) }
  R.contenttoc = function () { return bar(98, 44, 60, TX) + bar(98, 64, 2, N2, 90) + r(97, 84, 4, 18, { f: G, rx: 2 }) + bar(110, 66, 90) + bar(110, 88, 100, G) + bar(120, 108, 70) + bar(120, 126, 80) + bar(110, 146, 90) }
  R.contentsurround = function () { return card(58, 64, 104, 60) + chev(76, 80, 'left', G) + bar(76, 96, 50) + bar(76, 108, 70, TX) + card(174, 64, 104, 60) + chev(260, 80, 'right', G) + bar(210, 96, 50) + bar(190, 108, 70, TX) }
  R.contentsearch = R.commandpalette
  R.contentsearchbutton = function () { return r(88, 76, 160, 34, { f: N1, s: N2, rx: 8 }) + search(106, 92, 5) + bar(120, 90.5, 60) + kbd(210, 82, 28) }
  R.dashboardsearchbutton = R.contentsearchbutton
  R.dashboardsearch = R.commandpalette
  // ── Layout ──
  R.container = function () { return r(48, 36, 240, 118, { s: N3, rx: 8, d: '5 4' }) + r(88, 52, 160, 86, { f: CARD, s: G, rx: 8, sw: 1.2 }) + lines(104, 70, 128, 4) + p('M56 95 L82 95 M254 95 L280 95', { s: G, sw: 1.4 }) }
  R.main = function () { return browser(58, 30, 220, 130) + r(70, 56, 196, 92, { f: GT, s: G, rx: 6, sw: 1.2 }) + bar(86, 72, 80, G) + lines(86, 88, 160, 4, 11, N3) }
  R.page = function () { return browser(58, 30, 220, 130) + r(68, 54, 50, 96, { f: N1, rx: 5 }) + r(124, 54, 98, 96, { f: GT, s: G, rx: 5, sw: 1 }) + r(228, 54, 40, 96, { f: N1, rx: 5 }) }
  R.pagebody = function () { return browser(58, 30, 220, 130) + bar(76, 56, 90, TX, 7) + lines(76, 74, 180, 6, 12) }
  R.pageaside = function () { return browser(58, 30, 220, 130) + r(68, 54, 64, 96, { f: GT, s: G, rx: 5, sw: 1 }) + lines(76, 64, 46, 5, 14, G) + lines(142, 60, 116, 6, 13) }
  R.pagecolumns = function () { return r(58, 44, 66, 104, { f: CARD, s: N2, rx: 6 }) + r(135, 44, 66, 104, { f: CARD, s: G, rx: 6 }) + r(212, 44, 66, 104, { f: CARD, s: N2, rx: 6 }) + lines(66, 56, 50, 3) + lines(143, 56, 50, 3, 11, G) + lines(220, 56, 50, 3) }
  R.pagegrid = function () { var s = ''; for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) s += r(68 + i * 70, 44 + j * 54, 60, 46, { f: CARD, s: i === 1 && j === 0 ? G : N2, rx: 6 }) + bar(76 + i * 70, 56 + j * 54, 30, i === 1 && j === 0 ? G : N3, 4); return s }
  R.pagecard = function () { return card(108, 30, 120, 130) + image(116, 38, 104, 60) + bar(118, 108, 60, TX, 6) + lines(118, 124, 96, 2) }
  R.pagefeature = function () { return r(80, 60, 36, 36, { f: GT, rx: 9 }) + p('M98 68 L102 76 L110 77 L104 83 L106 91 L98 87 L90 91 L92 83 L86 77 L94 76 Z', { f: G }) + bar(130, 66, 110, TX, 7) + lines(130, 84, 130, 3) }
  R.pagelist = function () { var s = ''; for (var i = 0; i < 4; i++) s += c(104, 58 + i * 25, 7, { f: i === 0 ? G : N2 }) + (i === 0 ? p('M100 58 L103 61 L108 55', { s: '#0B3B12', sw: 1.6 }) : '') + bar(120, 55.5 + i * 25, 100 + (i % 2) * 20, i === 0 ? TX : N3); return s }
  R.pagelinks = function () { return bar(108, 50, 50, TX) + lines(108, 70, 90, 2, 16, N3) + p('M100 68 L104 72 M100 84 L104 88', { s: G, sw: 2 }) + bar(108, 104, 70, G) + bar(108, 120, 80) + bar(108, 136, 60) }
  R.pageanchors = function () { var s = ''; for (var i = 0; i < 4; i++) s += r(98, 46 + i * 26, 20, 20, { f: i === 0 ? GT : N1, s: i === 0 ? G : N2, rx: 5 }) + bar(128, 53.5 + i * 26, 80 + (i % 2) * 20, i === 0 ? G : N3); return s }
  R.pageheader = function () { return bar(78, 50, 40, G, 5) + bar(78, 64, 160, TX, 12) + lines(78, 88, 180, 2) + btn(78, 120, 60, true, 22) + btn(144, 120, 60, false, 22) }
  R.pagehero = function () { return r(48, 26, 240, 138, { f: CARD, s: N2, rx: 10 }) + r(140, 40, 56, 14, { f: GT, rx: 7 }) + bar(148, 45, 40, G, 4) + bar(98, 64, 140, TX, 12) + bar(118, 82, 100, TX, 12) + bar(98, 104, 140) + btn(118, 124, 46, true, 22) + btn(172, 124, 46, false, 22) }
  R.pagesection = function () { return bar(128, 40, 80, G, 5) + bar(108, 54, 120, TX, 10) + lines(98, 74, 140, 1) + r(68, 96, 60, 56, { f: CARD, s: N2, rx: 6 }) + r(138, 96, 60, 56, { f: CARD, s: N2, rx: 6 }) + r(208, 96, 60, 56, { f: CARD, s: N2, rx: 6 }) + c(84, 112, 6, { f: G }) + c(154, 112, 6, { f: G }) + c(224, 112, 6, { f: G }) }
  R.pagecta = function () { return r(48, 46, 240, 98, { f: GT, s: G, rx: 12, sw: 1.2 }) + bar(98, 66, 140, TX, 10) + bar(118, 86, 100) + btn(116, 106, 48, true, 22) + btn(172, 106, 48, false, 22) }
  R.pagelogos = function () { return bar(118, 46, 100) + c(80, 96, 14, { f: N2 }) + r(110, 84, 26, 26, { f: N2, rx: 6 }) + p('M152 110 L166 82 L180 110 Z', { f: G }) + c(208, 96, 14, { s: N2, sw: 4 }) + r(234, 86, 34, 20, { f: N2, rx: 10 }) }
  R.pagemarquee = function () { return p('M48 70 L288 70 M48 122 L288 122', { s: N2, sw: 1 }) + c(70, 96, 12, { f: N2 }) + r(108, 84, 24, 24, { f: N2, rx: 6 }) + p('M160 108 L172 84 L184 108 Z', { f: G }) + c(222, 96, 12, { s: N2, sw: 4 }) + r(254, 86, 30, 20, { f: N2, rx: 10 }) + p('M60 140 L276 140 M266 135 L276 140 L266 145', { s: G, sw: 1.6 }) }
  R.pageaccordion = function () { return R.accordion() }
  R.header = function () { return r(38, 60, 260, 40, { f: CARD, s: N2, rx: 8 }) + c(58, 80, 7, { s: TX, sw: 2.4 }) + c(58, 80, 2.4, { f: G }) + bar(72, 77.5, 34, TX) + bar(130, 77.5, 30) + bar(170, 77.5, 30, G) + bar(210, 77.5, 30) + btn(252, 69, 36, true, 22) + lines(58, 118, 220, 3, 12, N1) }
  R.footer = function () { return lines(58, 42, 220, 3, 12, N1) + bar(38, 92, 260, N2, 1) + c(58, 120, 7, { s: TX, sw: 2.4 }) + c(58, 120, 2.4, { f: G }) + bar(72, 117.5, 60) + c(234, 120, 6, { f: N2 }) + c(254, 120, 6, { f: N2 }) + c(274, 120, 6, { f: G }) }
  R.footercolumns = function () { var s = ''; for (var i = 0; i < 4; i++) s += bar(58 + i * 60, 52, 34, i === 0 ? G : TX) + lines(58 + i * 60, 70, 44, 4, 14); return s + bar(38, 140, 260, N2, 1) }
  R.dashboardsidebar = function () { return r(38, 26, 260, 138, { f: BG, s: N2, rx: 8 }) + sidebar(46, 34, 80, 122, 1) + lines(140, 46, 140, 6, 16, N1) }
  R.dashboardnavbar = function () { return r(38, 54, 260, 36, { f: CARD, s: N2, rx: 8 }) + p('M52 66 L64 66 M52 72 L64 72 M52 78 L64 78', { s: N3, sw: 1.6 }) + bar(76, 69.5, 60, TX) + c(242, 72, 7, { f: N2 }) + avatar(266, 72, 9, GT) + lines(58, 108, 220, 3, 14, N1) }
  R.dashboardpanel = function () { return r(38, 26, 260, 138, { f: BG, s: N2, rx: 8 }) + r(38, 26, 70, 138, { f: CARD, rx: 8 }) + r(116, 34, 174, 122, { f: CARD, s: G, rx: 6, sw: 1.2 }) + bar(128, 46, 70, TX) + lines(128, 66, 150, 5, 15) }
  R.dashboardgroup = function () { return r(38, 26, 260, 138, { f: BG, s: G, rx: 8, sw: 1.2 }) + sidebar(46, 34, 66, 122, 0) + r(120, 34, 82, 122, { f: CARD, s: N2, rx: 6 }) + r(208, 34, 82, 122, { f: CARD, s: N2, rx: 6 }) + lines(128, 46, 64, 5) + lines(216, 46, 64, 5) }
  R.dashboardtoolbar = function () { return r(38, 66, 260, 36, { f: CARD, s: N2, rx: 8 }) + r(46, 73, 60, 22, { f: GT, rx: 5 }) + bar(54, 81.5, 44, G) + bar(118, 81.5, 44) + bar(174, 81.5, 44) + btn(240, 73, 50, false, 22) + lines(58, 120, 220, 2, 14, N1) }
  R.dashboardresizehandle = function () { return r(48, 36, 110, 118, { f: CARD, s: N2, rx: 6 }) + r(178, 36, 110, 118, { f: CARD, s: N2, rx: 6 }) + bar(166, 46, 4, G, 98) + r(162, 82, 12, 26, { f: N1, s: G, rx: 4 }) + lines(58, 52, 80, 4) + lines(188, 52, 80, 4) }
  R.dashboardsidebarcollapse = function () { return r(48, 36, 240, 118, { f: BG, s: N2, rx: 8 }) + r(48, 36, 40, 118, { f: CARD, rx: 8 }) + c(68, 58, 6, { f: G }) + c(68, 80, 6, { f: N2 }) + c(68, 102, 6, { f: N2 }) + r(80, 84, 16, 22, { f: N1, s: G, rx: 4 }) + chev(88, 95, 'left', G) + lines(108, 56, 160, 5, 16, N1) }
  R.dashboardsidebartoggle = function () { return r(128, 64, 80, 60, { f: N1, s: N2, rx: 12 }) + p('M148 82 L188 82 M148 94 L188 94 M148 106 L176 106', { s: G, sw: 2.6 }) }
  // ── Data display ──
  R.accordion = function () { return card(78, 30, 180, 64) + bar(92, 42, 90, TX) + chev(242, 45, 'up', G) + lines(92, 58, 150, 3) + card(78, 100, 180, 26) + bar(92, 110.5, 80) + chev(242, 113, 'down') + card(78, 132, 180, 26) + bar(92, 142.5, 100) + chev(242, 145, 'down') }
  R.collapsible = function () { return btn(98, 44, 140, false, 26) + chev(222, 57, 'up', G) + card(98, 78, 140, 70) + lines(110, 92, 116, 4) }
  R.card = function () { return card(88, 30, 160, 130) + bar(102, 44, 70, TX, 7) + bar(88, 64, 160, N2, 1) + lines(102, 78, 132, 4) + btn(102, 128, 60, true, 20) }
  R.carousel = function () { return image(98, 40, 140, 90) + r(62, 52, 28, 66, { f: N1, rx: 6 }) + r(246, 52, 28, 66, { f: N1, rx: 6 }) + c(98, 85, 12, { f: CARD, s: N2 }) + chev(98, 85, 'left', TX) + c(238, 85, 12, { f: CARD, s: N2 }) + chev(238, 85, 'right', TX) + dots(150, 148, 4, 12, 1) }
  R.calendar = function () { var s = card(88, 26, 160, 138) + chev(104, 44, 'left') + bar(146, 41.5, 44, TX) + chev(232, 44, 'right'); for (var i = 0; i < 5; i++) for (var j = 0; j < 7; j++) { var x = 104 + j * 21, y = 64 + i * 19, sel = i === 2 && j === 3, range = i === 2 && (j === 4 || j === 5); s += (sel ? c(x + 2, y + 2, 8, { f: G }) : range ? r(x - 6, y - 6, 18, 16, { f: GT, rx: 3 }) : '') + c(x + 2, y + 2, 2, { f: sel ? '#0B3B12' : (i === 0 && j < 2 ? N1 : N3) }) } return s }
  R.table = function () { var s = r(48, 34, 240, 122, { f: CARD, s: N2, rx: 8 }) + r(48, 34, 240, 22, { f: N1, rx: 8 }); for (var j = 0; j < 4; j++) s += bar(60 + j * 58, 42.5, 34, TX); for (var i = 0; i < 4; i++) { s += bar(48, 56 + i * 25, 240, N2, 1); s += check(58, 63 + i * 25, 11, i === 1); for (var j2 = 1; j2 < 4; j2++) s += bar(60 + j2 * 58, 66 + i * 25, 30 + (i + j2) % 3 * 8, i === 1 ? G : N3) } return s }
  R.timeline = function () { var s = bar(98, 40, 2, N2, 110); for (var i = 0; i < 4; i++) s += c(99, 48 + i * 32, 6, { f: i < 2 ? G : N1, s: i < 2 ? null : N2 }) + bar(118, 42 + i * 32, 60, i < 2 ? TX : N3) + bar(118, 53 + i * 32, 110, N2); return s }
  R.blogpost = function () { return card(98, 26, 140, 138) + image(106, 34, 124, 66) + r(108, 108, 34, 10, { f: GT, rx: 5 }) + bar(112, 110.5, 26, G, 5) + bar(108, 124, 100, TX, 6) + bar(108, 138, 110) + avatar(114, 152, 5) + bar(124, 150, 40, N3, 4) }
  R.blogposts = function () { return card(54, 40, 110, 110) + image(60, 46, 98, 50) + bar(62, 106, 70, TX, 6) + lines(62, 120, 86, 2) + card(172, 40, 110, 110) + image(178, 46, 98, 50, '#7C9CFF') + bar(180, 106, 70, TX, 6) + lines(180, 120, 86, 2) }
  R.changelogversion = function () { return r(78, 44, 50, 18, { f: GT, rx: 9 }) + bar(88, 50.5, 30, G) + bar(138, 50.5, 50) + bar(78, 74, 160, TX, 9) + image(78, 92, 180, 52) + lines(78, 152, 160, 1) }
  R.changelogversions = function () { var s = bar(76, 34, 2, N2, 124); for (var i = 0; i < 3; i++) s += c(77, 44 + i * 44, 6, { f: i === 0 ? G : N1, s: i === 0 ? null : N2 }) + r(96, 36 + i * 44, 40, 14, { f: i === 0 ? GT : N1, rx: 7 }) + bar(103, 40.5 + i * 44, 26, i === 0 ? G : N3, 5) + bar(144, 40 + i * 44, 110, TX, 6) + bar(96, 58 + i * 44, 150); return s }
  R.pricingplan = function () { return card(108, 22, 120, 146, { s: G }) + r(140, 30, 56, 14, { f: GT, rx: 7 }) + bar(148, 35, 40, G, 4) + bar(124, 54, 50, TX, 6) + bar(124, 70, 60, TX, 16) + check(124, 98, 10, true) + bar(140, 100.5, 70) + check(124, 116, 10, true) + bar(140, 118.5, 60) + btn(124, 138, 88, true, 20) }
  R.pricingplans = function () { var s = ''; for (var i = 0; i < 3; i++) { var x = 54 + i * 78, on = i === 1; s += card(x, on ? 28 : 38, 70, on ? 134 : 114, { s: on ? G : N2 }) + bar(x + 10, (on ? 40 : 50), 34, TX, 6) + bar(x + 10, (on ? 56 : 66), 40, TX, 12) + lines(x + 10, (on ? 80 : 88), 50, 3, 10) + btn(x + 10, on ? 132 : 128, 50, on, 18) } return s }
  R.pricingtable = function () { var s = r(48, 30, 240, 130, { f: CARD, s: N2, rx: 8 }) + r(176, 30, 56, 130, { f: GT, rx: 0 }); for (var j = 0; j < 3; j++) s += bar(130 + j * 58, 42, 30, j === 1 ? G : TX, 6); for (var i = 0; i < 4; i++) { s += bar(60, 70 + i * 22, 50); for (var k = 0; k < 3; k++) s += (i + k) % 3 ? p('M' + (138 + k * 58) + ' ' + (72 + i * 22) + ' L' + (142 + k * 58) + ' ' + (76 + i * 22) + ' L' + (150 + k * 58) + ' ' + (67 + i * 22), { s: k === 1 ? G : N3, sw: 1.8 }) : bar(138 + k * 58, 71 + i * 22, 12, N2, 2) } return s }
  // ── Chat ──
  R.chatmessage = function () { return avatar(92, 74, 12) + bubble(112, 60, 150, 30, false) + bubble(130, 104, 132, 30, true) }
  R.chatmessages = function () { return avatar(82, 52, 9) + bubble(98, 40, 120, 24, false) + bubble(150, 74, 110, 24, true) + avatar(82, 120, 9) + bubble(98, 108, 140, 24, false) + bar(108, 146, 30, N3, 4) }
  R.chatprompt = function () { return r(58, 56, 220, 78, { f: N1, s: G, rx: 12, sw: 1.2 }) + bar(74, 72, 120, TX) + bar(74, 84, 80) + p('M76 114 L84 114 M80 110 L80 118', { s: N3, sw: 1.8 }) + c(258, 114, 12, { f: G }) + p('M258 119 L258 109 M253 113 L258 108 L263 113', { s: '#0B3B12', sw: 2 }) }
  R.chatpromptsubmit = function () { return c(168, 94, 30, { f: G }) + p('M168 106 L168 82 M158 92 L168 82 L178 92', { s: '#0B3B12', sw: 3.4 }) }
  R.chatpalette = function () { return r(58, 26, 220, 138, { f: CARD, s: N2, rx: 10 }) + bubble(70, 38, 120, 22, false) + bubble(146, 68, 120, 22, true) + bubble(70, 98, 100, 22, false) + r(68, 130, 200, 24, { f: N1, s: G, rx: 8, sw: 1.2 }) + c(256, 142, 7, { f: G }) }

  var ALIAS = { pageaccordion: 'pageaccordion' }
  function key(name) { return String(name).replace(/[❖☐◎]/g, '').replace(/\s+/g, '').toLowerCase() }

  function generic(name) { return card(98, 34, 140, 122) + c(118, 54, 8, { f: G }) + bar(132, 51.5, 70, TX) + lines(110, 76, 116, 4) + btn(110, 126, 56, true, 20) }

  function dotGrid(w, h) {
    var g = ''
    for (var x = 14; x < w; x += 20) for (var y = 14; y < h; y += 20) g += '<circle cx="' + x + '" cy="' + y + '" r="0.9" fill="#1A1A1A"/>'
    return g
  }
  function body(name) { var fn = R[key(name)]; return (fn ? fn() : generic(name)) }
  // One component, at any size: the 336×189 drawing is centred and scaled to fit.
  function svg(name, w, h) {
    w = Math.round(w || W); h = Math.round(h || H)
    var sc = Math.min(w / W, h / H), dx = (w - W * sc) / 2, dy = (h - H * sc) / 2
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" fill="' + BG + '"/>' + dotGrid(w, h) +
      '<g transform="translate(' + dx + ' ' + dy + ') scale(' + sc + ')">' + body(name) + '</g></svg>'
  }

  // A dark "design editor" mock-up for tutorial screenshots, themed by topic.
  // Drawn on a 1440 × 810 board, scaled to fit any size.
  function editor(w, h, topic) {
    w = Math.round(w); h = Math.round(h)
    var EW = 1440, EH = 810
    var o = ''
    o += r(0, 0, EW, EH, { f: '#0B0B0B', rx: 0 })
    o += r(0, 0, EW, 44, { f: '#141414', rx: 0 }) + c(24, 22, 6, { s: TX, sw: 2.4 }) + c(24, 22, 2, { f: G })
    for (var i = 0; i < 5; i++) o += r(52 + i * 34, 12, 22, 20, { f: i === 1 ? GT : 'none', rx: 5 }) + r(57 + i * 34, 17, 12, 10, { s: i === 1 ? G : N3, rx: 2, sw: 1.4 })
    o += bar(640, 19.5, 160, N3) + btn(1330, 10, 92, true, 24)
    // layers panel
    o += r(0, 44, 240, EH - 44, { f: '#121212', rx: 0 }) + bar(20, 66, 70, TX)
    for (var k = 0; k < 14; k++) o += r(12, 88 + k * 30, 216, 24, { f: k === 3 ? GT : 'none', rx: 5 }) + r(24 + (k % 4 === 0 ? 0 : 14), 96 + k * 30, 10, 8, { s: k === 3 ? G : N3, rx: 2, sw: 1.2 }) + bar(42 + (k % 4 === 0 ? 0 : 14), 97.5 + k * 30, 70 + (k * 23) % 60, k === 3 ? G : N3)
    // right panel
    o += r(1140, 44, 300, EH - 44, { f: '#121212', rx: 0 })
    var RX = 1160, RW = 260
    function section(y, title) { return bar(RX, y, title || 60, TX) + bar(1140, y - 14, 300, N2, 1) }
    // canvas content (what is being edited)
    var canvas = '', panel = '', overlay = ''
    var cx0 = 240, cw0 = 900
    function place(name, x, y, sc) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' + body(name) + '</g>' }
    topic = topic || 'generic'
    if (topic === 'colors') {
      canvas = place('button', 340, 180, 2.1)
      var ramp = ['#0E2A12', '#123A18', '#17501F', '#1E6B29', '#2A8C38', '#3CB04B', '#5BE36B', '#86EE92', '#B4F5BB', '#DDFBE0']
      panel = section(80, 70)
      for (var q = 0; q < 10; q++) panel += r(RX + (q % 5) * 52, 100 + Math.floor(q / 5) * 52, 44, 44, { f: ramp[q], rx: 8, s: q === 6 ? TX : null, sw: 2 })
      panel += section(230, 50)
      var accents = [G, '#7C9CFF', '#F5B544', RED, '#B0B0B0']
      for (var a2 = 0; a2 < 5; a2++) panel += c(RX + 20 + a2 * 52, 270, 18, { f: accents[a2] }) + bar(RX + 4 + a2 * 52, 296, 32, N3, 4)
      panel += section(340, 60) + input(RX, 356, RW, { tw: 90 }) + input(RX, 392, RW, { tw: 120 })
    } else if (topic === 'typography') {
      canvas = p('M430 430 L500 250 L570 430 M455 368 L545 368', { s: TX, sw: 18 }) + c(650, 382, 46, { s: TX, sw: 18 }) + bar(687, 330, 18, TX, 100) + bar(420, 470, 300, G, 10) + bar(420, 496, 420, N3, 8) + bar(420, 516, 360, N3, 8)
      panel = section(80, 70)
      var sizes = [26, 20, 16, 13, 10, 8]
      for (var t2 = 0; t2 < 6; t2++) panel += r(RX, 100 + t2 * 44, RW, 36, { f: t2 === 2 ? GT : N1, s: t2 === 2 ? G : null, rx: 6 }) + bar(RX + 12, 118 + t2 * 44 - sizes[t2] / 2, 40 + sizes[t2] * 4, t2 === 2 ? G : TX, sizes[t2] * 0.5) + bar(RX + RW - 50, 115.5 + t2 * 44, 36, N3)
      panel += section(390, 50) + input(RX, 406, RW * 0.6, { tw: 70 }) + input(RX + RW * 0.64, 406, RW * 0.36, { tw: 30 })
    } else if (topic === 'shadows') {
      for (var s2 = 0; s2 < 3; s2++) {
        var bx = 340 + s2 * 230, blur = 10 + s2 * 18
        canvas += '<defs><filter id="sh' + s2 + '" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="' + (4 + s2 * 6) + '" stdDeviation="' + blur / 2 + '" flood-color="#5BE36B" flood-opacity="' + (0.15 + s2 * 0.1) + '"/></filter></defs>'
        canvas += r(bx, 300, 170, 170, { f: '#1A1A1A', s: N2, rx: 16 }).replace('/>', ' filter="url(#sh' + s2 + ')"/>') + bar(bx + 50, 380, 70, N3)
      }
      panel = section(80, 50)
      for (var e2 = 0; e2 < 3; e2++) panel += r(RX, 100 + e2 * 48, RW, 40, { f: e2 === 2 ? GT : N1, s: e2 === 2 ? G : null, rx: 6 }) + r(RX + 10, 110 + e2 * 48, 20, 20, { f: '#1A1A1A', s: N3, rx: 4 }) + bar(RX + 42, 117.5 + e2 * 48, 90, e2 === 2 ? G : TX)
      panel += section(270, 40) + input(RX, 286, RW / 2 - 6, { tw: 30 }) + input(RX + RW / 2 + 6, 286, RW / 2 - 6, { tw: 30 }) + input(RX, 322, RW / 2 - 6, { tw: 30 }) + input(RX + RW / 2 + 6, 322, RW / 2 - 6, { tw: 30 })
    } else if (topic === 'radius') {
      var radii = [0, 8, 16, 32, 80]
      for (var r2 = 0; r2 < 5; r2++) canvas += r(300 + r2 * 160, 320, 130, 130, { f: r2 === 3 ? GT : '#1A1A1A', s: r2 === 3 ? G : N2, rx: radii[r2] / 2, sw: 2 }) + bar(340 + r2 * 160, 470, 50, N3)
      panel = section(80, 60)
      for (var r3 = 0; r3 < 5; r3++) panel += r(RX, 100 + r3 * 40, RW, 32, { f: r3 === 3 ? GT : N1, s: r3 === 3 ? G : null, rx: 6 }) + bar(RX + 12, 113.5 + r3 * 40, 90, r3 === 3 ? G : TX) + bar(RX + RW - 50, 113.5 + r3 * 40, 34, N3)
      panel += section(320, 50) + r(RX, 336, 30, 30, { s: G, rx: 8, sw: 2 }) + input(RX + 40, 338, RW - 40, { tw: 40 })
    } else if (topic === 'properties') {
      canvas = place('button', 340, 180, 2.1)
      panel = section(80, 90)
      panel += bar(RX, 104, 50) + input(RX, 116, RW, { tw: 80 }) + chev(RX + RW - 16, 129, 'down')
      panel += bar(RX, 160, 40) + input(RX, 172, RW, { tw: 40 }) + chev(RX + RW - 16, 185, 'down')
      panel += bar(RX, 222, 70) + toggle(RX + RW - 40, 216, true, 40)
      panel += bar(RX, 260, 30) + input(RX, 272, RW, { focus: true, tw: 100 })
      panel += bar(RX, 318, 60) + r(RX, 330, RW, 30, { f: N1, s: N2, rx: 6 }) + r(RX + 8, 336, 18, 18, { f: GT, rx: 4 }) + bar(RX + 34, 342.5, 80, TX)
    } else if (topic === 'library') {
      canvas = place('pagegrid', 360, 200, 2.0)
      overlay = r(240, 44, 900, EH - 44, { f: 'rgba(0,0,0,0.6)', rx: 0 }) + card(470, 170, 440, 440, { rx: 14 })
      overlay += bar(500, 200, 140, TX, 10) + xmark(880, 205, 6)
      for (var l2 = 0; l2 < 6; l2++) overlay += check(500, 240 + l2 * 46, 18, l2 !== 4) + bar(530, 245.5 + l2 * 46, 120 + (l2 * 37) % 90, l2 !== 4 ? TX : N3) + bar(820, 245.5 + l2 * 46, 50, N3)
      overlay += btn(500, 540, 120, false, 36) + btn(760, 540, 120, true, 36)
      panel = section(80, 70) + lines(RX, 100, RW, 6, 22)
    } else if (topic === 'variables') {
      canvas = place('card', 330, 150, 1.8)
      overlay = card(300, 110, 800, 560, { rx: 14 }) + r(300, 110, 180, 560, { f: '#141414', rx: 14 })
      for (var v1 = 0; v1 < 5; v1++) overlay += r(312, 140 + v1 * 36, 156, 28, { f: v1 === 1 ? GT : 'none', rx: 6 }) + bar(324, 151.5 + v1 * 36, 90, v1 === 1 ? G : N3)
      overlay += bar(500, 138, 120, TX) + bar(760, 138, 60, TX) + bar(930, 138, 60, TX) + bar(480, 162, 620, N2, 1)
      var sw = [G, '#7C9CFF', '#F5B544', RED, '#EDEDED', '#333333', '#1F1F1F', '#5C5C5C', '#86EE92', '#B0B0B0']
      for (var v2 = 0; v2 < 10; v2++) {
        var yy = 180 + v2 * 46
        overlay += bar(500, yy + 8, 150 + (v2 * 31) % 60, v2 === 0 ? G : TX) + r(760, yy, 22, 22, { f: sw[v2], rx: 5 }) + bar(790, yy + 8, 60, N3) + r(930, yy, 22, 22, { f: sw[(v2 + 5) % 10], rx: 5 }) + bar(960, yy + 8, 60, N3) + bar(480, yy + 34, 620, N1, 1)
      }
      panel = section(80, 70) + lines(RX, 100, RW, 6, 22)
    } else {
      canvas = place('dashboardpanel', 330, 160, 2.2)
      panel = section(80, 70) + lines(RX, 100, RW, 6, 22) + section(260, 50) + input(RX, 276, RW, { tw: 100 })
    }
    // canvas background dots
    var dg = ''
    for (var gx = 260; gx < 1130; gx += 30) for (var gy = 64; gy < EH; gy += 30) dg += '<circle cx="' + gx + '" cy="' + gy + '" r="1.1" fill="#1A1A1A"/>'
    o += dg + canvas + panel + overlay
    var sc = Math.min(w / EW, h / EH), dx = (w - EW * sc) / 2, dy = (h - EH * sc) / 2
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" fill="#050505"/><g transform="translate(' + dx + ' ' + dy + ') scale(' + sc + ')">' + o + '</g></svg>'
  }

  // Several components as a tidy grid of cards (for showcase / hero images).
  function collage(w, h, seed) {
    w = Math.round(w); h = Math.round(h)
    var pool = ['button', 'select', 'calendar', 'table', 'switch', 'tabs', 'alert', 'chatprompt', 'pricingplans', 'avatar', 'slider', 'accordion', 'commandpalette', 'toast', 'stepper', 'checkbox', 'progress', 'dropdownmenu', 'inputtags', 'pagination']
    var cols = w / h > 2.2 ? 4 : w / h > 1.2 ? 3 : 2, rows = w / h > 2.2 ? 2 : w / h > 1.2 ? 2 : 3
    var pad = Math.min(w, h) * 0.06, gap = pad * 0.6
    var cw = (w - pad * 2 - gap * (cols - 1)) / cols, ch = (h - pad * 2 - gap * (rows - 1)) / rows
    var out = '<rect width="' + w + '" height="' + h + '" fill="#050505"/>' + dotGrid(w, h)
    var start = (seed || 0) * 5
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      var nm = pool[(start + i * cols + j) % pool.length], x = pad + j * (cw + gap), y = pad + i * (ch + gap)
      var sc = Math.min(cw / W, ch / H), ox = x + (cw - W * sc) / 2, oy = y + (ch - H * sc) / 2
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="' + Math.min(14, ch * 0.08) + '" fill="#0B0B0B" stroke="#262626"/>'
      out += '<g transform="translate(' + ox + ' ' + oy + ') scale(' + sc + ')">' + body(nm) + '</g>'
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + out + '</svg>'
  }
  return { svg: svg, collage: collage, editor: editor, has: function (n) { return !!R[key(n)] }, names: function () { return Object.keys(R) } }
})()
if (typeof module !== 'undefined') module.exports = PICTO

// ==PICTOS-END==
// ─────────────────────────────────────────────────────────────
// Oblivion Figma plugin: the part that reads your Figma file.
// It reads only. It never changes anything in your file.
// ─────────────────────────────────────────────────────────────

figma.showUI(__html__, { width: 440, height: 720, themeColors: false })

function hex2(v) {
  return Math.round(v * 255).toString(16).padStart(2, '0')
}
function toHex(c, alpha) {
  var a = alpha === undefined ? (c.a === undefined ? 1 : c.a) : alpha
  var s = '#' + hex2(c.r) + hex2(c.g) + hex2(c.b)
  if (a < 1) s += hex2(a)
  return s.toUpperCase()
}

function pageOf(node) {
  var p = node
  while (p && p.type !== 'PAGE') p = p.parent
  return p ? p.name : ''
}

// Finds every variable a component's layers are bound to (fills, strokes, spacing, radius…).
function collectBound(node, ids, counter) {
  if (!node || counter.n > 1500) return
  counter.n++
  var bv = node.boundVariables
  if (bv) {
    Object.keys(bv).forEach(function (k) {
      var v = bv[k]
      var list = Array.isArray(v) ? v : [v]
      list.forEach(function (a) { if (a && a.id) ids.add(a.id) })
    })
  }
  ;['fills', 'strokes'].forEach(function (field) {
    var paints = node[field]
    if (Array.isArray(paints)) {
      paints.forEach(function (p) {
        if (p.boundVariables && p.boundVariables.color) ids.add(p.boundVariables.color.id)
      })
    }
  })
  if ('children' in node) node.children.forEach(function (ch) { collectBound(ch, ids, counter) })
}

async function scan(progress) {
  progress('Loading all pages…')
  await figma.loadAllPagesAsync()

  // 1. Variables (tokens + themes)
  progress('Reading variables…')
  var collections = await figma.variables.getLocalVariableCollectionsAsync()
  var variables = await figma.variables.getLocalVariablesAsync()
  var byId = {}
  variables.forEach(function (v) { byId[v.id] = v })
  var nameCache = {}
  async function nameOf(id) {
    if (byId[id]) return byId[id].name
    if (nameCache[id] !== undefined) return nameCache[id]
    try {
      var v = await figma.variables.getVariableByIdAsync(id)
      nameCache[id] = v ? v.name : null
    } catch (e) { nameCache[id] = null }
    return nameCache[id]
  }

  var outCollections = []
  for (var ci = 0; ci < collections.length; ci++) {
    var c = collections[ci]
    var vars = []
    for (var vi = 0; vi < c.variableIds.length; vi++) {
      var v = byId[c.variableIds[vi]]
      if (!v) continue
      var values = {}
      var modeIds = Object.keys(v.valuesByMode)
      for (var mi = 0; mi < modeIds.length; mi++) {
        var val = v.valuesByMode[modeIds[mi]]
        if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') {
          values[modeIds[mi]] = { alias: await nameOf(val.id) }
        } else if (val && typeof val === 'object' && 'r' in val) {
          values[modeIds[mi]] = toHex(val)
        } else {
          values[modeIds[mi]] = val
        }
      }
      vars.push({ id: v.id, name: v.name, type: v.resolvedType, description: v.description || '', values: values })
    }
    outCollections.push({
      id: c.id,
      name: c.name,
      modes: c.modes.map(function (m) { return { id: m.modeId, name: m.name } }),
      variables: vars
    })
  }

  // 2. Styles (for files that use styles instead of, or as well as, variables)
  progress('Reading styles…')
  var paint = (await figma.getLocalPaintStylesAsync()).map(function (s) {
    var p = s.paints[0]
    var value = !p ? 'empty' : p.type === 'SOLID' ? toHex(p.color, p.opacity === undefined ? 1 : p.opacity) : p.type.toLowerCase().replace(/_/g, ' ')
    return { id: s.id, name: s.name, value: value, description: s.description || '' }
  })
  var text = (await figma.getLocalTextStylesAsync()).map(function (s) {
    var lh = s.lineHeight.unit === 'PIXELS' ? ' / ' + s.lineHeight.value + 'px'
      : s.lineHeight.unit === 'PERCENT' ? ' / ' + Math.round(s.lineHeight.value) + '%' : ''
    return { id: s.id, name: s.name, value: s.fontName.family + ' ' + s.fontName.style + ' · ' + s.fontSize + 'px' + lh, description: s.description || '' }
  })
  var effect = (await figma.getLocalEffectStylesAsync()).map(function (s) {
    var list = s.effects.map(function (e) { return e.type.toLowerCase().replace(/_/g, ' ') }).join(', ')
    return { id: s.id, name: s.name, value: list || 'none', description: s.description || '' }
  })

  // 3. Components (component sets + standalone components; individual variants are counted, not listed)
  progress('Reading components…')
  var nodes = figma.root.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
  var components = []
  for (var ni = 0; ni < nodes.length; ni++) {
    var n = nodes[ni]
    if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue
    if (ni % 25 === 0) progress('Reading components… ' + components.length)
    var defs = {}
    try { defs = n.componentPropertyDefinitions } catch (e) { defs = {} }
    var properties = Object.keys(defs).map(function (k) {
      var d = defs[k]
      return { name: k.split('#')[0], type: d.type, defaultValue: d.defaultValue, options: d.variantOptions || undefined }
    })
    var ids = new Set()
    var sample = n.type === 'COMPONENT_SET' ? (n.defaultVariant || n.children[0]) : n
    collectBound(sample, ids, { n: 0 })
    var tokensUsed = []
    for (var id of ids) {
      var nm = await nameOf(id)
      if (nm && tokensUsed.indexOf(nm) === -1) tokensUsed.push(nm)
    }
    components.push({
      id: n.id,
      key: n.key,
      name: n.name,
      page: pageOf(n),
      description: n.description || '',
      properties: properties,
      variantCount: n.type === 'COMPONENT_SET' ? n.children.length : 1,
      tokensUsed: tokensUsed
    })
  }

  return {
    plugin: 'oblivion',
    version: 1,
    fileName: figma.root.name,
    fileKey: figma.fileKey || null,
    registeredAt: new Date().toISOString(),
    collections: outCollections,
    styles: { paint: paint, text: text, effect: effect },
    components: components
  }
}


// ─────────────────────────────────────────────────────────────
// CLEAN-UP: find every trace of "Nuxt" and replace it with Oblivion.
// Scan only reads. "Replace all" changes the file (undo with Cmd+Z
// or restore from Figma's version history).
// ─────────────────────────────────────────────────────────────

var BRAND_TEST = /nuxt|@oblivion docs/i
var BRAND_RE = /@([\w-]+\.)*nuxt(labs)?\.(com|dev)|@oblivion docs|(https?:\/\/)?([\w-]+\.)*nuxt(labs)?\.(com|dev)(\/[^\s)\]"']*)?|nuxt[-_ ]?ui[-_ ]?pro|nuxt[-_ ]?ui|nuxt[-_ ]?labs|nuxt/gi

function caseLike(source, word) {
  if (source === source.toUpperCase()) return word.toUpperCase()
  if (source === source.toLowerCase()) return word.toLowerCase()
  return word
}
function replacementFor(match) {
  if (match.charAt(0) === '@') return '@oblivion.design'
  if (/\.(com|dev)/i.test(match)) return 'Oblivion docs'
  var ui = match.match(/nuxt([-_ ]?)ui/i)
  if (ui) return caseLike(match, 'Oblivion' + ui[1] + 'DS' + (/pro$/i.test(match) ? '' : ''))
  return caseLike(match.slice(0, 4), 'Oblivion')
}
function rebrand(s) {
  return typeof s === 'string' ? s.replace(BRAND_RE, replacementFor) : s
}
function insideInstance(node) {
  var p = node.parent
  while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE') return true; p = p.parent }
  return false
}
function looksLikeLogo(node) {
  if (node.type === 'VECTOR' || node.type === 'BOOLEAN_OPERATION') return true
  if (['GROUP', 'FRAME', 'INSTANCE', 'COMPONENT'].indexOf(node.type) === -1 || !('findAll' in node)) return false
  var kids = node.findAll(function () { return true })
  return kids.length > 0 && kids.length < 60 && kids.every(function (k) {
    return k.type === 'VECTOR' || k.type === 'BOOLEAN_OPERATION' || k.type === 'GROUP' || k.type === 'ELLIPSE' || k.type === 'RECTANGLE' || k.type === 'STAR' || k.type === 'POLYGON'
  })
}


// Pages that show off the kit (Welcome, README, Templates…), not the component pages (❖ / ☐).
// Tutorial screenshots: pick an illustration topic from the frame they belong to.
function topicFor(node) {
  var p = node, top = null
  while (p && p.type !== 'PAGE') { top = p; p = p.parent }
  var name = top ? top.name : ''
  if (!/tutorial|demo|getting started/i.test(name) && !/tutorial/i.test(p ? p.name : '')) return null
  if (/colou?r/i.test(name)) return 'colors'
  if (/typograph/i.test(name)) return 'typography'
  if (/shadow/i.test(name)) return 'shadows'
  if (/radius/i.test(name)) return 'radius'
  if (/propert/i.test(name)) return 'properties'
  if (/librar/i.test(name)) return 'library'
  if (/variable/i.test(name)) return 'variables'
  return 'generic'
}
function insideComponentish(node) {
  var p = node
  while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET' || p.type === 'INSTANCE') return true; p = p.parent }
  return false
}
function insidePageCard(node) {
  var p = node
  while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE' && /^pagecard$/i.test(p.name)) return true; p = p.parent }
  return false
}
function isShowcasePage(page) { return !/^\s*[❖☐]/.test(page.name) }
function hasImageFill(node) {
  return 'fills' in node && Array.isArray(node.fills) && node.fills.some(function (p) { return p.type === 'IMAGE' && p.visible !== false })
}

async function scanBrand(progress) {
  progress('Loading all pages…')
  await figma.loadAllPagesAsync()
  var items = []
  var add = function (kind, node, where, before, after, extra) {
    var it = { kind: kind, id: node ? node.id : null, where: where, before: String(before).slice(0, 160), after: String(after).slice(0, 160) }
    if (extra) Object.keys(extra).forEach(function (k) { it[k] = extra[k] })
    items.push(it)
  }

  // Pages, layers, text, links, component docs
  for (var pi = 0; pi < figma.root.children.length; pi++) {
    var page = figma.root.children[pi]
    progress('Scanning page ' + (pi + 1) + ' of ' + figma.root.children.length + ': ' + page.name)
    if (BRAND_TEST.test(page.name)) add('page', page, page.name, page.name, rebrand(page.name))
    var nodes = page.findAll(function () { return true })
    for (var ni = 0; ni < nodes.length; ni++) {
      var n = nodes[ni]
      var inInst = insideInstance(n)
      if (n.type === 'TEXT') {
        if (BRAND_TEST.test(n.characters)) add('text', n, page.name, n.characters, rebrand(n.characters), { inInstance: inInst })
        try {
          var segs = n.getStyledTextSegments(['hyperlink'])
          segs.forEach(function (s) {
            if (s.hyperlink && s.hyperlink.type === 'URL' && BRAND_TEST.test(s.hyperlink.value)) add('link', n, page.name, s.hyperlink.value, 'link removed', { inInstance: inInst })
          })
        } catch (e) {}
      } else if (BRAND_TEST.test(n.name) && looksLikeLogo(n)) {
        add('logo', n, page.name, n.name, 'check & swap', { inInstance: inInst })
        continue
      }
      try {
        var reacts = n.reactions || []
        reacts.forEach(function (r) {
          var acts = r.actions || (r.action ? [r.action] : [])
          acts.forEach(function (a) { if (a && a.type === 'URL' && BRAND_TEST.test(a.url || '')) add('link', n, page.name, a.url, 'click action removed', { reaction: true, inInstance: inInst }) })
        })
      } catch (e) {}
      if ((n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && /^logo/i.test(n.name.trim()) && !inInst && !n.getPluginData('oblivionLogo')) {
        add('logo', n, page.name, n.name + ' (main component)', 'Oblivion logo', { inInstance: false })
      }
      var artFlag = n.getPluginData('oblivionArt'), topic = isShowcasePage(page) ? topicFor(n) : null
      if (hasImageFill(n) && !insidePageCard(n) && ['picto', 'usage', 'editor'].indexOf(artFlag) === -1 && !(artFlag === 'collage' && !topic)) {
        if (isShowcasePage(page)) add('image', n, page.name, n.name, topic ? 'Oblivion editor mock-up: ' + topic : 'Oblivion component collage', { topic: topic, w: Math.round(n.width), h: Math.round(n.height), inInstance: inInst })
        else if (!insideComponentish(n)) add('usage', n, page.name, n.name, 'Pictogram of ' + page.name.replace(/[❖☐]/g, '').trim(), { comp: page.name, w: Math.round(n.width), h: Math.round(n.height) })
      }
      if (BRAND_TEST.test(n.name) && !(n.type === 'TEXT' && n.autoRename)) add('name', n, page.name, n.name, rebrand(n.name), { inInstance: inInst })
      if ((n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && !(n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET')) {
        if (BRAND_TEST.test(n.description || '')) add('doc', n, page.name, n.description, rebrand(n.description))
        var links = n.documentationLinks || []
        if (links.some(function (l) { return BRAND_TEST.test(l.uri) })) add('doc', n, page.name, links.map(function (l) { return l.uri }).join(' '), 'documentation link removed', { docLink: true })
      }
    }
  }

  // Variables and styles
  progress('Scanning variables and styles…')
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  cols.forEach(function (c) { if (BRAND_TEST.test(c.name)) add('variable', null, 'Variables', c.name, rebrand(c.name), { collectionId: c.id }) })
  var vars = await figma.variables.getLocalVariablesAsync()
  vars.forEach(function (v) {
    var hit = BRAND_TEST.test(v.name) || BRAND_TEST.test(v.description || '')
    if (v.resolvedType === 'STRING') Object.keys(v.valuesByMode).forEach(function (m) { if (BRAND_TEST.test(String(v.valuesByMode[m]))) hit = true })
    if (hit) add('variable', null, 'Variables', v.name, rebrand(v.name), { variableId: v.id })
  })
  var styles = [].concat(await figma.getLocalPaintStylesAsync(), await figma.getLocalTextStylesAsync(), await figma.getLocalEffectStylesAsync(), await figma.getLocalGridStylesAsync())
  styles.forEach(function (s) {
    if (BRAND_TEST.test(s.name) || BRAND_TEST.test(s.description || '')) add('style', null, 'Styles', s.name, rebrand(s.name), { styleId: s.id })
  })

  return { fileName: figma.root.name, fileNameHit: BRAND_TEST.test(figma.root.name), items: items }
}

var fontCache = {}
async function loadFontsFor(node) {
  if (node.hasMissingFont) return false
  var fonts = node.getRangeAllFontNames(0, node.characters.length)
  for (var i = 0; i < fonts.length; i++) {
    var k = fonts[i].family + '|' + fonts[i].style
    if (!fontCache[k]) { await figma.loadFontAsync(fonts[i]); fontCache[k] = 1 }
  }
  return true
}

// Replaces text while keeping each piece's original styling (font, colour, size).
async function rebrandText(node) {
  if (!BRAND_TEST.test(node.characters)) return 'skip'
  if (!(await loadFontsFor(node))) return 'font'
  try {
    var segs = node.getStyledTextSegments(['hyperlink'])
    segs.forEach(function (s) {
      if (s.hyperlink && s.hyperlink.type === 'URL' && BRAND_TEST.test(s.hyperlink.value)) node.setRangeHyperlink(s.start, s.end, null)
    })
  } catch (e) {}
  var text = node.characters
  var matches = []
  var re = new RegExp(BRAND_RE.source, 'gi')
  var m
  while ((m = re.exec(text)) !== null) matches.push({ index: m.index, length: m[0].length, repl: replacementFor(m[0]) })
  for (var i = matches.length - 1; i >= 0; i--) {
    var mt = matches[i]
    node.insertCharacters(mt.index, mt.repl, 'AFTER')
    node.deleteCharacters(mt.index + mt.repl.length, mt.index + mt.repl.length + mt.length)
  }
  return 'done'
}

async function applyBrand(items, progress) {
  var result = { done: 0, skipped: 0, fonts: 0, failed: 0, notes: [] }
  var ok = function () { result.done++ }
  // Main layers first, then layers inside instances (many will already be fixed by then).
  var ordered = items.filter(function (i) { return !i.inInstance }).concat(items.filter(function (i) { return i.inInstance }))
  for (var k = 0; k < ordered.length; k++) {
    var it = ordered[k]
    if (k % 50 === 0) progress('Replacing… ' + k + ' / ' + ordered.length)
    try {
      if (it.kind === 'logo' || it.kind === 'image' || it.kind === 'usage') { continue }
      if (it.kind === 'variable') {
        if (it.collectionId) { var c = await figma.variables.getVariableCollectionByIdAsync(it.collectionId); if (c) { c.name = rebrand(c.name); ok() } }
        else {
          var v = await figma.variables.getVariableByIdAsync(it.variableId)
          if (v) {
            v.name = rebrand(v.name)
            v.description = rebrand(v.description || '')
            if (v.resolvedType === 'STRING') Object.keys(v.valuesByMode).forEach(function (mode) {
              var val = v.valuesByMode[mode]
              if (typeof val === 'string') v.setValueForMode(mode, rebrand(val))
            })
            ok()
          }
        }
        continue
      }
      if (it.kind === 'style') {
        var s = await figma.getStyleByIdAsync(it.styleId)
        if (s) { s.name = rebrand(s.name); s.description = rebrand(s.description || ''); ok() }
        continue
      }
      var node = await figma.getNodeByIdAsync(it.id)
      if (!node) { result.skipped++; continue }
      if (it.kind === 'page' || it.kind === 'name') { node.name = rebrand(node.name); ok() }
      else if (it.kind === 'link' && it.reaction) {
        var kept = (node.reactions || []).map(function (r) {
          var acts = (r.actions || (r.action ? [r.action] : [])).filter(function (a) { return !(a && a.type === 'URL' && BRAND_TEST.test(a.url || '')) })
          return { trigger: r.trigger, actions: acts }
        }).filter(function (r) { return r.actions.length })
        await node.setReactionsAsync(kept)
        ok()
      }
      else if (it.kind === 'link') {
        var removed = false
        if (await loadFontsFor(node)) {
          node.getStyledTextSegments(['hyperlink']).forEach(function (sg) {
            if (sg.hyperlink && sg.hyperlink.type === 'URL' && BRAND_TEST.test(sg.hyperlink.value)) { node.setRangeHyperlink(sg.start, sg.end, null); removed = true }
          })
          if (BRAND_TEST.test(node.characters)) await rebrandText(node)
        } else result.fonts++
        if (removed) ok(); else result.skipped++
      }
      else if (it.kind === 'text') {
        var r = await rebrandText(node)
        if (r === 'done') ok(); else if (r === 'font') result.fonts++; else result.skipped++
      } else if (it.kind === 'doc') {
        if (it.docLink) node.documentationLinks = []
        else node.description = rebrand(node.description || '')
        ok()
      }
    } catch (e) {
      result.failed++
      if (result.notes.length < 5) result.notes.push((it.before || '').slice(0, 40) + ': ' + ((e && e.message) || e))
    }
  }
  return result
}

async function selectNode(id) {
  var node = await figma.getNodeByIdAsync(id)
  if (!node) return
  var page = node
  while (page && page.type !== 'PAGE') page = page.parent
  if (page) await figma.setCurrentPageAsync(page)
  figma.currentPage.selection = [node]
  figma.viewport.scrollAndZoomIntoView([node])
}

function firstColor(node) {
  var all = [node].concat('findAll' in node ? node.findAll(function () { return true }) : [])
  for (var i = 0; i < all.length; i++) {
    var paints = all[i].fills
    if (Array.isArray(paints)) for (var j = 0; j < paints.length; j++) if (paints[j].type === 'SOLID') return toHex(paints[j].color, 1)
  }
  return '#111111'
}

function darkestColor(node) {
  var all = [node].concat('findAll' in node ? node.findAll(function () { return true }) : [])
  var best = null, bestL = 2
  all.forEach(function (n) {
    var paints = n.fills
    if (!Array.isArray(paints)) return
    paints.forEach(function (p) {
      if (p.type !== 'SOLID') return
      var l = 0.2126 * p.color.r + 0.7152 * p.color.g + 0.0722 * p.color.b
      if (l < bestL) { bestL = l; best = p.color }
    })
  })
  return best ? toHex(best, 1) : '#0B0B0B'
}

async function loadBrandFont() {
  var options = [{ family: 'Urbanist', style: 'SemiBold' }, { family: 'Urbanist', style: 'Medium' }, { family: 'Inter', style: 'Semi Bold' }, { family: 'Inter', style: 'Regular' }]
  for (var i = 0; i < options.length; i++) {
    try { await figma.loadFontAsync(options[i]); return options[i] } catch (e) {}
  }
  return null
}

function markSvg(color, accent) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-dasharray="40 10.3" transform="rotate(-50 12 12)"/><circle cx="12" cy="12" r="2.6" fill="' + accent + '"/></svg>'
}

// Builds "◎ Oblivion" (or just the mark for square spaces) at a given height.
async function buildLogo(height, width, color) {
  var accent = '#5BE36B'
  var mark = figma.createNodeFromSvg(markSvg(color, accent))
  mark.name = 'Oblivion mark'
  var wide = width / height > 2.2
  if (!wide) {
    var s = Math.min(width, height)
    mark.resize(s, s)
    return mark
  }
  mark.resize(height, height)
  var font = await loadBrandFont()
  var row = figma.createFrame()
  row.name = 'Oblivion logo'
  row.layoutMode = 'HORIZONTAL'
  row.counterAxisAlignItems = 'CENTER'
  row.itemSpacing = Math.round(height * 0.28)
  row.fills = []
  row.primaryAxisSizingMode = 'AUTO'
  row.counterAxisSizingMode = 'AUTO'
  row.appendChild(mark)
  if (font) {
    var t = figma.createText()
    t.fontName = font
    t.characters = 'Oblivion'
    t.fontSize = Math.round(height * 0.78)
    t.letterSpacing = { unit: 'PERCENT', value: -2 }
    t.fills = [{ type: 'SOLID', color: hexToRgb(color) }]
    row.appendChild(t)
  }
  return row
}
function hexToRgb(hex) {
  var h = hex.replace('#', '')
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }
}

// Swaps a logo for the Oblivion logo. The old artwork is hidden, never deleted.
async function swapLogo(id) {
  var node = await figma.getNodeByIdAsync(id)
  if (!node) return 'Layer not found.'
  if (insideInstance(node)) return 'This logo sits inside a component instance. Swap it in the main component instead.'
  var color = darkestColor(node)
  var logo = await buildLogo(node.height, node.width, color)

  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    // Main logo component: hide its old layers and put the new logo inside, so every instance updates.
    var target = node.type === 'COMPONENT_SET' ? (node.defaultVariant || node.children[0]) : node
    var sets = node.type === 'COMPONENT_SET' ? node.children : [target]
    for (var i = 0; i < sets.length; i++) {
      var comp = sets[i]
      comp.children.forEach(function (ch) { ch.visible = false })
      var copy = i === 0 ? logo : logo.clone()
      comp.appendChild(copy)
      if (!(comp.layoutMode && comp.layoutMode !== 'NONE')) {
        copy.x = 0
        copy.y = Math.max(0, (comp.height - copy.height) / 2)
      }
    }
    node.setPluginData('oblivionLogo', '1')
    return 'ok'
  }

  var parent = node.parent
  parent.insertChild(parent.children.indexOf(node) + 1, logo)
  if (!(parent.layoutMode && parent.layoutMode !== 'NONE')) {
    logo.x = node.x
    logo.y = node.y + (node.height - logo.height) / 2
  }
  node.visible = false
  node.name = 'Old logo (hidden)'
  return 'ok'
}

// Puts Oblivion artwork (drawn by the plugin window) into an image layer.
async function applyImage(id, bytes) {
  var node = await figma.getNodeByIdAsync(id)
  if (!node || !('fills' in node) || !Array.isArray(node.fills)) return 'skip'
  var image = figma.createImage(new Uint8Array(bytes))
  node.fills = node.fills.map(function (p) {
    if (p.type !== 'IMAGE') return p
    return { type: 'IMAGE', scaleMode: 'FILL', imageHash: image.hash, opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false }
  })
  node.setPluginData('oblivionArt', '1')
  return 'ok'
}


// ─────────────────────────────────────────────────────────────
// OBLIVION LOOK: page backgrounds + re-colouring artwork in our palette
// (the same palette as the product pitch: black canvas, dark cards, neon green)
// ─────────────────────────────────────────────────────────────
var CANVAS = '#050505'
var NEUTRALS = ['#050505', '#0B0B0B', '#111111', '#161616', '#1D1D1D', '#262626', '#333333', '#4A4A4A', '#6B6B6B', '#8A8A8A', '#B0B0B0', '#D4D4D4', '#EDEDED']
var GREEN = '#5BE36B', RED = '#FF6B5B', AMBER = '#F5B544', BLUE = '#7C9CFF'

function lum(c) { return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b }
function hsl(c) {
  var max = Math.max(c.r, c.g, c.b), min = Math.min(c.r, c.g, c.b), l = (max + min) / 2, d = max - min, h = 0, s = 0
  if (d > 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === c.r) h = ((c.g - c.b) / d + (c.g < c.b ? 6 : 0)) * 60
    else if (max === c.g) h = ((c.b - c.r) / d + 2) * 60
    else h = ((c.r - c.g) / d + 4) * 60
  }
  return { h: h, s: s, l: l }
}
// Light UI → Oblivion dark UI. Neutrals are flipped onto our grey ramp; colours snap to our accents.
function oblivionColor(c) {
  var x = hsl(c)
  if (x.s > 0.35 && x.l > 0.18 && x.l < 0.85) {
    if (x.h >= 80 && x.h <= 175) return hexToRgb(GREEN)
    if (x.h < 20 || x.h > 335) return hexToRgb(RED)
    if (x.h >= 20 && x.h < 60) return hexToRgb(AMBER)
    return hexToRgb(BLUE)
  }
  var L = lum(c)
  var hex = L > 0.96 ? '#111111'   // white surfaces → dark cards
    : L > 0.85 ? '#262626'         // light fills, borders, skeleton bars
    : L > 0.7 ? '#333333'
    : L > 0.5 ? '#6B6B6B'          // mid greys → muted
    : L > 0.3 ? '#8A8A8A'
    : L > 0.15 ? '#B0B0B0'         // secondary text
    : '#EDEDED'                    // dark text → light text
  return hexToRgb(hex)
}
function mapPaints(paints) {
  return paints.map(function (p) {
    if (p.type === 'SOLID') return { type: 'SOLID', color: oblivionColor(p.color), opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false, blendMode: p.blendMode || 'NORMAL' }
    if (p.type && p.type.indexOf('GRADIENT') === 0) {
      return { type: p.type, gradientTransform: p.gradientTransform, opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false,
        gradientStops: p.gradientStops.map(function (st) { var c = oblivionColor(st.color); return { position: st.position, color: { r: c.r, g: c.g, b: c.b, a: st.color.a } } }) }
    }
    return p
  })
}
function recolorNode(n) {
  if ('fills' in n) {
    if (Array.isArray(n.fills)) { if (n.fills.length) n.fills = mapPaints(n.fills) }
    else if (n.type === 'TEXT') {
      n.getStyledTextSegments(['fills']).forEach(function (seg) { n.setRangeFills(seg.start, seg.end, mapPaints(seg.fills)) })
    }
  }
  if ('strokes' in n && Array.isArray(n.strokes) && n.strokes.length) n.strokes = mapPaints(n.strokes)
}
function recolorTree(root) {
  var nodes = [root].concat('findAll' in root ? root.findAll(function () { return true }) : [])
  var done = 0
  nodes.forEach(function (n) { try { recolorNode(n); done++ } catch (e) {} })
  return done
}
function setPageBackgrounds() {
  var rgb = hexToRgb(CANVAS)
  figma.root.children.forEach(function (page) { page.backgrounds = [{ type: 'SOLID', color: rgb, opacity: 1, visible: true }] })
  return figma.root.children.length
}
// The overview cards (PageCard) each show a small illustration component. Re-skin those illustrations.
async function recolorOverviewThumbs(progress) {
  var mains = {}
  var cards = figma.root.findAll(function (n) { return n.type === 'INSTANCE' && /^pagecard$/i.test(n.name) })
  for (var i = 0; i < cards.length; i++) {
    var img = cards[i].findOne(function (n) { return n.type === 'INSTANCE' && /^image$/i.test(n.name) })
    if (!img) continue
    var main = await img.getMainComponentAsync()
    if (main && !main.remote && !mains[main.id]) mains[main.id] = main
  }
  var ids = Object.keys(mains), count = 0
  for (var k = 0; k < ids.length; k++) {
    if (k % 10 === 0) progress('Re-skinning thumbnails… ' + k + ' / ' + ids.length)
    if (mains[ids[k]].getPluginData('oblivionSkin')) continue
    recolorTree(mains[ids[k]])
    mains[ids[k]].setPluginData('oblivionSkin', '1')
    count++
  }
  return count
}


// ─────────────────────────────────────────────────────────────
// REAL LOGO SWAP: one "Oblivion Logo" component, swapped into every Nuxt logo instance
// ─────────────────────────────────────────────────────────────
async function findOblivionLogo() {
  var savedId = figma.root.getPluginData('oblivionLogoId')
  var node = savedId ? await figma.getNodeByIdAsync(savedId) : null
  if (!node || node.removed) {
    var brandPage = figma.root.children.find(function (p) { return p.getPluginData('oblivionBrandPage') === '1' })
    if (brandPage) { await brandPage.loadAsync(); node = brandPage.findOne(function (n) { return n.type === 'COMPONENT' && n.getPluginData('oblivionLogoMain') === '1' }) }
  }
  if (node) figma.root.setPluginData('oblivionLogoId', node.id)
  return node
}
async function ensureOblivionLogo() {
  var existing = await findOblivionLogo()
  if (existing) return existing
  var page = figma.root.children.find(function (p) { return p.getPluginData('oblivionBrandPage') === '1' })
  if (!page) { page = figma.createPage(); page.name = '◎ Oblivion Brand'; page.setPluginData('oblivionBrandPage', '1') }
  var comp = figma.createComponent()
  comp.name = 'Oblivion Logo'
  comp.layoutMode = 'HORIZONTAL'
  comp.primaryAxisSizingMode = 'AUTO'
  comp.counterAxisSizingMode = 'AUTO'
  comp.counterAxisAlignItems = 'CENTER'
  comp.itemSpacing = 7
  comp.fills = []
  var mark = figma.createNodeFromSvg(markSvg('#0B0B0B', '#5BE36B'))
  mark.name = 'Mark'
  mark.resize(24, 24)
  comp.appendChild(mark)
  var font = await loadBrandFont()
  if (font) {
    var t = figma.createText()
    t.fontName = font
    t.characters = 'Oblivion'
    t.fontSize = 19
    t.letterSpacing = { unit: 'PERCENT', value: -2 }
    t.fills = [{ type: 'SOLID', color: hexToRgb('#0B0B0B') }]
    t.name = 'Wordmark'
    comp.appendChild(t)
  }
  page.appendChild(comp)
  comp.setPluginData('oblivionLogoMain', '1')
  figma.root.setPluginData('oblivionLogoId', comp.id)
  return comp
}

function isNuxtLogoMain(main) {
  if (!main || main.getPluginData('oblivionLogoMain') === '1') return false
  var name = main.name, parent = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : ''
  return /^\s*(nuxt\s*)?logo\s*$/i.test(name) || /^\s*(nuxt\s*)?logo\s*$/i.test(parent) || /nuxt/i.test(name) || /nuxt/i.test(parent)
}

async function replaceAllLogos(progress) {
  var ours = await ensureOblivionLogo()
  var result = { swapped: 0, failed: 0 }
  var instances = figma.root.findAll(function (n) { return n.type === 'INSTANCE' && /logo|nuxt/i.test(n.name) })
  // Main components first (fixes every copy at once), then anything still pointing at the old logo.
  instances.sort(function (a, b) { return (insideInstance(a) ? 1 : 0) - (insideInstance(b) ? 1 : 0) })
  for (var i = 0; i < instances.length; i++) {
    if (i % 25 === 0) progress('Swapping logos… ' + i + ' / ' + instances.length)
    var inst = instances[i]
    try {
      if (inst.removed) continue
      var main = await inst.getMainComponentAsync()
      if (!isNuxtLogoMain(main)) continue
      var h = inst.height
      inst.swapComponent(ours)
      if (h > 0 && Math.abs(inst.height - h) > 1) { try { inst.rescale(h / inst.height) } catch (e) {} }
      result.swapped++
    } catch (e) { result.failed++ }
  }
  // The version badge next to the logo in the page headers ("v4.0.0" is Nuxt's version)
  var headers = figma.root.findAll(function (n) { return (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && /structural-component-header/i.test(n.name) })
  for (var k = 0; k < headers.length; k++) {
    var texts = headers[k].findAll(function (n) { return n.type === 'TEXT' && /^v4\.\d+\.\d+$/.test(n.characters.trim()) })
    for (var j = 0; j < texts.length; j++) {
      try { if (await loadFontsFor(texts[j])) texts[j].characters = 'v1.0.0' } catch (e) {}
    }
  }
  return result
}

// ─────────────────────────────────────────────────────────────
// COMPONENT THUMBNAILS: each overview card shows its own component, in Oblivion colours
// ─────────────────────────────────────────────────────────────
var compCache = {}
function squash(s) { return String(s).replace(/[❖☐◎]/g, '').replace(/\s+/g, '').toLowerCase() }
function findComponentFor(title) {
  var key = squash(title)
  if (compCache[key] !== undefined) return compCache[key]
  var page = figma.root.children.find(function (p) { return squash(p.name) === key })
  var found = null
  if (page) {
    var isMain = function (n) { return n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && !(n.parent && n.parent.type === 'COMPONENT_SET')) }
    found = page.findOne(function (n) { return isMain(n) && squash(n.name) === key })
      || page.findOne(function (n) { return isMain(n) && squash(n.name).indexOf(key) === 0 })
      || page.findOne(function (n) { return isMain(n) && !/^_|structural/i.test(n.name) })
  }
  compCache[key] = found
  return found
}

async function renderThumb(title, w, h) {
  var aspect = w / h
  var frame = figma.createFrame()
  frame.name = 'oblivion-thumb-temp'
  frame.fills = [{ type: 'SOLID', color: hexToRgb('#0B0B0B') }]
  frame.clipsContent = true
  frame.x = -100000; frame.y = -100000
  figma.currentPage.appendChild(frame)
  var comp = findComponentFor(title)
  var made = false
  if (comp) {
    try {
      var base = comp.type === 'COMPONENT_SET' ? (comp.defaultVariant || comp.children[0]) : comp
      var inst = base.createInstance()
      frame.appendChild(inst)
      recolorTree(inst)
      var fw = Math.max(inst.width * 1.35, inst.height * 1.45 * aspect, 120)
      var fh = fw / aspect
      frame.resize(fw, fh)
      inst.x = (fw - inst.width) / 2
      inst.y = (fh - inst.height) / 2
      made = true
    } catch (e) { made = false }
  }
  if (!made) {
    frame.resize(w, h)
    var font = await loadBrandFont()
    if (font) {
      var t = figma.createText()
      t.fontName = font; t.characters = title; t.fontSize = Math.round(h * 0.14)
      t.fills = [{ type: 'SOLID', color: hexToRgb('#EDEDED') }]
      frame.appendChild(t)
      t.x = (w - t.width) / 2; t.y = (h - t.height) / 2
    }
  }
  // A thin green glow line at the bottom, like the pitch cards
  var line = figma.createRectangle()
  line.resize(frame.width, Math.max(2, frame.height * 0.012))
  line.y = frame.height - line.height
  line.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: { r: 0.36, g: 0.89, b: 0.42, a: 0 } }, { position: 0.5, color: { r: 0.36, g: 0.89, b: 0.42, a: 0.9 } }, { position: 1, color: { r: 0.36, g: 0.89, b: 0.42, a: 0 } }] }]
  frame.appendChild(line)
  var scale = Math.max(0.25, Math.min(4, (w * 2) / frame.width))
  var bytes = await frame.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } })
  frame.remove()
  return { bytes: bytes, real: made }
}

// Renders one pictogram (from pictos.js) at the card's size and returns PNG bytes.
async function renderPicto(title, w, h) {
  var node = figma.createNodeFromSvg(PICTO.svg(title))
  node.x = -100000; node.y = -100000
  figma.currentPage.appendChild(node)
  var scale = Math.max(0.5, Math.min(4, (w * 2) / node.width))
  var bytes = await node.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } })
  node.remove()
  return bytes
}

async function renderComponentThumbs(progress) {
  var cards = figma.root.findAll(function (n) { return n.type === 'INSTANCE' && /^pagecard$/i.test(n.name) })
  var result = { cards: cards.length, real: 0, text: 0, failed: 0, notes: [] }
  var cache = {}
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i]
    progress('Drawing component thumbnails… ' + (i + 1) + ' / ' + cards.length)
    try {
      var titleNode = card.findOne(function (n) { return n.type === 'TEXT' && /^title$/i.test(n.name) })
      if (!titleNode) continue
      var title = titleNode.characters.trim()
      var target = card.findOne(function (n) { return hasImageFill(n) }) || card.findOne(function (n) { return /^image$/i.test(n.name) })
      if (!target || !('fills' in target)) continue
      var k = title + '|' + Math.round(target.width)
      if (!cache[k]) cache[k] = figma.createImage(await renderPicto(title, target.width, target.height)).hash
      target.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: cache[k] }]
      target.setPluginData('oblivionArt', 'picto')
      if (PICTO.has(title)) result.real++; else { result.text++; if (result.notes.length < 8) result.notes.push(title) }
    } catch (e) { result.failed++; if (result.notes.length < 8) result.notes.push('error: ' + ((e && e.message) || e)) }
  }
  return result
}


// Renders an SVG to PNG and puts it into a layer's image fill (other fills are kept).
async function svgToImageHash(svg, w) {
  var node = figma.createNodeFromSvg(svg)
  node.x = -100000; node.y = -100000
  figma.currentPage.appendChild(node)
  var scale = Math.max(0.5, Math.min(3, 1600 / Math.max(1, node.width), (w * 2) / node.width))
  var bytes = await node.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } })
  node.remove()
  return figma.createImage(bytes).hash
}
function setImage(node, hash) {
  var had = false
  var fills = node.fills.map(function (p) {
    if (p.type !== 'IMAGE') return p
    had = true
    return { type: 'IMAGE', scaleMode: 'FILL', imageHash: hash, opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false }
  })
  node.fills = had ? fills : fills.concat([{ type: 'IMAGE', scaleMode: 'FILL', imageHash: hash }])
}
async function replaceImages(items, progress) {
  var res = { collage: 0, usage: 0, failed: 0 }
  var list = items.filter(function (i) { return i.kind === 'image' || i.kind === 'usage' })
  for (var i = 0; i < list.length; i++) {
    var it = list[i]
    progress('Replacing images… ' + (i + 1) + ' / ' + list.length)
    try {
      var node = await figma.getNodeByIdAsync(it.id)
      if (!node || !('fills' in node) || !Array.isArray(node.fills)) continue
      var w = Math.max(40, node.width), h = Math.max(30, node.height)
      var svg = it.kind === 'usage' ? PICTO.svg(it.comp, w, h) : it.topic ? PICTO.editor(w, h, it.topic) : PICTO.collage(w, h, i)
      setImage(node, await svgToImageHash(svg, w))
      node.setPluginData('oblivionArt', it.kind === 'usage' ? 'usage' : it.topic ? 'editor' : 'collage')
      // The old green "Highlight" boxes pointed at parts of the Nuxt screenshot; hide them (not deleted).
      if (it.topic && node.parent && 'children' in node.parent) node.parent.children.forEach(function (sib) { if (sib !== node && /highlight/i.test(sib.name)) sib.visible = false })
      if (it.kind === 'usage') res.usage++; else res.collage++
    } catch (e) { res.failed++ }
  }
  return res
}

// Text and groups sitting straight on a showcase page (like the Welcome cover) were dark-on-light;
// on the new black canvas they get the Oblivion palette. Components are never touched.
function recolorFloating() {
  var count = 0
  figma.root.children.forEach(function (page) {
    if (!isShowcasePage(page)) return
    page.children.forEach(function (n) {
      if (n.getPluginData('oblivionFloat')) return
      var bare = n.type === 'TEXT' || n.type === 'GROUP' || (n.type === 'FRAME' && !(Array.isArray(n.fills) && n.fills.some(function (f) { return f.visible !== false && (f.opacity === undefined || f.opacity > 0.2) })))
      if (!bare) return
      if ('findOne' in n && n.findOne(function (k) { return k.type === 'COMPONENT' || k.type === 'COMPONENT_SET' })) return
      recolorTree(n)
      n.setPluginData('oblivionFloat', '1')
      count++
    })
  })
  return count
}

// Page headers: the "v4.0.0" badge is overridden in every copy, so fix each copy too.
async function fixVersionBadges() {
  var n = 0
  var texts = figma.root.findAll(function (t) { return t.type === 'TEXT' && /^v4\.\d+\.\d+$/.test(t.characters.trim()) })
  for (var i = 0; i < texts.length; i++) {
    var p = texts[i], inHeader = false
    while (p && p.type !== 'PAGE') { if (/structural-component-header/i.test(p.name)) { inHeader = true; break } p = p.parent }
    if (!inHeader) continue
    try { if (await loadFontsFor(texts[i])) { texts[i].characters = 'v1.0.0'; n++ } } catch (e) {}
  }
  return n
}

// One button: words, logos, page backgrounds and thumbnails. (Images are drawn by the window and arrive separately.)
async function makeItOblivion(items, opts, progress) {
  var summary = { text: null, logos: 0, pages: 0, thumbs: 0 }
  if (opts.text) summary.text = await applyBrand(items, progress)
  if (opts.logos) { summary.logos = (await replaceAllLogos(progress)).swapped; summary.badges = await fixVersionBadges() }
  if (opts.images) summary.images = await replaceImages(items, progress)
  if (opts.pages) { progress('Painting page backgrounds…'); summary.pages = setPageBackgrounds(); summary.floating = recolorFloating() }
  if (opts.thumbs) { var th = await renderComponentThumbs(progress); summary.thumbs = th.real + th.text; summary.thumbsReal = th.real; summary.thumbNotes = th.notes; summary.thumbsFailed = th.failed }
  return summary
}



// ─────────────────────────────────────────────────────────────
// OBLIVION DARK THEME (token-driven)
// Primitives collection with the Oblivion palette → semantic --ui-* variables' Dark mode
// point at them → every documentation frame is switched to Dark mode.
// ─────────────────────────────────────────────────────────────
var OB_PRIMS = {
  'neutral/950': '#050505', 'neutral/900': '#0B0B0B', 'neutral/850': '#111111', 'neutral/800': '#161616', 'neutral/750': '#1D1D1D',
  'neutral/700': '#262626', 'neutral/600': '#333333', 'neutral/500': '#4A4A4A', 'neutral/450': '#6B6B6B', 'neutral/400': '#8A8A8A',
  'neutral/300': '#B0B0B0', 'neutral/200': '#D4D4D4', 'neutral/100': '#EDEDED',
  'green/950': '#1B3A20', 'green/600': '#3CB04B', 'green/500': '#5BE36B', 'green/400': '#86EE92',
  'red/500': '#FF6B5B', 'amber/500': '#F5B544', 'blue/500': '#7C9CFF'
}
var DARK_MAP = {
  '--ui-bg': 'neutral/900', '--ui-bg-muted': 'neutral/850', '--ui-bg-elevated': 'neutral/800', '--ui-bg-accented': 'neutral/700', '--ui-bg-inverted': 'neutral/100',
  '--ui-border': 'neutral/700', '--ui-border-muted': 'neutral/750', '--ui-border-accented': 'neutral/600', '--ui-border-inverted': 'neutral/100',
  '--ui-text-dimmed': 'neutral/450', '--ui-text-muted': 'neutral/400', '--ui-text-toned': 'neutral/300', '--ui-text': 'neutral/200',
  '--ui-text-highlighted': 'neutral/100', '--ui-text-inverted': 'neutral/950',
  '--ui-primary': 'green/500', '--ui-success': 'green/500', '--ui-error': 'red/500', '--ui-warning': 'amber/500', '--ui-info': 'blue/500'
}

async function ensurePrimitives() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var col = cols.find(function (c) { return c.name === 'Oblivion · Primitives' })
  if (!col) { col = figma.variables.createVariableCollection('Oblivion · Primitives'); col.renameMode(col.modes[0].modeId, 'Value') }
  var existing = await figma.variables.getLocalVariablesAsync('COLOR')
  var out = {}
  Object.keys(OB_PRIMS).forEach(function (name) {
    var v = existing.find(function (x) { return x.variableCollectionId === col.id && x.name === name })
    if (!v) v = figma.variables.createVariable(name, col, 'COLOR')
    v.setValueForMode(col.modes[0].modeId, hexToRgb(OB_PRIMS[name]))
    out[name] = v
  })
  return out
}

async function applyOblivionDark(dry, progress) {
  progress('Dark theme: reading variables…'); await tick()
  var res = { mapped: 0, alpha: 0, frames: 0, skipped: 0, error: null }
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var colById = {}; cols.forEach(function (c) { colById[c.id] = c })
  var vars = await figma.variables.getLocalVariablesAsync('COLOR')
  var darkOf = function (v) { var c = colById[v.variableCollectionId]; return c ? c.modes.find(function (m) { return /dark/i.test(m.name) }) : null }
  var lastOf = function (v) { return v.name.split('/').pop().trim() }
  var targets = vars.filter(function (v) { return DARK_MAP[lastOf(v)] && darkOf(v) })
  if (!targets.length) { res.error = 'No --ui-* variables with a Dark mode were found.'; return res }
  var prims = dry ? null : await ensurePrimitives()
  var touched = {}

  // a) Dark-mode values → Oblivion primitives (skips ones already linked)
  for (var i = 0; i < targets.length; i++) {
    var v = targets[i], dm = darkOf(v)
    res.mapped++
    touched[v.variableCollectionId] = true
    if (dry) continue
    var want = prims[DARK_MAP[lastOf(v)]].id, cur = v.valuesByMode[dm.modeId]
    if (cur && cur.type === 'VARIABLE_ALIAS' && cur.id === want) continue
    progress('Dark theme: tokens ' + (i + 1) + ' / ' + targets.length); await tick()
    v.setValueForMode(dm.modeId, figma.variables.createVariableAlias(prims[DARK_MAP[lastOf(v)]]))
  }
  // b) Transparent variants, e.g. alpha/--ui-bg-elevated-50 → same colour at 50 %
  var alphas = vars.filter(function (v) { var m = lastOf(v).match(/^(--ui-[a-z-]+?)-(\d{1,3})$/); return m && DARK_MAP[m[1]] && darkOf(v) })
  for (var j = 0; j < alphas.length; j++) {
    var av = alphas[j], m = lastOf(av).match(/^(--ui-[a-z-]+?)-(\d{1,3})$/)
    res.alpha++
    touched[av.variableCollectionId] = true
    if (dry) continue
    var c = hexToRgb(OB_PRIMS[DARK_MAP[m[1]]]), want2 = { r: c.r, g: c.g, b: c.b, a: Math.min(1, parseInt(m[2], 10) / 100) }
    var cur2 = av.valuesByMode[darkOf(av).modeId]
    if (cur2 && cur2.r !== undefined && Math.abs(cur2.r - want2.r) < 0.002 && Math.abs((cur2.a === undefined ? 1 : cur2.a) - want2.a) < 0.002) continue
    if (j % 10 === 0) { progress('Dark theme: transparent tokens ' + (j + 1) + ' / ' + alphas.length); await tick() }
    av.setValueForMode(darkOf(av).modeId, want2)
  }
  // c) Documentation frames → Dark, one frame at a time with a pause after each
  var semCols = Object.keys(touched).map(function (id) { return colById[id] })
  var pages = figma.root.children
  for (var pi = 0; pi < pages.length; pi++) {
    var frames = pages[pi].children.filter(function (n) { return n.type === 'FRAME' || n.type === 'SECTION' })
    for (var fi = 0; fi < frames.length; fi++) {
      var fr = frames[fi]
      res.frames++
      if (dry) continue
      var modes = fr.explicitVariableModes || {}
      var need = semCols.filter(function (col) { return modes[col.id] !== darkOf({ variableCollectionId: col.id }).modeId })
      if (!need.length) { res.skipped++; continue }
      progress('Dark theme: page ' + (pi + 1) + ' / ' + pages.length + ' · ' + pages[pi].name.trim() + ' · frame ' + (fi + 1) + ' / ' + frames.length)
      await tick()
      need.forEach(function (col) { try { fr.setExplicitVariableModeForCollection(col, darkOf({ variableCollectionId: col.id }).modeId) } catch (e) {} })
      await tick()
    }
  }
  // d) The Oblivion logo follows the theme
  if (!dry) {
    progress('Dark theme: logo colours…'); await tick()
    var textVar = vars.find(function (v) { return lastOf(v) === '--ui-text-highlighted' })
    var logo = await findOblivionLogo()
    if (textVar && logo) {
      var bind = function (paint) { return figma.variables.setBoundVariableForPaint(paint, 'color', textVar) }
      logo.findAll(function () { return true }).forEach(function (n) {
        try {
          if (n.type === 'TEXT') n.fills = [bind({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } })]
          else if ('strokes' in n && Array.isArray(n.strokes) && n.strokes.length) n.strokes = n.strokes.map(function (p) { return p.type === 'SOLID' ? bind(p) : p })
        } catch (e) {}
      })
    }
  }
  return res
}

// ─────────────────────────────────────────────────────────────
// FAST ENGINE: works page by page, pauses often so Figma never freezes,
// and only looks at the layer types each step needs.
// dry = true  → count what would change (Scan)
// dry = false → change it (Make it Oblivion)
// ─────────────────────────────────────────────────────────────
function tick() { return new Promise(function (res) { setTimeout(res, 0) }) }
function ancestorMatches(node, re) { var p = node.parent; while (p && p.type !== 'PAGE') { if (re.test(p.name)) return true; p = p.parent } return false }
function brandLinkIn(t) {
  var hl = t.hyperlink
  if (hl === figma.mixed) return t.getStyledTextSegments(['hyperlink']).some(function (sg) { return sg.hyperlink && sg.hyperlink.type === 'URL' && BRAND_TEST.test(sg.hyperlink.value) })
  return !!(hl && hl.type === 'URL' && BRAND_TEST.test(hl.value))
}
function removeBrandLinks(t) {
  t.getStyledTextSegments(['hyperlink']).forEach(function (sg) {
    if (sg.hyperlink && sg.hyperlink.type === 'URL' && BRAND_TEST.test(sg.hyperlink.value)) t.setRangeHyperlink(sg.start, sg.end, null)
  })
}

async function runAll(opts, progress, dry) {
  progress('Loading pages…'); await tick()
  await figma.loadAllPagesAsync()
  var R = { text: 0, names: 0, links: 0, badges: 0, docs: 0, vars: 0, logos: 0, images: 0, usage: 0, editors: 0, thumbs: 0, pages: 0, floating: 0, fonts: 0, failed: 0, samples: [], notes: [] }
  var sample = function (kind, before, after, where, id) { if (R.samples.length < 250) R.samples.push({ kind: kind, before: String(before).slice(0, 120), after: String(after).slice(0, 120), where: where, id: id || null }) }
  var fail = function (e) { R.failed++; if (R.notes.length < 6) R.notes.push((e && e.message) || String(e)) }
  var pages = figma.root.children, imageJobs = []

  for (var pi = 0; pi < pages.length; pi++) {
    var page = pages[pi], where = page.name.trim()
    progress('Page ' + (pi + 1) + ' / ' + pages.length + ': ' + where)
    await tick()

    if (opts.text && BRAND_TEST.test(page.name)) { sample('page', page.name, rebrand(page.name), where); if (!dry) page.name = rebrand(page.name); R.names++ }

    // 1. Text: words, links, version badges
    var texts = page.findAllWithCriteria({ types: ['TEXT'] })
    for (var ti = 0; ti < texts.length; ti++) {
      if (ti % 400 === 0) await tick()
      var t = texts[ti], chars = t.characters
      var hasBrand = opts.text && BRAND_TEST.test(chars)
      var linkHit = false
      if (opts.text) { try { linkHit = brandLinkIn(t) } catch (e) {} }
      var isBadge = opts.logos && /^v4\.\d+\.\d+$/.test(chars.trim()) && ancestorMatches(t, /structural-component-header/i)
      if (!hasBrand && !linkHit && !isBadge) continue
      if (hasBrand) sample('text', chars, rebrand(chars), where, t.id)
      else if (linkHit) sample('link', chars, 'link removed', where, t.id)
      if (dry) { if (hasBrand) R.text++; if (linkHit) R.links++; if (isBadge) R.badges++; continue }
      try {
        if (!(await loadFontsFor(t))) { R.fonts++; continue }
        if (linkHit) { removeBrandLinks(t); R.links++ }
        if (hasBrand) { await rebrandText(t); R.text++ }
        if (isBadge) { t.characters = 'v1.0.0'; R.badges++ }
      } catch (e) { fail(e) }
    }

    // 2. Layer names
    if (opts.text) {
      var named = page.findAll(function (n) { return BRAND_TEST.test(n.name) && !(n.type === 'TEXT' && n.autoRename) })
      for (var ni = 0; ni < named.length; ni++) {
        var nn = named[ni]
        sample('name', nn.name, rebrand(nn.name), where, nn.id)
        R.names++
        if (!dry) { try { nn.name = rebrand(nn.name) } catch (e) {} }
      }
    }

    // 3. Images (collected now, drawn later)
    if (opts.images) {
      var showcase = isShowcasePage(page)
      var cands = page.findAllWithCriteria({ types: showcase ? ['RECTANGLE', 'FRAME', 'ELLIPSE'] : ['RECTANGLE'] })
      for (var ci = 0; ci < cands.length; ci++) {
        if (ci % 500 === 0) await tick()
        var cn = cands[ci]
        if (!hasImageFill(cn)) continue
        var flag = cn.getPluginData('oblivionArt')
        if (flag === 'picto' || flag === 'usage' || flag === 'editor' || insidePageCard(cn)) continue
        if (showcase) {
          var topic = topicFor(cn)
          if (flag === 'collage' && !topic) continue
          imageJobs.push({ node: cn, kind: topic ? 'editor' : 'collage', topic: topic })
          sample('image', cn.name, topic ? 'editor mock-up: ' + topic : 'component collage', where, cn.id)
        } else {
          if (insideComponentish(cn)) continue
          imageJobs.push({ node: cn, kind: 'usage', comp: page.name })
          sample('usage', cn.name, 'pictogram of ' + page.name.replace(/[❖☐]/g, '').trim(), where, cn.id)
        }
      }
    }
  }

  // 4. Component descriptions + documentation links, and click actions in the page header/footer
  if (opts.text) {
    progress('Component docs and links…'); await tick()
    var comps = figma.root.findAllWithCriteria({ types: ['COMPONENT', 'COMPONENT_SET'] })
    for (var k = 0; k < comps.length; k++) {
      var cm = comps[k]
      if (cm.type === 'COMPONENT' && cm.parent && cm.parent.type === 'COMPONENT_SET') continue
      try {
        if (BRAND_TEST.test(cm.description || '')) { R.docs++; if (!dry) cm.description = rebrand(cm.description) }
        var dl = cm.documentationLinks || []
        if (dl.some(function (l) { return BRAND_TEST.test(l.uri) })) { R.docs++; if (!dry) cm.documentationLinks = [] }
        if (/structural-component/i.test(cm.name)) {
          var withReactions = [cm].concat(cm.findAll(function (n) { return 'reactions' in n && n.reactions && n.reactions.length > 0 }))
          for (var w = 0; w < withReactions.length; w++) {
            var node = withReactions[w], rs = node.reactions || []
            var hit = rs.some(function (r) { return (r.actions || (r.action ? [r.action] : [])).some(function (a) { return a && a.type === 'URL' && BRAND_TEST.test(a.url || '') }) })
            if (!hit) continue
            R.links++
            if (!dry) {
              var kept = rs.map(function (r) { return { trigger: r.trigger, actions: (r.actions || (r.action ? [r.action] : [])).filter(function (a) { return !(a && a.type === 'URL' && BRAND_TEST.test(a.url || '')) }) } }).filter(function (r) { return r.actions.length })
              try { await node.setReactionsAsync(kept) } catch (e) { fail(e) }
            }
          }
        }
      } catch (e) { fail(e) }
    }

    // 5. Variables and styles
    progress('Variables and styles…'); await tick()
    var cols = await figma.variables.getLocalVariableCollectionsAsync()
    cols.forEach(function (c) { if (BRAND_TEST.test(c.name)) { R.vars++; if (!dry) c.name = rebrand(c.name) } })
    var vars = await figma.variables.getLocalVariablesAsync()
    vars.forEach(function (v) {
      var hit = BRAND_TEST.test(v.name) || BRAND_TEST.test(v.description || '')
      if (!hit) return
      R.vars++
      if (!dry) { try { v.name = rebrand(v.name); v.description = rebrand(v.description || '') } catch (e) {} }
    })
    var styles = [].concat(await figma.getLocalPaintStylesAsync(), await figma.getLocalTextStylesAsync(), await figma.getLocalEffectStylesAsync(), await figma.getLocalGridStylesAsync())
    styles.forEach(function (st) {
      if (!(BRAND_TEST.test(st.name) || BRAND_TEST.test(st.description || ''))) return
      R.vars++
      if (!dry) { st.name = rebrand(st.name); st.description = rebrand(st.description || '') }
    })
  }

  // 6. Logos (swap every Nuxt logo instance to the Oblivion Logo component)
  var instances = null
  if (opts.logos || opts.thumbs) {
    progress('Finding logos and overview cards…'); await tick()
    instances = figma.root.findAllWithCriteria({ types: ['INSTANCE'] })
  }
  if (opts.logos) {
    var logoInst = instances.filter(function (n) { return /logo|nuxt/i.test(n.name) && !/pagelogos/i.test(n.name) })
    logoInst.sort(function (a, b) { return (insideInstance(a) ? 1 : 0) - (insideInstance(b) ? 1 : 0) })
    var ours = dry ? null : await ensureOblivionLogo()
    for (var li = 0; li < logoInst.length; li++) {
      if (li % 20 === 0) { progress('Logos… ' + li + ' / ' + logoInst.length); await tick() }
      var inst = logoInst[li]
      try {
        if (inst.removed) continue
        var main = await inst.getMainComponentAsync()
        if (!isNuxtLogoMain(main)) continue
        R.logos++
        if (dry) { if (R.logos <= 3) sample('logo', inst.name, 'Oblivion Logo', 'instance', inst.id); continue }
        var h = inst.height
        inst.swapComponent(ours)
        if (h > 0 && Math.abs(inst.height - h) > 1) { try { inst.rescale(h / inst.height) } catch (e) {} }
      } catch (e) { fail(e) }
    }
  }

  // 7. Images
  if (opts.images) {
    for (var ij = 0; ij < imageJobs.length; ij++) {
      var job = imageJobs[ij]
      if (job.kind === 'usage') R.usage++; else if (job.kind === 'editor') R.editors++; else R.images++
      if (dry) continue
      progress('Drawing images… ' + (ij + 1) + ' / ' + imageJobs.length); await tick()
      try {
        var nd = job.node, iw = Math.max(40, nd.width), ih = Math.max(30, nd.height)
        var svg = job.kind === 'usage' ? PICTO.svg(job.comp, iw, ih) : job.kind === 'editor' ? PICTO.editor(iw, ih, job.topic) : PICTO.collage(iw, ih, ij)
        setImage(nd, await svgToImageHash(svg, iw))
        nd.setPluginData('oblivionArt', job.kind)
        if (job.kind === 'editor' && nd.parent && 'children' in nd.parent) nd.parent.children.forEach(function (sib) { if (sib !== nd && /highlight/i.test(sib.name)) sib.visible = false })
      } catch (e) { fail(e) }
    }
  }

  // 8. Overview cards
  if (opts.thumbs) {
    var cards = instances.filter(function (n) { return /^pagecard$/i.test(n.name) })
    var cache = {}
    for (var qi = 0; qi < cards.length; qi++) {
      var card = cards[qi]
      R.thumbs++
      if (dry) continue
      if (qi % 5 === 0) { progress('Overview cards… ' + (qi + 1) + ' / ' + cards.length); await tick() }
      try {
        var tn = card.findOne(function (n) { return n.type === 'TEXT' && /^title$/i.test(n.name) })
        var target = card.findOne(function (n) { return hasImageFill(n) }) || card.findOne(function (n) { return /^image$/i.test(n.name) })
        if (!tn || !target || !('fills' in target)) continue
        var title = tn.characters.trim(), key2 = title + '|' + Math.round(target.width)
        if (!cache[key2]) cache[key2] = await svgToImageHash(PICTO.svg(title, target.width, target.height), target.width)
        target.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: cache[key2] }]
        target.setPluginData('oblivionArt', 'picto')
      } catch (e) { fail(e) }
    }
  }

  // 10. Oblivion dark theme through tokens
  if (opts.dark) { var dk = await applyOblivionDark(dry, progress); R.darkVars = dk.mapped + dk.alpha; R.darkFrames = dk.frames; if (dk.error) R.notes.push(dk.error) }

  // 9. Page backgrounds + readable text on the black canvas
  if (opts.pages) {
    R.pages = pages.length
    if (!dry) { progress('Painting page backgrounds…'); await tick(); setPageBackgrounds(); progress('Making text on the canvas readable…'); await tick(); R.floating = recolorFloating() }
  }
  return R
}








// ==V5C-BEGIN==
// ═════════════════════════════════════════════════════════════
// CLEAN-UP (memory): remove our leftovers and re-draw generated images at 1×
// ═════════════════════════════════════════════════════════════
async function v5Clean(pageId, progress) {
  var page = await figma.getNodeByIdAsync(pageId)
  var S = { temp: 0, hidden: 0, images: 0, failed: 0, notes: [] }
  var fail = function (e) { S.failed++; if (S.notes.length < 4) S.notes.push((e && e.message) || String(e)) }
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 2); await tick()
  await page.loadAsync()

  // 1. Temporary drawing layers left off-canvas by interrupted runs
  progress('Removing leftovers…', 10); await tick()
  page.children.slice().forEach(function (n) {
    if (n.x <= -90000 && n.y <= -90000) { try { n.remove(); S.temp++ } catch (e) { fail(e) } }
  })

  // 2. Layers we hid instead of deleting: old logos, tutorial highlight boxes
  var hidden = page.findAll(function (n) { return n.visible === false && (/^old logo \(hidden\)$/i.test(n.name) || /highlight/i.test(n.name)) })
  for (var h = 0; h < hidden.length; h++) {
    var n = hidden[h]
    if (n.removed || insideInstance(n)) continue
    if (/highlight/i.test(n.name)) {
      var sib = n.parent && 'children' in n.parent ? n.parent.children : []
      var nearArt = sib.some(function (s) { return s.getPluginData && s.getPluginData('oblivionArt') === 'editor' })
      if (!nearArt) continue
    }
    try { n.remove(); S.hidden++ } catch (e) { fail(e) }
  }

  progress('Done', 100)
  return S
}
// ==V5C-END==

// ==V5F-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2: FOUNDATIONS: typography (Urbanist headings + Inter body) and radius
// ═════════════════════════════════════════════════════════════
var F_SOURCE = /^(dm sans|dm sans 9pt|public sans)$/i   // Nuxt's fonts that get replaced (icon/symbol fonts are left alone)
var F_HEADING_MIN = 24                                   // 24px and up → Urbanist
var F_WEIGHTS = [['thin', 100], ['extralight', 200], ['extra light', 200], ['ultralight', 200], ['light', 300], ['regular', 400], ['normal', 400], ['book', 400],
  ['medium', 500], ['semibold', 600], ['semi bold', 600], ['demibold', 600], ['extrabold', 800], ['extra bold', 800], ['ultrabold', 800], ['bold', 700], ['black', 900], ['heavy', 900]]
var F_NAMES = {
  Inter: { 100: 'Thin', 200: 'Extra Light', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold', 800: 'Extra Bold', 900: 'Black' },
  Urbanist: { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }
}
function fWeightOf(styleName) {
  var s = String(styleName).toLowerCase().replace(/\d+pt\s*/g, '').replace(/italic/g, '').trim()
  for (var i = 0; i < F_WEIGHTS.length; i++) if (s.indexOf(F_WEIGHTS[i][0]) !== -1 && !(F_WEIGHTS[i][0] === 'bold' && /semi|extra|ultra|demi/.test(s))) return F_WEIGHTS[i][1]
  return 400
}
function fTarget(fontName, size) {
  var family = size >= F_HEADING_MIN ? 'Urbanist' : 'Inter'
  return { family: family, style: F_NAMES[family][fWeightOf(fontName.style)] }
}
var fLoaded = {}
async function fLoad(font) {
  var k = font.family + '|' + font.style
  if (fLoaded[k] === undefined) { try { await figma.loadFontAsync(font); fLoaded[k] = true } catch (e) { fLoaded[k] = false } }
  return fLoaded[k]
}

// One-time: font variables, text styles, radius variables
async function v5Foundations(progress) {
  var R = { fontVars: 0, headingVar: false, styles: 0, radius: 0, skipped: [] }
  var note = function (t) { if (R.skipped.length < 8) R.skipped.push(t) }
  progress('Loading Inter and Urbanist…'); await tick()
  for (var w = 100; w <= 900; w += 100) { await fLoad({ family: 'Inter', style: F_NAMES.Inter[w] }); await fLoad({ family: 'Urbanist', style: F_NAMES.Urbanist[w] }) }

  // 1. Font-family variables: body → Inter, plus a new heading variable → Urbanist
  var strVars = await figma.variables.getLocalVariablesAsync('STRING')
  var bodyVars = strVars.filter(function (v) { return /font-?family$/i.test(v5Last(v)) && !/heading/i.test(v.name) })
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var headingVar = strVars.find(function (v) { return /font-?family\/heading$/i.test(v.name) })
  for (var i = 0; i < bodyVars.length; i++) {
    var bv = bodyVars[i]
    progress('Font variable → Inter: ' + bv.name); await tick()
    var modes = Object.keys(bv.valuesByMode)
    for (var m = 0; m < modes.length; m++) { if (await v5Safe(R, bv.name, function () { bv.setValueForMode(modes[m], 'Inter') })) R.fontVars++ }
    if (!headingVar) {
      var col = cols.find(function (c) { return c.id === bv.variableCollectionId })
      var group = bv.name.indexOf('/') !== -1 ? bv.name.slice(0, bv.name.lastIndexOf('/') + 1) : 'font-family/'
      try { headingVar = figma.variables.createVariable(group + 'heading', col, 'STRING') } catch (e) { note('heading variable: ' + e.message) }
    }
  }
  if (headingVar) {
    var hm = Object.keys(headingVar.valuesByMode).length ? Object.keys(headingVar.valuesByMode) : []
    var hcol = cols.find(function (c) { return c.id === headingVar.variableCollectionId })
    if (hcol) hm = hcol.modes.map(function (x) { return x.modeId })
    for (var h = 0; h < hm.length; h++) await v5Safe(R, 'heading font', function () { headingVar.setValueForMode(hm[h], 'Urbanist') })
    R.headingVar = true
  }
  var bodyVar = bodyVars[0] || null

  // 2. Text styles: Urbanist for 24px+, Inter below; keep weights, keep the variable links
  var styles = await figma.getLocalTextStylesAsync()
  for (var s = 0; s < styles.length; s++) {
    var st = styles[s]
    if (s % 5 === 0) { progress('Text styles ' + (s + 1) + ' / ' + styles.length); await tick() }
    try {
      if (!F_SOURCE.test(st.fontName.family) && st.fontName.family !== 'Inter' && st.fontName.family !== 'Urbanist') continue
      var target = fTarget(st.fontName, st.fontSize)
      if (!(await fLoad(target))) { note('font not available: ' + target.family + ' ' + target.style); continue }
      await fLoad(st.fontName)
      var bound = st.boundVariables && st.boundVariables.fontFamily
      if (bound) { try { st.setBoundVariable('fontFamily', null) } catch (e) {} }
      await withFonts(function () { st.fontName = target })
      var link = target.family === 'Urbanist' ? headingVar : bodyVar
      if (link) { try { st.setBoundVariable('fontFamily', link) } catch (e) {} }
      R.styles++
    } catch (e) { note(st.name + ': ' + ((e && e.message) || e)) }
  }

  // 3. Radius: a softer Oblivion scale (base 6px)
  var nums = await figma.variables.getLocalVariablesAsync('FLOAT')
  var BASE = 6
  var SCALE = { none: 0, xs: 4, sm: 6, md: 8, lg: 10, xl: 12, '2xl': 16, '3xl': 24, '4xl': 32, full: 9999 }
  for (var n = 0; n < nums.length; n++) {
    var nv = nums[n], last = v5Last(nv), val = null
    if (/^--ui-radius$/i.test(last)) val = BASE
    else {
      var calc = last.match(/var\(--ui-radius\)\s*\*\s*([\d.,]+)/i)
      if (calc) val = Math.round(BASE * parseFloat(calc[1].replace(',', '.')))
      else { var mm = last.match(/^rounded-([a-z0-9]+)$/i); if (mm && SCALE[mm[1].toLowerCase()] !== undefined) val = SCALE[mm[1].toLowerCase()] }
    }
    if (val === null) continue
    progress('Radius: ' + last + ' → ' + val + 'px'); await tick()
    var nm2 = Object.keys(nv.valuesByMode)
    for (var k = 0; k < nm2.length; k++) await v5Safe(R, last, function () { nv.setValueForMode(nm2[k], val) })
    R.radius++
  }
  return R
}

// Per page: text layers that set their own font (not through a style or variable)
async function v5Fonts(pageId, progress) {
  var page = await figma.getNodeByIdAsync(pageId)
  var S = { text: 0, segments: 0, skipped: 0, cleaned: 0, failed: 0, notes: [] }
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 2); await tick()
  await page.loadAsync()
  // Clean-up while we're here: leftovers from interrupted runs (top level only, so it's instant)
  page.children.slice().forEach(function (n) { if (n.x <= -90000 && n.y <= -90000) { try { n.remove(); S.cleaned++ } catch (e) {} } })
  if (isShowcasePage(page)) {
    page.findAll(function (n) { return n.visible === false && /^old logo \(hidden\)$/i.test(n.name) }).forEach(function (n) { try { n.remove(); S.cleaned++ } catch (e) {} })
  }
  var texts = page.findAllWithCriteria({ types: ['TEXT'] })
  for (var i = 0; i < texts.length; i++) {
    if (i % 400 === 0) { progress('Fonts ' + i + ' / ' + texts.length, 5 + Math.round(93 * i / Math.max(1, texts.length))); await tick() }
    var t = texts[i]
    if (insideInstance(t)) continue // instances follow their main components
    // Quick skips without reading every run of text
    var fn = t.fontName
    if (fn !== figma.mixed && !F_SOURCE.test(fn.family)) continue
    if (typeof t.textStyleId === 'string' && t.textStyleId) continue
    try {
      var segs = t.getStyledTextSegments(['fontName', 'fontSize', 'textStyleId'])
      var todo = segs.filter(function (sg) { return !sg.textStyleId && F_SOURCE.test(sg.fontName.family) })
      if (!todo.length) continue
      if (t.boundVariables && t.boundVariables.fontFamily) { S.skipped++; continue } // a variable already decides the font
      if (!(await loadFontsFor(t))) { S.skipped++; continue }
      for (var j = 0; j < todo.length; j++) {
        var sg = todo[j], target = fTarget(sg.fontName, sg.fontSize)
        if (!(await fLoad(target))) continue
        await withFonts(function () { t.setRangeFontName(sg.start, sg.end, target) })
        S.segments++
      }
      S.text++
    } catch (e) { S.failed++; if (S.notes.length < 4) S.notes.push((e && e.message) || String(e)) }
  }
  progress('Done', 100)
  return S
}
// ==V5F-END==

// ═════════════════════════════════════════════════════════════
// V5 ENGINE: page-by-page, resumable, token-first theming
// The window drives a queue: themes first, then one page per request.
// Nothing loads more than the page being worked on.
// ═════════════════════════════════════════════════════════════

// ── Oblivion palette (WCAG-checked) ──
var V5_PRIMS = {
  'neutral/0': '#FFFFFF', 'neutral/50': '#FAFAFA', 'neutral/100': '#F4F4F4', 'neutral/150': '#EDEDED', 'neutral/200': '#E6E6E6',
  'neutral/250': '#D4D4D4', 'neutral/300': '#B0B0B0', 'neutral/400': '#929292', 'neutral/450': '#8C8C8C', 'neutral/500': '#858585',
  'neutral/550': '#6E6E6E', 'neutral/600': '#666666', 'neutral/650': '#5C5C5C', 'neutral/700': '#404040', 'neutral/800': '#262626',
  'neutral/850': '#1D1D1D', 'neutral/900': '#161616', 'neutral/925': '#111111', 'neutral/950': '#0B0B0B', 'neutral/1000': '#050505',
  'green/50': '#EEFDF0', 'green/100': '#D7FADC', 'green/200': '#B0F4B9', 'green/300': '#86EE92', 'green/400': '#6FE97D', 'green/500': '#5BE36B',
  'green/600': '#22B03A', 'green/700': '#15803D', 'green/800': '#146530', 'green/900': '#12512A', 'green/950': '#072E14',
  'red/600': '#DC2626', 'red/400': '#FF6B5B', 'amber/700': '#B45309', 'amber/400': '#F5B544', 'blue/600': '#2563EB', 'blue/400': '#7C9CFF'
}
var V5_LIGHT = {
  '--ui-bg': 'neutral/0', '--ui-bg-muted': 'neutral/50', '--ui-bg-elevated': 'neutral/100', '--ui-bg-accented': 'neutral/200', '--ui-bg-inverted': 'neutral/950',
  '--ui-border': 'neutral/200', '--ui-border-muted': 'neutral/100', '--ui-border-accented': 'neutral/450', '--ui-border-inverted': 'neutral/950',
  '--ui-text-dimmed': 'neutral/550', '--ui-text-muted': 'neutral/650', '--ui-text-toned': 'neutral/700', '--ui-text': 'neutral/800',
  '--ui-text-highlighted': 'neutral/950', '--ui-text-inverted': 'neutral/0',
  '--ui-primary': 'green/700', '--ui-success': 'green/700', '--ui-error': 'red/600', '--ui-warning': 'amber/700', '--ui-info': 'blue/600'
}
var V5_DARK = {
  '--ui-bg': 'neutral/950', '--ui-bg-muted': 'neutral/925', '--ui-bg-elevated': 'neutral/900', '--ui-bg-accented': 'neutral/800', '--ui-bg-inverted': 'neutral/150',
  '--ui-border': 'neutral/800', '--ui-border-muted': 'neutral/850', '--ui-border-accented': 'neutral/600', '--ui-border-inverted': 'neutral/150',
  '--ui-text-dimmed': 'neutral/500', '--ui-text-muted': 'neutral/400', '--ui-text-toned': 'neutral/300', '--ui-text': 'neutral/250',
  '--ui-text-highlighted': 'neutral/150', '--ui-text-inverted': 'neutral/950',
  '--ui-primary': 'green/500', '--ui-success': 'green/500', '--ui-error': 'red/400', '--ui-warning': 'amber/400', '--ui-info': 'blue/400'
}
// Nuxt's Tailwind ramps → Oblivion ramps (step for step)
var V5_NEUTRAL_RAMP = { 50: 'neutral/50', 100: 'neutral/100', 200: 'neutral/200', 300: 'neutral/250', 400: 'neutral/400', 500: 'neutral/550', 600: 'neutral/650', 700: 'neutral/700', 800: 'neutral/800', 900: 'neutral/900', 950: 'neutral/950' }
var V5_GREEN_RAMP = { 50: 'green/50', 100: 'green/100', 200: 'green/200', 300: 'green/300', 400: 'green/400', 500: 'green/500', 600: 'green/600', 700: 'green/700', 800: 'green/800', 900: 'green/900', 950: 'green/950' }

function v5Lum(hex) {
  var c = hexToRgb(hex)
  var f = function (x) { return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4) }
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
}
function v5Contrast(a, b) { var x = v5Lum(a), y = v5Lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }


// Figma won't change a token if text that uses it has a font that isn't loaded yet.
// When it names the font, load it and try again (as many times as needed).
var v5FontsLoaded = {}
async function withFonts(fn) {
  for (var attempt = 0; attempt < 25; attempt++) {
    try { return await fn() } catch (e) {
      var msg = (e && e.message) || String(e)
      var m = msg.match(/family:\s*"([^"]+)",\s*style:\s*"([^"]+)"/)
      if (!m) throw e
      var key = m[1] + '|' + m[2]
      if (v5FontsLoaded[key]) throw e
      try { await figma.loadFontAsync({ family: m[1], style: m[2] }); v5FontsLoaded[key] = true }
      catch (e2) { throw new Error('The font "' + m[1] + ' ' + m[2] + '" is not available on this computer') }
    }
  }
  throw new Error('Too many fonts needed for one change')
}

// A token that still can't change (e.g. a font missing on this computer) is noted and skipped, not fatal.
async function v5Safe(report, label, fn) {
  try { await withFonts(fn); return true } catch (e) { if (report.skipped.length < 8) report.skipped.push(label + ': ' + ((e && e.message) || e)); return false }
}
var V5 = { semantic: null, light: null, dark: null, roles: null }
function v5Last(v) { return v.name.split('/').pop().trim() }

async function v5LoadTokens() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var vars = await figma.variables.getLocalVariablesAsync('COLOR')
  var bg = vars.find(function (v) { return v5Last(v) === '--ui-bg' })
  if (!bg) return false
  V5.semantic = cols.find(function (c) { return c.id === bg.variableCollectionId })
  V5.light = V5.semantic.modes.find(function (m) { return /light/i.test(m.name) }) || V5.semantic.modes[0]
  V5.dark = V5.semantic.modes.find(function (m) { return /dark/i.test(m.name) })
  V5.roles = {}
  vars.forEach(function (v) { if (v.variableCollectionId === V5.semantic.id && /^--ui-/.test(v5Last(v)) && !V5.roles[v5Last(v)]) V5.roles[v5Last(v)] = v })
  return true
}

// STEP 0: themes (variables only; no extra page is loaded for this)
async function v5Themes(progress) {
  var report = { primitives: 0, remapped: 0, light: 0, dark: 0, alpha: 0, checks: [], error: null, skipped: [] }
  if (!(await v5LoadTokens())) { report.error = 'Could not find the --ui-bg variable.'; return report }
  if (!V5.dark) { report.error = 'The theme collection has no Dark mode.'; return report }
  progress('Creating Oblivion primitives…'); await tick()
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var pcol = cols.find(function (c) { return c.name === 'Oblivion · Primitives' })
  if (!pcol) { pcol = figma.variables.createVariableCollection('Oblivion · Primitives'); pcol.renameMode(pcol.modes[0].modeId, 'Value') }
  var all = await figma.variables.getLocalVariablesAsync('COLOR')
  var prim = {}
  var names = Object.keys(V5_PRIMS)
  for (var i = 0; i < names.length; i++) {
    var nm = names[i]
    var v = all.find(function (x) { return x.variableCollectionId === pcol.id && x.name === nm })
    if (!v) v = figma.variables.createVariable(nm, pcol, 'COLOR')
    await v5Safe(report, nm, function () { v.setValueForMode(pcol.modes[0].modeId, hexToRgb(V5_PRIMS[nm])) })
    prim[nm] = v; report.primitives++
    if (i % 8 === 0) { progress('Oblivion primitives ' + (i + 1) + ' / ' + names.length); await tick() }
  }
  // Nuxt's colour ramps (Slate, Gray, Green, Emerald…) become Oblivion's
  var re = /(slate|gray|grey|zinc|neutral|stone|green|emerald)\s*\/\s*(\d{2,3})$/i
  var ramps = all.filter(function (v) { return v.variableCollectionId !== pcol.id && re.test(v.name) })
  for (var r = 0; r < ramps.length; r++) {
    var rv = ramps[r], m = rv.name.match(re)
    var map = /green|emerald/i.test(m[1]) ? V5_GREEN_RAMP : V5_NEUTRAL_RAMP
    var target = map[parseInt(m[2], 10)]
    if (!target) continue
    var rmodes = Object.keys(rv.valuesByMode)
    for (var rm = 0; rm < rmodes.length; rm++) await v5Safe(report, rv.name, function () { rv.setValueForMode(rmodes[rm], hexToRgb(V5_PRIMS[target])) })
    report.remapped++
    if (r % 10 === 0) { progress('Re-colouring Nuxt ramps ' + (r + 1) + ' / ' + ramps.length); await tick() }
  }
  // Semantic tokens: Light + Dark
  var roleNames = Object.keys(V5_LIGHT)
  for (var k = 0; k < roleNames.length; k++) {
    var role = roleNames[k], sv = V5.roles[role]
    if (!sv) continue
    progress('Theme tokens: ' + role); await tick()
    await v5Safe(report, role, function () { sv.setValueForMode(V5.light.modeId, figma.variables.createVariableAlias(prim[V5_LIGHT[role]])) }); report.light++
    await v5Safe(report, role, function () { sv.setValueForMode(V5.dark.modeId, figma.variables.createVariableAlias(prim[V5_DARK[role]])) }); report.dark++
  }
  // Transparent variants (alpha/--ui-bg-elevated-50 …)
  var alphas = all.filter(function (v) { var mm = v5Last(v).match(/^(--ui-[a-z-]+?)-(\d{1,3})$/); return mm && V5_LIGHT[mm[1]] })
  for (var a = 0; a < alphas.length; a++) {
    var av = alphas[a], am = v5Last(av).match(/^(--ui-[a-z-]+?)-(\d{1,3})$/), op = Math.min(1, parseInt(am[2], 10) / 100)
    var col2 = cols.find(function (c) { return c.id === av.variableCollectionId })
    if (!col2) continue
    for (var mi = 0; mi < col2.modes.length; mi++) {
      var md = col2.modes[mi], src = /dark/i.test(md.name) ? V5_DARK : V5_LIGHT
      var c = hexToRgb(V5_PRIMS[src[am[1]]])
      await v5Safe(report, av.name, function () { av.setValueForMode(md.modeId, { r: c.r, g: c.g, b: c.b, a: op }) })
    }
    report.alpha++
    if (a % 10 === 0) { progress('Transparent tokens ' + (a + 1) + ' / ' + alphas.length); await tick() }
  }
  // Accessibility report (WCAG AA)
  var pairs = [['Body text', '--ui-text', '--ui-bg', 4.5], ['Muted text', '--ui-text-muted', '--ui-bg', 4.5], ['Dimmed text', '--ui-text-dimmed', '--ui-bg', 4.5],
    ['Muted text on cards', '--ui-text-muted', '--ui-bg-elevated', 4.5], ['Primary as text', '--ui-primary', '--ui-bg', 4.5], ['Text on primary', '--ui-text-inverted', '--ui-primary', 4.5],
    ['Input borders', '--ui-border-accented', '--ui-bg', 3]]
  pairs.forEach(function (p) {
    var l = v5Contrast(V5_PRIMS[V5_LIGHT[p[1]]], V5_PRIMS[V5_LIGHT[p[2]]]), d = v5Contrast(V5_PRIMS[V5_DARK[p[1]]], V5_PRIMS[V5_DARK[p[2]]])
    report.checks.push({ name: p[0], light: Math.round(l * 100) / 100, dark: Math.round(d * 100) / 100, min: p[3], pass: l >= p[3] && d >= p[3] })
  })
  return report
}

// Hard-coded colours → the matching theme token
var V5_EXACT_TEXT = { '#EDEDED': '--ui-text-highlighted', '#D4D4D4': '--ui-text', '#B0B0B0': '--ui-text-toned', '#8A8A8A': '--ui-text-muted', '#6B6B6B': '--ui-text-dimmed', '#5BE36B': '--ui-primary' }
var V5_EXACT_FILL = { '#050505': '--ui-bg', '#0B0B0B': '--ui-bg', '#111111': '--ui-bg-muted', '#161616': '--ui-bg-elevated', '#1D1D1D': '--ui-bg-elevated', '#262626': '--ui-bg-accented', '#333333': '--ui-border-accented', '#5BE36B': '--ui-primary' }
function v5RoleFor(color, kind) {
  var hex = toHex(color, 1)
  if (kind === 'text' && V5_EXACT_TEXT[hex]) return V5_EXACT_TEXT[hex]
  if (kind !== 'text' && V5_EXACT_FILL[hex]) return V5_EXACT_FILL[hex]
  var x = hsl(color), Lr = lum(color)
  if (x.s > 0.35 && x.l > 0.15 && x.l < 0.85) return (x.h >= 80 && x.h <= 175) ? '--ui-primary' : null // other colours stay as they are
  if (kind === 'text') return Lr > 0.9 ? '--ui-text-inverted' : Lr < 0.2 ? '--ui-text-highlighted' : Lr < 0.35 ? '--ui-text' : Lr < 0.5 ? '--ui-text-toned' : Lr < 0.62 ? '--ui-text-muted' : '--ui-text-dimmed'
  if (kind === 'stroke') return Lr > 0.93 ? '--ui-border-muted' : Lr > 0.8 ? '--ui-border' : Lr > 0.45 ? '--ui-border-accented' : '--ui-border-inverted'
  return Lr > 0.985 ? '--ui-bg' : Lr > 0.95 ? '--ui-bg-muted' : Lr > 0.9 ? '--ui-bg-elevated' : Lr > 0.75 ? '--ui-bg-accented' : Lr < 0.2 ? '--ui-bg-inverted' : null
}
function v5BindPaints(paints, kind) {
  var changed = false
  var out = paints.map(function (p) {
    if (p.type !== 'SOLID' || (p.boundVariables && p.boundVariables.color)) return p
    var role = v5RoleFor(p.color, kind), v = role && V5.roles[role]
    if (!v) return p
    changed = true
    return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: p.color, opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false, blendMode: p.blendMode || 'NORMAL' }, 'color', v)
  })
  return changed ? out : null
}
async function v5Tokenize(n) {
  var count = 0
  if (n.getPluginData('oblivionArt') || n.getPluginData('oblivionLogoMain')) return 0
  if ('fills' in n) {
    if (Array.isArray(n.fills) && n.fills.length) { var f = v5BindPaints(n.fills, n.type === 'TEXT' ? 'text' : 'fill'); if (f) { await withFonts(function () { n.fills = f }); count++ } }
    else if (n.type === 'TEXT' && n.fills === figma.mixed) {
      var segs = n.getStyledTextSegments(['fills'])
      for (var i = 0; i < segs.length; i++) { var tf = v5BindPaints(segs[i].fills, 'text'); if (tf) { var sg = segs[i]; await withFonts(function () { n.setRangeFills(sg.start, sg.end, tf) }); count++ } }
    }
  }
  if ('strokes' in n && Array.isArray(n.strokes) && n.strokes.length) { var st = v5BindPaints(n.strokes, 'stroke'); if (st) { await withFonts(function () { n.strokes = st }); count++ } }
  return count
}

// ONE PAGE
async function v5Page(pageId, progress) {
  var page = await figma.getNodeByIdAsync(pageId)
  var S = { text: 0, names: 0, links: 0, badges: 0, logos: 0, images: 0, cards: 0, tokens: 0, fonts: 0, failed: 0, notes: [] }
  var fail = function (e) { S.failed++; if (S.notes.length < 4) S.notes.push((e && e.message) || String(e)) }
  if (!page) throw new Error('Page not found')
  if (!V5.roles) await v5LoadTokens()
  progress('Loading page…', 2); await tick()
  await page.loadAsync()

  // 1. Canvas + Dark theme for the whole page
  progress('Background + dark theme…', 5); await tick()
  try { page.backgrounds = [{ type: 'SOLID', color: hexToRgb('#050505'), opacity: 1, visible: true }] } catch (e) { fail(e) }
  if (V5.semantic && V5.dark) {
    var onPage = false
    try { await withFonts(function () { page.setExplicitVariableModeForCollection(V5.semantic, V5.dark.modeId) }); onPage = true } catch (e) { if (/font/i.test(e.message || '')) fail(e) }
    if (!onPage) {
      var tops = page.children.filter(function (n) { return n.type === 'FRAME' || n.type === 'SECTION' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT' })
      for (var ti = 0; ti < tops.length; ti++) {
        progress('Dark theme: frame ' + (ti + 1) + ' / ' + tops.length, 5 + Math.round(10 * ti / tops.length)); await tick()
        try { await withFonts(function () { tops[ti].setExplicitVariableModeForCollection(V5.semantic, V5.dark.modeId) }) } catch (e) { fail(e) }
      }
    }
  }

  // 2. Text: words, links, badges
  var texts = page.findAllWithCriteria({ types: ['TEXT'] })
  for (var i = 0; i < texts.length; i++) {
    if (i % 200 === 0) { progress('Text ' + i + ' / ' + texts.length, 15 + Math.round(20 * i / Math.max(1, texts.length))); await tick() }
    var t = texts[i], chars = t.characters
    var hasBrand = BRAND_TEST.test(chars), linkHit = false
    try { linkHit = brandLinkIn(t) } catch (e) {}
    var isBadge = /^v4\.\d+\.\d+$/.test(chars.trim()) && ancestorMatches(t, /structural-component-header/i)
    if (!hasBrand && !linkHit && !isBadge) continue
    try {
      if (!(await loadFontsFor(t))) { S.fonts++; continue }
      if (linkHit) { removeBrandLinks(t); S.links++ }
      if (hasBrand) { await rebrandText(t); S.text++ }
      if (isBadge) { t.characters = 'v1.0.0'; S.badges++ }
    } catch (e) { fail(e) }
  }

  // 3. Layer names + page name
  progress('Layer names…', 36); await tick()
  try {
    if (BRAND_TEST.test(page.name)) { page.name = rebrand(page.name); S.names++ }
    page.findAll(function (n) { return BRAND_TEST.test(n.name) && !(n.type === 'TEXT' && n.autoRename) }).forEach(function (n) { try { n.name = rebrand(n.name); S.names++ } catch (e) {} })
  } catch (e) { fail(e) }

  // 4. Logos + overview cards
  progress('Logos and cards…', 40); await tick()
  var insts = page.findAllWithCriteria({ types: ['INSTANCE'] })
  var logoInst = insts.filter(function (n) { return /logo|nuxt/i.test(n.name) && !/pagelogos/i.test(n.name) })
  var ours = null
  if (logoInst.length) { try { ours = await ensureOblivionLogo() } catch (e) { fail(e) } }
  if (logoInst.length && ours) {
    logoInst.sort(function (a, b) { return (insideInstance(a) ? 1 : 0) - (insideInstance(b) ? 1 : 0) })
    for (var li = 0; li < logoInst.length; li++) {
      try {
        var inst = logoInst[li]
        if (inst.removed) continue
        if (!isNuxtLogoMain(await inst.getMainComponentAsync())) continue
        var h = inst.height
        inst.swapComponent(ours)
        if (h > 0 && Math.abs(inst.height - h) > 1) { try { inst.rescale(h / inst.height) } catch (e) {} }
        S.logos++
      } catch (e) { fail(e) }
    }
  }
  var cards = insts.filter(function (n) { return /^pagecard$/i.test(n.name) })
  var cache = {}
  for (var ci = 0; ci < cards.length; ci++) {
    if (ci % 4 === 0) { progress('Overview cards ' + (ci + 1) + ' / ' + cards.length, 42 + Math.round(10 * ci / cards.length)); await tick() }
    try {
      var card = cards[ci]
      var tn = card.findOne(function (n) { return n.type === 'TEXT' && /^title$/i.test(n.name) })
      var target = card.findOne(function (n) { return hasImageFill(n) }) || card.findOne(function (n) { return /^image$/i.test(n.name) })
      if (!tn || !target || !('fills' in target)) continue
      var title = tn.characters.trim(), key = title + '|' + Math.round(target.width)
      if (!cache[key]) cache[key] = await svgToImageHash(PICTO.svg(title, target.width, target.height), target.width)
      target.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: cache[key] }]
      target.setPluginData('oblivionArt', 'picto')
      S.cards++
    } catch (e) { fail(e) }
  }

  // 5. Images
  var showcase = isShowcasePage(page)
  var cands = page.findAllWithCriteria({ types: showcase ? ['RECTANGLE', 'FRAME', 'ELLIPSE'] : ['RECTANGLE'] })
  var jobs = []
  for (var k = 0; k < cands.length; k++) {
    if (k % 500 === 0) await tick()
    var cn = cands[k]
    if (!hasImageFill(cn)) continue
    var flag = cn.getPluginData('oblivionArt')
    if (flag === 'picto' || flag === 'usage' || flag === 'editor' || insidePageCard(cn)) continue
    if (showcase) { var topic = topicFor(cn); if (flag === 'collage' && !topic) continue; jobs.push({ node: cn, kind: topic ? 'editor' : 'collage', topic: topic }) }
    else if (!insideComponentish(cn)) jobs.push({ node: cn, kind: 'usage', comp: page.name })
  }
  for (var j = 0; j < jobs.length; j++) {
    progress('Images ' + (j + 1) + ' / ' + jobs.length, 53 + Math.round(12 * j / jobs.length)); await tick()
    try {
      var job = jobs[j], nd = job.node, iw = Math.max(40, nd.width), ih = Math.max(30, nd.height)
      var svg = job.kind === 'usage' ? PICTO.svg(job.comp, iw, ih) : job.kind === 'editor' ? PICTO.editor(iw, ih, job.topic) : PICTO.collage(iw, ih, j)
      setImage(nd, await svgToImageHash(svg, iw))
      nd.setPluginData('oblivionArt', job.kind)
      if (job.kind === 'editor' && nd.parent && 'children' in nd.parent) nd.parent.children.forEach(function (sib) { if (sib !== nd && /highlight/i.test(sib.name)) sib.visible = false })
      S.images++
    } catch (e) { fail(e) }
  }

  // 6. Every remaining layer: hard-coded colours → theme tokens (instances follow their main components)
  var layers = page.findAllWithCriteria({ types: ['FRAME', 'RECTANGLE', 'ELLIPSE', 'VECTOR', 'TEXT', 'LINE', 'POLYGON', 'STAR', 'BOOLEAN_OPERATION', 'COMPONENT', 'COMPONENT_SET', 'SECTION'] })
  for (var q = 0; q < layers.length; q++) {
    if (q % 250 === 0) { progress('Theming layers ' + q + ' / ' + layers.length, 66 + Math.round(32 * q / Math.max(1, layers.length))); await tick() }
    var ly = layers[q]
    if (insideInstance(ly)) continue
    try { S.tokens += await v5Tokenize(ly) } catch (e) { fail(e) }
  }
  progress('Done', 100)
  return S
}

// ==V6A-BEGIN==
// ═════════════════════════════════════════════════════════════
// V6 AUDIT: reads only. Nothing in the file changes.
// 1) variables  2) one page at a time: every component set / component,
// how its layers use tokens, names, properties, descriptions.
// ═════════════════════════════════════════════════════════════
var V6_GENERIC = /^(Frame|Group|Rectangle|Vector|Ellipse|Line|Instance|Union|Subtract|Intersect|Exclude|Polygon|Star|Image|Text)( \d+)?$/
var V6_RAMP = /(slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)\s*\/\s*(\d{2,3})$/i
var V6_RADIUS_FIELDS = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'cornerRadius']
var V6_SPACE_FIELDS = ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']
var v6VarCache = {}

function v6Hex(c) { return toHex(c, 1) }
function v6Inc(map, key, n) { map[key] = (map[key] || 0) + (n || 1) }
function v6Top(map, n) { return Object.keys(map).sort(function (a, b) { return map[b] - map[a] }).slice(0, n || 8).map(function (k) { return [k, map[k]] }) }
function v6HasOddChars(s) { return /[^\x20-\x7E]/.test(s) }

async function v6VarName(id) {
  if (v6VarCache[id] !== undefined) return v6VarCache[id]
  var name = null
  try { var v = await figma.variables.getVariableByIdAsync(id); if (v) name = v.name } catch (e) {}
  v6VarCache[id] = name || ('(library) ' + id)
  return v6VarCache[id]
}

// ── 1. Variables (no page is loaded) ──
async function v6AuditVars() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var vars = await figma.variables.getLocalVariablesAsync()
  var colById = {}
  cols.forEach(function (c) { colById[c.id] = c })
  var byId = {}
  vars.forEach(function (v) { byId[v.id] = v; v6VarCache[v.id] = v.name })

  function valueOut(val) {
    if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') { var t = byId[val.id]; return { alias: t ? t.name : '(library) ' + val.id } }
    if (val && typeof val === 'object' && 'r' in val) return { hex: v6Hex(val), a: Math.round((val.a === undefined ? 1 : val.a) * 100) / 100 }
    return { value: val }
  }
  function resolve(v, modeId, depth) {
    var col = colById[v.variableCollectionId]
    var val = v.valuesByMode[modeId]
    if (val === undefined && col) val = v.valuesByMode[col.defaultModeId]
    if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') {
      var t = byId[val.id]
      if (!t || depth > 20) return null
      var tc = colById[t.variableCollectionId]
      return resolve(t, tc ? tc.defaultModeId : modeId, depth + 1)
    }
    return val
  }

  var list = [], byName = {}
  var F = { allScopes: 0, noScopes: 0, noDescription: 0, noCodeSyntax: 0, raw: 0, alias: 0, rawRoles: [], rawRamps: [], badNames: [], oddChars: [] }
  vars.forEach(function (v) {
    var col = colById[v.variableCollectionId]
    var values = {}, anyRaw = false
    if (col) col.modes.forEach(function (m) {
      var o = valueOut(v.valuesByMode[m.modeId]); values[m.name] = o
      if (!o.alias) anyRaw = true
      if (v.resolvedType === 'COLOR') { var r = resolve(v, m.modeId, 0); if (r && typeof r === 'object' && 'r' in r) o.resolved = v6Hex(r) }
    })
    var scopes = v.scopes || []
    var cs = v.codeSyntax || {}
    var row = { id: v.id, name: v.name, collection: col ? col.name : '?', type: v.resolvedType, scopes: scopes, codeSyntax: cs, description: v.description || '', hidden: !!v.hiddenFromPublishing, values: values }
    list.push(row)
    ;(byName[v.name] = byName[v.name] || []).push(row)
    if (scopes.indexOf('ALL_SCOPES') !== -1) F.allScopes++
    if (!scopes.length) F.noScopes++
    if (!v.description) F.noDescription++
    if (!cs.WEB) F.noCodeSyntax++
    if (anyRaw) F.raw++; else F.alias++
    var last = v.name.split('/').pop().trim()
    var isPrim = col && /primitives/i.test(col.name)
    if (!isPrim && /^--ui-/.test(last) && anyRaw && v.resolvedType === 'COLOR') F.rawRoles.push(v.name + ' (' + (col ? col.name : '?') + ')')
    if (!isPrim && V6_RAMP.test(v.name) && anyRaw) F.rawRamps.push(v.name + ' (' + (col ? col.name : '?') + ')')
    if (/[.{}*()]/.test(last)) F.badNames.push(v.name)
    if (v6HasOddChars(v.name)) F.oddChars.push(v.name)
  })

  // Same name in more than one collection, with different resolved colours
  var dupes = []
  Object.keys(byName).forEach(function (n) {
    var rows = byName[n]
    if (rows.length < 2) return
    var vals = rows.map(function (r) { var k = Object.keys(r.values)[0]; var o = r.values[k] || {}; return r.collection + ': ' + (o.resolved || o.hex || o.alias || JSON.stringify(o.value)) })
    dupes.push({ name: n, where: vals })
  })

  // Roles the theme engine did not set
  var roleCheck = ['--ui-secondary', '--ui-neutral', '--ui-primary', '--ui-success', '--ui-info', '--ui-warning', '--ui-error'].map(function (r) {
    var row = list.find(function (x) { return x.name.split('/').pop().trim() === r && x.type === 'COLOR' })
    if (!row) return { role: r, found: false }
    var out = { role: r, found: true, collection: row.collection }
    Object.keys(row.values).forEach(function (m) { out[m] = row.values[m].resolved || row.values[m].hex || row.values[m].alias })
    return out
  })

  // Text styles
  var styles = await figma.getLocalTextStylesAsync()
  var ts = styles.map(function (s) { var b = s.boundVariables || {}; return { name: s.name, family: s.fontName.family, style: s.fontName.style, size: s.fontSize, boundFamily: !!b.fontFamily, boundSize: !!b.fontSize, description: s.description || '' } })
  var paintStyles = (await figma.getLocalPaintStylesAsync()).length
  var effectStyles = (await figma.getLocalEffectStylesAsync()).map(function (s) { return s.name })

  return {
    collections: cols.map(function (c) { return { name: c.name, modes: c.modes.map(function (m) { return m.name }), count: c.variableIds.length, hidden: !!c.hiddenFromPublishing } }),
    totals: { variables: vars.length, alias: F.alias, raw: F.raw, allScopes: F.allScopes, noScopes: F.noScopes, noDescription: F.noDescription, noCodeSyntax: F.noCodeSyntax },
    rawRoles: F.rawRoles, rawRamps: F.rawRamps, badNames: F.badNames, oddChars: F.oddChars,
    duplicateNames: dupes, roleCheck: roleCheck,
    textStyles: ts, paintStyles: paintStyles, effectStyles: effectStyles,
    variables: list
  }
}

// ── 2. One page ──
function v6NewStats() {
  return { nodes: 0, fillsBound: 0, fillsRaw: 0, strokesBound: 0, strokesRaw: 0, textMixed: 0, radiusBound: 0, radiusRaw: 0, spaceBound: 0, spaceRaw: 0,
    textNodes: 0, textNoStyle: 0, fontBound: 0, generic: 0, genericSamples: {}, rawHex: {}, rawRadius: {}, rawSpace: {}, fonts: {}, tokens: {}, instances: {} }
}
async function v6Paints(n, key, S, kind) {
  var paints = n[key]
  if (paints === figma.mixed) { if (n.type === 'TEXT') S.textMixed++; return }
  if (!Array.isArray(paints)) return
  for (var i = 0; i < paints.length; i++) {
    var p = paints[i]
    if (p.type !== 'SOLID' || p.visible === false) continue
    var b = p.boundVariables && p.boundVariables.color
    if (b) { S[kind + 'Bound']++; v6Inc(S.tokens, await v6VarName(b.id)) }
    else { S[kind + 'Raw']++; v6Inc(S.rawHex, v6Hex(p.color)) }
  }
}
async function v6Node(n, S) {
  S.nodes++
  if (V6_GENERIC.test(n.name)) { S.generic++; v6Inc(S.genericSamples, n.name.replace(/\d+/g, 'N')) }
  if ('fills' in n) await v6Paints(n, 'fills', S, 'fills')
  if ('strokes' in n) await v6Paints(n, 'strokes', S, 'strokes')
  var bv = n.boundVariables || {}
  if ('cornerRadius' in n) {
    var cr = n.cornerRadius
    var hasRadius = cr === figma.mixed || cr > 0
    if (hasRadius) {
      var rb = V6_RADIUS_FIELDS.find(function (f) { return bv[f] })
      if (rb) { S.radiusBound++; v6Inc(S.tokens, await v6VarName(bv[rb].id)) }
      else { S.radiusRaw++; v6Inc(S.rawRadius, cr === figma.mixed ? 'mixed' : String(Math.round(cr * 10) / 10)) }
    }
  }
  if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') {
    for (var i = 0; i < V6_SPACE_FIELDS.length; i++) {
      var f = V6_SPACE_FIELDS[i], val = n[f]
      if (typeof val !== 'number' || val === 0) continue
      if (bv[f]) { S.spaceBound++; v6Inc(S.tokens, await v6VarName(bv[f].id)) }
      else { S.spaceRaw++; v6Inc(S.rawSpace, String(val)) }
    }
  }
  if (n.type === 'TEXT') {
    S.textNodes++
    if (!n.textStyleId || n.textStyleId === figma.mixed) S.textNoStyle++
    if (bv.fontFamily) S.fontBound++
    if (n.fontName !== figma.mixed) v6Inc(S.fonts, n.fontName.family)
  }
}
async function v6Walk(root, S, budget) {
  var stack = [root], seen = 0
  while (stack.length) {
    var n = stack.pop()
    await v6Node(n, S)
    if (n.type === 'INSTANCE' && n !== root) { v6Inc(S.instances, n.name); continue } // a nested component: counted, not walked
    if ('children' in n) for (var i = n.children.length - 1; i >= 0; i--) stack.push(n.children[i])
    if (++seen % 1500 === 0) await tick()
    if (seen > budget) { S.truncated = true; break }
  }
}
function v6Pack(S) {
  return {
    nodes: S.nodes, truncated: !!S.truncated,
    fills: { bound: S.fillsBound, raw: S.fillsRaw }, strokes: { bound: S.strokesBound, raw: S.strokesRaw },
    radius: { bound: S.radiusBound, raw: S.radiusRaw }, spacing: { bound: S.spaceBound, raw: S.spaceRaw },
    text: { nodes: S.textNodes, noStyle: S.textNoStyle, fontBound: S.fontBound, mixedFills: S.textMixed, fonts: v6Top(S.fonts, 5) },
    generic: { count: S.generic, top: v6Top(S.genericSamples, 6) },
    rawHex: v6Top(S.rawHex, 10), rawRadius: v6Top(S.rawRadius, 8), rawSpacing: v6Top(S.rawSpace, 8),
    tokens: v6Top(S.tokens, 40), nested: v6Top(S.instances, 12)
  }
}

async function v6AuditPage(pageId, progress) {
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 2); await tick()
  await page.loadAsync()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  var singles = page.findAllWithCriteria({ types: ['COMPONENT'] }).filter(function (c) { return !c.parent || c.parent.type !== 'COMPONENT_SET' })
  var targets = sets.concat(singles)
  var out = []
  for (var i = 0; i < targets.length; i++) {
    var c = targets[i]
    progress(c.name + ' (' + (i + 1) + ' / ' + targets.length + ')', Math.round(5 + 90 * i / Math.max(1, targets.length)))
    await tick()
    var props = []
    try {
      var defs = c.componentPropertyDefinitions || {}
      props = Object.keys(defs).map(function (k) { var d = defs[k]; return { name: k.replace(/#[^#]*$/, ''), type: d.type, options: d.variantOptions || undefined, oddChars: v6HasOddChars(k) } })
    } catch (e) { props = [{ error: (e && e.message) || String(e) }] }
    var S = v6NewStats()
    try { await v6Walk(c, S, 60000) } catch (e) { S.error = (e && e.message) || String(e) }
    var links = []
    try { links = (c.documentationLinks || []).map(function (l) { return l.uri }) } catch (e) {}
    out.push({
      id: c.id, name: c.name, kind: c.type === 'COMPONENT_SET' ? 'set' : 'component',
      internal: /^[_.]/.test(c.name), variants: c.type === 'COMPONENT_SET' ? c.children.length : 1,
      description: c.description || '', links: links, props: props, stats: v6Pack(S), error: S.error || undefined
    })
  }
  progress('Done', 100)
  return { page: page.name, components: out }
}
// ==V6A-END==


// ==V7T-BEGIN==
// ═════════════════════════════════════════════════════════════
// V7 TOKEN PASS: preview first, then apply. Only adds, renames and re-points
// tokens; nothing is deleted. Undo = Figma version history.
// ═════════════════════════════════════════════════════════════
var V7_HIDE = /^(Oblivion · Primitives|0 - Oblivion DS Colors|1 - Primary|2 - Neutral|5 - Secondary|Success|Info|Warning|Error)$/
var V7_NEW_PRIMS = { 'emerald/300': '#6EE7B7', 'emerald/400': '#34D399', 'emerald/700': '#047857' }
// role → [Light primitive, Dark primitive]
var V7_ROLES = {
  '--ui-secondary': ['neutral/700', 'neutral/250'],
  '--ui-success': ['emerald/700', 'emerald/400'],
  '--ui-neutral': ['neutral/950', 'neutral/0']
}
// coloured text on soft / subtle fills (was "--ui-color-X(600-300)")
var V7_TONES = {
  primary: ['green/700', 'green/300'], secondary: ['neutral/700', 'neutral/300'], success: ['emerald/700', 'emerald/300'],
  info: ['blue/600', 'blue/400'], warning: ['amber/700', 'amber/400'], error: ['red/600', 'red/400']
}
var V7_DESC = {
  '--ui-bg': 'Page background.',
  '--ui-bg-muted': 'Quiet areas: sidebars, wells. Not for text.',
  '--ui-bg-elevated': 'Cards, popovers, menus: anything sitting on the page.',
  '--ui-bg-accented': 'Hover, selected rows, tracks. Small areas only.',
  '--ui-bg-inverted': 'Tooltips and inverted chips.',
  '--ui-border': 'Default dividers and card borders.',
  '--ui-border-muted': 'Very quiet dividers.',
  '--ui-border-accented': 'Inputs and controls (meets 3:1 against the background).',
  '--ui-border-inverted': 'Borders on inverted surfaces.',
  '--ui-text-highlighted': 'Headings and key numbers.',
  '--ui-text': 'Body copy.',
  '--ui-text-toned': 'Secondary copy.',
  '--ui-text-muted': 'Labels and supporting text.',
  '--ui-text-dimmed': 'Placeholders and hints. Never for text a user must read to continue.',
  '--ui-text-inverted': 'Text on primary, success or inverted fills.',
  '--ui-primary': 'The main action, links, focus rings, selected state. One solid primary button per view. Not for decoration.',
  '--ui-secondary': 'Secondary actions and badges. Neutral grey in Oblivion, so green stays the only accent.',
  '--ui-success': 'Success messages and badges. Its own green, distinct from primary.',
  '--ui-info': 'Neutral notices. Not for links.',
  '--ui-warning': 'Warnings and pending states.',
  '--ui-error': 'Errors and destructive actions only. Not for emphasis.',
  '--ui-neutral': 'Neutral-coloured components (the neutral colour option).'
}
var V7_PALETTE_DESC = 'Nuxt palette, kept so existing aliases resolve. Hidden: do not use in designs; use the --ui-* roles.'
var V7_PRIM_DESC = 'Oblivion primitive. Feeds the --ui-* roles only; never bind it directly.'

function v7Last(v) { return v.name.split('/').pop().trim() }
function v7Scopes(v, colName) {
  if (V7_HIDE.test(colName)) return []
  var n = v.name, last = v7Last(v)
  if (v.resolvedType === 'COLOR') {
    if (/^--ui-bg/.test(last)) return ['FRAME_FILL', 'SHAPE_FILL']
    if (/^--ui-text/.test(last)) return ['TEXT_FILL', 'SHAPE_FILL']
    if (/^--ui-border/.test(last)) return ['STROKE_COLOR']
    if (/^--ui-(primary|secondary|success|info|warning|error|neutral)$/.test(last)) return ['ALL_FILLS', 'STROKE_COLOR', 'EFFECT_COLOR']
    return ['ALL_FILLS', 'STROKE_COLOR']
  }
  if (v.resolvedType === 'FLOAT') {
    if (/rounded|radius/i.test(n) || /radius/i.test(colName)) return ['CORNER_RADIUS']
    if (/^spacing$/i.test(colName)) return ['GAP', 'WIDTH_HEIGHT']
    if (/^font-size\//.test(n)) return ['FONT_SIZE']
    if (/^line-height\//.test(n)) return ['LINE_HEIGHT']
    if (/^font-weight\//.test(n)) return ['FONT_WEIGHT']
    if (/letter|tracking/i.test(n)) return ['LETTER_SPACING']
    return null // leave as is
  }
  if (v.resolvedType === 'STRING') {
    if (/^font-family\//.test(n)) return ['FONT_FAMILY']
    if (/^font-weight\/italic$/.test(n)) return ['FONT_STYLE']
    return null
  }
  return null
}
function v7Code(v, colName) {
  var n = v.name, last = v7Last(v), m
  if (V7_HIDE.test(colName)) return null
  if (/^--ui-[a-z-]+$/.test(last) && !/-tone$/.test(last) && v.resolvedType === 'COLOR') return 'var(' + last + ')'
  if ((m = last.match(/^(--ui-[a-z-]+?)-(\d{1,3})$/)) && /^alpha\//.test(n)) return 'color-mix(in oklab, var(' + m[1] + ') ' + m[2] + '%, transparent)'
  if (last === '--ui-radius') return 'var(--ui-radius)'
  if ((m = n.match(/^rounded\/ui-radius-x(\d+)(?:-(\d+))?$/))) return 'rounded-[calc(var(--ui-radius)*' + m[1] + (m[2] ? '.' + m[2] : '') + ')]'
  if (/^spacing$/i.test(colName)) return 'calc(var(--spacing) * ' + n.replace(',', '.') + ')'
  if ((m = n.match(/^font-size\/(text-[a-z0-9]+)$/))) return 'var(--' + m[1] + ')'
  if ((m = n.match(/^line-height\/(text-[a-z0-9]+)$/))) return 'var(--' + m[1] + '--line-height)'
  if ((m = n.match(/^font-weight\/([a-z]+)$/)) && m[1] !== 'italic') return 'var(--font-weight-' + m[1] + ')'
  if (n === 'font-family/font-family') return 'var(--font-sans)'
  if (n === 'font-family/heading') return 'var(--font-heading)'
  return null
}
function v7Desc(v, colName) {
  var last = v7Last(v), m
  if (/primitives/i.test(colName)) return V7_PRIM_DESC
  if (V7_HIDE.test(colName)) return V7_PALETTE_DESC
  if (V7_DESC[last]) return V7_DESC[last]
  if ((m = last.match(/^(--ui-[a-z-]+?)-(\d{1,3})$/)) && /^alpha\//.test(v.name)) return m[1] + ' at ' + m[2] + '% opacity. Recomputed by the Oblivion plugin; do not edit by hand.'
  if ((m = last.match(/^--ui-([a-z]+)-tone$/))) return 'Coloured text on soft and subtle ' + m[1] + ' fills. AA in Light and Dark.'
  if (last === '--ui-radius') return 'Base corner radius (6px). Every other radius is a multiple of it.'
  if ((m = v.name.match(/^rounded\/ui-radius-x(\d+)(?:-(\d+))?$/))) return '--ui-radius × ' + m[1] + (m[2] ? '.' + m[2] : '') + '.'
  if (v.name === 'font-family/font-family') return 'Body and UI font (Inter). Text below 24px.'
  if (v.name === 'font-family/heading') return 'Heading font (Urbanist). Text 24px and larger.'
  return null
}

async function v7TokenPass(apply, opts, progress) {
  opts = opts || {}
  var R = { apply: !!apply, changes: [], counts: {}, failed: [] }
  function note(kind, name, from, to) { R.counts[kind] = (R.counts[kind] || 0) + 1; if (R.changes.length < 1500) R.changes.push({ kind: kind, name: name, from: from, to: to }) }
  async function act(kind, name, from, to, fn) {
    note(kind, name, from, to)
    if (!apply) return
    try { await withFonts(fn) } catch (e) { R.failed.push(kind + ' · ' + name + ': ' + ((e && e.message) || e)) }
  }
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var all = await figma.variables.getLocalVariablesAsync()
  var colById = {}; cols.forEach(function (c) { colById[c.id] = c })
  var pcol = cols.find(function (c) { return c.name === 'Oblivion · Primitives' })
  var tcol = cols.find(function (c) { return c.name === '3 - Tokens' })
  if (!pcol || !tcol) throw new Error('Could not find the "Oblivion · Primitives" or "3 - Tokens" collection.')
  var prim = {}
  all.forEach(function (v) { if (v.variableCollectionId === pcol.id) prim[v.name] = v })
  var tok = {}
  all.forEach(function (v) { if (v.variableCollectionId === tcol.id) tok[v7Last(v)] = v })
  var light = tcol.modes.find(function (m) { return /light/i.test(m.name) }) || tcol.modes[0]
  var dark = tcol.modes.find(function (m) { return /dark/i.test(m.name) }) || tcol.modes[1]

  // 1. New primitives for the success green
  progress('Primitives…', 3); await tick()
  var pmode = pcol.modes[0].modeId
  for (var pn in V7_NEW_PRIMS) {
    if (prim[pn]) continue
    await act('New primitive', pn, '', V7_NEW_PRIMS[pn], function () {
      var nv = figma.variables.createVariable(pn, pcol, 'COLOR'); nv.setValueForMode(pmode, hexToRgb(V7_NEW_PRIMS[pn])); prim[pn] = nv
    })
  }
  function aliasTo(pname) { var p = prim[pname]; if (!p) throw new Error('Missing primitive ' + pname); return figma.variables.createVariableAlias(p) }

  // 2. Roles: secondary → neutral grey, success → its own green, neutral → linked
  progress('Roles…', 10); await tick()
  for (var role in V7_ROLES) {
    var rv = tok[role]; if (!rv) { R.failed.push('Role not found: ' + role); continue }
    var pair = V7_ROLES[role]
    await act('Role colour', role, 'Light/Dark', pair.join(' / '), function () { rv.setValueForMode(light.modeId, aliasTo(pair[0])); rv.setValueForMode(dark.modeId, aliasTo(pair[1])) })
  }

  // 3. Tone tokens: rename + re-point
  for (var tname in V7_TONES) {
    var old = all.find(function (v) { return v.variableCollectionId === tcol.id && v7Last(v) === '--ui-color-' + tname + '(600-300)' })
    var cur = old || tok['--ui-' + tname + '-tone']
    if (!cur) continue
    var tp = V7_TONES[tname], newName = '--ui-' + tname + '-tone'
    if (cur.name !== newName) await act('Rename', cur.name, cur.name, newName, (function (c, nn) { return function () { c.name = nn } })(cur, newName))
    await act('Role colour', newName, 'Light/Dark', tp.join(' / '), (function (c, p) { return function () { c.setValueForMode(light.modeId, aliasTo(p[0])); c.setValueForMode(dark.modeId, aliasTo(p[1])) } })(cur, tp))
  }

  // 4. Radius names with code in them
  all.forEach(function (v) {
    var m = v.name.match(/^rounded\/rounded-\[calc\(var\(--ui-radius\)\*(\d+)(?:,(\d+))?\)\]$/)
    if (!m) return
    var nn = 'rounded/ui-radius-x' + m[1] + (m[2] ? '-' + m[2] : '')
    R._renames = (R._renames || []).concat([[v, nn]])
  })
  for (var ri = 0; R._renames && ri < R._renames.length; ri++) {
    var rr = R._renames[ri]
    await act('Rename', rr[0].name, rr[0].name, rr[1], (function (v, nn) { return function () { v.name = nn } })(rr[0], rr[1]))
  }
  delete R._renames

  // 5. Mode names that don't match their values
  progress('Mode names…', 20); await tick()
  for (var ci = 0; ci < cols.length; ci++) {
    var c = cols[ci]
    if (!/^(4 - Font|6 - Radius)$/.test(c.name) || c.modes.length < 1) continue
    var def = c.modes.find(function (m) { return m.modeId === c.defaultModeId }) || c.modes[0]
    var want = c.name === '4 - Font' ? 'Oblivion' : 'Oblivion (6px)'
    if (def.name !== want) await act('Rename mode', c.name + ' · ' + def.name, def.name, want, (function (cc, id, w) { return function () { cc.renameMode(id, w) } })(c, def.modeId, want))
    var k = 1
    for (var mi = 0; mi < c.modes.length; mi++) {
      var md = c.modes[mi]
      if (md.modeId === def.modeId) continue
      var w2 = 'Unused ' + (k++) + ' (same values)'
      if (md.name !== w2) await act('Rename mode', c.name + ' · ' + md.name, md.name, w2, (function (cc, id, w) { return function () { cc.renameMode(id, w) } })(c, md.modeId, w2))
    }
  }

  // 6. Hide leftover palettes from publishing
  for (var hi = 0; hi < cols.length; hi++) {
    var hc = cols[hi]
    if (V7_HIDE.test(hc.name) && !hc.hiddenFromPublishing) await act('Hide collection', hc.name, 'published', 'hidden', (function (cc) { return function () { cc.hiddenFromPublishing = true } })(hc))
  }

  // 7. Scopes, code names, descriptions (variables re-read so renames show)
  all = await figma.variables.getLocalVariablesAsync()
  for (var vi = 0; vi < all.length; vi++) {
    var v = all[vi], col = colById[v.variableCollectionId], cn = col ? col.name : ''
    if (vi % 40 === 0) { progress('Variables ' + (vi + 1) + ' / ' + all.length, 25 + Math.round(45 * vi / all.length)); await tick() }
    var sc = v7Scopes(v, cn)
    if (sc && JSON.stringify((v.scopes || []).slice().sort()) !== JSON.stringify(sc.slice().sort())) {
      await act('Scopes', v.name, (v.scopes || []).join(', ') || 'none', sc.join(', ') || 'none (hidden)', (function (vv, s) { return function () { vv.scopes = s } })(v, sc))
    }
    var code = v7Code(v, cn)
    if (code && (!v.codeSyntax || v.codeSyntax.WEB !== code)) await act('Code name', v.name, (v.codeSyntax && v.codeSyntax.WEB) || '', code, (function (vv, s) { return function () { vv.setVariableCodeSyntax('WEB', s) } })(v, code))
    var desc = v7Desc(v, cn)
    var ours = !v.description || /^(Oblivion primitive\.|Nuxt palette, kept|--ui-[a-z-]+ at \d+% opacity)/.test(v.description) || V7_DESC[v7Last(v)] === v.description
    if (desc && ours && v.description !== desc) await act('Description', v.name, v.description || '', desc, (function (vv, s) { return function () { vv.description = s } })(v, desc))
  }

  // 8. Transparent roles: recompute from their role (Figma can't alias with opacity)
  progress('Transparent roles…', 72); await tick()
  async function resolveColor(v, modeId, depth) {
    var val = v.valuesByMode[modeId]
    if (val === undefined) { var cc = colById[v.variableCollectionId]; val = v.valuesByMode[cc.defaultModeId] }
    if (val && val.type === 'VARIABLE_ALIAS') {
      if (depth > 20) return null
      var t = await figma.variables.getVariableByIdAsync(val.id); if (!t) return null
      var tc = colById[t.variableCollectionId]
      return resolveColor(t, t.valuesByMode[modeId] !== undefined ? modeId : tc.defaultModeId, depth + 1)
    }
    return val
  }
  var alphas = all.filter(function (v) { return v.variableCollectionId === tcol.id && /^alpha\//.test(v.name) })
  for (var ai = 0; ai < alphas.length; ai++) {
    var av = alphas[ai], am = v7Last(av).match(/^(--ui-[a-z-]+?)-(\d{1,3})$/)
    if (!am || !tok[am[1]]) continue
    var a = Math.min(1, parseInt(am[2], 10) / 100), src = tok[am[1]]
    await act('Transparent role', av.name, 'old value', am[1] + ' at ' + am[2] + '%', (function (dst, s, alpha) {
      return async function () {
        for (var w = 0; w < 2; w++) {
          var mode = w === 0 ? light : dark
          var col0 = await resolveColor(s, mode.modeId, 0)
          if (!col0 || typeof col0 !== 'object') throw new Error('could not resolve ' + s.name)
          dst.setValueForMode(mode.modeId, { r: col0.r, g: col0.g, b: col0.b, a: alpha })
        }
      }
    })(av, src, a))
  }

  // 9. Text styles: 24px+ → Urbanist, below → Inter, all linked to the font variables
  if (opts.textStyles !== false) {
    progress('Text styles…', 80); await tick()
    var strVars = await figma.variables.getLocalVariablesAsync('STRING')
    var bodyVar = strVars.find(function (x) { return x.name === 'font-family/font-family' })
    var headVar = strVars.find(function (x) { return x.name === 'font-family/heading' })
    var styles = await figma.getLocalTextStylesAsync()
    for (var si = 0; si < styles.length; si++) {
      var st = styles[si], fam = st.fontName.family
      if (!/^(Inter|Urbanist|Public Sans|DM Sans)$/i.test(fam)) continue
      var italic = /italic/i.test(st.fontName.style) || /italic/i.test(st.name)
      var target = fTarget(st.fontName, st.fontSize)
      if (italic) { var w0 = fWeightOf(st.fontName.style); target.style = w0 === 400 ? 'Italic' : F_NAMES[target.family][w0] + ' Italic' }
      var link = target.family === 'Urbanist' ? headVar : bodyVar
      var bound = st.boundVariables && st.boundVariables.fontFamily && link && st.boundVariables.fontFamily.id === link.id
      if (fam === target.family && st.fontName.style === target.style && bound) continue
      await act('Text style', st.name, fam + ' ' + st.fontName.style, target.family + ' ' + target.style + ' (linked)', (function (s, t, l) {
        return async function () {
          if (!(await fLoad(t))) throw new Error('font not available: ' + t.family + ' ' + t.style)
          await fLoad(s.fontName)
          try { s.setBoundVariable('fontFamily', null) } catch (e) {}
          s.fontName = t
          if (l) s.setBoundVariable('fontFamily', l)
        }
      })(st, target, link))
    }
  }
  progress(apply ? 'Applied' : 'Preview ready', 100)
  return R
}
// ==V7T-END==


// ==V8C-BEGIN==
// ═════════════════════════════════════════════════════════════
// V8 COMPONENT PASS: plain property names, descriptions + code mapping,
// spacing bound to tokens, exact text styles. Preview first; nothing is deleted.
// ═════════════════════════════════════════════════════════════
var V8_DESC = {
  ProseCard: 'A card for long-form content pages (Prose).',
  ProseCardGroup: 'A grid of Prose cards.',
  ProsePre: 'A code block inside long-form content, with filename and copy button.',
  CodeCollapse: 'A long code block that can be expanded and collapsed.',
  CodeGroup: 'Several code blocks shown as tabs (e.g. npm / pnpm / yarn).',
  CodeTree: 'A file tree next to the selected file’s code.',
  CodePreview: 'A live preview of a component above its code.',
  Callout: 'A highlighted note in content: note, tip, warning or caution.',
  Step: 'One numbered step in a how-to sequence (Steps).',
  ChatMessages: 'The scrolling list of messages in an AI chat.',
  ChatPalette: 'A full chat layout: message list plus prompt, for an assistant panel.',
  ChatPrompt: 'The text box where the user writes a message to the assistant.',
  ColorModeSwitch: 'A switch that toggles between Light and Dark mode.',
  ContentSearch: 'Search across documentation pages, opened from the header.',
  ContentSurround: 'Previous / next page links at the bottom of a docs page.',
  ContentToc: 'The “On this page” table of contents.',
  DashboardSearch: 'Command-style search for a dashboard.',
  InputTags: 'A text field that turns entries into removable tags.',
  LocaleSelect: 'Choose the interface language.',
  PinInputItem: 'Part of PinInput: one character box.',
  PricingTable: 'Compare plans feature by feature in a table.',
  PageLinksItem: 'Part of PageLinks: one link.',
  PageAnchorsItem: 'Part of PageAnchors: one anchor link.',
  PageAccordionItem: 'Part of PageAccordion: one question and answer.',
  FooterColumnsLink: 'Part of FooterColumns: one link.',
  ContentTocItem: 'Part of ContentToc: one heading entry.',
  ContentTocLink: 'Part of ContentToc: one heading link.',
  ContentSurroundItem: 'Part of ContentSurround: the previous or next link.',
  ContentNavigationItems: 'Part of ContentNavigation: a group of links.',
  ContentNavigationItem: 'Part of ContentNavigation: one section.',
  ContentNavigationLink: 'Part of ContentNavigation: one page link.',
  Tab: 'Part of Tabs: one tab trigger.',
  TableHeadItem: 'Part of Table: one header cell.',
  TableBodyItem: 'Part of Table: one body cell.',
  Stepper_Item: 'Part of Stepper: one step.',
  SliderIndicator: 'Part of Slider: the thumb.',
  SelectMenuItem: 'Part of SelectMenu: one option.',
  'NavigationMenu(DropdownItem)': 'Part of NavigationMenu: one item inside a dropdown.',
  NavigationMenuItem: 'Part of NavigationMenu: one item.',
  'NavigationMenu(ChildList)': 'Part of NavigationMenu: a list of child links.',
  InputMenuItem: 'Part of InputMenu: one option.',
  DropdownMenuItem: 'Part of DropdownMenu: one item.',
  CommandPaletteItem: 'Part of CommandPalette: one result.',
  CarouselIndicators: 'Part of Carousel: the row of dots.',
  'Carousel / Dot': 'Part of Carousel: one dot.',
  'calendar-item': 'Part of Calendar: one day.',
  Collapsible_panel: 'Part of Collapsible: the panel that opens.',
  CodeTreeItems: 'Part of CodeTree: a folder’s items.',
  CodeTreeLink: 'Part of CodeTree: one file.',
  TreeLink: 'Part of Tree: one item.',
  TreeItem: 'Part of Tree: one item with children.',
  PricingTableTier: 'Part of PricingTable: one plan column header.',
  ColumnValue: 'Part of PricingTable: one value.',
  PricingTableCell: 'Part of PricingTable: one cell.',
  PricingTableHeader: 'Part of PricingTable: the header row.',
  PricingTableColumn: 'Part of PricingTable: one column.',
  TimelineItem: 'Part of Timeline: one event.',
  FileUpload: 'Drop zone for uploading files.',
  File: 'Part of FileUpload: one uploaded file.',
  Files: 'Part of FileUpload: the list of uploaded files.',
  CodeGroupTabsItem: 'Part of CodeGroup: one tab.',
  Logo: 'Product logo slot used in headers and footers.',
  Slot: 'An empty slot: swap in any content.'
}
// One code component split into several Figma sets: set name → code
var V8_SPLIT = [
  [/^Button(Primary|Secondary|Success|Info|Warning|Error|Neutral)$/, function (m) { return '<UButton color="' + m[1].toLowerCase() + '">' }],
  [/^Input(Outline|Soft|Subtle|Ghost|None)$/, function (m) { return '<UInput variant="' + m[1].toLowerCase() + '">' }],
  [/^InputTags(Outline|Soft|Subtle|Ghost|None)$/, function (m) { return '<UInputTags variant="' + m[1].toLowerCase() + '">' }]
]
var V8_SPECIAL = {
  iconLeadingName: 'leadingIcon', leadingIconName: 'leadingIcon', iconLeading: 'leadingIcon', iconTrailingName: 'trailingIcon', iconTrailing: 'trailingIcon',
  iconName: 'icon', separatorIconName: 'separatorIcon', defaultIconName: 'defaultIcon', activeIconName: 'activeIcon',
  iconName1: 'icon1', iconName2: 'icon2', iconName3: 'icon3', isOpen: 'open', avatarLeading: 'leadingAvatar', avatarTrailing: 'trailingAvatar'
}
var V8_REAL_BOOL = /^(open|required|external)$/
var V8_LOWER_VALUES = /^(variant|color|size)$/

function v8Camel(raw) {
  var s = String(raw).replace(/#[^#]*$/, '').replace(/[^A-Za-z0-9/ _+-]/g, ' ').trim()
  var parts = s.split(/[^A-Za-z0-9]+/).filter(Boolean)
  if (!parts.length) return null
  return parts.map(function (p, i) { return i === 0 ? p.charAt(0).toLowerCase() + p.slice(1) : p.charAt(0).toUpperCase() + p.slice(1) }).join('')
}
function v8PropName(raw, type) {
  var base = v8Camel(raw)
  if (!base) return null
  if (V8_SPECIAL[base]) base = V8_SPECIAL[base]
  if (type === 'VARIANT') {
    if (base === 'leadingSlot') return 'leading'
    if (base === 'trailingSlot') return 'trailing'
    return base
  }
  if (type === 'BOOLEAN') {
    if (V8_REAL_BOOL.test(base)) return base
    return 'show' + base.charAt(0).toUpperCase() + base.slice(1)
  }
  return base
}
function v8Description(c) {
  var name = c.name, desc = c.description || '', add = null
  for (var i = 0; i < V8_SPLIT.length; i++) { var m = name.match(V8_SPLIT[i][0]); if (m) { add = 'Code: ' + V8_SPLIT[i][1](m) + '. One of several sets for the same component.'; break } }
  var base = V8_DESC[name === 'LocalSelect' ? 'LocaleSelect' : name] || (/^InputTags/.test(name) ? V8_DESC.InputTags : null)
  var out = desc || base || ''
  if (add && out.indexOf('Code:') === -1) out = (out ? out + '\n' : '') + add
  return out !== desc ? out : null
}

var V8 = { spacing: null, styles: null }
async function v8Prepare() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var sp = cols.find(function (c) { return c.name === 'Spacing' })
  V8.spacing = {}
  if (sp) {
    var floats = await figma.variables.getLocalVariablesAsync('FLOAT')
    floats.forEach(function (v) {
      if (v.variableCollectionId !== sp.id) return
      var val = v.valuesByMode[sp.defaultModeId]
      if (typeof val === 'number' && V8.spacing[val] === undefined) V8.spacing[val] = v
    })
  }
  var styles = await figma.getLocalTextStylesAsync()
  V8.styles = styles.filter(function (s) { return !/line-through/i.test(s.name) }).map(function (s) {
    return { id: s.id, name: s.name, family: s.fontName.family, style: s.fontName.style, size: s.fontSize, lh: JSON.stringify(s.lineHeight), ls: JSON.stringify(s.letterSpacing) }
  })
}
// tone tokens carried a wrong code name from the kit ("--ui-info"); remove it
async function v8VarCleanup(apply) {
  var out = []
  var vars = await figma.variables.getLocalVariablesAsync('COLOR')
  for (var i = 0; i < vars.length; i++) {
    var v = vars[i]
    if (/-tone$/.test(v.name) && v.codeSyntax && v.codeSyntax.WEB) {
      out.push({ kind: 'Code name removed', name: v.name, to: '(none)' })
      if (apply) { try { v.removeVariableCodeSyntax('WEB') } catch (e) {} }
    }
  }
  return out
}

async function v8Page(pageId, apply, progress) {
  if (!V8.spacing) await v8Prepare()
  var R = { counts: {}, changes: [], failed: [] }
  function note(kind, name, to) { R.counts[kind] = (R.counts[kind] || 0) + 1; if (R.changes.length < 300) R.changes.push({ kind: kind, name: name, to: to }) }
  async function act(kind, name, to, fn) { note(kind, name, to); if (!apply) return; try { await withFonts(fn) } catch (e) { if (R.failed.length < 20) R.failed.push(kind + ' · ' + name + ': ' + ((e && e.message) || e)) } }
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  if (/icon/i.test(page.name) && /〰/.test(page.name)) return R // the Lucide icon page: nothing to fix
  progress('Loading page…', 2); await tick()
  await page.loadAsync()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  var singles = page.findAllWithCriteria({ types: ['COMPONENT'] }).filter(function (c) { return !c.parent || c.parent.type !== 'COMPONENT_SET' })
  var targets = sets.concat(singles).filter(function (c) { return !/^[_.]/.test(c.name) && !/oblivion logo/i.test(c.name) })
  for (var t = 0; t < targets.length; t++) {
    var c = targets[t]
    progress(c.name + ' (' + (t + 1) + ' / ' + targets.length + ')', Math.round(5 + 90 * t / Math.max(1, targets.length))); await tick()

    // 1. Name fix
    if (c.name === 'LocalSelect') await act('Rename component', c.name, 'LocaleSelect', function () { c.name = 'LocaleSelect' })

    // 2. Property names
    var defs = {}
    try { defs = c.componentPropertyDefinitions || {} } catch (e) { defs = {} }
    var keys = Object.keys(defs), used = {}, plan = []
    keys.forEach(function (k) {
      var d = defs[k], nn = v8PropName(k, d.type)
      if (!nn) return
      var base = nn, n = 2
      while (used[nn]) nn = base + (d.type === 'TEXT' ? 'Text' : d.type === 'INSTANCE_SWAP' ? 'Slot' : '') + (n++ > 2 ? n - 1 : '')
      used[nn] = true
      plan.push({ key: k, type: d.type, from: k.replace(/#[^#]*$/, ''), to: nn, options: d.variantOptions })
    })
    var variantPlan = plan.filter(function (p) { return p.type === 'VARIANT' && (p.from !== p.to || (V8_LOWER_VALUES.test(p.to) && (p.options || []).some(function (o) { return /^[A-Za-z0-9]+$/.test(o) && o !== o.toLowerCase() }))) })
    var otherPlan = plan.filter(function (p) { return p.type !== 'VARIANT' && p.from !== p.to })
    for (var o = 0; o < otherPlan.length; o++) {
      var op = otherPlan[o]
      await act('Property name', c.name + ' · ' + op.from, op.to, (function (comp, key, to) { return function () { comp.editComponentProperty(key, { name: to }) } })(c, op.key, op.to))
    }
    if (c.type === 'COMPONENT_SET' && variantPlan.length) {
      var rename = {}; variantPlan.forEach(function (p) { rename[p.key] = p.to })
      var lowerKeys = {}; plan.forEach(function (p) { if (p.type === 'VARIANT' && V8_LOWER_VALUES.test(p.to)) lowerKeys[p.key] = true })
      variantPlan.forEach(function (p) { note('Property name', c.name + ' · ' + p.from, p.to) })
      if (apply) {
        var kids = c.children
        for (var ki = 0; ki < kids.length; ki++) {
          var kid = kids[ki]
          if (kid.type !== 'COMPONENT') continue
          var vp = kid.variantProperties || {}
          var name = Object.keys(vp).map(function (pk) {
            var val = vp[pk]
            if (lowerKeys[pk] && /^[A-Za-z0-9]+$/.test(val)) val = val.toLowerCase()
            return (rename[pk] || plan.reduce(function (a, p) { return p.key === pk ? p.to : a }, pk)) + '=' + val
          }).join(', ')
          if (kid.name !== name) { try { kid.name = name } catch (e) { if (R.failed.length < 20) R.failed.push('Variant name · ' + c.name + ': ' + e.message) } }
          if (ki % 200 === 0) await tick()
        }
      }
    }

    // 3. Description + code mapping
    var nd = v8Description(c)
    if (nd) await act('Description', c.name, nd.slice(0, 60), (function (comp, d) { return function () { comp.description = d } })(c, nd))

    // 4. Walk: spacing → tokens, exact text styles
    var stack = [c], seen = 0
    while (stack.length) {
      var n = stack.pop()
      if (n.type === 'INSTANCE' && n !== c) continue
      if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') {
        var bv = n.boundVariables || {}
        var fields = ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']
        for (var fi = 0; fi < fields.length; fi++) {
          var f = fields[fi], val = n[f]
          if (typeof val !== 'number' || val === 0 || bv[f]) continue
          var sv = V8.spacing[val]
          if (!sv) { R.counts['Spacing left (no matching token)'] = (R.counts['Spacing left (no matching token)'] || 0) + 1; continue }
          await act('Spacing → token', c.name + ' · ' + f + ' ' + val + 'px', sv.name, (function (node, field, v) { return function () { node.setBoundVariable(field, v) } })(n, f, sv))
        }
      }
      if (n.type === 'TEXT' && (!n.textStyleId || n.textStyleId === '') && n.fontName !== figma.mixed && n.fontSize !== figma.mixed && n.lineHeight !== figma.mixed && n.letterSpacing !== figma.mixed) {
        var lh = JSON.stringify(n.lineHeight), ls = JSON.stringify(n.letterSpacing)
        var match = V8.styles.find(function (s) { return s.family === n.fontName.family && s.style === n.fontName.style && s.size === n.fontSize && s.lh === lh && s.ls === ls })
        if (match) await act('Text style applied', c.name + ' · ' + n.name, match.name, (function (node, id) { return async function () { await node.setTextStyleIdAsync(id) } })(n, match.id))
        else R.counts['Text left (no exact style)'] = (R.counts['Text left (no exact style)'] || 0) + 1
      }
      if ('children' in n) for (var i = n.children.length - 1; i >= 0; i--) stack.push(n.children[i])
      if (++seen % 1000 === 0) await tick()
    }
  }
  progress('Done', 100)
  return R
}
// ==V8C-END==


// ==V9D-BEGIN==
// ═════════════════════════════════════════════════════════════
// V9 DEPENDENCY AUDIT (v2, memory-safe). Reads only.
// • Start returns instantly (no page is loaded until it is processed).
// • Icon pages are read first and remembered (figma.clientStorage).
// • Other pages: walks the layer tree without opening instances, and looks
//   up main components in small batches, so memory stays low.
// • Results are saved per page, so the audit can stop and resume after a
//   file reload (the only way Figma frees memory from loaded pages).
// ═════════════════════════════════════════════════════════════
var V9_AVATAR = /^(avatar|avatargroup|avatar group|user|identity)$/i
var V9_STORE = 'ob-deps-v2'
function v9IsIconPage(p) { return /icon/i.test(p.name) }

async function v9State() { var s = await figma.clientStorage.getAsync(V9_STORE + ':' + figma.root.id); return s || { done: {}, iconPages: {} } }
async function v9Save(s) { await figma.clientStorage.setAsync(V9_STORE + ':' + figma.root.id, s) }

function v9Timeout(p, ms, fallback) { return Promise.race([p, new Promise(function (res) { setTimeout(function () { res(fallback) }, ms) })]) }
async function v9Init() {
  var s = await v9Timeout(v9State().catch(function () { return null }), 4000, null)
  if (!s) { console.warn('[Oblivion] saved progress unavailable, starting fresh'); s = { done: {}, iconPages: {} } }
  var pages = figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim(), icon: v9IsIconPage(p) } })
  pages.sort(function (a, b) { return (b.icon ? 1 : 0) - (a.icon ? 1 : 0) }) // icon pages first
  return { pages: pages, done: s.done, iconPages: Object.keys(s.iconPages).map(function (k) { return { id: k, name: s.iconPages[k].name, count: s.iconPages[k].count } }) }
}
async function v9Reset() { await figma.clientStorage.setAsync(V9_STORE + ':' + figma.root.id, { done: {}, iconPages: {} }); var keys = await figma.clientStorage.keysAsync(); for (var i = 0; i < keys.length; i++) if (keys[i].indexOf('ob-deps-page:' + figma.root.id) === 0) await figma.clientStorage.deleteAsync(keys[i]) }

// ── icon page: inventory ──
async function v9IconPage(page, progress) {
  progress('Reading icons…', 10); await tick()
  var comps = page.findAllWithCriteria({ types: ['COMPONENT', 'COMPONENT_SET'] })
  var ids = {}, list = [], strokes = {}, fills = 0, outlined = 0, sizes = {}, groups = {}
  for (var i = 0; i < comps.length; i++) {
    var c = comps[i]
    if (c.type === 'COMPONENT' && c.parent && c.parent.type === 'COMPONENT_SET') { ids[c.id] = c.parent.name + ' / ' + c.name; continue }
    ids[c.id] = c.name
    var group = c.parent && c.parent.type !== 'PAGE' ? c.parent.name : '(page)'
    groups[group] = (groups[group] || 0) + 1
    sizes[Math.round(c.width) + '×' + Math.round(c.height)] = (sizes[Math.round(c.width) + '×' + Math.round(c.height)] || 0) + 1
    if (list.length < 3000) list.push({ name: c.name, group: group, w: Math.round(c.width), h: Math.round(c.height), set: c.type === 'COMPONENT_SET' ? c.children.map(function (k) { return k.name }).slice(0, 12) : undefined })
    if (i < 300) { // sample how icons are drawn
      var v = c.findOne(function (n) { return n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION' })
      if (v) {
        var hasStroke = Array.isArray(v.strokes) && v.strokes.length > 0, hasFill = Array.isArray(v.fills) && v.fills.length > 0
        if (hasStroke) { outlined++; strokes[String(v.strokeWeight)] = (strokes[String(v.strokeWeight)] || 0) + 1 } else if (hasFill) fills++
      }
    }
    if (i % 200 === 0) { progress('Icons ' + i + ' / ' + comps.length, 10 + Math.round(80 * i / comps.length)); await tick() }
  }
  // things on the page that are NOT components (pasted icons often arrive as plain frames or instances)
  var top = {}, remote = 0, localInst = 0
  page.children.forEach(function (n) { top[n.type] = (top[n.type] || 0) + 1 })
  var insts = page.findAllWithCriteria({ types: ['INSTANCE'] })
  for (var j = 0; j < Math.min(insts.length, 60); j++) { try { var m = await v9Timeout(insts[j].getMainComponentAsync(), 3000, 'timeout'); if (m === 'timeout') { remote++; continue } if (m && m.remote) remote++; else localInst++ } catch (e) {} }
  var s = await v9State()
  s.iconPages[page.id] = { name: page.name.trim(), count: Object.keys(ids).length }
  await v9Save(s)
  await figma.clientStorage.setAsync('ob-icons:' + figma.root.id + ':' + page.id, ids)
  return { kind: 'icons', page: page.name.trim(), components: Object.keys(ids).length, topLevel: top, instances: insts.length, sampledInstances: { remote: remote, local: localInst }, groups: groups, sizes: sizes, drawing: { outlined: outlined, filled: fills, strokeWeights: strokes }, icons: list }
}

function v9Context(n) {
  var p = n.parent, owner = null, frame = null
  while (p && p.type !== 'PAGE') {
    if (!owner && (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET')) owner = p.type === 'COMPONENT' && p.parent && p.parent.type === 'COMPONENT_SET' ? p.parent : p
    if (p.parent && p.parent.type === 'PAGE') frame = p
    p = p.parent
  }
  return { owner: owner ? owner.name : null, frame: frame ? frame.name : null }
}

// ── any other page ──
async function v9Page(pageId, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 2); await tick()
  await page.loadAsync()
  var R
  if (v9IsIconPage(page)) R = await v9IconPage(page, progress)
  else {
    var s = await v9State()
    var iconIds = {}, iconPageOf = {}
    for (var pid in s.iconPages) {
      var m = (await figma.clientStorage.getAsync('ob-icons:' + figma.root.id + ':' + pid)) || {}
      for (var k in m) { iconIds[k] = m[k]; iconPageOf[k] = s.iconPages[pid].name }
    }
    if (!Object.keys(iconIds).length) throw new Error('Read the icon pages first (they run first in the list).')
    R = { kind: 'page', page: page.name.trim(), instances: 0, icons: {}, avatars: {}, edges: {}, swaps: [], unresolved: 0 }

    // instance-swap properties on components defined here
    var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (c) { return !(c.type === 'COMPONENT' && c.parent && c.parent.type === 'COMPONENT_SET') })
    for (var d = 0; d < defs.length; d++) {
      var pd = {}
      try { pd = defs[d].componentPropertyDefinitions || {} } catch (e) {}
      for (var key in pd) {
        if (pd[key].type !== 'INSTANCE_SWAP') continue
        var def = pd[key].defaultValue
        R.swaps.push({ component: defs[d].name, property: key.replace(/#[^#]*$/, ''), defaultIcon: iconIds[def] || null, defaultIconPage: iconPageOf[def] || null, preferredCount: (pd[key].preferredValues || []).length })
      }
    }
    defs = null

    // walk the tree; instances are recorded but not opened.
    // Speed + safety: a main-component lookup is done once per instance NAME
    // (later instances with the same name reuse the answer), every lookup gives
    // up after 4 s (libraries that are not reachable), and a page stops after
    // 3 minutes with whatever it has (marked partial). Nothing can hang.
    var stack = page.children.slice(), pending = [], seen = 0, cache = {}, deadline = Date.now() + 180000
    R.lookups = 0; R.cacheHits = 0
    function classify(inst, info) {
      R.instances++
      if (!info || info === 'unresolved') { R.unresolved++; R.unresolvedNames = R.unresolvedNames || {}; R.unresolvedNames[inst.name] = (R.unresolvedNames[inst.name] || 0) + 1; return }
      var ctx = v9Context(inst)
      var where = ctx.owner ? 'component: ' + ctx.owner : 'page frame: ' + (ctx.frame || '(loose)')
      if (iconIds[info.id]) {
        var nm = iconIds[info.id]
        var ic = R.icons[nm] || (R.icons[nm] = { iconPage: iconPageOf[info.id], total: 0, inComponents: 0, onPages: 0, where: {} })
        ic.total++; if (ctx.owner) ic.inComponents++; else ic.onPages++
        ic.where[where] = (ic.where[where] || 0) + 1
      } else {
        if (V9_AVATAR.test(info.name)) { var av = R.avatars[info.name] || (R.avatars[info.name] = { total: 0, where: {} }); av.total++; av.where[where] = (av.where[where] || 0) + 1 }
        if (ctx.owner && ctx.owner !== info.name) { var e = ctx.owner + ' → ' + info.name; R.edges[e] = (R.edges[e] || 0) + 1 }
      }
    }
    async function flush() {
      if (!pending.length) return
      // one lookup per distinct name in this batch
      var byName = {}
      pending.forEach(function (n) { if (!byName[n.name]) byName[n.name] = n })
      var names = Object.keys(byName)
      var mains = await Promise.all(names.map(function (nm) { return v9Timeout(byName[nm].getMainComponentAsync().catch(function () { return null }), 4000, null) }))
      R.lookups += names.length
      for (var q = 0; q < names.length; q++) {
        var main = mains[q]
        cache[names[q]] = main ? { id: main.id, name: main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : main.name } : 'unresolved'
      }
      for (var j = 0; j < pending.length; j++) classify(pending[j], cache[pending[j].name])
      pending = []
      await tick()
    }
    while (stack.length) {
      if (Date.now() > deadline) { R.partial = true; R.notChecked = stack.length; break }
      var n = stack.pop()
      if (n.type === 'INSTANCE') {
        if (cache[n.name]) { R.cacheHits++; classify(n, cache[n.name]) }
        else { pending.push(n); if (pending.length >= 30) { await flush(); progress('Checked ' + R.instances + ' instances', Math.min(95, 5 + Math.round(R.instances / 40))) } }
        continue
      }
      if ('children' in n) for (var i = n.children.length - 1; i >= 0; i--) stack.push(n.children[i])
      if (++seen % 1500 === 0) { await tick(); progress('Checked ' + R.instances + ' instances', Math.min(95, 5 + Math.round(R.instances / 40))) }
    }
    await flush()
    stack = null; cache = null
    if (R.unresolvedNames) { var un = R.unresolvedNames, topU = Object.keys(un).sort(function (a, b) { return un[b] - un[a] }).slice(0, 30), keepU = {}; topU.forEach(function (t) { keepU[t] = un[t] }); R.unresolvedNames = keepU }
    for (var name in R.icons) {
      var w = R.icons[name].where, top = Object.keys(w).sort(function (a, b) { return w[b] - w[a] })
      var keep = {}; top.slice(0, 12).forEach(function (t) { keep[t] = w[t] })
      R.icons[name].places = top.length; R.icons[name].where = keep
    }
  }
  await figma.clientStorage.setAsync('ob-deps-page:' + figma.root.id + ':' + pageId, R)
  var st = await v9State(); st.done[pageId] = true; await v9Save(st)
  progress('Done', 100)
  return { page: R.page, kind: R.kind, instances: R.instances || 0, icons: R.components || Object.keys(R.icons || {}).length }
}

async function v9Report() {
  var s = await v9State(), out = []
  for (var i = 0; i < figma.root.children.length; i++) {
    var p = figma.root.children[i]
    var r = await figma.clientStorage.getAsync('ob-deps-page:' + figma.root.id + ':' + p.id)
    out.push(r || { page: p.name.trim(), missing: true })
  }
  return { tool: 'Oblivion dependency audit v9.2', file: figma.root.name, date: new Date().toISOString(), iconPages: s.iconPages, pages: out }
}
// ==V9D-END==

// ==V10F-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 1 · NEW OBLIVION FOUNDATIONS
// Builds the new token collections NEXT TO the old ones (nothing old is
// touched or deleted). Everything is described in one readable SPEC below;
// the applier just makes Figma match the SPEC. Run it again any time: it
// only creates what is missing and updates what differs.
// ═════════════════════════════════════════════════════════════

// ── Collection names ──
var OB = {
  PRIM: 'Oblivion 1 · Primitives',  // raw values, hidden
  THEME: 'Oblivion 2 · Theme',      // colours by purpose, Light + Dark
  SCALE: 'Oblivion 3 · Scale',      // spacing, sizes, radius, type by purpose
  LAYOUT: 'Oblivion 4 · Layout'     // spacing that changes with screen size
}

// ── Layer 1: primitives (name = what the value IS) ──
// Colour names: palette/<hue>/<lightness 0–100, measured in OKLab>
var OB_COLORS = {
  'palette/neutral/100': '#FFFFFF', 'palette/neutral/99': '#FAFAFA', 'palette/neutral/97': '#F4F4F4', 'palette/neutral/95': '#EDEDED',
  'palette/neutral/92': '#E6E6E6', 'palette/neutral/87': '#D4D4D4', 'palette/neutral/76': '#B0B0B0', 'palette/neutral/66': '#929292',
  'palette/neutral/64': '#8C8C8C', 'palette/neutral/62': '#858585', 'palette/neutral/54': '#6E6E6E', 'palette/neutral/51': '#666666',
  'palette/neutral/47': '#5C5C5C', 'palette/neutral/37': '#404040', 'palette/neutral/27': '#262626', 'palette/neutral/23': '#1D1D1D',
  'palette/neutral/20': '#161616', 'palette/neutral/18': '#111111', 'palette/neutral/15': '#0B0B0B', 'palette/neutral/11': '#050505',
  'palette/green/98': '#EEFDF0', 'palette/green/95': '#D7FADC', 'palette/green/91': '#B0F4B9', 'palette/green/86': '#86EE92',
  'palette/green/84': '#6FE97D', 'palette/green/81': '#5BE36B', 'palette/green/66': '#22B03A', 'palette/green/53': '#15803D',
  'palette/green/45': '#146530', 'palette/green/39': '#12512A', 'palette/green/27': '#072E14',
  'palette/emerald/85': '#6EE7B7', 'palette/emerald/77': '#34D399', 'palette/emerald/51': '#047857',
  'palette/red/71': '#FF6B5B', 'palette/red/58': '#DC2626', 'palette/amber/81': '#F5B544', 'palette/amber/56': '#B45309',
  'palette/blue/71': '#7C9CFF', 'palette/blue/55': '#2563EB'
}
var OB_DIMENSIONS = [0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 80, 96, 128, 600, 999, 1024, 1440]
var OB_FONT_SIZES = [12, 13, 14, 16, 18, 20, 24, 30, 36, 48, 60]
var OB_LINE_HEIGHTS = [16, 20, 24, 28, 32, 36, 40, 56, 72]
var OB_FONT_WEIGHTS = [400, 500, 600, 700]
var OB_OPACITIES = [0, 8, 12, 16, 24, 40, 48, 64, 100]
var OB_DURATIONS = [0, 100, 150, 200, 300, 400]
var OB_FONTS = { 'font-family/urbanist': 'Urbanist', 'font-family/inter': 'Inter', 'font-family/jetbrains-mono': 'JetBrains Mono' }

// ── Layer 2: theme colours (name = what the value is FOR) ──
// [light, dark]; a string is a primitive to link to; {p, a} is a primitive at an opacity (stored as a colour, kept in sync by the plugin)
var N = function (l) { return 'palette/neutral/' + l }, G = function (l) { return 'palette/green/' + l }
var OB_THEME = {
  'color/surface/canvas':   [N(100), N(15), 'The page background.'],
  'color/surface/default':  [N(100), N(15), 'Default background of components that sit on the page.'],
  'color/surface/sunken':   [N(99), N(18), 'Quiet, recessed areas: sidebars, wells.'],
  'color/surface/raised':   [N(97), N(20), 'Cards and panels that sit above the page.'],
  'color/surface/overlay':  [N(97), N(20), 'Floating layers: menus, popovers, dialogs.'],
  'color/surface/hover':    [N(92), N(27), 'Background of an item under the pointer.'],
  'color/surface/selected': [N(92), N(27), 'Background of a selected item or row.'],
  'color/surface/inverse':  [N(15), N(95), 'Inverted surfaces: tooltips, inverted chips.'],
  'color/text/primary':     [N(15), N(95), 'Headings and the most important text.'],
  'color/text/secondary':   [N(27), N(87), 'Body copy.'],
  'color/text/tertiary':    [N(47), N(66), 'Labels, captions and supporting text.'],
  'color/text/placeholder': [N(54), N(62), 'Placeholder text in fields. Never for text a user must read.'],
  'color/text/disabled':    [N(54), N(62), 'Text of disabled controls.'],
  'color/text/inverse':     [N(100), N(15), 'Text on inverse surfaces.'],
  'color/text/on-accent':   [N(100), N(15), 'Text on accent and danger fills.'],
  'color/text/link':        [G(53), G(81), 'Links inside text.'],
  'color/icon/primary':     [N(15), N(95), 'Default icon colour.'],
  'color/icon/secondary':   [N(47), N(66), 'Quiet icons: hints, decorations.'],
  'color/icon/disabled':    [N(54), N(62), 'Icons of disabled controls.'],
  'color/icon/inverse':     [N(100), N(15), 'Icons on inverse surfaces.'],
  'color/icon/on-accent':   [N(100), N(15), 'Icons on accent and danger fills.'],
  'color/border/subtle':    [N(97), N(23), 'Very quiet dividers.'],
  'color/border/default':   [N(92), N(27), 'Default dividers and card borders.'],
  'color/border/strong':    [N(64), N(51), 'Borders of inputs and controls (3:1 against the background).'],
  'color/border/inverse':   [N(15), N(95), 'Borders on inverse surfaces.'],
  'color/border/focus':     [G(53), G(81), 'Border of a focused field.'],
  'color/accent/default':   [G(53), G(81), 'Oblivion green: the one accent. Main actions and selected states.'],
  'color/accent/hover':     [G(45), G(84), 'Accent under the pointer.'],
  'color/accent/pressed':   [G(39), G(86), 'Accent while pressed.'],
  'color/accent/text':      [G(53), G(86), 'Green text on neutral surfaces (AA in both themes).'],
  'color/accent/subtle':    [{ p: G(53), a: 12 }, { p: G(81), a: 16 }, 'Soft green fill behind selected or highlighted items.'],
  'color/action/primary/fill/default':  [G(53), G(81), 'Primary button fill.'],
  'color/action/primary/fill/hover':    [G(45), G(84), 'Primary button fill under the pointer.'],
  'color/action/primary/fill/pressed':  [G(39), G(86), 'Primary button fill while pressed.'],
  'color/action/primary/fill/disabled': [N(92), N(27), 'Primary button fill when disabled.'],
  'color/action/primary/label/default': [N(100), N(15), 'Primary button label and icon.'],
  'color/action/primary/label/disabled':[N(54), N(62), 'Primary button label when disabled.'],
  'color/action/secondary/fill/default':  [N(92), N(27), 'Secondary button fill (neutral grey: green stays the only accent).'],
  'color/action/secondary/fill/hover':    [N(87), N(37), 'Secondary button fill under the pointer.'],
  'color/action/secondary/fill/pressed':  [N(76), N(47), 'Secondary button fill while pressed.'],
  'color/action/secondary/label/default': [N(15), N(95), 'Secondary button label and icon.'],
  'color/action/tertiary/border/default': [N(64), N(51), 'Tertiary (outlined) button border.'],
  'color/action/tertiary/fill/hover':     [N(97), N(20), 'Tertiary button fill under the pointer.'],
  'color/action/tertiary/label/default':  [N(15), N(95), 'Tertiary button label and icon.'],
  'color/action/text/label/default':      [G(53), G(81), 'Text button label.'],
  'color/action/text/label/hover':        [G(45), G(84), 'Text button label under the pointer.'],
  'color/action/danger/fill/default':     ['palette/red/58', 'palette/red/71', 'Destructive button fill. Only for actions that delete or cannot be undone.'],
  'color/action/danger/label/default':    [N(100), N(15), 'Destructive button label and icon.'],
  'color/action/danger/text/default':     ['palette/red/58', 'palette/red/71', 'Destructive label on secondary, tertiary and text buttons.'],
  'color/focus/ring':       [G(53), G(81), 'Focus ring around the focused control (keyboard users).'],
  'color/overlay/scrim':    [{ p: N(11), a: 48 }, { p: N(11), a: 64 }, 'Dims the page behind dialogs and sheets.'],
  'color/selection/fill':   [{ p: G(53), a: 24 }, { p: G(81), a: 24 }, 'Selected text and selected areas.'],
  'color/shadow':           [{ p: N(11), a: 8 }, { p: N(11), a: 48 }, 'Colour of every elevation shadow.']
}
var OB_FEEDBACK = { success: ['palette/emerald/51', 'palette/emerald/77', 'palette/emerald/85'], warning: ['palette/amber/56', 'palette/amber/81', 'palette/amber/81'], danger: ['palette/red/58', 'palette/red/71', 'palette/red/71'], info: ['palette/blue/55', 'palette/blue/71', 'palette/blue/71'] }
for (var fbk in OB_FEEDBACK) {
  var fb = OB_FEEDBACK[fbk]
  OB_THEME['color/feedback/' + fbk + '/fill'] = [fb[0], fb[1], 'Solid ' + fbk + ' fill: badges, banners, toasts.']
  OB_THEME['color/feedback/' + fbk + '/fill-subtle'] = [{ p: fb[0], a: 12 }, { p: fb[1], a: 16 }, 'Soft ' + fbk + ' background.']
  OB_THEME['color/feedback/' + fbk + '/text'] = [fb[0], fb[2], fbk.charAt(0).toUpperCase() + fbk.slice(1) + ' text on neutral or subtle backgrounds (AA).']
  OB_THEME['color/feedback/' + fbk + '/border'] = [{ p: fb[0], a: 40 }, { p: fb[1], a: 40 }, fbk.charAt(0).toUpperCase() + fbk.slice(1) + ' border.']
  OB_THEME['color/feedback/' + fbk + '/icon'] = [fb[0], fb[2], fbk.charAt(0).toUpperCase() + fbk.slice(1) + ' icon.']
}

// ── Layer 2: scale (sizes by purpose; one mode) ── [primitive, description]
var OB_SIZE_NAMES = ['extra-small', 'small', 'medium', 'large', 'extra-large']
var OB_SCALE = {}
;[4, 8, 12, 16, 24].forEach(function (v, i) {
  OB_SCALE['space/inset/' + OB_SIZE_NAMES[i]] = ['dimension/' + v, 'Padding inside a component (' + v + 'px).']
  OB_SCALE['space/gap/' + OB_SIZE_NAMES[i]] = ['dimension/' + v, 'Space between items inside a component (' + v + 'px).']
})
var OB_SCALE_MORE = {
  'size/control/small': [28, 'Height of small controls (buttons, fields).'], 'size/control/medium': [36, 'Height of medium controls.'], 'size/control/large': [44, 'Height of large controls; meets the touch target.'],
  'size/icon/small': [16, 'Small icons.'], 'size/icon/medium': [20, 'Default icon size inside controls.'], 'size/icon/large': [24, 'Large icons (the icons are drawn at 24).'],
  'size/avatar/extra-small': [20, 'Avatar in dense lists.'], 'size/avatar/small': [24, 'Avatar in menus and chips.'], 'size/avatar/medium': [32, 'Default avatar.'], 'size/avatar/large': [40, 'Avatar in headers and cards.'], 'size/avatar/extra-large': [56, 'Profile avatar.'],
  'size/touch-target/minimum': [44, 'Smallest tappable area on touch screens.'],
  'radius/fine': [2, 'Hairline-soft corners: tags, indicators.'], 'radius/small': [4, 'Checkboxes, badges.'], 'radius/control': [8, 'Buttons and fields.'], 'radius/container': [12, 'Menus, popovers, small panels.'],
  'radius/card': [16, 'Cards.'], 'radius/overlay': [16, 'Dialogs and sheets.'], 'radius/large': [24, 'Large hero surfaces.'], 'radius/pill': [999, 'Fully rounded: pills, avatars, switches.'],
  'border-width/default': [1, 'Default border.'], 'border-width/strong': [2, 'Emphasised border.'], 'border-width/focus': [2, 'Focus ring width.'],
  'breakpoint/compact': [0, 'Phones (from 0px).'], 'breakpoint/medium': [600, 'Tablets (from 600px).'], 'breakpoint/expanded': [1024, 'Laptops (from 1024px).'], 'breakpoint/wide': [1440, 'Large screens (from 1440px).']
}
for (var sk in OB_SCALE_MORE) OB_SCALE[sk] = ['dimension/' + OB_SCALE_MORE[sk][0], OB_SCALE_MORE[sk][1]]
OB_SCALE['opacity/disabled'] = ['opacity/40', 'Opacity of disabled content where a colour token is not used.']
OB_SCALE['opacity/scrim'] = ['opacity/64', 'Opacity of the page dimmer.']
OB_SCALE['motion/duration/instant'] = ['duration/0', 'No animation.']
OB_SCALE['motion/duration/quick'] = ['duration/100', 'Small feedback: hover, press.']
OB_SCALE['motion/duration/moderate'] = ['duration/200', 'Opening menus and popovers.']
OB_SCALE['motion/duration/slow'] = ['duration/300', 'Dialogs and sheets entering.']
// typography: role/size → family, size, line height, weight
var OB_TYPE = {
  'display/large': ['urbanist', 60, 72, 600], 'display/medium': ['urbanist', 48, 56, 600],
  'heading/large': ['urbanist', 30, 36, 600], 'heading/medium': ['urbanist', 24, 32, 600], 'heading/small': ['inter', 20, 28, 600],
  'body/large': ['inter', 16, 24, 400], 'body/medium': ['inter', 14, 20, 400], 'body/small': ['inter', 12, 16, 400],
  'label/large': ['inter', 14, 20, 500], 'label/medium': ['inter', 12, 16, 500], 'caption/medium': ['inter', 12, 16, 400],
  'code/medium': ['jetbrains-mono', 13, 20, 400]
}
for (var tk in OB_TYPE) {
  var t = OB_TYPE[tk], what = tk.replace('/', ' ')
  OB_SCALE['typography/' + tk + '/font-family'] = ['font-family/' + t[0], 'Font of ' + what + ' text.']
  OB_SCALE['typography/' + tk + '/font-size'] = ['font-size/' + t[1], 'Size of ' + what + ' text.']
  OB_SCALE['typography/' + tk + '/line-height'] = ['line-height/' + t[2], 'Line height of ' + what + ' text.']
  OB_SCALE['typography/' + tk + '/font-weight'] = ['font-weight/' + t[3], 'Weight of ' + what + ' text.']
}
// ── Layout (changes with screen size) ── [compact, medium, expanded]
var OB_LAYOUT = {
  'space/layout/gutter': [16, 24, 32, 'Space between page columns.'],
  'space/layout/section': [32, 48, 64, 'Space between page sections.'],
  'space/layout/page-margin': [16, 32, 48, 'Space between the page edge and content.']
}
// ── Text and effect styles ──
var OB_FONT_STYLE = { Urbanist: F_NAMES.Urbanist, Inter: F_NAMES.Inter, 'JetBrains Mono': { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' } }
var OB_ELEVATION = { raised: [0, 1, 3, 0, 'Cards resting on the page.'], floating: [0, 8, 24, -4, 'Menus and popovers.'], overlay: [0, 16, 48, -8, 'Dialogs and sheets.'] }

// ── how every token shows up in Figma pickers ──
function obScopes(name, type, col) {
  if (col === OB.PRIM) return [] // primitives never show in pickers
  if (type === 'STRING') return /\/font-family$/.test(name) ? ['FONT_FAMILY'] : []
  if (type === 'FLOAT') {
    if (/^space\//.test(name)) return ['GAP']
    if (/^size\//.test(name)) return ['WIDTH_HEIGHT']
    if (/^radius\//.test(name)) return ['CORNER_RADIUS']
    if (/^border-width\//.test(name)) return ['STROKE_FLOAT']
    if (/^opacity\//.test(name)) return ['OPACITY']
    if (/\/font-size$/.test(name)) return ['FONT_SIZE']
    if (/\/line-height$/.test(name)) return ['LINE_HEIGHT']
    if (/\/font-weight$/.test(name)) return ['FONT_WEIGHT']
    return [] // motion, breakpoints: for code only
  }
  if (/^color\/surface\//.test(name) || name === 'color/overlay/scrim') return ['FRAME_FILL', 'SHAPE_FILL']
  if (/^color\/text\//.test(name) || /\/text$/.test(name) || /\/label\//.test(name) || /\/text\//.test(name)) return ['TEXT_FILL', 'SHAPE_FILL', 'STROKE_COLOR']
  if (/^color\/icon\//.test(name) || /\/icon$/.test(name)) return ['SHAPE_FILL', 'STROKE_COLOR']
  if (/^color\/border\//.test(name) || /\/border(\/|$)/.test(name)) return ['STROKE_COLOR']
  if (name === 'color/focus/ring') return ['STROKE_COLOR', 'EFFECT_COLOR']
  if (name === 'color/shadow') return ['EFFECT_COLOR']
  if (/^color\//.test(name)) return ['ALL_FILLS']
  if (/^space\//.test(name)) return ['GAP']
  if (/^size\//.test(name)) return ['WIDTH_HEIGHT']
  if (/^radius\//.test(name)) return ['CORNER_RADIUS']
  if (/^border-width\//.test(name)) return ['STROKE_FLOAT']
  if (/^opacity\//.test(name)) return ['OPACITY']
  if (/\/font-family$/.test(name)) return ['FONT_FAMILY']
  if (/\/font-size$/.test(name)) return ['FONT_SIZE']
  if (/\/line-height$/.test(name)) return ['LINE_HEIGHT']
  if (/\/font-weight$/.test(name)) return ['FONT_WEIGHT']
  return [] // motion, breakpoints: for code only
}
function obSame(a, b) {
  if (a === undefined || a === null) return false
  if (a.type === 'VARIABLE_ALIAS' || b.type === 'VARIABLE_ALIAS') return a.type === b.type && a.id === b.id
  if (typeof a === 'object' && 'r' in a) return toHex(a, a.a === undefined ? 1 : a.a) === toHex(b, b.a === undefined ? 1 : b.a)
  return a === b
}
function obCode(name) { return 'var(--ob-' + name.replace(/\//g, '-') + ')' }

// ── the full spec as a flat list ──
function obSpec() {
  var list = []
  for (var c in OB_COLORS) list.push({ col: OB.PRIM, name: c, type: 'COLOR', values: [OB_COLORS[c]], desc: 'Oblivion primitive (' + OB_COLORS[c] + '). Feeds theme tokens only; never use directly.' })
  OB_DIMENSIONS.forEach(function (v) { list.push({ col: OB.PRIM, name: 'dimension/' + v, type: 'FLOAT', values: [v], desc: v + 'px. Primitive; use space, size or radius tokens instead.' }) })
  OB_FONT_SIZES.forEach(function (v) { list.push({ col: OB.PRIM, name: 'font-size/' + v, type: 'FLOAT', values: [v], desc: v + 'px font size. Primitive.' }) })
  OB_LINE_HEIGHTS.forEach(function (v) { list.push({ col: OB.PRIM, name: 'line-height/' + v, type: 'FLOAT', values: [v], desc: v + 'px line height. Primitive.' }) })
  OB_FONT_WEIGHTS.forEach(function (v) { list.push({ col: OB.PRIM, name: 'font-weight/' + v, type: 'FLOAT', values: [v], desc: 'Font weight ' + v + '. Primitive.' }) })
  OB_OPACITIES.forEach(function (v) { list.push({ col: OB.PRIM, name: 'opacity/' + v, type: 'FLOAT', values: [v], desc: v + '% opacity. Primitive.' }) })
  OB_DURATIONS.forEach(function (v) { list.push({ col: OB.PRIM, name: 'duration/' + v, type: 'FLOAT', values: [v], desc: v + 'ms. Primitive.' }) })
  for (var f in OB_FONTS) list.push({ col: OB.PRIM, name: f, type: 'STRING', values: [OB_FONTS[f]], desc: OB_FONTS[f] + '. Primitive.' })
  for (var t in OB_THEME) list.push({ col: OB.THEME, name: t, type: 'COLOR', values: [OB_THEME[t][0], OB_THEME[t][1]], desc: OB_THEME[t][2] })
  for (var s in OB_SCALE) list.push({ col: OB.SCALE, name: s, type: /font-family$/.test(s) ? 'STRING' : 'FLOAT', values: [OB_SCALE[s][0]], desc: OB_SCALE[s][1] })
  for (var l in OB_LAYOUT) list.push({ col: OB.LAYOUT, name: l, type: 'FLOAT', values: ['dimension/' + OB_LAYOUT[l][0], 'dimension/' + OB_LAYOUT[l][1], 'dimension/' + OB_LAYOUT[l][2]], desc: OB_LAYOUT[l][3] })
  return list
}
var OB_COLLECTIONS = [[OB.PRIM, ['Value'], true], [OB.THEME, ['Light', 'Dark'], false], [OB.SCALE, ['Default'], false], [OB.LAYOUT, ['Compact', 'Medium', 'Expanded'], false]]

// ── apply (or preview) ──
async function v10Foundations(apply, progress) {
  var R = { apply: !!apply, counts: {}, changes: [], failed: [], notes: [] }
  function note(kind, name, to) { R.counts[kind] = (R.counts[kind] || 0) + 1; if (R.changes.length < 800) R.changes.push({ kind: kind, name: name, to: String(to) }) }
  async function act(kind, name, to, fn) { note(kind, name, to); if (!apply) return; try { await fn() } catch (e) { if (R.failed.length < 30) R.failed.push(kind + ' · ' + name + ': ' + ((e && e.message) || e)) } }
  progress('Reading variables…', 2); await tick()
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var all = await figma.variables.getLocalVariablesAsync()
  var colByName = {}
  // 1. collections and modes
  for (var ci = 0; ci < OB_COLLECTIONS.length; ci++) {
    var cdef = OB_COLLECTIONS[ci], col = cols.find(function (c) { return c.name === cdef[0] })
    if (!col) {
      await act('New collection', cdef[0], cdef[1].join(' + '), function () {
        var nc = figma.variables.createVariableCollection(cdef[0])
        nc.renameMode(nc.modes[0].modeId, cdef[1][0])
        for (var m = 1; m < cdef[1].length; m++) nc.addMode(cdef[1][m])
        nc.hiddenFromPublishing = cdef[2]
        colByName[cdef[0]] = nc
      })
    } else colByName[cdef[0]] = col
  }
  // 2. variables (primitives first, so links have something to point at)
  var spec = obSpec(), byKey = {}
  all.forEach(function (v) { byKey[v.variableCollectionId + '|' + v.name] = v })
  var made = {} // name → variable, across the new collections
  function findVar(colName, name) { var c = colByName[colName]; if (!c) return null; return made[name] || byKey[c.id + '|' + name] || null }
  for (var i = 0; i < spec.length; i++) {
    var d = spec[i], c = colByName[d.col]
    if (i % 25 === 0) { progress('Tokens ' + (i + 1) + ' / ' + spec.length, 5 + Math.round(75 * i / spec.length)); await tick() }
    var v = c ? byKey[c.id + '|' + d.name] : null
    if (!v) {
      await act('New token', d.name, d.col.replace('Oblivion ', ''), (function (dd, cc) { return function () { made[dd.name] = figma.variables.createVariable(dd.name, cc, dd.type) } })(d, c))
      v = made[d.name]
    } else made[d.name] = v
    if (!apply && !v) { note('Token value', d.name, d.values.length + ' mode(s)'); note('Scopes', d.name, obScopes(d.name, d.type, d.col).join(', ') || 'hidden'); note('Code name', d.name, obCode(d.name)); note('Description', d.name, d.desc.slice(0, 40)); continue }
    if (!v) continue
    // values per mode
    var modes = c.modes
    for (var m = 0; m < modes.length; m++) {
      var want = d.values[Math.min(m, d.values.length - 1)], val
      if (typeof want === 'string' && /^(palette|dimension|font-size|line-height|font-weight|opacity|duration|font-family)\//.test(want)) {
        var target = findVar(OB.PRIM, want)
        if (!target) { R.failed.push('Missing primitive ' + want + ' for ' + d.name); continue }
        val = figma.variables.createVariableAlias(target)
      } else if (want && typeof want === 'object' && want.p) {
        var hex = OB_COLORS[want.p], rgb = hexToRgb(hex)
        val = { r: rgb.r, g: rgb.g, b: rgb.b, a: want.a / 100 }
      } else if (d.type === 'COLOR') val = hexToRgb(want)
      else val = want
      var cur = v.valuesByMode[modes[m].modeId]
      if (!obSame(cur, val)) await act('Token value', d.name + (modes.length > 1 ? ' · ' + modes[m].name : ''), typeof want === 'object' ? want.p + ' @' + want.a + '%' : want, (function (vv, mid, x) { return function () { vv.setValueForMode(mid, x) } })(v, modes[m].modeId, val))
    }
    var sc = obScopes(d.name, d.type, d.col), code = obCode(d.name)
    if (JSON.stringify((v.scopes || []).slice().sort()) !== JSON.stringify(sc.slice().sort())) await act('Scopes', d.name, sc.join(', ') || 'hidden', function () { v.scopes = sc })
    if (!v.codeSyntax || v.codeSyntax.WEB !== code) await act('Code name', d.name, code, function () { v.setVariableCodeSyntax('WEB', code) })
    if (v.description !== d.desc) await act('Description', d.name, d.desc.slice(0, 40), function () { v.description = d.desc })
  }
  // 3. text styles bound to the typography tokens
  progress('Text styles…', 82); await tick()
  var styles = await figma.getLocalTextStylesAsync()
  for (var tk in OB_TYPE) {
    var t = OB_TYPE[tk], sname = 'Oblivion/' + tk.split('/').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1) }).join('/')
    var fam = OB_FONTS['font-family/' + t[0]], font = { family: fam, style: OB_FONT_STYLE[fam][t[3]] }
    var st = styles.find(function (x) { return x.name === sname })
    if (st && st.fontSize === t[1] && st.lineHeight && st.lineHeight.value === t[2] && st.fontName && (st.fontName.family === fam || t[0] === 'jetbrains-mono') && st.boundVariables && st.boundVariables.fontSize) continue
    await act(st ? 'Text style (refresh)' : 'New text style', sname, fam + ' ' + t[1] + '/' + t[2], (function (sn, ss, fnt, key, tt) {
      return async function () {
        var fallback = false
        if (!(await fLoad(fnt))) {
          var alts = ['Roboto Mono', 'IBM Plex Mono', 'Courier New'], ok = false
          if (fnt.family === 'JetBrains Mono') for (var ai = 0; ai < alts.length && !ok; ai++) { var alt = { family: alts[ai], style: 'Regular' }; if (await fLoad(alt)) { fnt = alt; ok = true; fallback = true } }
          if (!ok) throw new Error('font not installed: ' + fnt.family + ' ' + fnt.style)
          R.notes.push(sn + ': ' + fam + ' is not installed, used ' + fnt.family + ' for now (install JetBrains Mono and run again).')
        }
        var s = ss || figma.createTextStyle()
        s.name = sn
        s.fontName = fnt; s.fontSize = tt[1]; s.lineHeight = { unit: 'PIXELS', value: tt[2] }
        s.description = 'Oblivion text style: ' + key.replace('/', ' ') + '. Built from typography/' + key + '/* tokens.'
        var bind = function (field, name) { var vv = made[name]; if (vv) { try { s.setBoundVariable(field, vv) } catch (e) {} } }
        if (!fallback) bind('fontFamily', 'typography/' + key + '/font-family'); bind('fontSize', 'typography/' + key + '/font-size')
        bind('lineHeight', 'typography/' + key + '/line-height'); bind('fontWeight', 'typography/' + key + '/font-weight')
      }
    })(sname, st, font, tk, t))
  }
  // 4. elevation effect styles, shadow colour bound to color/shadow
  progress('Elevation…', 92); await tick()
  var effects = await figma.getLocalEffectStylesAsync()
  for (var ek in OB_ELEVATION) {
    var e = OB_ELEVATION[ek], ename = 'Oblivion/Elevation/' + ek.charAt(0).toUpperCase() + ek.slice(1)
    var es = effects.find(function (x) { return x.name === ename })
    var ef0 = es && es.effects && es.effects[0]
    if (ef0 && ef0.offset && ef0.offset.y === e[1] && ef0.radius === e[2] && ef0.spread === e[3] && ef0.boundVariables && ef0.boundVariables.color) continue
    await act(es ? 'Effect style (refresh)' : 'New effect style', ename, 'y ' + e[1] + ', blur ' + e[2], (function (en, ex, ee, key) {
      return function () {
        var s = ex || figma.createEffectStyle()
        s.name = en; s.description = 'Oblivion elevation: ' + key + '. ' + ee[4] + ' Shadow colour from color/shadow.'
        var eff = { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x: ee[0], y: ee[1] }, radius: ee[2], spread: ee[3], visible: true, blendMode: 'NORMAL' }
        var sv = made['color/shadow']
        if (sv) eff = figma.variables.setBoundVariableForEffect(eff, 'color', sv)
        s.effects = [eff]
      }
    })(ename, es, e, ek))
  }
  progress(apply ? 'Applied' : 'Preview ready', 100)
  return R
}

// ── export the new tokens as one W3C Design Tokens file ──
async function v10Export() {
  var cols = (await figma.variables.getLocalVariableCollectionsAsync()).filter(function (c) { return /^Oblivion \d · /.test(c.name) })
  var all = await figma.variables.getLocalVariablesAsync()
  var byId = {}; all.forEach(function (v) { byId[v.id] = v })
  var root = { $description: 'Oblivion design tokens. Generated from Figma by the Oblivion plugin; do not edit by hand.' }
  function put(path, token) { var parts = path.split('/'), node = root; for (var i = 0; i < parts.length - 1; i++) node = node[parts[i]] = node[parts[i]] || {}; node[parts[parts.length - 1]] = token }
  function typeOf(v) {
    if (v.resolvedType === 'COLOR') return 'color'
    if (v.resolvedType === 'STRING') return /font-family/.test(v.name) ? 'fontFamily' : 'string'
    if (/font-weight/.test(v.name)) return 'fontWeight'
    if (/duration/.test(v.name)) return 'duration'
    if (/^opacity|\/opacity\//.test(v.name)) return 'number'
    return 'dimension'
  }
  function out(v, val) {
    if (val && val.type === 'VARIABLE_ALIAS') { var t = byId[val.id]; return t ? '{' + t.name.replace(/\//g, '.') + '}' : null }
    var ty = typeOf(v)
    if (ty === 'color') { var a = val.a === undefined ? 1 : val.a; return { colorSpace: 'srgb', components: [val.r, val.g, val.b].map(function (x) { return Math.round(x * 10000) / 10000 }), alpha: Math.round(a * 1000) / 1000, hex: toHex(val, 1) } }
    if (ty === 'dimension') return { value: val, unit: 'px' }
    if (ty === 'duration') return { value: val, unit: 'ms' }
    if (ty === 'number' && /opacity/.test(v.name)) return val / 100
    return val
  }
  cols.forEach(function (c) {
    c.variableIds.forEach(function (id) {
      var v = byId[id]; if (!v) return
      var first = c.modes[0], token = { $type: typeOf(v), $value: out(v, v.valuesByMode[first.modeId]), $description: v.description || '' }
      var ext = { collection: c.name, figmaName: v.name, scopes: v.scopes, code: v.codeSyntax && v.codeSyntax.WEB }
      if (c.modes.length > 1) { ext.modes = {}; c.modes.forEach(function (m) { ext.modes[m.name] = out(v, v.valuesByMode[m.modeId]) }) }
      token.$extensions = { 'design.oblivion': ext }
      put(v.name, token)
    })
  })
  return root
}
// ==V10F-END==

// ==V11S-BEGIN==
// ═════════════════════════════════════════════════════════════
// V11 ICON SWAP: old icons (page "〰️ Icon") → Iconsax (page "Icon 2")
// Follows docs/MIGRATION_MAPPING.md. Page by page, resumable, one run.
//   Preview: counts what would change. Changes nothing.
//   Apply:   saves a version first, then on each page:
//     1. icons placed directly in components and frames → swapped (colour and size kept)
//     2. icon-swap properties whose default is an old icon → default set to the new icon
//     3. instances that override an icon-swap property with an old icon → new icon
// Never deletes anything. The old icon page stays until cleanup.
// ═════════════════════════════════════════════════════════════
var V11_MAP = {
  'rocket': 'shapes', 'search': 'search-normal', 'chevron-down': 'arrow-down', 'arrow-right': 'Line arrow-right',
  'circle-check': 'tick-circle', 'house': 'home', 'book-open': 'book', 'user': 'user',
  'chevrons-left-right-ellipsis': 'more', 'chevrons-down-up': 'arrow-2', 'check': 'check', 'terminal': 'code',
  'align-start-vertical': 'align-left', 'align-horizontal-space-around': 'align-horizontally', 'chevron-right': 'arrow-right',
  'arrow-down': 'Line arrow-down', 'arrow-up-right': 'export', 'x': 'close-circle', 'square-square': '3square',
  'image': 'gallery', 'circle-user': 'profile-circle', 'squircle': null, 'chevron-up': 'arrow-up', 'construction': 'information',
  'simple-icons/github': 'global', 'info': 'info-circle', 'square-play': 'video-square', 'align-start-horizontal': 'align-top',
  'file-plus': 'document-upload', 'align-center-horizontal': 'align-horizontally', 'triangle-alert': 'danger',
  'align-horizontal-justify-start': 'align-left', 'file-pen': 'document-text', 'align-horizontal-space-between': 'align-horizontally',
  'lightbulb': 'lamp-on', 'hash': 'hashtag', 'align-center-vertical': 'align-vertically', 'align-vertical-justify-start': 'align-top',
  'vscode-icons:file-type-pnpm': 'global', 'arrow-left': 'Line arrow-left', 'wand-sparkles': 'magicpen', 'simple-icons/discord': 'global',
  'simple-icons/x': 'global', 'simple-icons/instagram': 'instagram', 'simple-icons/linkedin': 'global', 'simple-icons:facebook': 'facebook',
  'component': 'component', 'app-window-mac': 'monitor', 'align-horizontal-justify-end': 'align-right',
  'align-horizontal-justify-center': 'align-horizontally', 'database': 'data', 'minus': 'minus'
}
var V11_STYLE = 'linear'
var V11_STORE = 'ob-swap-v1'
var V11_SHAPES = { VECTOR: 1, BOOLEAN_OPERATION: 1, ELLIPSE: 1, RECTANGLE: 1, LINE: 1, POLYGON: 1, STAR: 1 }
function v11OldPage() { return v12OldPage() }
function v11NewPage() { return v12IconsPage() }

// Builds old id → new linear-variant id. Saved, so later pages don't reload the icon pages.
async function v11Lookup(progress) {
  var key = V11_STORE + ':map:' + figma.root.id
  var saved = await figma.clientStorage.getAsync(key)
  if (saved && saved.version === 2) return saved
  var oldPage = v11OldPage(), newPage = v11NewPage()
  if (!oldPage) throw new Error('Could not find the old icon page (a page with "Icon" in its name).')
  if (!newPage) throw new Error('Could not find the page "Icon 2".')
  progress('Reading the old icons…', 3); await tick()
  await oldPage.loadAsync()
  var oldComps = oldPage.findAllWithCriteria({ types: ['COMPONENT'] })
  progress('Reading the new icons…', 6); await tick()
  await newPage.loadAsync()
  var sets = newPage.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  var byName = {}
  for (var i = 0; i < sets.length; i++) {
    var s = sets[i], nm = s.name.trim(), props = Object.keys(s.variantGroupProperties || {})
    var plain = props.length === 1 && props[0] === 'Style'
    if (byName[nm] && (byName[nm].plain || !plain)) continue // keep the first, prefer sets with only "Style"
    var v = s.children.find(function (c) { return c.name.replace(/\s/g, '') === 'Style=' + V11_STYLE }) || s.children.find(function (c) { return c.name.indexOf('Style=' + V11_STYLE) >= 0 })
    if (v) byName[nm] = { id: v.id, setKey: s.key, plain: plain }
  }
  var map = {}, names = {}, keys = {}, missing = []
  oldComps.forEach(function (c) {
    var nm = c.name.trim()
    if (!(nm in V11_MAP)) return
    names[c.id] = nm; keys[c.key] = nm
    var target = V11_MAP[nm]
    if (target === null) return
    if (byName[target]) map[c.id] = { id: byName[target].id, name: target, setKey: byName[target].setKey }
    else if (missing.indexOf(target) < 0) missing.push(target)
  })
  var out = { version: 2, map: map, names: names, keys: keys, missing: missing, oldPage: oldPage.id, newPage: newPage.id }
  await figma.clientStorage.setAsync(key, out)
  return out
}

// Reads the icon's colour (including its colour token) so it can be put back after the swap.
var v11Vars = {}
async function v11Paint(node) {
  // hidden icons (e.g. a button's trailing icon) still need their colour read, so look inside hidden layers here
  var prevSkip = figma.skipInvisibleInstanceChildren
  figma.skipInvisibleInstanceChildren = false
  var v
  try { v = node.findOne(function (n) { return V11_SHAPES[n.type] && n.visible !== false && n.opacity !== 0 && ((Array.isArray(n.strokes) && n.strokes.length) || (Array.isArray(n.fills) && n.fills.length)) }) }
  finally { figma.skipInvisibleInstanceChildren = prevSkip }
  if (!v) return null
  var list = v.strokes && v.strokes.length ? v.strokes : v.fills
  var p = list.find(function (x) { return x.type === 'SOLID' && x.visible !== false })
  if (!p) return null
  var plain = { type: 'SOLID', color: { r: p.color.r, g: p.color.g, b: p.color.b }, opacity: p.opacity === undefined ? 1 : p.opacity, visible: true, blendMode: p.blendMode || 'NORMAL' }
  var bound = p.boundVariables && p.boundVariables.color && p.boundVariables.color.id
  if (bound) {
    try {
      var variable = v11Vars[bound] || (v11Vars[bound] = await figma.variables.getVariableByIdAsync(bound))
      if (variable) return figma.variables.setBoundVariableForPaint(plain, 'color', variable)
    } catch (e) {}
  }
  return plain
}
function v11Recolour(node, paint) {
  if (!paint) return
  var swap = function (list) { return list.map(function (p) { return p.type === 'SOLID' && p.visible !== false && (p.opacity === undefined || p.opacity > 0) ? paint : p }) }
  var prevSkip = figma.skipInvisibleInstanceChildren
  figma.skipInvisibleInstanceChildren = false
  var shapes
  try { shapes = node.findAll(function (n) { return V11_SHAPES[n.type] && n.opacity !== 0 }) }
  finally { figma.skipInvisibleInstanceChildren = prevSkip }
  shapes.forEach(function (n) {
    try { if (Array.isArray(n.strokes) && n.strokes.length) n.strokes = swap(n.strokes) } catch (e) {}
    try { if (Array.isArray(n.fills) && n.fills.length && !(n.strokes && n.strokes.length)) n.fills = swap(n.fills) } catch (e) {}
  })
}
function v11Where(n) {
  var p = n.parent
  while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET') return 'component'; p = p.parent }
  return 'frame'
}

async function v11State() { return (await figma.clientStorage.getAsync(V11_STORE + ':' + figma.root.id)) || { preview: {}, apply: {} } }
async function v11Init() {
  var s = await v9Timeout(v11State().catch(function () { return null }), 4000, null) || { preview: {}, apply: {} }
  var oldP = v11OldPage(), newP = v11NewPage()
  var pages = figma.root.children.filter(function (p) { return p !== oldP && p !== newP }).map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s, oldPage: oldP ? oldP.name.trim() : null, newPage: newP ? newP.name.trim() : null }
}
// scope 'preview' clears only preview results (used before every preview and the final check); 'all' clears everything
async function v11Reset(scope) {
  var all = scope === 'all', st = await v11State()
  await figma.clientStorage.setAsync(V11_STORE + ':' + figma.root.id, { preview: {}, apply: all ? {} : st.apply })
  await figma.clientStorage.deleteAsync(V11_STORE + ':map:' + figma.root.id)
  var keys = await figma.clientStorage.keysAsync(), prefix = V11_STORE + ':page:' + figma.root.id + ':' + (all ? '' : 'preview:')
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
}
async function v11Checkpoint() {
  try { await figma.saveVersionHistoryAsync('Before Oblivion icon swap', 'Saved by the Oblivion plugin before swapping old icons to Iconsax.'); return true } catch (e) { return false }
}

async function v11Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var L = await v11Lookup(progress)
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 8); await tick()
  await page.loadAsync()
  var R = { page: page.name.trim(), apply: !!apply, direct: {}, defaults: [], overrides: 0, kept: {}, failed: [], partial: false, checked: 0 }
  function count(bucket, name, where) { var b = R[bucket][name] || (R[bucket][name] = { total: 0, component: 0, frame: 0 }); b.total++; if (where) b[where]++ }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var deadline = Date.now() + 240000

  // walk the page, not opening instances
  var stack = page.children.slice(), insts = [], seen = 0
  while (stack.length) {
    var n = stack.pop()
    if (n.type === 'INSTANCE') { insts.push(n); continue }
    if ('children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c])
    if (++seen % 3000 === 0) { progress('Reading layers… ' + seen, 10); await tick() }
  }

  // 1. icons placed directly: find which instances are old icons
  var later = [], todo = []
  for (var b = 0; b < insts.length; b += 40) {
    if (Date.now() > deadline) { R.partial = true; break }
    var batch = insts.slice(b, b + 40)
    var mains = await Promise.all(batch.map(function (x) {
      var small = x.width <= 72 && x.height <= 72
      return small ? v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) : Promise.resolve(undefined)
    }))
    for (var j = 0; j < batch.length; j++) {
      var inst = batch[j], main = mains[j]
      R.checked++
      if (!main || !L.names[main.id]) continue
      var oldName = L.names[main.id], to = L.map[main.id], where = v11Where(inst)
      if (!to) { count('kept', oldName, where); continue }
      count('direct', oldName + ' → ' + to.name, where)
      if (!apply) continue
      // record everything first: swapping one icon can make Figma swap others (through a shared property default)
      try { todo.push({ inst: inst, name: oldName, to: to, w: inst.width, h: inst.height, paint: await v11Paint(inst) }) }
      catch (e) { fail('Read ' + oldName + ' in ' + R.page + ': ' + ((e && e.message) || e)) }
    }
    progress('Icons checked ' + Math.min(b + 40, insts.length) + ' / ' + insts.length, 10 + Math.round(40 * b / Math.max(1, insts.length)))
    await tick()
  }
  // then swap, and put size and colour back on every icon, including the ones Figma already swapped
  for (var t = 0; t < todo.length; t++) {
    var it0 = todo[t]
    try {
      var cur = await v9Timeout(it0.inst.getMainComponentAsync().catch(function () { return null }), 4000, null)
      if (cur && L.names[cur.id]) {
        var target = await figma.getNodeByIdAsync(it0.to.id)
        try { it0.inst.swapComponent(target) }
        catch (e) {
          // an icon bound to an icon-swap property may refuse a direct swap: step 2 swaps it through the property default
          if (it0.inst.componentPropertyReferences && it0.inst.componentPropertyReferences.mainComponent) { later.push(it0); continue }
          throw e
        }
      } else R.followed = (R.followed || 0) + 1
      if (Math.abs(it0.inst.width - it0.w) > 0.5 || Math.abs(it0.inst.height - it0.h) > 0.5) it0.inst.resize(it0.w, it0.h)
      v11Recolour(it0.inst, it0.paint)
    } catch (e) { fail('Swap ' + it0.name + ' in ' + R.page + ': ' + ((e && e.message) || e)) }
    if (t % 100 === 0) { progress('Swapping ' + t + ' / ' + todo.length, 50 + Math.round(25 * t / Math.max(1, todo.length))); await tick() }
  }
  todo = null

  // 2. icon-swap property defaults on components defined here
  progress('Component properties…', 75); await tick()
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  for (var d = 0; d < defs.length; d++) {
    var pd = {}
    try { pd = defs[d].componentPropertyDefinitions || {} } catch (e) { continue }
    for (var key in pd) {
      if (pd[key].type !== 'INSTANCE_SWAP') continue
      var def = pd[key].defaultValue, tgt = L.map[def]
      var pref = pd[key].preferredValues || [], prefOld = pref.some(function (p) { return L.keys[p.key] })
      if (!tgt && !prefOld) continue
      R.defaults.push({ component: defs[d].name, property: key.replace(/#[^#]*$/, ''), from: L.names[def] || '(kept)', to: tgt ? tgt.name : '(kept)', preferredFixed: prefOld })
      if (!apply) continue
      try {
        var change = {}
        if (tgt) change.defaultValue = tgt.id
        if (prefOld) {
          var seenK = {}, np = []
          pref.forEach(function (p) {
            var nm = L.keys[p.key], id = null
            if (nm) { for (var oid in L.names) if (L.names[oid] === nm && L.map[oid]) { id = L.map[oid]; break } }
            var item = nm ? (id ? { type: 'COMPONENT_SET', key: id.setKey } : null) : p
            if (item && !seenK[item.key]) { seenK[item.key] = 1; np.push(item) }
          })
          change.preferredValues = np
        }
        defs[d].editComponentProperty(key, change)
      } catch (e) { fail('Default of ' + defs[d].name + ' · ' + key.replace(/#[^#]*$/, '') + ': ' + ((e && e.message) || e)) }
    }
  }
  defs = null
  // icons that were swapped through their property default: put size and colour back
  for (var lt = 0; lt < later.length; lt++) {
    var L2 = later[lt]
    try {
      var nowMain = await L2.inst.getMainComponentAsync()
      if (nowMain && L.names[nowMain.id]) { fail('Could not swap ' + L2.name + ' (bound to a property) in ' + R.page); continue }
      if (Math.abs(L2.inst.width - L2.w) > 0.5 || Math.abs(L2.inst.height - L2.h) > 0.5) L2.inst.resize(L2.w, L2.h)
      v11Recolour(L2.inst, L2.paint)
    } catch (e) { fail('After default swap: ' + ((e && e.message) || e)) }
  }
  later = null

  // 3. instances that override an icon-swap property with an old icon
  progress('Overrides on instances…', 85); await tick()
  var defaultsCache = {}
  for (var k = 0; k < insts.length; k++) {
    if (Date.now() > deadline) { R.partial = true; break }
    var it = insts[k], props
    if (it.removed) continue
    try { props = it.componentProperties } catch (e) { continue }
    var hits = []
    for (var pk in props) if (props[pk].type === 'INSTANCE_SWAP' && L.map[props[pk].value]) hits.push(pk)
    if (!hits.length) continue
    // a value equal to the main component's default is inherited: it follows when that component's page is done
    var m2 = await v9Timeout(it.getMainComponentAsync().catch(function () { return null }), 4000, null)
    var owner = m2 && m2.parent && m2.parent.type === 'COMPONENT_SET' ? m2.parent : m2
    var defsOf = owner ? (defaultsCache[owner.id] || (defaultsCache[owner.id] = (function () { try { return owner.componentPropertyDefinitions } catch (e) { return {} } })())) : {}
    for (var h = 0; h < hits.length; h++) {
      var pk2 = hits[h], val = props[pk2].value
      if (owner && !owner.remote && defsOf[pk2] && defsOf[pk2].defaultValue === val) continue
      R.overrides++
      if (!apply) continue
      try {
        var nested = it.findOne(function (x) { return x.type === 'INSTANCE' && x.componentPropertyReferences && x.componentPropertyReferences.mainComponent === pk2 })
        var paint2 = nested ? await v11Paint(nested) : null
        var set = {}; set[pk2] = L.map[val].id
        it.setProperties(set)
        var nested2 = it.findOne(function (x) { return x.type === 'INSTANCE' && x.componentPropertyReferences && x.componentPropertyReferences.mainComponent === pk2 })
        if (nested2) v11Recolour(nested2, paint2)
      } catch (e) { fail('Override on ' + it.name + ': ' + ((e && e.message) || e)) }
    }
    if (k % 200 === 0) { progress('Overrides checked ' + k + ' / ' + insts.length, 85 + Math.round(12 * k / insts.length)); await tick() }
  }
  insts = null

  await figma.clientStorage.setAsync(V11_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + pageId, R)
  var st = await v11State(); st[apply ? 'apply' : 'preview'][pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V11_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  var direct = 0; for (var dk in R.direct) direct += R.direct[dk].total
  return { page: R.page, direct: direct, defaults: R.defaults.length, overrides: R.overrides, failed: R.failed.length, partial: R.partial }
}

async function v11Report(apply) {
  var L = await figma.clientStorage.getAsync(V11_STORE + ':map:' + figma.root.id)
  var pages = [], totals = { direct: 0, defaults: 0, overrides: 0, failed: 0, kept: 0 }, byIcon = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var p = figma.root.children[i]
    var r = await figma.clientStorage.getAsync(V11_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + p.id)
    if (!r) continue
    pages.push(r)
    for (var k in r.direct) { totals.direct += r.direct[k].total; byIcon[k] = (byIcon[k] || 0) + r.direct[k].total }
    for (var q in r.kept) totals.kept += r.kept[q].total
    totals.defaults += r.defaults.length; totals.overrides += r.overrides; totals.failed += r.failed.length
  }
  return { tool: 'Oblivion icon swap v11', mode: apply ? 'apply' : 'preview', file: figma.root.name, date: new Date().toISOString(), style: V11_STYLE, totals: totals, byIcon: byIcon, missingNewIcons: L ? L.missing : null, pages: pages }
}
// Read-only: are the new icons inside components still showing the icon set's own colour?
// "Default colour" means the colour was not carried over (it should match the label in most components).
async function v11Check(pageId, progress) {
  figma.skipInvisibleInstanceChildren = true
  var L = await v11Lookup(progress), newIds = {}
  for (var o in L.map) newIds[L.map[o].id] = L.map[o].name
  var page = await figma.getNodeByIdAsync(pageId)
  progress('Loading page…', 5); await tick()
  await page.loadAsync()
  var R = { page: page.name.trim(), icons: 0, defaultColour: 0, components: {} }
  var stack = page.children.slice(), insts = []
  while (stack.length) { var n = stack.pop(); if (n.type === 'INSTANCE') { if (n.width <= 72 && n.height <= 72) insts.push(n); continue } if ('children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c]) }
  var mainPaint = {}
  for (var b = 0; b < insts.length; b += 40) {
    var batch = insts.slice(b, b + 40)
    var mains = await Promise.all(batch.map(function (x) { return v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) }))
    for (var j = 0; j < batch.length; j++) {
      var m = mains[j]; if (!m || !newIds[m.id]) continue
      var inst = batch[j], owner = null, p = inst.parent
      while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT_SET' || (p.type === 'COMPONENT' && !(p.parent && p.parent.type === 'COMPONENT_SET'))) { owner = p; break } p = p.parent }
      if (!owner) continue
      R.icons++
      if (!(m.id in mainPaint)) mainPaint[m.id] = await v11Paint(m)
      var mine = await v11Paint(inst), base = mainPaint[m.id]
      if (!mine || !base) { R.unreadable = (R.unreadable || 0) + 1; continue }
      var same = (toHex(mine.color) === toHex(base.color) && JSON.stringify(mine.boundVariables || null) === JSON.stringify(base.boundVariables || null))
      var cs = R.components[owner.name] || (R.components[owner.name] = { icons: 0, defaultColour: 0, sizes: {} })
      cs.icons++; var sz = Math.round(inst.width) + '×' + Math.round(inst.height); cs.sizes[sz] = (cs.sizes[sz] || 0) + 1
      if (same) { cs.defaultColour++; R.defaultColour++ }
    }
    if (b % 400 === 0) { progress('Checked ' + b + ' / ' + insts.length, 10 + Math.round(85 * b / insts.length)); await tick() }
  }
  await figma.clientStorage.setAsync(V11_STORE + ':check:' + figma.root.id + ':' + pageId, R)
  progress('Done', 100)
  return { page: R.page, icons: R.icons, defaultColour: R.defaultColour }
}
async function v11CheckReport() {
  var pages = [], icons = 0, bad = 0
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V11_STORE + ':check:' + figma.root.id + ':' + figma.root.children[i].id)
    if (r && r.icons) { pages.push(r); icons += r.icons; bad += r.defaultColour }
  }
  return { tool: 'Oblivion icon colour check', file: figma.root.name, date: new Date().toISOString(), iconsInComponents: icons, withIconSetColour: bad, pages: pages }
}
// ==V11S-END==

// ==V12I-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2 · STEP 1 · ICON LIBRARY CLEANUP (page "Icon 2")
// Renames and links only. Nothing is deleted; instances stay connected
// (Figma links instances by id, not by name).
//   1. Names → lowercase-with-dashes ("Line arrow-right" → "line-arrow-right")
//   2. Same name twice: identical drawing → "_duplicate-<name>" (underscore hides it from publishing);
//      different drawing → "<name>-2", "<name>-3"
//   3. Extra variant property ("Property 2=…") removed; Style values capitalised (Style=Linear)
//   4. Icon colour linked to the token color/icon/primary (follows Light/Dark).
//      Icons that already have their own colour in a component keep it.
//   5. A description on every icon; page renamed to "❖ Icons"
// ═════════════════════════════════════════════════════════════
var V12_SKIP = { 'flags': 1, 'payment icons': 1, 'snow': 1 }
var V12_SHAPES = { VECTOR: 1, BOOLEAN_OPERATION: 1, ELLIPSE: 1, RECTANGLE: 1, LINE: 1, POLYGON: 1, STAR: 1 }
function v12Kebab(n) { return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') }
function v12Cap(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() }
function v12Hash(str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return h }
function v12Sig(set) {
  var v = set.children.find(function (c) { return /style=linear/i.test(c.name.replace(/\s/g, '')) }) || set.children[0]
  if (!v) return 'empty'
  var parts = []
  v.findAll(function (n) { return n.type === 'VECTOR' }).forEach(function (n) { try { (n.vectorPaths || []).forEach(function (p) { parts.push(p.data) }) } catch (e) {} })
  return Math.round(v.width) + 'x' + Math.round(v.height) + ':' + v12Hash(parts.join('|'))
}
function v12Desc(name) {
  return 'Icon: ' + name + '. Iconsax, 24px grid, 1.5px stroke. Style=Linear by default; Style=Bold for selected or active states. ' +
    'Colour follows color/icon/* tokens; size with size/icon/* (16, 20, 24). Code: <Icon name="' + name + '" />'
}
function v12IconsPage() { return figma.root.children.find(function (p) { return /^\s*icon\s*2\s*$/i.test(p.name) || /^\s*❖\s*icons\s*$/i.test(p.name) }) }
function v12OldPage() { return figma.root.children.find(function (p) { return /old icons/i.test(p.name) || (/icon/i.test(p.name) && !/2/.test(p.name) && !/❖/.test(p.name)) }) }

async function v12Icons(apply, progress) {
  var R = { apply: !!apply, counts: {}, renames: [], duplicates: [], skipped: [], failed: [], changes: [] }
  function note(kind, name, to) { R.counts[kind] = (R.counts[kind] || 0) + 1; if (R.changes.length < 600) R.changes.push({ kind: kind, name: name, to: String(to) }) }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var page = v12IconsPage()
  if (!page) throw new Error('Could not find the page "Icon 2" (or "❖ Icons").')
  progress('Loading the icon page…', 2); await tick()
  await page.loadAsync()
  var vars = await figma.variables.getLocalVariablesAsync('COLOR'), cols = await figma.variables.getLocalVariableCollectionsAsync()
  var theme = cols.find(function (c) { return c.name === 'Oblivion 2 · Theme' })
  var iconVar = theme && vars.find(function (v) { return v.variableCollectionId === theme.id && v.name === 'color/icon/primary' })
  if (!iconVar) throw new Error('Token color/icon/primary not found. Run Phase 1 (New Oblivion foundations) first.')
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })

  // 1–2. plan the names
  progress('Planning names…', 6); await tick()
  // group by the new name; the keeper is the set the icon swap used (first set with only a Style property)
  var groups = {}, order = []
  for (var i = 0; i < sets.length; i++) {
    var s = sets[i], raw = s.name, props = Object.keys(s.variantGroupProperties || {})
    if (V12_SKIP[raw.trim().toLowerCase()] || props.indexOf('Style') < 0) { R.skipped.push(raw); continue }
    var base = raw.trim().charAt(0) === '_' ? '_' + v12Kebab(raw.trim().slice(1)) : v12Kebab(raw) // keep the hidden-from-publishing underscore
    if (!groups[base]) { groups[base] = []; order.push(base) }
    groups[base].push({ set: s, from: raw, plain: props.length === 1 })
  }
  var plan = [], taken = {}
  order.forEach(function (base) { taken[base] = true })
  for (var g = 0; g < order.length; g++) {
    var base2 = order[g], list = groups[base2]
    var keep = list.find(function (x) { return x.plain }) || list[0]
    plan.push({ set: keep.set, from: keep.from, to: base2 })
    if (list.length > 1) {
      var keepSig = v12Sig(keep.set)
      list.forEach(function (x) {
        if (x === keep) return
        var name
        if (v12Sig(x.set) === keepSig) { name = '_duplicate-' + base2; var k = 2; while (taken[name]) name = '_duplicate-' + base2 + '-' + k++; R.duplicates.push({ name: x.from, kind: 'same drawing', to: name }) }
        else { var n2 = 2; while (taken[base2 + '-' + n2]) n2++; name = base2 + '-' + n2; R.duplicates.push({ name: x.from, kind: 'different drawing', to: name }) }
        taken[name] = true
        plan.push({ set: x.set, from: x.from, to: name })
      })
    }
    if (g % 100 === 0) { progress('Planning names ' + g + ' / ' + order.length, 6 + Math.round(14 * g / order.length)); await tick() }
  }

  // apply per set
  for (var j = 0; j < plan.length; j++) {
    var P = plan[j], set = P.set
    try {
      if (P.from !== P.to) { note('Renamed', P.from, P.to); R.renames.push({ from: P.from, to: P.to }); if (apply) set.name = P.to }
      // 3. variants: keep only Style, capitalise its value
      var seen = {}
      set.children.forEach(function (v) {
        var m = /style\s*=\s*([^,]+)/i.exec(v.name); if (!m) return
        var want = 'Style=' + v12Cap(m[1].trim())
        if (seen[want]) return; seen[want] = 1
        if (v.name !== want) { note('Variant name', P.to + ' · ' + v.name, want); if (apply) v.name = want }
      })
      // 4. colour → token
      var shapes = set.findAll(function (n) { return V12_SHAPES[n.type] && n.opacity !== 0 })
      var bound = 0
      shapes.forEach(function (n) {
        ['strokes', 'fills'].forEach(function (field) {
          var list = n[field]; if (!Array.isArray(list) || !list.length) return
          var changed = false
          var next = list.map(function (p) {
            if (p.type !== 'SOLID' || p.visible === false || p.opacity === 0) return p
            if (p.boundVariables && p.boundVariables.color && p.boundVariables.color.id === iconVar.id) return p
            changed = true
            return apply ? figma.variables.setBoundVariableForPaint(p, 'color', iconVar) : p
          })
          if (changed) { bound++; if (apply) n[field] = next }
        })
      })
      if (bound) note('Colour linked', P.to, bound + ' layer(s)')
      // 5. description
      var d = v12Desc(P.to.replace(/^_duplicate-/, ''))
      if (P.to.charAt(0) !== '_' && set.description !== d) { note('Description', P.to, ''); if (apply) set.description = d }
    } catch (e) { fail(P.from + ': ' + ((e && e.message) || e)) }
    if (j % 25 === 0) { progress((apply ? 'Updating ' : 'Checking ') + j + ' / ' + plan.length + ' icons', 20 + Math.round(75 * j / plan.length)); await tick() }
  }

  // page names
  if (page.name.trim() !== '❖ Icons') { note('Page renamed', page.name.trim(), '❖ Icons'); if (apply) page.name = '❖ Icons' }
  var old = v12OldPage()
  if (old && !/old icons/i.test(old.name)) { note('Page renamed', old.name.trim(), '〰️ Old icons (remove in cleanup)'); if (apply) old.name = '〰️ Old icons (remove in cleanup)' }
  R.icons = plan.length
  progress(apply ? 'Applied' : 'Preview ready', 100)
  return R
}
// ==V12I-END==

// ==V13A-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2 · STEP 2 · AVATAR (new, built next to the old one)
// Creates page "❖ Avatar · Oblivion" with three component sets:
//   Avatar          Appearance (Photo, Initials, Icon, Anonymous) × Size (5) × Shape (Circle, Rounded square) = 40 variants
//                   + Show status, Show badge, Show ring, Initials, Badge count
//   Avatar group    Size (Small, Medium, Large) + Show count
//   Identity        Size (Small, Medium, Large) + Name, Description, Show description
// Every colour, size, radius and gap is a token. Old components are only renamed "(old)".
// Photos: "Add photos" brings in images you pick (e.g. from Unsplash) and writes the credits.
// ═════════════════════════════════════════════════════════════
var V13_PAGE = '❖ Avatar · Oblivion'
var V13_SIZES = [
  { name: 'Extra small', px: 20, tok: 'size/avatar/extra-small', sq: 'radius/small', sqPx: 4, font: 8, icon: 12, dot: 6, badge: 12, badgeFont: 8 },
  { name: 'Small', px: 24, tok: 'size/avatar/small', sq: 'radius/small', sqPx: 4, font: 10, icon: 14, dot: 8, badge: 14, badgeFont: 9 },
  { name: 'Medium', px: 32, tok: 'size/avatar/medium', sq: 'radius/control', sqPx: 8, font: 12, icon: 18, dot: 10, badge: 16, badgeFont: 10 },
  { name: 'Large', px: 40, tok: 'size/avatar/large', sq: 'radius/control', sqPx: 8, font: 14, icon: 20, dot: 12, badge: 16, badgeFont: 10 },
  { name: 'Extra large', px: 56, tok: 'size/avatar/extra-large', sq: 'radius/container', sqPx: 12, font: 20, icon: 28, dot: 14, badge: 20, badgeFont: 12 }
]
var V13_APPEAR = ['Photo', 'Initials', 'Icon', 'Anonymous']
var V13_SHAPES = ['Circle', 'Rounded square']
var V13_OLD = { 'Avatar': '❖ Avatar', 'AvatarGroup': '❖ AvatarGroup', 'User': '❖ User' }

async function v13Vars() {
  var cols = (await figma.variables.getLocalVariableCollectionsAsync()).filter(function (c) { return /^Oblivion [234] · /.test(c.name) })
  var ids = {}; cols.forEach(function (c) { ids[c.id] = true })
  var map = {}
  ;(await figma.variables.getLocalVariablesAsync()).forEach(function (v) { if (ids[v.variableCollectionId]) map[v.name] = v })
  var need = ['color/accent/default', 'color/surface/hover', 'color/surface/canvas', 'color/text/on-accent', 'color/text/primary', 'color/text/secondary', 'color/text/tertiary', 'color/icon/secondary', 'color/feedback/success/fill', 'color/feedback/danger/fill', 'radius/pill', 'space/gap/small', 'space/gap/medium', 'space/inset/extra-small']
  V13_SIZES.forEach(function (s) { need.push(s.tok, s.sq) })
  var missing = need.filter(function (n) { return !map[n] })
  if (missing.length) throw new Error('Missing tokens: ' + missing.slice(0, 6).join(', ') + '. Run Phase 1 (New Oblivion foundations) first.')
  return map
}
function v13Solid(V, name) { return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0.5, g: 0.5, b: 0.5 } }, 'color', V[name]) }
function v13Bind(node, field, v) { try { node.setBoundVariable(field, v) } catch (e) {} }
function v13Radius(node, v, px) {
  node.cornerRadius = px
  ;['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach(function (f) { v13Bind(node, f, v) })
}
function v13Size(node, v, px) { node.resize(px, px); v13Bind(node, 'width', v); v13Bind(node, 'height', v) }

async function v13Photos() {
  var page = figma.root.children.find(function (p) { return p.name.trim() === V13_PAGE })
  if (!page) return []
  await page.loadAsync()
  var frame = page.findOne(function (n) { return n.type === 'FRAME' && n.name === 'Avatar photos' })
  if (!frame) return []
  var out = []
  frame.children.forEach(function (c) { var f = Array.isArray(c.fills) && c.fills.find(function (p) { return p.type === 'IMAGE' }); if (f) out.push(f.imageHash) })
  return out
}
function v13PhotoFill(hash) { return { type: 'IMAGE', scaleMode: 'FILL', imageHash: hash } }

async function v13Plan() {
  var R = { avatarVariants: 40, groupVariants: 3, identityVariants: 3, renames: [], photos: (await v13Photos()).length, exists: false }
  R.exists = !!figma.root.children.find(function (p) { return p.name.trim() === V13_PAGE && p.children.length > 1 })
  for (var name in V13_OLD) {
    var pg = figma.root.children.find(function (p) { return p.name.trim() === V13_OLD[name] })
    if (!pg) continue
    await pg.loadAsync()
    var c = pg.children.find(function (n) { return (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') && n.name.trim() === name })
    if (c) R.renames.push({ page: V13_OLD[name], from: name, to: name + ' (old)' })
  }
  return R
}

async function v13Build(progress) {
  var plan = await v13Plan()
  if (plan.exists) throw new Error('The page "' + V13_PAGE + '" already has the new Avatar. To rebuild it, delete that page first (only the new page; the old Avatar is untouched).')
  var V = await v13Vars()
  progress('Loading fonts…', 5)
  var semi = { family: 'Inter', style: F_NAMES.Inter[600] }, med = { family: 'Inter', style: F_NAMES.Inter[500] }, reg = { family: 'Inter', style: F_NAMES.Inter[400] }
  var fontList = [semi, med, reg]
  for (var fi = 0; fi < fontList.length; fi++) if (!(await fLoad(fontList[fi]))) throw new Error('Font not available: Inter ' + fontList[fi].style)
  var styles = await figma.getLocalTextStylesAsync()
  var ts = function (n) { return styles.find(function (s) { return s.name === n }) }
  // the user icon from the cleaned icon library
  var iconsPage = v12IconsPage(), userIcon = null
  if (iconsPage) {
    await iconsPage.loadAsync()
    var us = iconsPage.findOne(function (n) { return n.type === 'COMPONENT_SET' && n.name === 'user' })
    if (us) userIcon = us.children.find(function (c) { return c.name.replace(/\s/g, '') === 'Style=Linear' }) || us.children[0]
  }
  var photos = await v13Photos()
  var page = figma.root.children.find(function (p) { return p.name.trim() === V13_PAGE })
  if (!page) { page = figma.createPage(); page.name = V13_PAGE }
  await page.loadAsync()

  // ── 1. Avatar variants ──
  var comps = [], byKey = {}
  var order = []
  V13_APPEAR.forEach(function (a) { V13_SHAPES.forEach(function (sh) { V13_SIZES.forEach(function (sz) { order.push({ a: a, sh: sh, sz: sz }) }) }) })
  // default variant first: Photo · Medium · Circle
  order.sort(function (x, y) { return (x.a === 'Photo' && x.sh === 'Circle' && x.sz.name === 'Medium' ? -1 : 0) - (y.a === 'Photo' && y.sh === 'Circle' && y.sz.name === 'Medium' ? -1 : 0) })
  for (var i = 0; i < order.length; i++) {
    var o = order[i], s = o.sz, px = s.px, circle = o.sh === 'Circle'
    var c = figma.createComponent()
    c.name = 'Appearance=' + o.a + ', Size=' + s.name + ', Shape=' + o.sh
    c.fills = []; c.clipsContent = false
    v13Size(c, V[s.tok], px)
    var content = figma.createFrame(); content.name = 'Content'; content.clipsContent = true
    c.appendChild(content); content.x = 0; content.y = 0
    v13Size(content, V[s.tok], px)
    if (circle) v13Radius(content, V['radius/pill'], 999); else v13Radius(content, V[s.sq], s.sqPx)
    content.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
    if (o.a === 'Photo') content.fills = photos.length ? [v13PhotoFill(photos[0])] : [v13Solid(V, 'color/surface/hover')]
    else if (o.a === 'Initials') {
      content.fills = [v13Solid(V, 'color/accent/default')]
      var t = figma.createText(); t.name = 'Initials'; t.fontName = semi; t.characters = 'PD'; t.fontSize = s.font
      t.textAlignHorizontal = 'CENTER'; t.textAlignVertical = 'CENTER'; t.textAutoResize = 'NONE'; t.resize(px, px)
      t.fills = [v13Solid(V, 'color/text/on-accent')]
      content.appendChild(t); t.x = 0; t.y = 0; t.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' }
    } else {
      content.fills = [v13Solid(V, 'color/surface/hover')]
      if (o.a === 'Icon' && userIcon) {
        var ic = userIcon.createInstance(); ic.name = 'Icon'
        content.appendChild(ic); ic.resize(s.icon, s.icon); ic.x = (px - s.icon) / 2; ic.y = (px - s.icon) / 2
        ic.constraints = { horizontal: 'CENTER', vertical: 'CENTER' }
        v11Recolour(ic, v13Solid(V, 'color/icon/secondary'))
      }
    }
    // ring (selected / speaking): 2px, 1px gap
    var ring = figma.createFrame(); ring.name = 'Ring'; ring.fills = []
    c.appendChild(ring); ring.resize(px + 6, px + 6); ring.x = -3; ring.y = -3
    ring.strokes = [v13Solid(V, 'color/accent/default')]; ring.strokeWeight = 2; ring.strokeAlign = 'INSIDE'
    if (circle) v13Radius(ring, V['radius/pill'], 999); else ring.cornerRadius = s.sqPx + 3
    ring.visible = false
    // status dot (online)
    var dot = figma.createEllipse(); dot.name = 'Status'
    c.appendChild(dot); dot.resize(s.dot, s.dot); dot.x = px - s.dot; dot.y = px - s.dot
    dot.fills = [v13Solid(V, 'color/feedback/success/fill')]; dot.strokes = [v13Solid(V, 'color/surface/canvas')]; dot.strokeWeight = 2; dot.strokeAlign = 'OUTSIDE'
    dot.constraints = { horizontal: 'MAX', vertical: 'MAX' }; dot.visible = false
    // badge (count)
    var badge = figma.createFrame(); badge.name = 'Badge'
    badge.layoutMode = 'HORIZONTAL'; badge.primaryAxisSizingMode = 'AUTO'; badge.counterAxisSizingMode = 'FIXED'
    badge.primaryAxisAlignItems = 'CENTER'; badge.counterAxisAlignItems = 'CENTER'
    badge.paddingLeft = badge.paddingRight = 4; v13Bind(badge, 'paddingLeft', V['space/inset/extra-small']); v13Bind(badge, 'paddingRight', V['space/inset/extra-small'])
    badge.fills = [v13Solid(V, 'color/feedback/danger/fill')]; v13Radius(badge, V['radius/pill'], 999)
    var bt = figma.createText(); bt.name = 'Badge count'; bt.fontName = semi; bt.characters = '3'; bt.fontSize = s.badgeFont
    bt.fills = [v13Solid(V, 'color/text/on-accent')]
    badge.appendChild(bt)
    c.appendChild(badge); badge.resize(Math.max(s.badge, badge.width), s.badge); badge.primaryAxisSizingMode = 'AUTO'; badge.minWidth = s.badge
    badge.x = px - badge.width + Math.round(s.badge / 3); badge.y = -Math.round(s.badge / 3)
    badge.constraints = { horizontal: 'MAX', vertical: 'MIN' }; badge.visible = false
    page.appendChild(c)
    comps.push(c); byKey[o.a + '|' + s.name + '|' + o.sh] = c
    if (i % 4 === 0) { progress('Avatar variants ' + (i + 1) + ' / ' + order.length, 10 + Math.round(40 * i / order.length)); await tick() }
  }
  var set = figma.combineAsVariants(comps, page)
  set.name = 'Avatar'
  // tidy grid: rows = appearance × shape, columns = sizes
  V13_APPEAR.forEach(function (a, ai) { V13_SHAPES.forEach(function (sh, si) { V13_SIZES.forEach(function (sz, zi) {
    var n = byKey[a + '|' + sz.name + '|' + sh]; n.x = 32 + zi * 88; n.y = 32 + (ai * 2 + si) * 88
  }) }) })
  set.resizeWithoutConstraints(32 * 2 + 4 * 88 + 56, 32 * 2 + 7 * 88 + 56)
  var kStatus = set.addComponentProperty('Show status', 'BOOLEAN', false)
  var kBadge = set.addComponentProperty('Show badge', 'BOOLEAN', false)
  var kRing = set.addComponentProperty('Show ring', 'BOOLEAN', false)
  var kInit = set.addComponentProperty('Initials', 'TEXT', 'PD')
  var kCount = set.addComponentProperty('Badge count', 'TEXT', '3')
  set.children.forEach(function (v) {
    v.children.forEach(function (n) {
      if (n.name === 'Status') n.componentPropertyReferences = { visible: kStatus }
      if (n.name === 'Ring') n.componentPropertyReferences = { visible: kRing }
      if (n.name === 'Badge') { n.componentPropertyReferences = { visible: kBadge }; var bt2 = n.findOne(function (x) { return x.name === 'Badge count' }); if (bt2) bt2.componentPropertyReferences = { characters: kCount } }
    })
    var it = v.findOne(function (x) { return x.name === 'Initials' && x.type === 'TEXT' }); if (it) it.componentPropertyReferences = { characters: kInit }
  })
  set.description = 'Avatar: shows a person (Circle) or a team or company (Rounded square). Appearance: Photo by default; Initials when there is no photo; ' +
    'Icon or Anonymous for unknown people. Sizes follow size/avatar/* (20, 24, 32, 40, 56); Medium (32) is the default. ' +
    'Show status for presence, Show badge for unread counts, Show ring for selected or speaking. ' +
    'Code: <Avatar appearance="photo" size="medium" shape="circle" showStatus />'
  set.x = 0; set.y = 0
  progress('Avatar group…', 60); await tick()

  // ── 2. Avatar group ──
  var gSizes = [['Small', 'Small', -6], ['Medium', 'Medium', -8], ['Large', 'Large', -10]], gComps = [], counters = []
  for (var g = 0; g < gSizes.length; g++) {
    var gs = gSizes[g], gc = figma.createComponent()
    gc.name = 'Size=' + gs[0]; gc.fills = []
    gc.layoutMode = 'HORIZONTAL'; gc.primaryAxisSizingMode = 'AUTO'; gc.counterAxisSizingMode = 'AUTO'; gc.itemSpacing = gs[2]
    gc.counterAxisAlignItems = 'CENTER'
    for (var k = 0; k < 4; k++) {
      var inst = byKey['Photo|' + gs[1] + '|Circle'].createInstance(); inst.name = 'Avatar ' + (k + 1)
      gc.appendChild(inst)
      var ct = inst.findOne(function (x) { return x.name === 'Content' })
      if (ct) { ct.strokes = [v13Solid(V, 'color/surface/canvas')]; ct.strokeWeight = 2; ct.strokeAlign = 'INSIDE'; if (photos.length) ct.fills = [v13PhotoFill(photos[k % photos.length])] }
    }
    var cnt = byKey['Initials|' + gs[1] + '|Circle'].createInstance(); cnt.name = 'Count'
    gc.appendChild(cnt)
    try { var pp = {}; pp[kInit] = '+3'; cnt.setProperties(pp) } catch (e) {}
    var cc = cnt.findOne(function (x) { return x.name === 'Content' })
    if (cc) { cc.fills = [v13Solid(V, 'color/surface/hover')]; cc.strokes = [v13Solid(V, 'color/surface/canvas')]; cc.strokeWeight = 2; cc.strokeAlign = 'INSIDE' }
    var ctx = cnt.findOne(function (x) { return x.name === 'Initials' && x.type === 'TEXT' }); if (ctx) ctx.fills = [v13Solid(V, 'color/text/secondary')]
    page.appendChild(gc); gComps.push(gc); counters.push(cnt)
  }
  var gset = figma.combineAsVariants(gComps, page); gset.name = 'Avatar group'
  gComps.forEach(function (n, gi) { n.x = 32; n.y = 32 + gi * 72 })
  gset.resizeWithoutConstraints(320, 32 * 2 + 2 * 72 + 48)
  var kShowCount = gset.addComponentProperty('Show count', 'BOOLEAN', true)
  counters.forEach(function (cn) { cn.componentPropertyReferences = { visible: kShowCount } })
  gset.description = 'Avatar group: up to 4 overlapping avatars plus a count ("+3"). Change each avatar\'s photo by selecting it. Show count off when everyone is visible. Code: <AvatarGroup size="medium" max={4} />'
  gset.x = 0; gset.y = set.height + 64
  progress('Identity…', 80); await tick()

  // ── 3. Identity (avatar + name + description) ──
  var idSizes = [['Small', 'Small', 'space/gap/small', 'Oblivion/Label/Medium', 'Oblivion/Caption/Medium'],
                 ['Medium', 'Medium', 'space/gap/small', 'Oblivion/Label/Large', 'Oblivion/Caption/Medium'],
                 ['Large', 'Large', 'space/gap/medium', 'Oblivion/Label/Large', 'Oblivion/Body/Small']]
  var iComps = [], names = [], descs = []
  for (var q = 0; q < idSizes.length; q++) {
    var is = idSizes[q], ic2 = figma.createComponent()
    ic2.name = 'Size=' + is[0]; ic2.fills = []
    ic2.layoutMode = 'HORIZONTAL'; ic2.primaryAxisSizingMode = 'AUTO'; ic2.counterAxisSizingMode = 'AUTO'; ic2.counterAxisAlignItems = 'CENTER'
    ic2.itemSpacing = is[2] === 'space/gap/small' ? 8 : 12; v13Bind(ic2, 'itemSpacing', V[is[2]])
    var av = byKey['Photo|' + is[1] + '|Circle'].createInstance(); av.name = 'Avatar'; ic2.appendChild(av)
    if (photos.length) { var avc = av.findOne(function (x) { return x.name === 'Content' }); if (avc) avc.fills = [v13PhotoFill(photos[0])] }
    var col = figma.createFrame(); col.name = 'Text'; col.fills = []
    col.layoutMode = 'VERTICAL'; col.primaryAxisSizingMode = 'AUTO'; col.counterAxisSizingMode = 'AUTO'; col.itemSpacing = 0
    ic2.appendChild(col)
    var nm = figma.createText(); nm.name = 'Name'; nm.fontName = med; nm.characters = 'Alex Morgan'
    var nst = ts(is[3]); if (nst) await nm.setTextStyleIdAsync(nst.id)
    nm.fills = [v13Solid(V, 'color/text/primary')]; col.appendChild(nm)
    var ds = figma.createText(); ds.name = 'Description'; ds.fontName = reg; ds.characters = 'Product designer'
    var dst = ts(is[4]); if (dst) await ds.setTextStyleIdAsync(dst.id)
    ds.fills = [v13Solid(V, 'color/text/tertiary')]; col.appendChild(ds)
    page.appendChild(ic2); iComps.push(ic2); names.push(nm); descs.push(ds)
  }
  var iset = figma.combineAsVariants(iComps, page); iset.name = 'Identity'
  iComps.forEach(function (n, ii) { n.x = 32; n.y = 32 + ii * 72 })
  iset.resizeWithoutConstraints(320, 32 * 2 + 2 * 72 + 48)
  var kName = iset.addComponentProperty('Name', 'TEXT', 'Alex Morgan')
  var kDesc = iset.addComponentProperty('Description', 'TEXT', 'Product designer')
  var kShowDesc = iset.addComponentProperty('Show description', 'BOOLEAN', true)
  names.forEach(function (n) { n.componentPropertyReferences = { characters: kName } })
  descs.forEach(function (n) { n.componentPropertyReferences = { characters: kDesc, visible: kShowDesc } })
  iset.description = 'Identity: avatar with a name and an optional description (role, email, status). Replaces the old "User". Code: <Identity name="Alex Morgan" description="Product designer" size="medium" />'
  iset.x = 400; iset.y = set.height + 64

  // ── 4. old components: renamed only ──
  progress('Renaming the old components…', 92); await tick()
  for (var name in V13_OLD) {
    var pg = figma.root.children.find(function (p) { return p.name.trim() === V13_OLD[name] })
    if (!pg) continue
    await pg.loadAsync()
    var oc = pg.children.find(function (n) { return (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') && n.name.trim() === name })
    if (oc) oc.name = name + ' (old)'
  }
  progress('Done', 100)
  return { built: true, page: V13_PAGE, avatarVariants: set.children.length, groupVariants: gset.children.length, identityVariants: iset.children.length, photos: photos.length, renames: plan.renames, setId: set.id }
}

// ── photos: bring in images the designer picked, write credits from the file names ──
function v13Credit(file) {
  var base = file.replace(/\.[a-z0-9]+$/i, '')
  var m = /^(.+)-([A-Za-z0-9_-]{11})-unsplash$/.exec(base)
  if (m) return { name: m[1].split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1) }).join(' '), source: 'Unsplash', url: 'https://unsplash.com/photos/' + m[2], license: 'Unsplash License' }
  m = /^pexels-(.+?)-(\d+)$/.exec(base)
  if (m) return { name: m[1].split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1) }).join(' '), source: 'Pexels', url: 'https://www.pexels.com/photo/' + m[2] + '/', license: 'Pexels License' }
  return { name: '(add photographer)', source: '(add source)', url: '', license: '(check licence)', file: file }
}
async function v13AddPhotos(files, progress) {
  var page = figma.root.children.find(function (p) { return p.name.trim() === V13_PAGE })
  if (!page) { page = figma.createPage(); page.name = V13_PAGE }
  await page.loadAsync()
  var frame = page.findOne(function (n) { return n.type === 'FRAME' && n.name === 'Avatar photos' })
  if (!frame) {
    frame = figma.createFrame(); frame.name = 'Avatar photos'; page.appendChild(frame)
    frame.layoutMode = 'HORIZONTAL'; frame.layoutWrap = 'WRAP'; frame.primaryAxisSizingMode = 'FIXED'; frame.counterAxisSizingMode = 'AUTO'
    frame.resize(8 * 64 + 32, 100); frame.itemSpacing = 8; frame.counterAxisSpacing = 8
    frame.paddingLeft = frame.paddingRight = frame.paddingTop = frame.paddingBottom = 16
    frame.x = -700; frame.y = 0
  }
  var credits = []
  for (var i = 0; i < files.length; i++) {
    var img = figma.createImage(new Uint8Array(files[i].bytes))
    var cr = v13Credit(files[i].name); credits.push(cr)
    var e = figma.createEllipse(); e.resize(56, 56)
    e.name = 'Photo ' + String(frame.children.length + 1).padStart(2, '0') + ' · ' + cr.name + ' (' + cr.source + ')'
    e.fills = [v13PhotoFill(img.hash)]
    frame.appendChild(e)
    if (i % 4 === 0) { progress('Photos ' + (i + 1) + ' / ' + files.length, Math.round(90 * i / files.length)); await tick() }
  }
  // if the Avatar is already built, show the first photo in its Photo variants
  var set = page.findOne(function (n) { return n.type === 'COMPONENT_SET' && n.name === 'Avatar' })
  var hashes = await v13Photos(), updated = 0
  if (set && hashes.length) {
    set.children.forEach(function (v) {
      if (!/Appearance=Photo/.test(v.name)) return
      var ct = v.findOne(function (x) { return x.name === 'Content' }); if (ct) { ct.fills = [v13PhotoFill(hashes[0])]; updated++ }
    })
  }
  progress('Done', 100)
  return { added: files.length, total: hashes.length, credits: credits, updatedVariants: updated }
}
// ==V13A-END==





// Saved progress (inside the file, so it survives a restart)
function v5GetProgress() { try { return JSON.parse(figma.root.getPluginData('oblivionV5') || '{}') } catch (e) { return {} } }
function v5SetProgress(p) { figma.root.setPluginData('oblivionV5', JSON.stringify(p)) }
function v5PagesMsg(progress) { return { type: 'v5Pages', pages: figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim() } }), progress: progress, current: figma.currentPage.id } }

var OBLIVION_PLUGIN_VERSION = '13.0 · 20 Nov'
figma.ui.onmessage = async function (msg) {
  if (msg && msg.type === 'ping') { figma.ui.postMessage({ type: 'pong', version: OBLIVION_PLUGIN_VERSION }); return }
  if (msg && /^v(9|11)[A-Z]/.test(msg.type)) { console.log('[Oblivion] received', msg.type); figma.ui.postMessage({ type: msg.type.indexOf('v11') === 0 ? 'v11Ack' : 'v9Ack', of: msg.type }) }
  var progress = function (text) { figma.ui.postMessage({ type: 'progress', text: text }) }
  try {
    if (msg.type === 'v5Init') {
      figma.ui.postMessage(v5PagesMsg(v5GetProgress()))
    } else if (msg.type === 'v5Themes') {
      var rep = await v5Themes(function (t) { figma.ui.postMessage({ type: 'v5Step', id: 'themes', text: t }) })
      var pg = v5GetProgress(); pg.themes = rep.error ? 'error' : 'done'; v5SetProgress(pg)
      figma.ui.postMessage({ type: 'v5ThemesDone', data: rep })
    } else if (msg.type === 'v5Page') {
      var started = Date.now()
      try {
        var st = await v5Page(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v5Step', id: msg.id, text: t, pct: pct }) })
        var pg2 = v5GetProgress(); pg2[msg.id] = 'done'; v5SetProgress(pg2)
        figma.ui.postMessage({ type: 'v5PageDone', id: msg.id, data: st, secs: Math.round((Date.now() - started) / 1000) })
      } catch (e) {
        var pg3 = v5GetProgress(); pg3[msg.id] = 'error'; v5SetProgress(pg3)
        figma.ui.postMessage({ type: 'v5PageError', id: msg.id, message: (e && e.message) || String(e) })
      }
    } else if (msg.type === 'v5Foundations') {
      var fr = await v5Foundations(function (t) { figma.ui.postMessage({ type: 'v5Step', id: 'foundations', text: t }) })
      var pf = v5GetProgress(); pf.foundations = 'done'; v5SetProgress(pf)
      figma.ui.postMessage({ type: 'v5FoundationsDone', data: fr })
    } else if (msg.type === 'v5Fonts') {
      var fstart = Date.now(), fkey = 'f:' + msg.id
      try {
        var fs = await v5Fonts(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v5Step', id: fkey, text: t, pct: pct }) })
        var pf2 = v5GetProgress(); pf2[fkey] = 'done'; v5SetProgress(pf2)
        figma.ui.postMessage({ type: 'v5FontsDone', id: fkey, data: fs, secs: Math.round((Date.now() - fstart) / 1000) })
      } catch (e) {
        var pf3 = v5GetProgress(); pf3[fkey] = 'error'; v5SetProgress(pf3)
        figma.ui.postMessage({ type: 'v5PageError', id: fkey, message: (e && e.message) || String(e) })
      }
    } else if (msg.type === 'v5Clean') {
      var cstart = Date.now(), ckey = 'c:' + msg.id
      try {
        var cs = await v5Clean(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v5Step', id: ckey, text: t, pct: pct }) })
        var pc = v5GetProgress(); pc[ckey] = 'done'; v5SetProgress(pc)
        figma.ui.postMessage({ type: 'v5CleanDone', id: ckey, data: cs, secs: Math.round((Date.now() - cstart) / 1000) })
      } catch (e) {
        var pc2 = v5GetProgress(); pc2[ckey] = 'error'; v5SetProgress(pc2)
        figma.ui.postMessage({ type: 'v5PageError', id: ckey, message: (e && e.message) || String(e) })
      }
    } else if (msg.type === 'v6AuditInit') {
      figma.ui.postMessage({ type: 'v6Pages', file: figma.root.name, pages: figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim() } }) })
    } else if (msg.type === 'v6AuditVars') {
      try { figma.ui.postMessage({ type: 'v6VarsDone', data: await v6AuditVars() }) }
      catch (e) { figma.ui.postMessage({ type: 'v6AuditError', id: 'vars', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v6AuditPage') {
      var astart = Date.now()
      try {
        var ad = await v6AuditPage(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v6Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v6PageDone', id: msg.id, data: ad, secs: Math.round((Date.now() - astart) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v6AuditError', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v7Tokens') {
      try {
        figma.ui.postMessage({ type: 'v7Step', text: 'Plugin received the request', pct: 1 })
        console.log('[Oblivion] token pass start, apply =', !!msg.apply)
        var tr = await v7TokenPass(!!msg.apply, msg.opts, function (t, pct) { console.log('[Oblivion] ' + t); figma.ui.postMessage({ type: 'v7Step', text: t, pct: pct }) })
        console.log('[Oblivion] token pass done', tr.counts)
        if (msg.apply) figma.notify('Oblivion: token fixes applied ✓')
        figma.ui.postMessage({ type: 'v7Done', data: tr })
      } catch (e) { console.error('[Oblivion] token pass failed', e); figma.ui.postMessage({ type: 'v7Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v8Init') {
      try {
        V8.spacing = null; await v8Prepare()
        var vc = await v8VarCleanup(!!msg.apply)
        figma.ui.postMessage({ type: 'v8Ready', apply: !!msg.apply, vars: vc, pages: figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim() } }) })
      } catch (e) { figma.ui.postMessage({ type: 'v8Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v8Page') {
      var cstart8 = Date.now()
      try {
        var r8 = await v8Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v8Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v8PageDone', id: msg.id, data: r8, secs: Math.round((Date.now() - cstart8) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v8Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v10Run') {
      try {
        var r10 = await v10Foundations(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v10Step', text: t, pct: pct }) })
        if (msg.apply) figma.notify('Oblivion foundations: ' + (r10.failed.length ? 'done with ' + r10.failed.length + ' issue(s)' : 'done ✓'))
        figma.ui.postMessage({ type: 'v10Done', data: r10 })
      } catch (e) { figma.ui.postMessage({ type: 'v10Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v13Plan') {
      try { figma.ui.postMessage({ type: 'v13Planned', data: await v13Plan() }) } catch (e) { figma.ui.postMessage({ type: 'v13Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v13Build') {
      try {
        try { await figma.saveVersionHistoryAsync('Before Oblivion Avatar', 'Saved by the Oblivion plugin before building the new Avatar.') } catch (e) {}
        var r13 = await v13Build(function (t, pct) { figma.ui.postMessage({ type: 'v13Step', text: t, pct: pct }) })
        var built = await figma.getNodeByIdAsync(r13.setId); if (built) { figma.currentPage = built.parent; figma.viewport.scrollAndZoomIntoView([built]) }
        figma.notify('Oblivion Avatar built ✓')
        figma.ui.postMessage({ type: 'v13Built', data: r13 })
      } catch (e) { figma.ui.postMessage({ type: 'v13Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v13AddPhotos') {
      try { figma.ui.postMessage({ type: 'v13PhotosAdded', data: await v13AddPhotos(msg.files, function (t, pct) { figma.ui.postMessage({ type: 'v13Step', text: t, pct: pct }) }) }) }
      catch (e) { figma.ui.postMessage({ type: 'v13Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v12Run') {
      try {
        if (msg.apply) { try { await figma.saveVersionHistoryAsync('Before Oblivion icon cleanup', 'Saved by the Oblivion plugin before renaming icons and linking their colour.') } catch (e) {} }
        var r12 = await v12Icons(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v12Step', text: t, pct: pct }) })
        if (msg.apply) figma.notify('Oblivion icons: ' + (r12.failed.length ? 'done with ' + r12.failed.length + ' issue(s)' : 'done ✓'))
        figma.ui.postMessage({ type: 'v12Done', data: r12 })
      } catch (e) { figma.ui.postMessage({ type: 'v12Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11Init') {
      try { figma.ui.postMessage({ type: 'v11Ready', data: await v11Init() }) } catch (e) { figma.ui.postMessage({ type: 'v11Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11Checkpoint') {
      figma.ui.postMessage({ type: 'v11Checkpointed', ok: await v11Checkpoint() })
    } else if (msg.type === 'v11Page') {
      var t11 = Date.now()
      try {
        var r11 = await v11Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v11Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v11PageDone', id: msg.id, data: r11, secs: Math.round((Date.now() - t11) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v11Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11CheckPage') {
      var tc = Date.now()
      try {
        var rc = await v11Check(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v11Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v11CheckDone', id: msg.id, data: rc, secs: Math.round((Date.now() - tc) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v11Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11CheckReport') {
      try { figma.ui.postMessage({ type: 'v11CheckReportData', data: await v11CheckReport() }) } catch (e) { figma.ui.postMessage({ type: 'v11Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11Report') {
      try { figma.ui.postMessage({ type: 'v11ReportData', data: await v11Report(!!msg.apply), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v11Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v11Reset') {
      await v11Reset(msg.scope); figma.ui.postMessage({ type: 'v11Ready', data: await v11Init() })
    } else if (msg.type === 'v10Export') {
      try { figma.ui.postMessage({ type: 'v10ExportData', data: await v10Export() }) }
      catch (e) { figma.ui.postMessage({ type: 'v10Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v9Init') {
      try { figma.ui.postMessage({ type: 'v9Ready', data: await v9Init(), file: figma.root.name }) }
      catch (e) { figma.ui.postMessage({ type: 'v9Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v9Page') {
      var t9 = Date.now()
      try {
        var r9 = await v9Page(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v9Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v9PageDone', id: msg.id, data: r9, secs: Math.round((Date.now() - t9) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v9Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v9Report') {
      try { figma.ui.postMessage({ type: 'v9ReportData', data: await v9Report() }) }
      catch (e) { figma.ui.postMessage({ type: 'v9Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v9Reset') {
      await v9Reset(); figma.ui.postMessage({ type: 'v9Ready', data: await v9Init(), file: figma.root.name })
    } else if (msg.type === 'v5Reset') {
      v5SetProgress({})
      figma.ui.postMessage(v5PagesMsg({}))
    } else if (msg.type === 'dryRun' || msg.type === 'runAll') {
      var out = await runAll(msg.opts, progress, msg.type === 'dryRun')
      if (msg.type === 'runAll') figma.notify('Oblivion: done ✓')
      figma.ui.postMessage({ type: msg.type === 'dryRun' ? 'dryDone' : 'runDone', data: out })
    } else if (msg.type === 'scan') {
      figma.ui.postMessage({ type: 'scanned', data: await scan(progress) })
    } else if (msg.type === 'brandScan') {
      figma.ui.postMessage({ type: 'brandScanned', data: await scanBrand(progress) })
    } else if (msg.type === 'brandApply') {
      var res = await applyBrand(msg.items, progress)
      figma.notify('Oblivion clean-up: ' + res.done + ' changes made')
      figma.ui.postMessage({ type: 'brandApplied', data: res })
    } else if (msg.type === 'makeOblivion') {
      var sum = await makeItOblivion(msg.items, msg.opts, progress)
      figma.notify('Oblivion: done ✓')
      figma.ui.postMessage({ type: 'madeOblivion', data: sum })
    } else if (msg.type === 'reskinSelection') {
      var sel = figma.currentPage.selection
      if (!sel.length) { figma.notify('Select one or more layers first'); figma.ui.postMessage({ type: 'reskinned', count: 0 }) }
      else {
        var c = 0
        sel.forEach(function (n) { c += recolorTree(n) })
        figma.notify('Re-skinned ' + c + ' layers in Oblivion colours')
        figma.ui.postMessage({ type: 'reskinned', count: c })
      }
    } else if (msg.type === 'select') {
      await selectNode(msg.id)
    } else if (msg.type === 'swapLogo') {
      var r = await swapLogo(msg.id)
      figma.ui.postMessage({ type: 'logoSwapped', id: msg.id, result: r })
    } else if (msg.type === 'imageBytes') {
      var ir = await applyImage(msg.id, msg.bytes)
      figma.ui.postMessage({ type: 'imageApplied', id: msg.id, result: ir })
    } else if (msg.type === 'notify') {
      figma.notify(msg.text)
    } else if (msg.type === 'close') {
      figma.closePlugin()
    }
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: (e && e.message) || String(e) })
  }
}
