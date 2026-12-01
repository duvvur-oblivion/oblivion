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
    collections: cols.map(function (c) { return { name: c.name, modes: c.modes.map(function (m) { return m.name }), count: (c.variableIds || []).length, hidden: !!c.hiddenFromPublishing } }),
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
var V13_PORTRAITS = ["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"] // 16 original Oblivion portrait illustrations (192px JPEG), no licence needed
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
  if (!photos.length) { // no photos picked: use Oblivion's own portrait illustrations
    progress('Adding portrait illustrations…', 8)
    await v13AddPhotos(V13_PORTRAITS.map(function (b64, i) { return { name: 'oblivion-portrait-' + String(i + 1).padStart(2, '0') + '.jpg', bytes: figma.base64Decode(b64) } }), function () {})
    photos = await v13Photos()
  }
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
  if (/^oblivion-portrait-/.test(base)) return { name: 'Oblivion', source: 'Original illustration', url: '', license: 'Part of Oblivion' }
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
    e.name = (cr.source === 'Original illustration' ? 'Portrait ' : 'Photo ') + String(frame.children.length + 1).padStart(2, '0') + ' · ' + cr.name + ' (' + cr.source + ')'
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

// ==V14C-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2 · STEPS 3+4 · COMPONENTS: RENAME + TOKEN SWITCH (one pass, page by page)
// A. Renames: component and page names (approved list), property names without emoji
//    (sentence case, "Show …" for toggles), option names (xs → Extra small, Focus → Focused…),
//    a description where missing.
// B. Token switch: every link to an old variable (--ui-*, Tailwind spacing, old radius)
//    inside components and docs frames is relinked to the Oblivion token.
//    Spacing is rounded up to the 4px grid (decided 20 Nov); 6px radius → 8px.
// Nothing is deleted. Instances keep their choices (Figma links by id, not by name).
// Inside instances, only the instance itself is touched; its contents follow the main component.
// ═════════════════════════════════════════════════════════════
var V14_STORE = 'ob-comp-v1'
var V14_COMP_RENAME = {
  'Input': 'Text field', 'TextArea': 'Text area', 'Textarea': 'Text area', 'InputNumber': 'Number field', 'InputTags': 'Tag field',
  'InputMenu': 'Combobox / Input', 'SelectMenu': 'Combobox / Select', 'PinInput': 'Code field', 'PinInputItem': '_Part / Code field / Cell',
  'Modal': 'Dialog', 'Slideover': 'Side sheet', 'Drawer': 'Bottom sheet', 'Chip': 'Status dot', 'Kbd': 'Keyboard key',
  'Separator': 'Divider', 'Progress': 'Progress bar', 'PageHero': 'Hero section', 'PageSection': 'Feature section',
  'PageCTA': 'Call-to-action section', 'PageLogos': 'Logo strip', 'PageAccordion': 'FAQ', 'ChatMessages': 'Chat thread',
  'ChatMessage': 'Chat message', 'ChatPrompt': 'Chat composer', 'ChatPromptSubmit': 'Chat composer / Send button',
  'ChatPalette': 'Assistant panel', 'ColorModeSelect': 'Theme switcher / Select', 'ColorModeSwitch': 'Theme switcher / Switch',
  'ColorModeButton': 'Theme switcher / Button', 'ColorModeAvatar': 'Theme switcher / Avatar', 'ColorModeImage': 'Theme switcher / Image',
  'LocalSelect': 'Language select', 'LocaleSelect': 'Language select',
  'prose': 'Content blocks / Prose', 'ProseCard': 'Content blocks / Card', 'ProseCardGroup': 'Content blocks / Card group',
  'ProsePre': 'Content blocks / Code', 'CodeCollapse': 'Content blocks / Code collapse', 'CodeGroup': 'Content blocks / Code group',
  'CodeTree': 'Content blocks / Code tree', 'CodePreview': 'Content blocks / Code preview', 'Callout': 'Content blocks / Callout',
  'DashboardSidebar': 'Sidebar', 'DashboardPanel': 'Panel', 'DashboardToolbar': 'Toolbar', 'DashboardNavbar': 'Top bar',
  'DashboardSearch': 'Search dialog', 'DashboardSearchButton': 'Search button', 'DashboardGroup': 'Dashboard layout',
  'ContentSearch': 'Docs search', 'ContentSearchButton': 'Docs search button', 'ContentNavigation': 'Docs navigation',
  'ContentToc': 'Table of contents', 'ContentSurround': 'Previous and next links', 'Error': 'Error page', 'AuthForm': 'Sign-in form'
}
// variant-per-set families: "InputOutline" → "Text field / Outlined"
var V14_FAMILIES = [['InputTags', 'Tag field'], ['Input', 'Text field'], ['Select', 'Select'], ['Button', 'Button']]
var V14_APPEAR = { 'Outline': 'Outlined', 'Soft': 'Soft', 'Subtle': 'Subtle', 'Ghost': 'Ghost', 'None': 'Plain', 'Solid': 'Filled', 'Link': 'Link',
  'Primary': 'Primary', 'Secondary': 'Secondary', 'Neutral': 'Neutral', 'Success': 'Success', 'Info': 'Info', 'Warning': 'Warning', 'Error': 'Danger' }
var V14_SKIP_NAMES = /\(old\)$|^_duplicate-|^Oblivion Logo$/
var V14_PROP_RENAME = {
  'IconLeadingName': 'Leading icon', 'LeadingIconName': 'Leading icon', 'IconTrailingName': 'Trailing icon', 'IconName': 'Icon',
  'IconName1': 'Icon 1', 'IconName2': 'Icon 2', 'IconName3': 'Icon 3', 'SeparatorIconName': 'Separator icon', 'ActiveIconName': 'Active icon',
  'DefaultIconName': 'Default icon', 'PlaceholderLabel': 'Placeholder', 'PlaceholderText': 'Placeholder', 'PlaceholderSlot': 'Placeholder',
  'DescriptionSlot': 'Description', 'LabelSlot': 'Label', 'HelpSlot': 'Help text', 'HintSlot': 'Hint', 'SeparatorSlot': 'Separator',
  'Color': 'Intent', 'HighlightColor': 'Highlight intent', 'Device': 'Breakpoint', 'Variant': 'Appearance', 'Span': 'Text', 'Span2': 'Text 2',
  'isOpen': 'Open', 'IsOpen': 'Open', 'IsLabel': 'Label', 'RoundedFull': 'Fully rounded', 'Prev/Next': 'Previous and next',
  'Prev/Next Position': 'Previous and next position', 'LeadingSlot': 'Leading content', 'TrailingSlot': 'Trailing content'
}
var V14_STATE_WORDS = /^(Active|Open|Selected|Error|Compact|Reverse|Square|Fully rounded|Highlight|Collapsible|Completed|Required|External|Default)$/
var V14_VALUE = {
  '3xs': '3x small', '2xs': '2x small', 'xs': 'Extra small', 'sm': 'Small', 'md': 'Medium', 'lg': 'Large', 'xl': 'Extra large', '2xl': '2x large', '3xl': '3x large',
  'Focus': 'Focused', 'Focus (or hover)': 'Focused', 'Hover (focus)': 'Hover', 'hover': 'Hover', 'Disable': 'Disabled',
  'Default + focus': 'Focused', 'Active + focus': 'Active focused', 'false': 'False', 'true': 'True', 'Span': 'Text', 'Kbd': 'Keyboard key',
  'Horizontal (Mobile': 'Horizontal (mobile)', 'Solid': 'Filled', 'Outline': 'Outlined', 'Error': 'Danger', 'Primary': 'Accent'
}
function v14Words(s) { return s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/\s+/g, ' ').trim() }
function v14Sentence(s) { var w = v14Words(s); return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() }
function v14Strip(n) { return n.replace(/#[^#]*$/, '').replace(/^[^A-Za-z0-9]+/, '').trim() }
function v14PropName(raw, type) {
  var hadEye = /^\s*👁/.test(raw), base = v14Strip(raw)
  var name = V14_PROP_RENAME[base] || V14_PROP_RENAME[base.replace(/\s+/g, '')]
  if (!name) {
    var m = /^Icon(Leading|Trailing)$/.exec(base); if (m) name = (m[1] === 'Leading' ? 'Leading' : 'Trailing') + ' icon'
    m = !name && /^Avatar(Leading|Trailing)$/.exec(base); if (m) name = (m[1] === 'Leading' ? 'Leading' : 'Trailing') + ' avatar'
    m = !name && /^(.+)Slot$/.exec(base.replace(/\s+/g, '')); if (m) name = v14Sentence(m[1]) + ' slot'
    if (!name) name = v14Sentence(base)
  }
  if (type === 'BOOLEAN' || (type === 'VARIANT' && hadEye)) {
    if (!V14_STATE_WORDS.test(name) && !/^Show /.test(name) && !/^(Open|Active)/.test(name)) name = 'Show ' + name.charAt(0).toLowerCase() + name.slice(1)
  }
  return name
}
function v14Value(prop, v) {
  if (prop === 'Intent' || prop === 'Highlight intent') return v === 'Primary' ? 'Accent' : v === 'Error' ? 'Danger' : v
  if (prop === 'Appearance') return v === 'Solid' ? 'Filled' : v === 'Outline' ? 'Outlined' : v === 'Span' ? 'Text' : v
  if (V14_VALUE[v] && !/^(Primary|Error|Solid|Outline)$/.test(v)) return V14_VALUE[v]
  return v.charAt(0).toUpperCase() + v.slice(1)
}
function v14CompName(raw) {
  var n = raw.trim()
  if (V14_SKIP_NAMES.test(n) || /^_Part \//.test(n) || / \/ /.test(n)) return n
  if (V14_COMP_RENAME[n]) return V14_COMP_RENAME[n]
  for (var i = 0; i < V14_FAMILIES.length; i++) {
    var f = V14_FAMILIES[i], m = new RegExp('^' + f[0] + '(Outline|Soft|Subtle|Ghost|None|Solid|Link|Primary|Secondary|Neutral|Success|Info|Warning|Error)$').exec(n)
    if (m) return f[1] + ' / ' + V14_APPEAR[m[1]]
  }
  if (/^[A-Z][a-z]+([A-Z][a-z]+)+$/.test(n)) return v14Sentence(n) // BlogPost → Blog post
  return n
}
function v14Desc(name, props) {
  var list = props.map(function (p) { return p.name + (p.type === 'VARIANT' ? ' (' + p.values.slice(0, 6).join(', ') + (p.values.length > 6 ? '…' : '') + ')' : '') })
  var code = name.replace(/^_Part \/ /, '').split(' / ')[0].replace(/(^|[\s-])(\w)/g, function (m, a, b) { return b.toUpperCase() }).replace(/\W/g, '')
  return name + ' (Oblivion). ' + (list.length ? 'Properties: ' + list.join('; ') + '. ' : '') + 'Uses Oblivion tokens only. Code: <' + code + ' />'
}

// ── token map: old variable → Oblivion token ──
var V14_COLOR = {
  '--ui-primary': 'color/accent/default', '--ui-secondary': 'color/text/secondary', '--ui-neutral': 'color/text/primary',
  '--ui-success': 'color/feedback/success/fill', '--ui-info': 'color/feedback/info/fill', '--ui-warning': 'color/feedback/warning/fill', '--ui-error': 'color/feedback/danger/fill',
  '--ui-text-dimmed': 'color/text/placeholder', '--ui-text-muted': 'color/text/tertiary', '--ui-text-toned': 'color/text/secondary', '--ui-text': 'color/text/secondary',
  '--ui-text-highlighted': 'color/text/primary', '--ui-text-inverted': 'color/text/inverse',
  '--ui-bg': 'color/surface/canvas', '--ui-bg-muted': 'color/surface/sunken', '--ui-bg-elevated': 'color/surface/raised', '--ui-bg-accented': 'color/surface/hover', '--ui-bg-inverted': 'color/surface/inverse',
  '--ui-border': 'color/border/default', '--ui-border-muted': 'color/border/subtle', '--ui-border-accented': 'color/border/strong', '--ui-border-inverted': 'color/border/inverse',
  '--ui-primary-tone': 'color/accent/text', '--ui-secondary-tone': 'color/text/secondary', '--ui-success-tone': 'color/feedback/success/text',
  '--ui-info-tone': 'color/feedback/info/text', '--ui-warning-tone': 'color/feedback/warning/text', '--ui-error-tone': 'color/feedback/danger/text'
}
var V14_INTENT = { success: 'success', info: 'info', warning: 'warning', error: 'danger' }
function v14ColorTarget(name, isText) {
  var n = name.split('/').pop().trim(), t = V14_COLOR[n]
  if (!t) {
    var m = /^--ui-(primary|secondary|success|info|warning|error)-(\d+)$/.exec(n)
    if (m) {
      var a = +m[2], k = m[1]
      if (k === 'primary') t = a <= 50 ? 'color/accent/subtle' : 'color/accent/hover'
      else if (k === 'secondary') t = a <= 50 ? 'color/surface/hover' : 'color/text/secondary'
      else t = 'color/feedback/' + V14_INTENT[k] + '/' + (a <= 20 ? 'fill-subtle' : a <= 50 ? 'border' : 'fill')
    }
    m = !t && /^--ui-(bg|bg-elevated|bg-accented|bg-inverted|text-highlighted|text-muted)-(\d+)$/.exec(n)
    if (m) t = { 'bg': 'color/surface/canvas', 'bg-elevated': 'color/surface/raised', 'bg-accented': 'color/surface/hover', 'bg-inverted': +m[2] <= 20 ? 'color/overlay/scrim' : 'color/surface/inverse', 'text-highlighted': 'color/text/primary', 'text-muted': 'color/surface/hover' }[m[1]]
  }
  if (t && isText) { // text uses the readable text variants
    if (/^color\/feedback\/\w+\/fill$/.test(t)) t = t.replace(/\/fill$/, '/text')
    if (t === 'color/accent/default') t = 'color/accent/text'
  }
  return t || null
}
function v14Grid(px) { return Math.ceil(px / 4) * 4 }
var V14_SPACE_STEPS = { 4: 'extra-small', 8: 'small', 12: 'medium', 16: 'large', 24: 'extra-large', 32: '2x-large', 48: '3x-large' }
function v14RadiusTarget(px) {
  if (px >= 999) return 'radius/pill'
  if (px <= 2) return 'radius/fine'
  if (px <= 4) return 'radius/small'
  if (px <= 9) return 'radius/control'
  if (px <= 12) return 'radius/container'
  if (px <= 18) return 'radius/card'
  return 'radius/large'
}
var V14_PAD = { paddingLeft: 1, paddingRight: 1, paddingTop: 1, paddingBottom: 1 }
var V14_GAP = { itemSpacing: 1, counterAxisSpacing: 1 }
var V14_SIZE = { width: 1, height: 1, minWidth: 1, maxWidth: 1, minHeight: 1, maxHeight: 1 }
var V14_RAD = { topLeftRadius: 1, topRightRadius: 1, bottomLeftRadius: 1, bottomRightRadius: 1 }
var V14_STROKE = { strokeWeight: 1, strokeTopWeight: 1, strokeBottomWeight: 1, strokeLeftWeight: 1, strokeRightWeight: 1 }
// returns { target: token name or 'dimension/<px>', px, note }
function v14FloatTarget(oldVar, field, px) {
  var col = oldVar.__col || ''
  if (V14_RAD[field] || /rounded|radius/i.test(oldVar.name + col)) return { target: v14RadiusTarget(px) }
  if (V14_STROKE[field]) return { target: px <= 1 ? 'border-width/default' : 'border-width/strong' }
  if (V14_PAD[field] || V14_GAP[field]) {
    var g = v14Grid(px), step = V14_SPACE_STEPS[g]
    if (step) return { target: 'space/' + (V14_PAD[field] ? 'inset' : 'gap') + '/' + step, px: g, rounded: g !== px }
    return { target: 'dimension/' + g, px: g, rounded: g !== px }
  }
  if (V14_SIZE[field]) return { target: 'dimension/' + px, px: px } // sizes are not rounded
  return { target: 'dimension/' + px, px: px }
}

async function v14Tokens() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), all = await figma.variables.getLocalVariablesAsync()
  var colName = {}; cols.forEach(function (c) { colName[c.id] = c.name })
  var isNew = function (v) { return /^Oblivion [1234] · /.test(colName[v.variableCollectionId] || '') }
  var NEW = {}, OLD = {}
  all.forEach(function (v) { v.__col = colName[v.variableCollectionId]; if (isNew(v)) NEW[v.name] = v; else OLD[v.id] = v })
  if (!NEW['color/accent/default']) throw new Error('Oblivion tokens not found. Run Phase 1 first.')
  return { NEW: NEW, OLD: OLD, cols: cols }
}
// adds the bigger spacing steps (32, 48) once
async function v14EnsureSpace(T, apply, note) {
  var scale = T.cols.find(function (c) { return c.name === 'Oblivion 3 · Scale' })
  ;[['2x-large', 32], ['3x-large', 48]].forEach(function (s) {
    ;['inset', 'gap'].forEach(function (k) {
      var name = 'space/' + k + '/' + s[0]
      if (T.NEW[name]) return
      note('New token', name, s[1] + 'px')
      if (!apply || !scale) return
      var prim = T.NEW['dimension/' + s[1]]
      var v = figma.variables.createVariable(name, scale, 'FLOAT')
      v.setValueForMode(scale.modes[0].modeId, prim ? figma.variables.createVariableAlias(prim) : s[1])
      v.scopes = ['GAP']; v.setVariableCodeSyntax('WEB', 'var(--ob-' + name.replace(/\//g, '-') + ')')
      v.description = (k === 'inset' ? 'Padding inside a component (' : 'Space between items inside a component (') + s[1] + 'px).'
      T.NEW[name] = v
    })
  })
}

// a missing size primitive (e.g. 112, 192, 384px) is created once in Oblivion 1 · Primitives
function v14Dimension(T, px, apply, note) {
  var name = 'dimension/' + px
  if (T.NEW[name]) return T.NEW[name]
  if (!apply) { if (!T.__planned) T.__planned = {}; if (!T.__planned[name]) { T.__planned[name] = true; note('New token', name, px + 'px') } return { id: 'planned' } }
  var prim = T.cols.find(function (c) { return c.name === 'Oblivion 1 · Primitives' }); if (!prim) return null
  var v = figma.variables.createVariable(name, prim, 'FLOAT')
  v.setValueForMode(prim.modes[0].modeId, px); v.scopes = []
  v.setVariableCodeSyntax('WEB', 'var(--ob-dimension-' + px + ')'); v.description = px + 'px. Primitive; use space, size or radius tokens instead.'
  T.NEW[name] = v; note('New token', name, px + 'px')
  return v
}
async function v14State() { return (await figma.clientStorage.getAsync(V14_STORE + ':' + figma.root.id)) || { preview: {}, apply: {} } }
async function v14Init() {
  var s = await v9Timeout(v14State().catch(function () { return null }), 4000, null) || { preview: {}, apply: {} }
  var skip = /icon|^〰️ Old|Oblivion Brand|^—+|COMPONENTS/i
  var pages = figma.root.children.filter(function (p) { return !skip.test(p.name.trim()) || /Typography|Templates|README|Presets|Getting Started|Welcome/.test(p.name) })
    .map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s }
}
async function v14Reset(scope) {
  var st = await v14State()
  await figma.clientStorage.setAsync(V14_STORE + ':' + figma.root.id, { preview: {}, apply: scope === 'all' ? {} : st.apply })
  var keys = await figma.clientStorage.keysAsync(), prefix = V14_STORE + ':page:' + figma.root.id + ':' + (scope === 'all' ? '' : 'preview:')
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
}

async function v14Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 3); await tick()
  await page.loadAsync()
  var T = await v14Tokens()
  var R = { page: page.name.trim(), apply: !!apply, renames: { components: 0, properties: 0, values: 0, descriptions: 0, pages: 0 }, examples: [], tokens: {}, rounded: 0, unmapped: {}, conflicts: [], failed: [], partial: false }
  function ex(kind, from, to) { if (R.examples.length < 120) R.examples.push({ kind: kind, from: from, to: to }) }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  function tok(from, to) { var k = from + ' → ' + to; R.tokens[k] = (R.tokens[k] || 0) + 1 }
  await v14EnsureSpace(T, apply, function (k, n, t) { ex(k, n, t) })
  var deadline = Date.now() + 240000

  // ── A. renames on components defined here ──
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  for (var i = 0; i < defs.length; i++) {
    var d = defs[i]
    try {
      var newName = v14CompName(d.name)
      if (newName !== d.name.trim()) { R.renames.components++; ex('Component', d.name.trim(), newName); if (apply) d.name = newName }
      var pd = {}; try { pd = d.componentPropertyDefinitions || {} } catch (e) {}
      var used = {}, propsOut = [], varMap = {}
      Object.keys(pd).forEach(function (key) { if (pd[key].type === 'VARIANT') used[key] = true })
      // variant properties: rename via the variant names (property + values together)
      if (d.type === 'COMPONENT_SET') {
        var vprops = Object.keys(pd).filter(function (k) { return pd[k].type === 'VARIANT' })
        var taken = {}
        vprops.forEach(function (k) {
          var nn = v14PropName(k, 'VARIANT'); var base = nn, n2 = 2
          while (taken[nn]) nn = base + ' ' + n2++
          taken[nn] = true; varMap[k] = nn
        })
        // a property whose options would merge (Focus + Focus (or hover) → Focused) keeps its option names
        var keepVals = {}
        vprops.forEach(function (k) {
          var opts = pd[k].variantOptions || [], mapped = opts.map(function (o) { return v14Value(varMap[k], o) })
          if (new Set(mapped).size < opts.length) { keepVals[varMap[k]] = true; R.conflicts.push(newName + ' · ' + varMap[k] + ': options would merge (' + opts.join(', ') + '); kept as they are') }
        })
        var newNames = d.children.map(function (v) {
          return v.name.split(',').map(function (pair) {
            var kv = pair.split('='); if (kv.length < 2) return pair.trim()
            var pk = kv[0].trim(), pv = kv.slice(1).join('=').trim(), np = varMap[pk] || v14PropName(pk, 'VARIANT')
            return np + '=' + (keepVals[np] ? pv : v14Value(np, pv))
          }).join(', ')
        })
        var seen = {}, clash = newNames.some(function (n) { if (seen[n]) return true; seen[n] = 1; return false })
        if (clash) { // keep values as they are, rename only the properties
          R.conflicts.push(newName + ': two options would get the same name; kept option names')
          newNames = d.children.map(function (v) { return v.name.split(',').map(function (pair) { var kv = pair.split('='); if (kv.length < 2) return pair.trim(); var pk = kv[0].trim(); return (varMap[pk] || v14PropName(pk, 'VARIANT')) + '=' + kv.slice(1).join('=').trim() }).join(', ') })
        }
        d.children.forEach(function (v, vi) {
          if (v.name !== newNames[vi]) { R.renames.values++; if (vi < 2) ex('Variant', v.name, newNames[vi]); if (apply) v.name = newNames[vi] }
        })
        vprops.forEach(function (k) { if (varMap[k] !== k) R.renames.properties++; propsOut.push({ name: varMap[k], type: 'VARIANT', values: Array.from(new Set((pd[k].variantOptions || []).map(function (o) { return keepVals[varMap[k]] ? o : v14Value(varMap[k], o) }))) }) })
        Object.keys(varMap).forEach(function (k) { taken[varMap[k]] = true })
        used = taken
      }
      // other properties: rename in place (instances keep their values)
      Object.keys(pd).forEach(function (key) {
        var p = pd[key]; if (p.type === 'VARIANT') return
        var nn = v14PropName(key, p.type), base = nn, n2 = 2
        while (used[nn]) nn = base + ' ' + n2++
        used[nn] = true
        propsOut.push({ name: nn, type: p.type, values: [] })
        if (nn !== v14Strip(key) || /^[^A-Za-z0-9]/.test(key)) {
          R.renames.properties++; ex('Property', key.replace(/#[^#]*$/, ''), nn)
          if (apply) { try { d.editComponentProperty(key, { name: nn }) } catch (e) { fail('Property ' + key.replace(/#[^#]*$/, '') + ' on ' + newName + ': ' + ((e && e.message) || e)) } }
        }
      })
      if (!d.description || !d.description.trim()) { R.renames.descriptions++; if (apply) d.description = v14Desc(newName, propsOut) }
    } catch (e) { fail('Rename ' + d.name + ': ' + ((e && e.message) || e)) }
    if (i % 10 === 0) { progress('Renaming ' + (i + 1) + ' / ' + defs.length, 5 + Math.round(20 * i / Math.max(1, defs.length))); await tick() }
  }
  // page name follows its main component
  var pm = /^(\s*❖\s*)(.+)$/.exec(page.name)
  if (pm) { var pn = v14CompName(pm[2].trim()).split(' / ')[0]; if (pn !== pm[2].trim()) { R.renames.pages++; ex('Page', page.name.trim(), '❖ ' + pn); if (apply) page.name = '❖ ' + pn } }
  defs = null

  // ── B. token switch: walk the page without opening instances ──
  var stack = page.children.slice(), seen2 = 0
  async function swapPaints(node, field) {
    var list = node[field]
    if (list === figma.mixed) { // text with several colours: switch each run
      if (node.type !== 'TEXT' || field !== 'fills') return
      var segs = []; try { segs = node.getStyledTextSegments(['fills']) } catch (e) { return }
      for (var si = 0; si < segs.length; si++) {
        var sg = segs[si], segChanged = false
        var nf = sg.fills.map(function (p) {
          var b = p.boundVariables && p.boundVariables.color; if (!b) return p
          var ov = T.OLD[b.id]; if (!ov) return p
          var t = v14ColorTarget(ov.name, true), nv = t && T.NEW[t]
          if (!nv) { R.unmapped[ov.name] = (R.unmapped[ov.name] || 0) + 1; return p }
          tok(ov.name, t); segChanged = true
          return apply ? figma.variables.setBoundVariableForPaint(p, 'color', nv) : p
        })
        if (segChanged && apply) { try { node.setRangeFills(sg.start, sg.end, nf) } catch (e) { fail('Text colours in ' + node.name + ': ' + ((e && e.message) || e)) } }
      }
      return
    }
    if (!Array.isArray(list) || !list.length) return
    var changed = false
    var next = list.map(function (p) {
      var b = p.boundVariables && p.boundVariables.color; if (!b) return p
      var ov = T.OLD[b.id]; if (!ov) return p
      var t = v14ColorTarget(ov.name, node.type === 'TEXT' && field === 'fills')
      var nv = t && T.NEW[t]
      if (!nv) { R.unmapped[ov.name] = (R.unmapped[ov.name] || 0) + 1; return p }
      tok(ov.name, t); changed = true
      return apply ? figma.variables.setBoundVariableForPaint(p, 'color', nv) : p
    })
    if (changed && apply) node[field] = next
  }
  while (stack.length) {
    if (Date.now() > deadline) { R.partial = true; break }
    var n = stack.pop()
    try {
      if ('fills' in n) await swapPaints(n, 'fills')
      if ('strokes' in n) await swapPaints(n, 'strokes')
      var bv = n.boundVariables || {}
      for (var field in bv) {
        if (field === 'fills' || field === 'strokes' || field === 'effects' || field === 'textRangeFills' || field === 'componentProperties') continue
        var ref = bv[field]; if (!ref || Array.isArray(ref) || !ref.id) continue
        var ov2 = T.OLD[ref.id]; if (!ov2 || ov2.resolvedType !== 'FLOAT') continue
        var px = typeof n[field] === 'number' ? n[field] : null
        if (px === null) continue
        if (!(V14_PAD[field] || V14_GAP[field] || V14_SIZE[field] || V14_RAD[field] || V14_STROKE[field])) { var uk = ov2.name + ' (' + field + ')'; R.unmapped[uk] = (R.unmapped[uk] || 0) + 1; continue } // type, opacity…: later steps
        var ft = v14FloatTarget(ov2, field, px), nv2 = T.NEW[ft.target]
        if (!nv2 && /^space\/(inset|gap)\/(2x|3x)-large$/.test(ft.target) && !apply) nv2 = { id: 'planned' } // created at the start of Apply
        if (!nv2 && /^dimension\/\d+$/.test(ft.target)) nv2 = v14Dimension(T, +ft.target.split('/')[1], apply, function (k, n, t) { ex(k, n, t) })
        if (!nv2) { R.unmapped[ov2.name + ' (' + field + ', ' + px + 'px)'] = (R.unmapped[ov2.name + ' (' + field + ', ' + px + 'px)'] || 0) + 1; continue }
        tok(ov2.name + (ft.rounded ? ' (' + px + '→' + ft.px + 'px)' : ''), ft.target)
        if (ft.rounded) R.rounded++
        if (apply) n.setBoundVariable(field, nv2)
      }
    } catch (e) { fail((n.name || n.type) + ': ' + ((e && e.message) || e)) }
    if (n.type !== 'INSTANCE' && 'children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c])
    if (++seen2 % 1500 === 0) { progress('Tokens: ' + seen2 + ' layers', 30 + Math.min(65, Math.round(seen2 / 400))); await tick() }
  }
  R.layers = seen2
  await figma.clientStorage.setAsync(V14_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + pageId, R)
  var st = await v14State(); st[apply ? 'apply' : 'preview'][pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V14_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  var links = 0; for (var k in R.tokens) links += R.tokens[k]
  var un = 0; for (var u in R.unmapped) un += R.unmapped[u]
  return { page: R.page, renames: R.renames.components + R.renames.properties + R.renames.values + R.renames.pages, descriptions: R.renames.descriptions, links: links, rounded: R.rounded, unmapped: un, failed: R.failed.length, partial: R.partial }
}

async function v14Report(apply) {
  var pages = [], tot = { components: 0, properties: 0, values: 0, descriptions: 0, pages: 0, links: 0, rounded: 0, unmapped: 0, failed: 0 }, map = {}, un = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V14_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + figma.root.children[i].id)
    if (!r) continue
    pages.push(r)
    for (var k in r.renames) tot[k] += r.renames[k]
    for (var t in r.tokens) { map[t] = (map[t] || 0) + r.tokens[t]; tot.links += r.tokens[t] }
    for (var u in r.unmapped) { un[u] = (un[u] || 0) + r.unmapped[u]; tot.unmapped += r.unmapped[u] }
    tot.rounded += r.rounded; tot.failed += r.failed.length
  }
  return { tool: 'Oblivion components: rename + token switch v14', mode: apply ? 'apply' : 'preview', file: figma.root.name, date: new Date().toISOString(), totals: tot, tokenMap: map, unmapped: un, pages: pages }
}
// ==V14C-END==

// ==V15T-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2 · STEPS 5+6+7 · LEFTOVERS, TEXT STYLES, PAGE MODES (one pass, page by page)
//  1. Leftover links: raw palette colours (neutral-400, White, UIColors/…) → nearest Oblivion colour;
//     old font-size / line-height links are removed (the text style takes over).
//  2. Text: every text on an old style (text-sm/medium…) or with no style → one of the 12 Oblivion
//     role styles (decided 20–26 Nov: merge). Strikethrough is kept.
//  3. Page modes: a frame or page set to Light/Dark on the old colour collection gets the same mode
//     on "Oblivion 2 · Theme" (this is why pages looked white after the token switch).
// Inside instances nothing is touched; instances follow their main component.
// ═════════════════════════════════════════════════════════════
var V15_STORE = 'ob-text-v1'
var V15_TYPO = { fontSize: 1, lineHeight: 1, letterSpacing: 1, paragraphSpacing: 1, paragraphIndent: 1, fontFamily: 1, fontStyle: 1, fontWeight: 1 }
function v15Weight(style) {
  var s = (style || '').toLowerCase().replace(/\s/g, '')
  if (/black|heavy|extrabold/.test(s)) return 800
  if (/semibold|demibold/.test(s)) return 600
  if (/bold/.test(s)) return 700
  if (/medium/.test(s)) return 500
  return 400
}
// size + weight → role style (merge rule: nearest size first, then weight)
function v15Role(size, weight, family) {
  if (/mono|code/i.test(family || '')) return 'Oblivion/Code/Medium'
  var strong = weight >= 500
  if (size <= 13) return strong ? 'Oblivion/Label/Medium' : 'Oblivion/Body/Small'
  if (size <= 15) return strong ? 'Oblivion/Label/Large' : 'Oblivion/Body/Medium'
  if (size <= 17) return 'Oblivion/Body/Large'
  if (size <= 19) return strong ? 'Oblivion/Heading/Small' : 'Oblivion/Body/Large'
  if (size <= 22) return 'Oblivion/Heading/Small'
  if (size <= 27) return 'Oblivion/Heading/Medium'
  if (size <= 39) return 'Oblivion/Heading/Large'
  if (size <= 54) return 'Oblivion/Display/Medium'
  return 'Oblivion/Display/Large'
}
function v15Rgb(c) { return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)] }

async function v15Ctx() {
  var T = await v14Tokens()
  var styles = await figma.getLocalTextStylesAsync()
  var S = {}, OLDS = {}
  styles.forEach(function (s) { if (/^Oblivion\//.test(s.name)) S[s.name] = s; else OLDS[s.id] = s })
  if (!S['Oblivion/Body/Medium']) throw new Error('Oblivion text styles not found. Run Phase 1 first.')
  // palette primitives with their colours, for raw colour leftovers
  var pal = []
  for (var n in T.NEW) if (/^palette\//.test(n)) { var v = T.NEW[n], val = v.valuesByMode[Object.keys(v.valuesByMode)[0]]; if (val && 'r' in val) pal.push({ v: v, rgb: v15Rgb(val) }) }
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var theme = cols.find(function (c) { return c.name === 'Oblivion 2 · Theme' })
  return { T: T, S: S, OLDS: OLDS, pal: pal, theme: theme, cols: cols, resolved: {}, fonts: {} }
}
async function v15Resolve(C, v) {
  if (C.resolved[v.id] !== undefined) return C.resolved[v.id]
  var cur = v, val = null, guard = 0
  while (cur && guard++ < 8) {
    val = cur.valuesByMode[Object.keys(cur.valuesByMode)[0]]
    if (val && val.type === 'VARIABLE_ALIAS') cur = await figma.variables.getVariableByIdAsync(val.id); else break
  }
  C.resolved[v.id] = val && 'r' in val ? val : null
  return C.resolved[v.id]
}
function v15Nearest(C, rgba) {
  var rgb = v15Rgb(rgba), best = null, bd = 1e9
  C.pal.forEach(function (p) { var d = Math.pow(p.rgb[0] - rgb[0], 2) + Math.pow(p.rgb[1] - rgb[1], 2) + Math.pow(p.rgb[2] - rgb[2], 2); if (d < bd) { bd = d; best = p } })
  return best ? { v: best.v, dist: Math.round(Math.sqrt(bd)) } : null
}
async function v15LoadFonts(C, node) {
  var names = []; try { names = node.getRangeAllFontNames(0, node.characters.length) } catch (e) { names = node.fontName === figma.mixed ? [] : [node.fontName] }
  for (var i = 0; i < names.length; i++) { var k = names[i].family + '|' + names[i].style; if (C.fonts[k] === undefined) C.fonts[k] = await fLoad(names[i]); if (!C.fonts[k]) return false }
  return true
}
async function v15StyleFont(C, style) { var k = style.fontName.family + '|' + style.fontName.style; if (C.fonts[k] === undefined) C.fonts[k] = await fLoad(style.fontName); return C.fonts[k] }

async function v15State() { return (await figma.clientStorage.getAsync(V15_STORE + ':' + figma.root.id)) || { preview: {}, apply: {} } }
async function v15Init() {
  var s = await v9Timeout(v15State().catch(function () { return null }), 4000, null) || { preview: {}, apply: {} }
  var skip = /icon|^〰️ Old|Oblivion Brand|^—+$|COMPONENTS|^〰️ Presets/i
  var pages = figma.root.children.filter(function (p) { return !skip.test(p.name.trim()) }).map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s }
}
async function v15Reset(scope) {
  var st = await v15State()
  await figma.clientStorage.setAsync(V15_STORE + ':' + figma.root.id, { preview: {}, apply: scope === 'all' ? {} : st.apply })
  var keys = await figma.clientStorage.keysAsync(), prefix = V15_STORE + ':page:' + figma.root.id + ':' + (scope === 'all' ? '' : 'preview:')
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
}

async function v15Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 3); await tick()
  await page.loadAsync()
  var C = await v15Ctx()
  var R = { page: page.name.trim(), apply: !!apply, colours: {}, text: {}, kept: {}, modes: 0, unlinked: 0, unmapped: {}, failed: [], partial: false }
  function add(map, k, n) { map[k] = (map[k] || 0) + (n || 1) }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var deadline = Date.now() + 240000

  // the old colour collection(s) with Light/Dark modes, and how their modes map onto Oblivion 2 · Theme
  var themeModes = {}; if (C.theme) C.theme.modes.forEach(function (m) { themeModes[m.name.toLowerCase()] = m.modeId })
  var oldModeName = {}
  C.cols.forEach(function (c) { if (!/^Oblivion /.test(c.name)) c.modes.forEach(function (m) { oldModeName[c.id + '|' + m.modeId] = m.name.toLowerCase() }) })
  async function fixModes(n) {
    var em = n.explicitVariableModes; if (!em || !C.theme) return
    if (em[C.theme.id]) return
    for (var cid in em) {
      var nm = oldModeName[cid + '|' + em[cid]]
      if (nm && themeModes[nm]) { R.modes++; if (apply) { try { n.setExplicitVariableModeForCollection(C.theme, themeModes[nm]) } catch (e) { fail('Mode on ' + n.name + ': ' + ((e && e.message) || e)) } } return }
    }
  }
  await fixModes(page)

  async function fixPaints(n, field) {
    var list = n[field]; if (!Array.isArray(list) || !list.length) return
    var changed = false, next = []
    for (var i = 0; i < list.length; i++) {
      var p = list[i], b = p.boundVariables && p.boundVariables.color, ov = b && C.T.OLD[b.id]
      if (!ov) { next.push(p); continue }
      var rgba = await v15Resolve(C, ov), near = rgba && v15Nearest(C, rgba)
      if (!near) { add(R.unmapped, ov.name); next.push(p); continue }
      add(R.colours, ov.name + ' → ' + near.v.name + (near.dist ? ' (≈' + near.dist + ')' : ''))
      changed = true
      if (apply) {
        var np = figma.variables.setBoundVariableForPaint(p, 'color', near.v)
        if (rgba.a !== undefined && rgba.a < 1) np = Object.assign({}, np, { opacity: (p.opacity === undefined ? 1 : p.opacity) * rgba.a })
        next.push(np)
      } else next.push(p)
    }
    if (changed && apply) n[field] = next
  }

  async function fixText(n) {
    var segs = []
    try { segs = n.getStyledTextSegments(['textStyleId', 'fontSize', 'fontName', 'textDecoration']) } catch (e) { return }
    var plan = []
    for (var i = 0; i < segs.length; i++) {
      var sg = segs[i], cur = sg.textStyleId && sg.textStyleId !== '' ? (C.OLDS[sg.textStyleId] ? C.OLDS[sg.textStyleId] : null) : null
      var onOblivion = sg.textStyleId && !cur
      if (onOblivion) continue
      var size = cur ? cur.fontSize : sg.fontSize, fn = cur ? cur.fontName : sg.fontName
      // kept as they are: tiny docs labels and Apple system text in device mockups
      if (!cur && (size < 10 || /^SF Pro/i.test(fn.family))) { add(R.kept, fn.family + ' ' + size + (size < 10 ? ' (under 10px)' : ' (device mockup font)')); continue }
      var role = v15Role(size, v15Weight(fn.style), fn.family), target = C.S[role]
      if (!target) { add(R.unmapped, 'style ' + role); continue }
      add(R.text, (cur ? cur.name : 'no style ' + fn.family + ' ' + size + ' ' + fn.style) + ' → ' + role)
      plan.push({ start: sg.start, end: sg.end, style: target, strike: sg.textDecoration === 'STRIKETHROUGH' })
    }
    // typography links to old variables go (the style sets them)
    var bv = n.boundVariables || {}, drop = []
    for (var f in bv) if (V15_TYPO[f] && bv[f] && bv[f].id && C.T.OLD[bv[f].id]) drop.push(f)
    if (drop.length) R.unlinked += drop.length
    if (!apply || (!plan.length && !drop.length)) return
    if (!(await v15LoadFonts(C, n))) { fail('Font missing in "' + n.name + '"'); return }
    for (var j = 0; j < plan.length; j++) {
      var pl = plan[j]
      if (!(await v15StyleFont(C, pl.style))) { fail('Font of ' + pl.style.name + ' not available'); continue }
      try {
        if (pl.start === 0 && pl.end === n.characters.length) await n.setTextStyleIdAsync(pl.style.id)
        else await n.setRangeTextStyleIdAsync(pl.start, pl.end, pl.style.id)
        if (pl.strike) n.setRangeTextDecoration(pl.start, pl.end, 'STRIKETHROUGH')
      } catch (e) { fail('Text "' + n.name + '": ' + ((e && e.message) || e)) }
    }
    drop.forEach(function (f) { try { n.setBoundVariable(f, null) } catch (e) {} })
  }

  var stack = page.children.slice(), seen = 0
  while (stack.length) {
    if (Date.now() > deadline) { R.partial = true; break }
    var n = stack.pop()
    try {
      await fixModes(n)
      if ('fills' in n && n.fills !== figma.mixed) await fixPaints(n, 'fills')
      if ('strokes' in n) await fixPaints(n, 'strokes')
      if (n.type === 'TEXT') await fixText(n)
    } catch (e) { fail((n.name || n.type) + ': ' + ((e && e.message) || e)) }
    if (n.type !== 'INSTANCE' && 'children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c])
    if (++seen % 1000 === 0) { progress('Layers ' + seen, Math.min(95, 5 + Math.round(seen / 250))); await tick() }
  }
  R.layers = seen
  await figma.clientStorage.setAsync(V15_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + pageId, R)
  var st = await v15State(); st[apply ? 'apply' : 'preview'][pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V15_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  var sum = function (m) { var t = 0; for (var k in m) t += m[k]; return t }
  return { page: R.page, colours: sum(R.colours), text: sum(R.text), modes: R.modes, unlinked: R.unlinked, unmapped: sum(R.unmapped), failed: R.failed.length, partial: R.partial }
}

async function v15Report(apply) {
  var pages = [], tot = { colours: 0, text: 0, modes: 0, unlinked: 0, unmapped: 0, failed: 0, kept: 0 }, colours = {}, text = {}, un = {}, kept = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V15_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + figma.root.children[i].id)
    if (!r) continue
    pages.push({ page: r.page, modes: r.modes, unlinked: r.unlinked, colours: r.colours, text: r.text, kept: r.kept, unmapped: r.unmapped, failed: r.failed, partial: r.partial })
    for (var k in r.colours) { colours[k] = (colours[k] || 0) + r.colours[k]; tot.colours += r.colours[k] }
    for (var t in r.text) { text[t] = (text[t] || 0) + r.text[t]; tot.text += r.text[t] }
    for (var u in r.unmapped) { un[u] = (un[u] || 0) + r.unmapped[u]; tot.unmapped += r.unmapped[u] }
    for (var q in (r.kept || {})) { kept[q] = (kept[q] || 0) + r.kept[q]; tot.kept += r.kept[q] }
    tot.modes += r.modes; tot.unlinked += r.unlinked; tot.failed += r.failed.length
  }
  return { tool: 'Oblivion leftovers + text styles + page modes v15', mode: apply ? 'apply' : 'preview', file: figma.root.name, date: new Date().toISOString(), totals: tot, textMap: text, colourMap: colours, keptText: kept, unmapped: un, pages: pages }
}
// ==V15T-END==

// ==V16A-BEGIN==
// ═════════════════════════════════════════════════════════════
// PHASE 2 · STEPS 8+9 · AVATAR REPLACEMENT + OLD TEXT STYLES REMOVAL
//  Page by page: every old Avatar / AvatarGroup / User instance → new Avatar / Avatar group / Identity
//  (size, photo, initials, status dot and texts are carried over; size kept to the pixel).
//  Then once: the new components move into the original pages (old spot, inside the docs frame),
//  the old ones go to "〰️ Old components (remove in cleanup)", the temporary page is removed if empty,
//  and every layer still on an old text style moves to an Oblivion style; an old style is deleted only
//  when nothing uses it any more.
// ═════════════════════════════════════════════════════════════
var V16_STORE = 'ob-avatar-v1'
var V16_NEW_PAGE = '❖ Avatar · Oblivion'
var V16_ARCHIVE = '〰️ Old components (remove in cleanup)'
var V16_TEXT_OLD = /^(text-|line-through\/)/

async function v16Ctx() {
  var newPage = figma.root.children.find(function (p) { return p.name.trim() === V16_NEW_PAGE })
  var sets = {}
  // new sets: on the temporary page, or (after the move) anywhere with these names and the new properties
  for (var i = 0; i < figma.root.children.length; i++) {
    var p = figma.root.children[i]
    if (!/Avatar|Identity|User/i.test(p.name)) continue
    await p.loadAsync()
    p.children.forEach(function (n) { v16Collect(n, sets) })
    p.findAllWithCriteria({ types: ['COMPONENT_SET'] }).forEach(function (n) { v16Collect(n, sets) })
  }
  if (!sets.avatar) throw new Error('The new Avatar was not found. Build it first (Phase 2 · Step 2).')
  return { newPage: newPage, sets: sets, byVariant: v16Variants(sets) }
}
function v16Collect(n, sets) {
  if (n.type !== 'COMPONENT_SET') return
  var nm = n.name.trim(), pd = {}
  try { pd = n.componentPropertyDefinitions } catch (e) { return }
  var keys = Object.keys(pd).join('|')
  if (nm === 'Avatar' && /Appearance/.test(keys) && /Show status/.test(keys)) sets.avatar = n
  else if (nm === 'Avatar group' && /Show count/.test(keys)) sets.group = n
  else if (nm === 'Identity' && /Show description/.test(keys)) sets.identity = n
  else if (/^Avatar \(old\)$|^Avatar$/.test(nm) && /Chip|Variant/i.test(keys) && !/Show status/.test(keys)) sets.oldAvatar = n
  else if (/^(AvatarGroup|Avatar group)( \(old\))?$/.test(nm) && !/Show count/.test(keys)) sets.oldGroup = n
  else if (/^User( \(old\))?$/.test(nm)) sets.oldUser = n
}
function v16Variants(sets) {
  var m = {}
  ;['avatar', 'group', 'identity'].forEach(function (k) { if (sets[k]) sets[k].children.forEach(function (v) { m[k + '|' + v.name] = v }) })
  return m
}
function v16Key(set, name) { var pd = set.componentPropertyDefinitions; return Object.keys(pd).find(function (k) { return k.replace(/#[^#]*$/, '') === name }) }
function v16Prop(props, re) { for (var k in props) if (re.test(k.replace(/#[^#]*$/, '').replace(/^[^A-Za-z]+/, ''))) return props[k]; return null }
var V16_AV_SIZES = [['Extra small', 20], ['Small', 24], ['Medium', 32], ['Large', 40], ['Extra large', 56]]
function v16NearestSize(px) { var best = V16_AV_SIZES[0]; V16_AV_SIZES.forEach(function (s) { if (Math.abs(s[1] - px) < Math.abs(best[1] - px)) best = s }); return best }
function v16SML(px) { return px <= 26 ? 'Small' : px <= 36 ? 'Medium' : 'Large' }

// decides the new variant + settings for one old instance
async function v16Plan(C, inst, main) {
  var owner = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : main
  var props = {}; try { props = inst.componentProperties } catch (e) {}
  var px = Math.round(Math.max(inst.width, inst.height))
  if (owner === C.sets.oldAvatar) {
    var app = String((v16Prop(props, /^(Variant|Appearance)$/i) || {}).value || 'Image')
    var appearance = /icon/i.test(app) ? 'Icon' : /alt|text|initial/i.test(app) ? 'Initials' : 'Photo'
    var chip = String((v16Prop(props, /^Chip ?position$/i) || {}).value || 'None')
    var size = v16NearestSize(px)
    var target = C.byVariant['avatar|Appearance=' + appearance + ', Size=' + size[0] + ', Shape=Circle']
    var img = null, initials = null
    if (appearance === 'Photo') { var f = inst.findOne(function (n) { return Array.isArray(n.fills) && n.fills.some(function (p) { return p.type === 'IMAGE' }) }); if (f) img = f.fills.find(function (p) { return p.type === 'IMAGE' }).imageHash }
    if (appearance === 'Initials') { var t = inst.findOne(function (n) { return n.type === 'TEXT' }); if (t) initials = t.characters }
    return { kind: 'Avatar', target: target, label: appearance + ' ' + size[0], px: px, newPx: size[1], set: C.sets.avatar,
      props: [['Show status', !/none/i.test(chip)], ['Initials', initials]], img: img, note: !/none|bottom.?right/i.test(chip) ? 'status dot moved to bottom-right' : null }
  }
  if (owner === C.sets.oldGroup) {
    var gs = v16SML(Math.round(inst.height))
    return { kind: 'Avatar group', target: C.byVariant['group|Size=' + gs], label: gs, set: C.sets.group, props: [] }
  }
  if (owner === C.sets.oldUser) {
    var sz = String((v16Prop(props, /^Size$/i) || {}).value || 'md').toLowerCase()
    var is = /3xs|2xs|^xs|small|^sm/.test(sz) && !/extra large|2x large|3x large/.test(sz) ? 'Small' : /xl|large/.test(sz) && !/^lg$|^large$/.test(sz) ? 'Large' : 'Medium'
    var name = (v16Prop(props, /^Name$/i) || {}).value, desc = (v16Prop(props, /^Description$/i) || {}).value
    var showDesc = v16Prop(props, /^Show description$/i)
    var orient = String((v16Prop(props, /^Orientation$/i) || {}).value || '')
    return { kind: 'Identity', target: C.byVariant['identity|Size=' + is], label: is, set: C.sets.identity,
      props: [['Name', typeof name === 'string' ? name : null], ['Description', typeof desc === 'string' ? desc : null], ['Show description', showDesc && typeof showDesc.value === 'boolean' ? showDesc.value : null]],
      note: /vertical/i.test(orient) ? 'vertical layout became horizontal' : null }
  }
  return null
}
async function v16Apply(pl, inst) {
  var w = inst.width, h = inst.height
  inst.swapComponent(pl.target)
  var set = {}
  pl.props.forEach(function (p) { if (p[1] === null || p[1] === undefined) return; var k = v16Key(pl.set, p[0]); if (k) set[k] = p[1] })
  if (Object.keys(set).length) inst.setProperties(set)
  if (pl.kind === 'Avatar') {
    if (Math.abs(inst.width - w) > 0.5 || Math.abs(inst.height - h) > 0.5) inst.resize(w, h) // keep the pixel size the layout expects
    if (pl.img) { var ct = inst.findOne(function (n) { return n.name === 'Content' }); if (ct) ct.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: pl.img }] }
  }
}

async function v16State() { return (await figma.clientStorage.getAsync(V16_STORE + ':' + figma.root.id)) || { preview: {}, apply: {} } }
async function v16Init() {
  var s = await v9Timeout(v16State().catch(function () { return null }), 4000, null) || { preview: {}, apply: {} }
  var skip = /icon|^〰️ Old|Oblivion Brand|^—+$|COMPONENTS/i
  var pages = figma.root.children.filter(function (p) { return !skip.test(p.name.trim()) }).map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s }
}
async function v16Reset(scope) {
  var st = await v16State()
  await figma.clientStorage.setAsync(V16_STORE + ':' + figma.root.id, { preview: {}, apply: scope === 'all' ? {} : st.apply })
  var keys = await figma.clientStorage.keysAsync(), prefix = V16_STORE + ':page:' + figma.root.id + ':' + (scope === 'all' ? '' : 'preview:')
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
}

async function v16Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 3); await tick()
  await page.loadAsync()
  var C = await v16Ctx()
  var R = { page: page.name.trim(), apply: !!apply, swaps: {}, resized: 0, photos: 0, notes: {}, defaults: 0, overrides: 0, failed: [], partial: false }
  function add(m, k) { m[k] = (m[k] || 0) + 1 }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var oldIds = {}
  ;['oldAvatar', 'oldGroup', 'oldUser'].forEach(function (k) { var s = C.sets[k]; if (s) { oldIds[s.id] = k; s.children.forEach(function (v) { oldIds[v.id] = k }) } })
  var deadline = Date.now() + 240000
  // 1. instances placed directly
  var stack = page.children.slice(), insts = []
  while (stack.length) { var n = stack.pop(); if (n.type === 'INSTANCE') { if (n.width <= 600) insts.push(n); continue } if ('children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c]) }
  var todo = []
  for (var b = 0; b < insts.length; b += 40) {
    if (Date.now() > deadline) { R.partial = true; break }
    var batch = insts.slice(b, b + 40)
    var mains = await Promise.all(batch.map(function (x) { return v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) }))
    for (var j = 0; j < batch.length; j++) {
      var m = mains[j]; if (!m || !oldIds[m.id]) continue
      var pl = await v16Plan(C, batch[j], m)
      if (!pl || !pl.target) { fail('No match for ' + batch[j].name); continue }
      add(R.swaps, pl.kind + ' → ' + pl.label); if (pl.newPx && pl.newPx !== pl.px) R.resized++; if (pl.img) R.photos++; if (pl.note) add(R.notes, pl.note)
      if (apply) todo.push({ pl: pl, inst: batch[j] })
    }
    if (b % 400 === 0) { progress('Checked ' + b + ' / ' + insts.length, 5 + Math.round(55 * b / Math.max(1, insts.length))); await tick() }
  }
  for (var t = 0; t < todo.length; t++) {
    try { var cur = await todo[t].inst.getMainComponentAsync(); if (cur && oldIds[cur.id]) await v16Apply(todo[t].pl, todo[t].inst) } catch (e) { fail('Swap ' + todo[t].inst.name + ': ' + ((e && e.message) || e)) }
    if (t % 100 === 0) { progress('Swapping ' + t + ' / ' + todo.length, 60 + Math.round(25 * t / Math.max(1, todo.length))); await tick() }
  }
  // 2. swap-property defaults and overrides that point at an old avatar → the new default avatar
  var defaultAvatar = C.sets.avatar.defaultVariant || C.sets.avatar.children[0]
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  defs.forEach(function (d) {
    var pd = {}; try { pd = d.componentPropertyDefinitions } catch (e) { return }
    for (var key in pd) if (pd[key].type === 'INSTANCE_SWAP' && oldIds[pd[key].defaultValue]) {
      R.defaults++
      if (apply) { try { d.editComponentProperty(key, { defaultValue: defaultAvatar.id, preferredValues: [{ type: 'COMPONENT_SET', key: C.sets.avatar.key }] }) } catch (e) { fail('Default on ' + d.name + ': ' + ((e && e.message) || e)) } }
    }
  })
  for (var k = 0; k < insts.length && Date.now() < deadline; k++) {
    var it = insts[k], props; if (it.removed) continue
    try { props = it.componentProperties } catch (e) { continue }
    for (var pk in props) if (props[pk].type === 'INSTANCE_SWAP' && oldIds[props[pk].value]) {
      R.overrides++
      if (apply) { try { var o = {}; o[pk] = defaultAvatar.id; it.setProperties(o) } catch (e) { fail('Override on ' + it.name + ': ' + ((e && e.message) || e)) } }
    }
  }
  await figma.clientStorage.setAsync(V16_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + pageId, R)
  var st = await v16State(); st[apply ? 'apply' : 'preview'][pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V16_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  var sw = 0; for (var s in R.swaps) sw += R.swaps[s]
  return { page: R.page, swaps: sw, defaults: R.defaults, overrides: R.overrides, resized: R.resized, failed: R.failed.length, partial: R.partial }
}

// ── once, after all pages: move components into their pages, archive old ones, old text styles ──
async function v16Final(apply, progress) {
  var C = await v16Ctx()
  var R = { apply: !!apply, moves: [], archived: [], pageRenames: [], tempPageRemoved: false, styles: { moved: {}, deleted: [], kept: [] }, failed: [] }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var findPage = function (re) { return figma.root.children.find(function (p) { return re.test(p.name.trim()) }) }
  var archive = findPage(new RegExp('^' + V16_ARCHIVE.replace(/[()]/g, '\\$&') + '$'))
  if (!archive && apply) { archive = figma.createPage(); archive.name = V16_ARCHIVE }
  if (archive) await archive.loadAsync()
  var plan = [[C.sets.avatar, C.sets.oldAvatar, /^❖\s*Avatar$/], [C.sets.group, C.sets.oldGroup, /^❖\s*(Avatar\s*group|AvatarGroup)$/], [C.sets.identity, C.sets.oldUser, /^❖\s*(User|Identity)$/]]
  progress('Moving components…', 10); await tick()
  for (var i = 0; i < plan.length; i++) {
    var nw = plan[i][0], old = plan[i][1], pg = findPage(plan[i][2])
    if (!nw || !pg) continue
    await pg.loadAsync()
    var top = nw; while (top.parent && top.parent.type !== 'PAGE') top = top.parent
    if (top.parent && top.parent.id === pg.id) continue // already in its original page
    R.moves.push({ component: nw.name, to: pg.name.trim(), into: old && old.parent ? old.parent.name : pg.name.trim() })
    if (old) R.archived.push(old.name)
    if (!apply) continue
    try {
      if (old && old.parent) {
        var parent = old.parent, idx = parent.children.indexOf(old), x = old.x, y = old.y
        parent.insertChild(idx, nw); nw.x = x; nw.y = y
        if (parent.type === 'FRAME' && parent.layoutMode === 'NONE') {
          var needW = nw.x + nw.width + 40, needH = nw.y + nw.height + 40
          if (needW > parent.width || needH > parent.height) parent.resizeWithoutConstraints(Math.max(parent.width, needW), Math.max(parent.height, needH))
        }
        archive.appendChild(old); old.x = 0; old.y = archive.children.length > 1 ? archive.children[archive.children.length - 2].y + archive.children[archive.children.length - 2].height + 200 : 0
        if (!/\(old\)$/.test(old.name)) old.name = old.name + ' (old)'
      } else pg.appendChild(nw)
    } catch (e) { fail('Move ' + nw.name + ': ' + ((e && e.message) || e)) }
  }
  // photos frame → ❖ Avatar page, no white background
  var avPage = findPage(/^❖\s*Avatar$/)
  if (C.newPage && avPage) {
    await C.newPage.loadAsync()
    var photos = C.newPage.findOne(function (n) { return n.type === 'FRAME' && n.name === 'Avatar photos' })
    if (photos) { R.moves.push({ component: 'Avatar photos', to: avPage.name.trim(), into: avPage.name.trim() }); if (apply) { photos.fills = []; avPage.appendChild(photos); var r = avPage.children.reduce(function (a, n) { return n === photos ? a : Math.max(a, n.y + n.height) }, 0); photos.x = 0; photos.y = r + 200 } }
  }
  var userPage = findPage(/^❖\s*User$/)
  if (userPage) { R.pageRenames.push({ from: userPage.name.trim(), to: '❖ Identity' }); if (apply) userPage.name = '❖ Identity' }
  if (C.newPage && apply) { await C.newPage.loadAsync(); if (!C.newPage.children.length && figma.root.children.length > 1) { try { C.newPage.remove(); R.tempPageRemoved = true } catch (e) { fail('Temporary page: ' + ((e && e.message) || e)) } } }
  else if (C.newPage) R.tempPageRemoved = 'when empty'

  // old text styles: move every user, then delete the style when nothing uses it
  progress('Old text styles…', 40); await tick()
  var styles = await figma.getLocalTextStylesAsync(), S = {}
  styles.forEach(function (s) { if (/^Oblivion\//.test(s.name)) S[s.name] = s })
  var olds = styles.filter(function (s) { return V16_TEXT_OLD.test(s.name) })
  var fontsOk = {}
  for (var si = 0; si < olds.length; si++) {
    var os = olds[si], users = []
    try { users = await os.getStyleConsumersAsync() } catch (e) { fail('Users of ' + os.name + ': ' + ((e && e.message) || e)); R.styles.kept.push(os.name); continue }
    var role = v15Role(os.fontSize, v15Weight(os.fontName.style), os.fontName.family), target = S[role]
    var left = 0
    for (var u = 0; u < users.length; u++) {
      var node = users[u].node
      if (!node || node.type !== 'TEXT') continue
      R.styles.moved[os.name + ' → ' + role] = (R.styles.moved[os.name + ' → ' + role] || 0) + 1
      if (!apply) continue
      try {
        var names = node.getRangeAllFontNames(0, node.characters.length), ok = true
        for (var fi = 0; fi < names.length; fi++) { var fk = names[fi].family + '|' + names[fi].style; if (fontsOk[fk] === undefined) fontsOk[fk] = await fLoad(names[fi]); if (!fontsOk[fk]) ok = false }
        var tk = target.fontName.family + '|' + target.fontName.style; if (fontsOk[tk] === undefined) fontsOk[tk] = await fLoad(target.fontName)
        if (!ok || !fontsOk[tk]) { left++; continue }
        var segs = node.getStyledTextSegments(['textStyleId', 'textDecoration'])
        for (var g = 0; g < segs.length; g++) if (segs[g].textStyleId === os.id) {
          if (segs[g].start === 0 && segs[g].end === node.characters.length) await node.setTextStyleIdAsync(target.id)
          else await node.setRangeTextStyleIdAsync(segs[g].start, segs[g].end, target.id)
          if (segs[g].textDecoration === 'STRIKETHROUGH' || /^line-through/.test(os.name)) node.setRangeTextDecoration(segs[g].start, segs[g].end, 'STRIKETHROUGH')
        }
      } catch (e) { left++; fail('Text "' + node.name + '": ' + ((e && e.message) || e)) }
    }
    if (!apply) continue
    var still = []; try { still = await os.getStyleConsumersAsync() } catch (e) { still = [1] }
    if (still.length === 0 && left === 0) { try { R.styles.deleted.push(os.name); os.remove() } catch (e) { R.styles.kept.push(os.name) } }
    else R.styles.kept.push(os.name + ' (' + still.length + ' still use it)')
    if (si % 5 === 0) { progress('Text styles ' + (si + 1) + ' / ' + olds.length, 40 + Math.round(55 * si / olds.length)); await tick() }
  }
  R.styles.total = olds.length
  await figma.clientStorage.setAsync(V16_STORE + ':final:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'), R)
  progress('Done', 100)
  var moved = 0; for (var mk in R.styles.moved) moved += R.styles.moved[mk]
  return { moves: R.moves.length, archived: R.archived.length, styleUsers: moved, oldStyles: olds.length, deleted: R.styles.deleted.length, kept: R.styles.kept.length, failed: R.failed.length }
}

async function v16Report(apply) {
  var pages = [], tot = { swaps: 0, defaults: 0, overrides: 0, resized: 0, photos: 0, failed: 0 }, swaps = {}, notes = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V16_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + figma.root.children[i].id)
    if (!r) continue
    pages.push(r)
    for (var k in r.swaps) { swaps[k] = (swaps[k] || 0) + r.swaps[k]; tot.swaps += r.swaps[k] }
    for (var n in r.notes) notes[n] = (notes[n] || 0) + r.notes[n]
    tot.defaults += r.defaults; tot.overrides += r.overrides; tot.resized += r.resized; tot.photos += r.photos; tot.failed += r.failed.length
  }
  var fin = await figma.clientStorage.getAsync(V16_STORE + ':final:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'))
  return { tool: 'Oblivion avatar replacement + old text styles v16', mode: apply ? 'apply' : 'preview', file: figma.root.name, date: new Date().toISOString(), totals: tot, swaps: swaps, notes: notes, final: fin, pages: pages }
}
// ==V16A-END==
// ==V17F-BEGIN==
var V17_SVGS = [
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g01\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#CFE0EA\"/><stop offset=\"1\" stop-color=\"#9FB8C9\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g01)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#4D6577\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#cfab8d\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#F1C7A5\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#4A3426\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g02\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F3DFC1\"/><stop offset=\"1\" stop-color=\"#E2BE8E\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g02)\"/><rect x=\"70\" y=\"66\" width=\"116\" height=\"150\" rx=\"58\" fill=\"#8A5A35\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#3F6E5B\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#4e2f20\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#5B3726\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#8A5A35\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g03\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#DCE8C9\"/><stop offset=\"1\" stop-color=\"#B4CC98\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g03)\"/><circle cx=\"128\" cy=\"56\" r=\"24\" fill=\"#C9A06A\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#2E4A7A\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#683f2b\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#7A4A33\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#C9A06A\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g04\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E9D7F0\"/><stop offset=\"1\" stop-color=\"#C9B1DA\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g04)\"/><circle cx=\"180.0\" cy=\"106.0\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"176.8473810680637\" cy=\"88.16931401231653\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"167.7717937387934\" cy=\"72.50068026364006\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"153.87369449036981\" cy=\"60.89399226911112\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"136.83829143081255\" cy=\"54.75661404060007\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"118.73120510622641\" cy=\"54.83273076255528\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"101.74800256080744\" cy=\"61.11311293425855\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"87.94797478954003\" cy=\"72.83623548900579\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"79.00443828522978\" cy=\"88.58061619189294\" r=\"20\" fill=\"#1A1A1A\"/><circle cx=\"76.00183775949021\" cy=\"105.56282313690828\" r=\"20\" fill=\"#1A1A1A\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#B5543C\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#895a3f\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#A0694A\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#1A1A1A\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g05\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F5D5CF\"/><stop offset=\"1\" stop-color=\"#E6ADA3\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g05)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#6B5CA5\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#aa7455\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#b67d5b\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#b67d5b\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#C68863\"/><path d=\"M80 112 C78 56 178 56 176 112 C170 92 152 84 128 84 C104 84 86 92 80 112Z\" fill=\"#B9B4AE\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g06\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#D6E4F2\"/><stop offset=\"1\" stop-color=\"#AFC5E0\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g06)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#8C3B52\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#c09374\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ce9e7d\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ce9e7d\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#E0AC88\"/><path d=\"M77 128 C64 46 192 46 179 120 C174 100 166 92 158 88 C130 86 108 92 92 104 C84 110 80 118 77 128Z\" fill=\"#2B2118\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g07\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E8E8E8\"/><stop offset=\"1\" stop-color=\"#C9C9C9\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g07)\"/><rect x=\"70\" y=\"66\" width=\"116\" height=\"150\" rx=\"58\" fill=\"#4A3426\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#2F2F2F\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#cfab8d\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#F1C7A5\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#4A3426\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g08\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#D9EFE6\"/><stop offset=\"1\" stop-color=\"#A9D6C3\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g08)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#C08A2E\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#4e2f20\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#5B3726\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#8A5A35\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g09\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#CFE0EA\"/><stop offset=\"1\" stop-color=\"#9FB8C9\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g09)\"/><circle cx=\"180.0\" cy=\"106.0\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"176.8473810680637\" cy=\"88.16931401231653\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"167.7717937387934\" cy=\"72.50068026364006\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"153.87369449036981\" cy=\"60.89399226911112\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"136.83829143081255\" cy=\"54.75661404060007\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"118.73120510622641\" cy=\"54.83273076255528\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"101.74800256080744\" cy=\"61.11311293425855\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"87.94797478954003\" cy=\"72.83623548900579\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"79.00443828522978\" cy=\"88.58061619189294\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"76.00183775949021\" cy=\"105.56282313690828\" r=\"20\" fill=\"#C9A06A\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#4D6577\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#683f2b\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#7A4A33\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#C9A06A\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g10\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F3DFC1\"/><stop offset=\"1\" stop-color=\"#E2BE8E\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g10)\"/><circle cx=\"128\" cy=\"56\" r=\"24\" fill=\"#1A1A1A\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#3F6E5B\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#895a3f\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#A0694A\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#1A1A1A\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g11\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#DCE8C9\"/><stop offset=\"1\" stop-color=\"#B4CC98\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g11)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#2E4A7A\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#aa7455\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#b67d5b\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#b67d5b\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#C68863\"/><path d=\"M77 128 C64 46 192 46 179 120 C174 100 166 92 158 88 C130 86 108 92 92 104 C84 110 80 118 77 128Z\" fill=\"#B9B4AE\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g12\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E9D7F0\"/><stop offset=\"1\" stop-color=\"#C9B1DA\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g12)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#B5543C\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#c09374\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ce9e7d\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ce9e7d\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#E0AC88\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#2B2118\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g13\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F5D5CF\"/><stop offset=\"1\" stop-color=\"#E6ADA3\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g13)\"/><rect x=\"70\" y=\"66\" width=\"116\" height=\"150\" rx=\"58\" fill=\"#4A3426\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#6B5CA5\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#cfab8d\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#ddb797\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#F1C7A5\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#4A3426\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g14\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#D6E4F2\"/><stop offset=\"1\" stop-color=\"#AFC5E0\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g14)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#8C3B52\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#4e2f20\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#533222\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#5B3726\"/><path d=\"M80 112 C78 56 178 56 176 112 C170 92 152 84 128 84 C104 84 86 92 80 112Z\" fill=\"#8A5A35\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g15\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E8E8E8\"/><stop offset=\"1\" stop-color=\"#C9C9C9\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g15)\"/><circle cx=\"180.0\" cy=\"106.0\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"176.8473810680637\" cy=\"88.16931401231653\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"167.7717937387934\" cy=\"72.50068026364006\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"153.87369449036981\" cy=\"60.89399226911112\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"136.83829143081255\" cy=\"54.75661404060007\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"118.73120510622641\" cy=\"54.83273076255528\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"101.74800256080744\" cy=\"61.11311293425855\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"87.94797478954003\" cy=\"72.83623548900579\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"79.00443828522978\" cy=\"88.58061619189294\" r=\"20\" fill=\"#C9A06A\"/><circle cx=\"76.00183775949021\" cy=\"105.56282313690828\" r=\"20\" fill=\"#C9A06A\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#2F2F2F\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#683f2b\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#70442e\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#7A4A33\"/><path d=\"M77 126 C66 48 190 48 179 126 C176 104 170 94 162 90 C140 98 116 98 94 90 C86 96 80 106 77 126Z\" fill=\"#C9A06A\"/></svg>",
"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"g16\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#D9EFE6\"/><stop offset=\"1\" stop-color=\"#A9D6C3\"/></linearGradient></defs><rect width=\"256\" height=\"256\" fill=\"url(#g16)\"/><path d=\"M38 256 C40 200 80 178 128 178 C176 178 216 200 218 256Z\" fill=\"#C08A2E\"/><path d=\"M108 150 h40 v30 c0 12 -40 12 -40 0Z\" fill=\"#895a3f\"/><ellipse cx=\"80\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"176\" cy=\"122\" rx=\"9\" ry=\"13\" fill=\"#936044\"/><ellipse cx=\"128\" cy=\"118\" rx=\"47\" ry=\"55\" fill=\"#A0694A\"/><path d=\"M77 128 C64 46 192 46 179 120 C174 100 166 92 158 88 C130 86 108 92 92 104 C84 110 80 118 77 128Z\" fill=\"#1A1A1A\"/></svg>"
]
// ═════════════════════════════════════════════════════════════
// FINAL RUN · AVATARS (vector, original pages) + TEXT
//  Why: v16 swapped avatars to the temporary 20/24/32/40/56 Avatar and stretched them back to the
//  old pixel size, but its inner layers are tied to size tokens, so they overflow (Buttons), and
//  its photos are JPEGs. The old Avatar on ❖ Avatar already has every size the kit was built
//  around (16…48), its docs, and Oblivion tokens. So:
//  0. Prep (once): 16 vector portraits become components ("Portrait 01…16", like the icons);
//     every Photo variant of the Avatar on ❖ Avatar gets a vector portrait instead of the image;
//     Avatar / AvatarGroup / User get their Oblivion names (Avatar, Avatar group, Identity),
//     property names (Appearance, Status, Show status…), Portrait + Initials properties, and the
//     docs labels next to them are renamed to match.
//  1. Page by page: every instance of the temporary Avatar / Avatar group / Identity goes back to
//     Avatar / Avatar group / Identity at its exact pixel size (no stretching); initials, status,
//     names and the chosen face are kept; swap-property defaults and overrides are fixed;
//     photo avatars get varied faces; leftover raster photos are removed; text on missing fonts
//     (SF Mono, Times) is rebuilt on the Oblivion style.
//  2. Once: the temporary sets are deleted only when nothing uses them, the "Avatar photos"
//     images and the temporary page go, ❖ User → ❖ Identity, and every layer on an old text style
//     moves to an Oblivion style; an old style is deleted when nothing uses it.
// ═════════════════════════════════════════════════════════════
var V17_STORE = 'ob-final-v1'
var V17_TEMP = '❖ Avatar · Oblivion'
var V17_ARCHIVE = '〰️ Old components (remove in cleanup)'
var V17_TEXT_OLD = /^(text-|line-through\/)/
var V17_CANON = { '3x small': '3xs', '2x small': '2xs', 'extra small': 'xs', 'small': 'sm', 'medium': 'md', 'large': 'lg', 'extra large': 'xl', '2x large': '2xl', '3x large': '3xl' }
var V17_LABELS = { 'Image': 'Photo', 'Alt': 'Initials', 'Bottom-left': 'Bottom left', 'Bottom-right': 'Bottom right', 'Top-left': 'Top left', 'Top-right': 'Top right',
  '3xs': '3x small', '2xs': '2x small', 'xs': 'Extra small', 'sm': 'Small', 'md': 'Medium', 'lg': 'Large', 'xl': 'Extra large', '2xl': '2x large', '3xl': '3x large' }
var V17_DESC = {
  avatar: 'Avatar: a person as a vector portrait (Photo), Initials or an Icon. Sizes 3x small (16) to 3x large (48). Status puts a presence dot in a corner. ' +
    'Change the face with the Portrait property (16 original Oblivion portraits), the letters with Initials. Code: <Avatar size="medium" appearance="photo" status="bottom-right" />',
  group: 'Avatar group: overlapping avatars of one size. Change a face by selecting that avatar and picking a Portrait. Code: <AvatarGroup size="medium" max={4} />',
  user: 'Identity: an avatar with a name and an optional description (role, email). Horizontal or vertical. Code: <Identity name="Alex Morgan" description="Product designer" size="medium" />'
}
function v17Canon(v) { var s = String(v || '').trim().toLowerCase(); return V17_CANON[s] || s }
function v17Base(k) { return String(k).replace(/#[^#]*$/, '').replace(/^[^A-Za-z0-9]+/, '').trim() }
function v17App(v) { v = String(v || '').toLowerCase(); return /icon|anonym/.test(v) ? 'Icon' : /alt|initial|text/.test(v) ? 'Initials' : 'Photo' }
function v17Status(v) { return String(v || 'none').toLowerCase().replace(/[^a-z]/g, '') || 'none' }
function v17VP(v) { var o = {}; try { var vp = v.variantProperties || {}; for (var k in vp) o[v17Base(k).toLowerCase().replace(/\s/g, '')] = vp[k] } catch (e) {} if (!Object.keys(o).length) String(v.name).split(',').forEach(function (p) { var kv = p.split('='); if (kv.length > 1) o[v17Base(kv[0]).toLowerCase().replace(/\s/g, '')] = kv.slice(1).join('=').trim() }); return o }
function v17Prop(props, re, type) { for (var k in props) if ((!type || props[k].type === type) && re.test(v17Base(k))) return { key: k, value: props[k].value }; return null }
function v17DefKey(set, re, type) { var pd = {}; try { pd = set.componentPropertyDefinitions } catch (e) {} for (var k in pd) if ((!type || pd[k].type === type) && re.test(v17Base(k))) return k; return null }
function v17PageOf(n) { var p = n; while (p && p.type !== 'PAGE') p = p.parent; return p }
function v17TopOf(n) { var p = n; while (p.parent && p.parent.type !== 'PAGE') p = p.parent; return p }
function v17InInstance(n, stop) { var p = n.parent; while (p && p !== stop && p.type !== 'PAGE') { if (p.type === 'INSTANCE') return true; p = p.parent } return false }
function v17Inside(n, ids) { var p = n.parent; while (p && p.type !== 'PAGE') { if (ids[p.id]) return true; p = p.parent } return false }
function v17NoImage(f) { return (Array.isArray(f) ? f : []).filter(function (p) { return p.type !== 'IMAGE' }) }
function v17HasImage(n) { return Array.isArray(n.fills) && n.fills.some(function (p) { return p.type === 'IMAGE' }) }
function v17Pad(i) { return String(i).padStart(2, '0') }

var V17_CTX = null
function v17Classify(s, C) {
  var nm = s.name.trim(), pd = {}
  try { pd = s.componentPropertyDefinitions } catch (e) { return }
  var keys = '|' + Object.keys(pd).map(v17Base).join('|') + '|'
  if (/^Avatar( \(old\))?$/.test(nm)) { if (/\|Shape\|/.test(keys)) C.v13.avatar = s; else C.kit.avatar = s }
  else if (/^(AvatarGroup|Avatar group)( \(old\))?$/.test(nm)) { if (/Show count/.test(keys)) C.v13.group = s; else C.kit.group = s }
  else if (/^(User|Identity)( \(old\))?$/.test(nm)) { if (/\|Orientation\|/.test(keys)) C.kit.user = s; else C.v13.identity = s }
}
async function v17Ctx(fresh) {
  if (V17_CTX && !fresh && !V17_CTX.kit.avatar.removed) return V17_CTX
  var C = { kit: {}, v13: {}, temp: null, archive: null, photoIdx: {}, portraits: [], portraitFrame: null, photoFrames: [], pill: null, S: {} }
  for (var i = 0; i < figma.root.children.length; i++) {
    var p = figma.root.children[i], nm = p.name.trim()
    if (nm === V17_TEMP) C.temp = p
    if (nm === V17_ARCHIVE) C.archive = p
    if (!/Avatar|Identity|User|Old components/i.test(nm)) continue
    await p.loadAsync()
    p.findAllWithCriteria({ types: ['COMPONENT_SET'] }).forEach(function (s) { v17Classify(s, C) })
    p.findAll(function (n) { return n.type === 'FRAME' && (n.name === 'Avatar photos' || n.name === 'Avatar portraits') }).forEach(function (f) {
      if (f.name === 'Avatar portraits') C.portraitFrame = f
      else { C.photoFrames.push(f); f.children.forEach(function (c, ci) { var im = Array.isArray(c.fills) && c.fills.find(function (q) { return q.type === 'IMAGE' }); var m = /(\d+)/.exec(c.name); if (im) C.photoIdx[im.imageHash] = m ? (+m[1] - 1) % 16 : ci % 16 }) }
    })
  }
  if (!C.kit.avatar) throw new Error('The Avatar on ❖ Avatar (sizes 3xs…3xl) was not found.')
  if (C.portraitFrame) C.portraits = C.portraitFrame.children.filter(function (c) { return c.type === 'COMPONENT' && /^Portrait \d\d$/.test(c.name) }).sort(function (a, b) { return a.name < b.name ? -1 : 1 })
  // avatar variants by size · appearance · status
  C.av = { byKey: {}, px: {}, app: {}, ids: {} }
  C.kit.avatar.children.forEach(function (v) {
    var vp = v17VP(v), size = v17Canon(vp.size), app = v17App(vp.variant || vp.appearance), st = v17Status(vp.chipposition || vp.status)
    C.av.byKey[size + '|' + app + '|' + st] = v; C.av.app[v.id] = app; C.av.ids[v.id] = true
    if (!C.av.px[size]) C.av.px[size] = Math.round(v.width)
  })
  C.av.ids[C.kit.avatar.id] = true
  C.av.list = Object.keys(C.av.px).map(function (k) { return [k, C.av.px[k]] }).sort(function (a, b) { return a[1] - b[1] })
  C.grp = {}; if (C.kit.group) C.kit.group.children.forEach(function (v) { C.grp[v17Canon(v17VP(v).size)] = v })
  C.usr = {}; if (C.kit.user) C.kit.user.children.forEach(function (v) { var vp = v17VP(v); C.usr[v17Canon(vp.size) + '|' + String(vp.orientation || '').toLowerCase() + '|' + String(vp.chip || vp.showchip || vp.showstatus || 'false').toLowerCase()] = v })
  C.v13ids = {}
  ;['avatar', 'group', 'identity'].forEach(function (k) { var s = C.v13[k]; if (s) { C.v13ids[s.id] = k; s.children.forEach(function (v) { C.v13ids[v.id] = k }) } })
  C.v13setIds = {}; ['avatar', 'group', 'identity'].forEach(function (k) { if (C.v13[k]) C.v13setIds[C.v13[k].id] = true })
  try {
    var cols = (await figma.variables.getLocalVariableCollectionsAsync()).filter(function (c) { return /^Oblivion /.test(c.name) }), cid = {}
    cols.forEach(function (c) { cid[c.id] = true })
    C.pill = (await figma.variables.getLocalVariablesAsync()).find(function (v) { return cid[v.variableCollectionId] && v.name === 'radius/pill' }) || null
  } catch (e) {}
  ;(await figma.getLocalTextStylesAsync()).forEach(function (s) { if (/^Oblivion\//.test(s.name)) C.S[s.name] = s })
  V17_CTX = C
  return C
}
function v17Nearest(C, px) { var best = C.av.list[0]; C.av.list.forEach(function (s) { if (Math.abs(s[1] - px) < Math.abs(best[1] - px)) best = s }); return best[0] }
function v17Target(C, size, app, st) { return C.av.byKey[size + '|' + app + '|' + st] || C.av.byKey[size + '|' + app + '|none'] || null }

// ── prep: portraits, vector Photo variants, names, properties, docs labels ──
function v17ScaleAll(n) { (n.children || []).forEach(function (c) { try { c.constraints = { horizontal: 'SCALE', vertical: 'SCALE' } } catch (e) {} v17ScaleAll(c) }) }
async function v17BuildPortraits(C) {
  var page = v17PageOf(C.kit.avatar)
  var frame = C.portraitFrame
  if (!frame) {
    var bottom = page.children.reduce(function (a, n) { return Math.max(a, n.y + n.height) }, 0)
    frame = figma.createFrame(); frame.name = 'Avatar portraits'; page.appendChild(frame)
    frame.layoutMode = 'HORIZONTAL'; frame.layoutWrap = 'WRAP'; frame.primaryAxisSizingMode = 'FIXED'; frame.counterAxisSizingMode = 'AUTO'
    frame.resize(8 * 64 + 7 * 16 + 48, 200); frame.itemSpacing = 16; frame.counterAxisSpacing = 16
    frame.paddingLeft = frame.paddingRight = frame.paddingTop = frame.paddingBottom = 24
    frame.fills = []; frame.x = 0; frame.y = bottom + 200
    C.portraitFrame = frame
  }
  var have = {}; C.portraits.forEach(function (c) { have[c.name] = c })
  for (var i = 0; i < V17_SVGS.length; i++) {
    var name = 'Portrait ' + v17Pad(i + 1)
    if (have[name]) continue
    var svg = figma.createNodeFromSvg(V17_SVGS[i])
    var c = figma.createComponent(); c.name = name; c.fills = []; c.clipsContent = true
    c.resizeWithoutConstraints(svg.width, svg.height)
    svg.children.slice().forEach(function (k) { c.appendChild(k) })
    svg.remove()
    v17ScaleAll(c)
    c.rescale(64 / c.width)
    c.description = 'Oblivion portrait ' + v17Pad(i + 1) + ': original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.'
    frame.appendChild(c); have[name] = c
    if (i % 4 === 3) await tick()
  }
  C.portraits = Object.keys(have).sort().map(function (k) { return have[k] })
}
function v17ImageLayers(v) {
  var out = v17HasImage(v) ? [v] : []
  v.findAll(function (n) { return v17HasImage(n) && !v17InInstance(n, v) }).forEach(function (n) { out.push(n) })
  return out
}
function v17Pill(C, node) { if (!C.pill) return; ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach(function (f) { try { node.setBoundVariable(f, C.pill) } catch (e) {} }) }
function v17PlacePortrait(container, comp) {
  var inst = comp.createInstance(); inst.name = 'Portrait'
  container.insertChild(0, inst)
  if (container.layoutMode && container.layoutMode !== 'NONE') inst.layoutPositioning = 'ABSOLUTE'
  inst.x = 0; inst.y = 0; inst.resize(container.width, container.height)
  inst.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
  return inst
}
function v17ShapeFrame(C, L, parent, idx) {
  var f = figma.createFrame(); f.name = L.name && !/^(Rectangle|Ellipse)/.test(L.name) ? L.name : 'Photo'
  parent.insertChild(idx, f)
  var auto = parent.layoutMode && parent.layoutMode !== 'NONE'
  if (auto) { try { f.layoutPositioning = L.layoutPositioning || 'AUTO'; f.layoutAlign = L.layoutAlign; f.layoutGrow = L.layoutGrow } catch (e) {} }
  f.resize(L.width, L.height)
  if (!auto || f.layoutPositioning === 'ABSOLUTE') { f.x = L.x; f.y = L.y }
  try { f.constraints = L.constraints } catch (e) {}
  f.fills = v17NoImage(L.fills); f.clipsContent = true
  try { f.strokes = L.strokes; f.strokeWeight = L.strokeWeight; f.strokeAlign = L.strokeAlign } catch (e) {}
  try { f.effects = L.effects; f.opacity = L.opacity } catch (e) {}
  if (L.type === 'ELLIPSE') { f.cornerRadius = Math.max(L.width, L.height); v17Pill(C, f) }
  else { try { if (L.cornerRadius !== figma.mixed) f.cornerRadius = L.cornerRadius; else ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach(function (k) { f[k] = L[k] }) } catch (e) {}
    var bv = L.boundVariables || {}; if (L.type !== 'RECTANGLE' || bv.topLeftRadius || bv.cornerRadius) v17Pill(C, f) }
  if (L.type !== 'RECTANGLE' && L.type !== 'ELLIPSE') f.cornerRadius = Math.max(L.width, L.height)
  return f
}
function v17RestyleVariant(C, v, layers) {
  var made = []
  layers.forEach(function (L) {
    if (L === v || L.type === 'FRAME') {
      // a round, clipped "Photo" frame at the bottom of the layer: the status dot above it is never cut off
      L.fills = v17NoImage(L.fills)
      var f = figma.createFrame(); f.name = 'Photo'; L.insertChild(0, f)
      if (L.layoutMode && L.layoutMode !== 'NONE') f.layoutPositioning = 'ABSOLUTE'
      f.resize(L.width, L.height); f.x = 0; f.y = 0; f.fills = []; f.clipsContent = true
      f.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
      f.cornerRadius = Math.max(L.width, L.height); v17Pill(C, f)
      made.push(v17PlacePortrait(f, C.portraits[0]))
    } else {
      var parent = L.parent, idx = parent.children.indexOf(L)
      var fr = v17ShapeFrame(C, L, parent, idx)
      made.push(v17PlacePortrait(fr, C.portraits[0]))
      L.remove()
    }
  })
  return made
}
function v17NewName(kind, raw) {
  return raw.split(',').map(function (pair) {
    var kv = pair.split('='); if (kv.length < 2) return pair.trim()
    var k = v17Base(kv[0]), val = kv.slice(1).join('=').trim(), nk, nv = val
    if (/^size$/i.test(k)) { nk = 'Size'; nv = V14_VALUE[val] || val }
    else if (/^(variant|appearance)$/i.test(k)) { nk = 'Appearance'; nv = /^image$/i.test(val) ? 'Photo' : /^alt$/i.test(val) ? 'Initials' : val }
    else if (/^(chip ?position|status)$/i.test(k)) { nk = 'Status'; nv = val.replace(/-/g, ' ').toLowerCase(); nv = nv.charAt(0).toUpperCase() + nv.slice(1) }
    else if (/^(chip|show chip|show status)$/i.test(k)) { nk = 'Show status' }
    else if (/^orientation$/i.test(k)) { nk = 'Orientation' }
    else nk = v14PropName(kv[0].trim(), 'VARIANT')
    return nk + '=' + nv
  }).join(', ')
}
async function v17Labels(set, apply, R) {
  var page = v17PageOf(set), box = set.absoluteBoundingBox
  if (!page || !box) return
  var x0 = box.x - 800, y0 = box.y - 300, x1 = box.x + box.width + 100, y1 = box.y + box.height + 100, inSet = {}; inSet[set.id] = 1
  var texts = page.findAllWithCriteria({ types: ['TEXT'] }).filter(function (t) {
    if (typeof t.characters !== 'string' || V17_LABELS[t.characters.trim()] === undefined || v17Inside(t, inSet)) return false
    var b = t.absoluteBoundingBox; return b && b.x >= x0 && b.x <= x1 && b.y >= y0 && b.y <= y1
  })
  for (var i = 0; i < texts.length; i++) {
    var t = texts[i]
    if (t.hasMissingFont) continue
    R.docsLabels++
    if (!apply) continue
    try {
      var fonts = t.getRangeAllFontNames(0, t.characters.length), ok = true
      for (var f = 0; f < fonts.length; f++) if (!(await fLoad(fonts[f]))) ok = false
      if (ok) t.characters = V17_LABELS[t.characters.trim()]
    } catch (e) { if (R.failed.length < 40) R.failed.push('Label "' + t.characters + '": ' + ((e && e.message) || e)) }
  }
}
async function v17Prep(apply, progress) {
  var C = await v17Ctx(true)
  var R = { apply: !!apply, portraits: 16 - C.portraits.length, photoVariants: 0, rasterLayers: 0, noPhotoLayer: 0, sets: [], variantRenames: 0, propRenames: [], newProps: [], docsLabels: 0, failed: [] }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  progress('Portraits…', 5); await tick()
  if (apply && C.portraits.length < 16) await v17BuildPortraits(C)
  // 1. vector portraits in the Photo variants
  var set = C.kit.avatar, made = []
  progress('Avatar photo variants…', 20); await tick()
  set.children.forEach(function (v) {
    if (C.av.app[v.id] !== 'Photo') return
    if (v.findOne(function (n) { return n.type === 'INSTANCE' && n.name === 'Portrait' })) return
    var layers = v17ImageLayers(v)
    if (!layers.length) { R.noPhotoLayer++; return }
    R.photoVariants++; R.rasterLayers += layers.length
    if (apply) { try { made = made.concat(v17RestyleVariant(C, v, layers)) } catch (e) { fail('Photo ' + v.name + ': ' + ((e && e.message) || e)) } }
  })
  // 2. Portrait + Initials properties
  var kP = v17DefKey(set, /^Portrait$/, 'INSTANCE_SWAP')
  if (!kP) R.newProps.push('Avatar · Portrait (swap the face)')
  if (apply) {
    try {
      if (!kP) kP = set.addComponentProperty('Portrait', 'INSTANCE_SWAP', C.portraits[0].id, { preferredValues: C.portraits.map(function (c) { return { type: 'COMPONENT', key: c.key } }) })
      set.findAll(function (n) { return n.type === 'INSTANCE' && n.name === 'Portrait' }).forEach(function (n) { var r = n.componentPropertyReferences || {}; if (r.mainComponent !== kP) n.componentPropertyReferences = Object.assign({}, r, { mainComponent: kP }) })
    } catch (e) { fail('Portrait property: ' + ((e && e.message) || e)) }
  }
  var kI = v17DefKey(set, /^Initials$/, 'TEXT')
  if (!kI) {
    var alts = set.children.filter(function (v) { return C.av.app[v.id] === 'Initials' }).map(function (v) { return v.findOne(function (n) { return n.type === 'TEXT' && !v17InInstance(n, v) }) }).filter(Boolean)
    if (alts.length) {
      R.newProps.push('Avatar · Initials (the letters)')
      if (apply) { try { kI = set.addComponentProperty('Initials', 'TEXT', alts[0].characters); alts.forEach(function (t) { t.componentPropertyReferences = Object.assign({}, t.componentPropertyReferences || {}, { characters: kI }) }) } catch (e) { fail('Initials property: ' + ((e && e.message) || e)) } }
    }
  }
  // 3. names: sets, variant options, other properties, descriptions
  progress('Names…', 60); await tick()
  var list = [['avatar', C.kit.avatar, 'Avatar'], ['group', C.kit.group, 'Avatar group'], ['user', C.kit.user, 'Identity']]
  for (var i = 0; i < list.length; i++) {
    var kind = list[i][0], s = list[i][1], target = list[i][2]
    if (!s) continue
    if (s.name.trim() !== target) { R.sets.push(s.name.trim() + ' → ' + target); if (apply) s.name = target }
    s.children.forEach(function (v) { var nn = v17NewName(kind, v.name); if (nn !== v.name) { R.variantRenames++; if (apply) { try { v.name = nn } catch (e) { fail('Variant ' + v.name + ': ' + ((e && e.message) || e)) } } } })
    var pd = {}; try { pd = s.componentPropertyDefinitions } catch (e) {}
    Object.keys(pd).forEach(function (key) {
      var p = pd[key]; if (p.type === 'VARIANT') return
      var nn = v14PropName(key, p.type)
      if (nn !== key.replace(/#[^#]*$/, '')) { R.propRenames.push(target + ': ' + key.replace(/#[^#]*$/, '') + ' → ' + nn); if (apply) { try { s.editComponentProperty(key, { name: nn }) } catch (e) { fail('Property ' + key + ': ' + ((e && e.message) || e)) } } }
    })
    if (apply) s.description = V17_DESC[kind]
    await v17Labels(s, apply, R)
  }
  V17_CTX = null
  progress('Done', 100)
  return R
}

// ── page by page ──
async function v17State() { return (await figma.clientStorage.getAsync(V17_STORE + ':' + figma.root.id)) || { preview: {}, apply: {} } }
async function v17Init() {
  var s = await v9Timeout(v17State().catch(function () { return null }), 4000, null) || { preview: {}, apply: {} }
  var skip = /icon|^〰️ Old|Oblivion Brand|^—+$|COMPONENTS|^〰️ Presets/i
  var pages = figma.root.children.filter(function (p) { var n = p.name.trim(); return n !== V17_TEMP && !skip.test(n) }).map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s }
}
async function v17Reset(scope) {
  var st = await v17State()
  await figma.clientStorage.setAsync(V17_STORE + ':' + figma.root.id, { preview: {}, apply: scope === 'all' ? {} : st.apply })
  var keys = await figma.clientStorage.keysAsync(), prefix = V17_STORE + ':page:' + figma.root.id + ':' + (scope === 'all' ? '' : 'preview:')
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
  if (scope === 'all') { await figma.clientStorage.deleteAsync(V17_STORE + ':prep:' + figma.root.id + ':apply'); await figma.clientStorage.deleteAsync(V17_STORE + ':final:' + figma.root.id + ':apply') }
  V17_CTX = null
}
async function v17ReplaceText(C, n) {
  var fn = n.fontName === figma.mixed ? n.getRangeFontName(0, 1) : n.fontName
  var size = n.fontSize === figma.mixed ? n.getRangeFontSize(0, 1) : n.fontSize
  var role = v15Role(size, v15Weight(fn.style), fn.family), st = C.S[role]
  if (!st) throw new Error('style ' + role + ' missing')
  if (!(await fLoad(st.fontName))) throw new Error('font ' + st.fontName.family + ' ' + st.fontName.style + ' not available')
  var parent = n.parent, idx = parent.children.indexOf(n), auto = parent.layoutMode && parent.layoutMode !== 'NONE'
  var t = figma.createText(); parent.insertChild(idx, t)
  t.fontName = st.fontName; t.characters = n.characters
  await t.setTextStyleIdAsync(st.id)
  t.name = n.name
  try { t.fills = n.fills === figma.mixed ? n.getRangeFills(0, 1) : n.fills } catch (e) {}
  try { t.textAlignHorizontal = n.textAlignHorizontal; t.textAlignVertical = n.textAlignVertical } catch (e) {}
  try { t.opacity = n.opacity; t.visible = n.visible } catch (e) {}
  t.textAutoResize = n.textAutoResize
  if (n.textAutoResize === 'NONE') t.resize(n.width, n.height); else if (n.textAutoResize === 'HEIGHT') t.resize(n.width, t.height)
  if (auto) { try { t.layoutPositioning = n.layoutPositioning; t.layoutAlign = n.layoutAlign; t.layoutGrow = n.layoutGrow } catch (e) {} try { t.layoutSizingHorizontal = n.layoutSizingHorizontal; t.layoutSizingVertical = n.layoutSizingVertical } catch (e) {} }
  if (!auto || t.layoutPositioning === 'ABSOLUTE') { try { t.rotation = n.rotation } catch (e) {} t.x = n.x; t.y = n.y }
  try { t.constraints = n.constraints } catch (e) {}
  try { if (n.componentPropertyReferences) t.componentPropertyReferences = n.componentPropertyReferences } catch (e) {}
  try { t.locked = n.locked } catch (e) {}
  n.remove()
  return 'no style ' + fn.family + ' ' + Math.round(size) + ' → ' + role
}
function v17Seed(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997; return h }

async function v17Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 3); await tick()
  await page.loadAsync()
  var C = await v17Ctx(false)
  var R = { page: page.name.trim(), apply: !!apply, swaps: {}, faces: 0, raster: 0, defaults: 0, overrides: 0, fonts: {}, fontsInInstances: 0, notes: {}, failed: [], partial: false }
  function add(m, k) { m[k] = (m[k] || 0) + 1 }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var deadline = Date.now() + 240000
  var kP = v17DefKey(C.kit.avatar, /^Portrait$/, 'INSTANCE_SWAP'), kI = v17DefKey(C.kit.avatar, /^Initials$/, 'TEXT')
  function face(i) { return C.portraits.length ? C.portraits[((i % 16) + 16) % 16 % C.portraits.length] : null }
  // walk without opening instances
  var stack = page.children.slice(), insts = [], texts = []
  while (stack.length) {
    var n = stack.pop()
    if (n.type === 'INSTANCE') { insts.push(n); continue }
    if (n.type === 'TEXT') { if (n.hasMissingFont) { var f0 = n.fontName === figma.mixed ? n.getRangeFontName(0, 1) : n.fontName, s0 = n.fontSize === figma.mixed ? n.getRangeFontSize(0, 1) : n.fontSize; if (s0 >= 10 && !/^SF Pro/i.test(f0.family)) texts.push(n) } continue }
    if ('children' in n) for (var c = n.children.length - 1; c >= 0; c--) stack.push(n.children[c])
  }
  insts.reverse()
  var mainOf = {}, todo = []
  for (var b = 0; b < insts.length; b += 40) {
    if (Date.now() > deadline) { R.partial = true; break }
    var batch = insts.slice(b, b + 40)
    var mains = await Promise.all(batch.map(function (x) { return v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) }))
    for (var j = 0; j < batch.length; j++) {
      var inst = batch[j], m = mains[j]; if (!m) continue
      mainOf[inst.id] = m
      var kind = C.v13ids[m.id], props = {}
      try { props = inst.componentProperties } catch (e) {}
      if (kind) {
        if (v17Inside(inst, C.v13setIds)) continue
        var pl = null
        if (kind === 'avatar') {
          var app = v17App((v17Prop(props, /^Appearance$/i) || {}).value), ss = v17Prop(props, /^Show status$/i, 'BOOLEAN')
          var px = Math.round(Math.max(inst.width, inst.height)), size = v17Nearest(C, px)
          var target = v17Target(C, size, app, ss && ss.value ? 'bottomright' : 'none')
          var ct = inst.findOne(function (x) { return x.name === 'Content' }), hash = null
          if (ct && Array.isArray(ct.fills)) { var im = ct.fills.find(function (q) { return q.type === 'IMAGE' }); if (im) hash = im.imageHash }
          var fi = hash !== null && C.photoIdx[hash] ? C.photoIdx[hash] : v17Seed(inst.id)
          if (/Rounded square/.test(m.name)) add(R.notes, 'rounded-square avatar became a circle')
          pl = { kind: 'Avatar', target: target, label: 'Avatar ' + app + ' ' + px + 'px → ' + (target ? target.name : '?') + (target && Math.abs(target.width - px) > 0.5 ? ' (kept at ' + px + 'px)' : ''), initials: app === 'Initials' ? (v17Prop(props, /^Initials$/i, 'TEXT') || {}).value : null, face: app === 'Photo' ? fi : null, fit: true }
        } else if (kind === 'group') {
          var gs = String((v17Prop(props, /^Size$/i) || {}).value || 'Medium')
          var gk = /small/i.test(gs) ? 'xs' : /large/i.test(gs) ? 'xl' : 'md'
          pl = { kind: 'Avatar group', target: C.grp[gk], label: 'Avatar group ' + gs + ' → ' + gk }
        } else {
          var is = String((v17Prop(props, /^Size$/i) || {}).value || 'Medium'), ik = /small/i.test(is) ? 'sm' : /large/i.test(is) ? 'lg' : 'md'
          var tg = C.usr[ik + '|horizontal|false'] || C.usr[ik + '|horizontal|'] || null
          pl = { kind: 'Identity', target: tg, label: 'Identity ' + is + ' → ' + ik, name: (v17Prop(props, /^Name$/i, 'TEXT') || {}).value, desc: (v17Prop(props, /^Description$/i, 'TEXT') || {}).value, show: (v17Prop(props, /description/i, 'BOOLEAN') || {}).value }
        }
        if (!pl.target) { fail('No match for ' + inst.name + ' (' + pl.label + ')'); continue }
        add(R.swaps, pl.label)
        if (apply) todo.push({ pl: pl, inst: inst })
      } else if (C.av.ids[m.id] && C.av.app[m.id] === 'Photo') {
        // leftover raster photo overrides, and a varied face
        var ras = inst.findAll(function (x) { return v17HasImage(x) })
        if (ras.length) { R.raster += ras.length; if (apply) ras.forEach(function (x) { try { x.fills = v17NoImage(x.fills) } catch (e) {} }) }
        var cur = kP ? v17Prop(props, /^Portrait$/, 'INSTANCE_SWAP') : null
        var want = face(v17Seed(inst.id))
        if ((!cur || (C.portraits[0] && cur.value === C.portraits[0].id)) && want && want !== C.portraits[0]) {
          R.faces++
          if (apply && kP && cur) { try { var o = {}; o[cur.key] = want.id; inst.setProperties(o) } catch (e) { fail('Face ' + inst.name + ': ' + ((e && e.message) || e)) } }
        }
      }
    }
    if (b % 400 === 0) { progress('Checked ' + b + ' / ' + insts.length, 5 + Math.round(45 * b / Math.max(1, insts.length))); await tick() }
  }
  // swaps
  for (var t = 0; t < todo.length; t++) {
    if (Date.now() > deadline) { R.partial = true; break }
    var it = todo[t].inst, p = todo[t].pl
    try {
      var now = await it.getMainComponentAsync(); if (!now || !C.v13ids[now.id]) continue
      var w0 = it.width, h0 = it.height
      it.swapComponent(p.target)
      if (p.kind === 'Avatar' && (Math.abs(it.width - w0) > 0.5 || Math.abs(it.height - h0) > 0.5)) it.resize(w0, h0) // the size the layout had before (exact kit size almost always)
      var set = {}, pr = {}; try { pr = it.componentProperties } catch (e) {}
      if (p.kind === 'Avatar') {
        var ki = v17Prop(pr, /^Initials$/i, 'TEXT'); if (ki && typeof p.initials === 'string' && p.initials) set[ki.key] = p.initials
        var kp = v17Prop(pr, /^Portrait$/, 'INSTANCE_SWAP'); if (kp && p.face !== null && face(p.face)) set[kp.key] = face(p.face).id
        it.findAll(function (x) { return v17HasImage(x) }).forEach(function (x) { x.fills = v17NoImage(x.fills) })
      } else if (p.kind === 'Identity') {
        var kn = v17Prop(pr, /^Name$/i, 'TEXT'), kd = v17Prop(pr, /^Description$/i, 'TEXT'), kb = v17Prop(pr, /description/i, 'BOOLEAN')
        if (kn && typeof p.name === 'string') set[kn.key] = p.name
        if (kd && typeof p.desc === 'string') set[kd.key] = p.desc
        if (kb && typeof p.show === 'boolean') set[kb.key] = p.show
      }
      if (Object.keys(set).length) it.setProperties(set)
    } catch (e) { fail('Swap ' + it.name + ': ' + ((e && e.message) || e)) }
    if (t % 100 === 0) { progress('Swapping ' + t + ' / ' + todo.length, 50 + Math.round(25 * t / Math.max(1, todo.length))); await tick() }
  }
  // swap-property defaults and overrides that point at the temporary Avatar
  function appOf(comp) { return v17App(v17VP(comp).appearance) }
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') && !C.v13setIds[d.id] && !v17Inside(d, C.v13setIds) })
  for (var di = 0; di < defs.length && Date.now() < deadline; di++) {
    var d = defs[di], pd = {}
    try { pd = d.componentPropertyDefinitions } catch (e) { continue }
    for (var key in pd) {
      if (pd[key].type !== 'INSTANCE_SWAP') continue
      var badDefault = C.v13ids[pd[key].defaultValue] === 'avatar'
      var badPref = (pd[key].preferredValues || []).some(function (pv) { return C.v13.avatar && pv.key === C.v13.avatar.key })
      if (!badDefault && !badPref) continue
      R.defaults++
      if (!apply) continue
      try {
        var bound = d.findAll(function (x) { return x.componentPropertyReferences && x.componentPropertyReferences.mainComponent === key })
        var recs = []
        for (var q = 0; q < bound.length; q++) { var bm = await bound[q].getMainComponentAsync(); var bapp = bm ? (C.av.app[bm.id] || appOf(bm)) : 'Photo'; recs.push({ n: bound[q], t: v17Target(C, v17Nearest(C, Math.round(Math.max(bound[q].width, bound[q].height))), bapp, 'none') }) }
        var defComp = badDefault ? await figma.getNodeByIdAsync(pd[key].defaultValue) : null
        var dt = recs.length ? recs[0].t : v17Target(C, 'md', defComp ? appOf(defComp) : 'Photo', 'none')
        var change = { preferredValues: [{ type: 'COMPONENT_SET', key: C.kit.avatar.key }] }
        if (badDefault && dt) change.defaultValue = dt.id
        d.editComponentProperty(key, change)
        for (var r2 = 0; r2 < recs.length; r2++) { var nm2 = await recs[r2].n.getMainComponentAsync(); if (recs[r2].t && (!nm2 || nm2.id !== recs[r2].t.id)) { recs[r2].n.swapComponent(recs[r2].t); recs[r2].n.resize(recs[r2].t.width, recs[r2].t.height) } }
      } catch (e) { fail('Default on ' + d.name + ': ' + ((e && e.message) || e)) }
    }
  }
  for (var k = 0; k < insts.length && Date.now() < deadline; k++) {
    var ix = insts[k], ps; if (ix.removed) continue
    try { ps = ix.componentProperties } catch (e) { continue }
    for (var pk in ps) {
      if (ps[pk].type !== 'INSTANCE_SWAP' || C.v13ids[ps[pk].value] !== 'avatar') continue
      R.overrides++
      if (!apply) continue
      try {
        var mm = mainOf[ix.id] || await ix.getMainComponentAsync()
        var mn = mm && mm.findOne(function (x) { return x.componentPropertyReferences && x.componentPropertyReferences.mainComponent === pk })
        var cur2 = await figma.getNodeByIdAsync(ps[pk].value)
        var tt = v17Target(C, v17Nearest(C, Math.round(mn ? Math.max(mn.width, mn.height) : 32)), cur2 ? appOf(cur2) : 'Photo', 'none')
        var o2 = {}; o2[pk] = tt.id; ix.setProperties(o2)
      } catch (e) { fail('Override on ' + ix.name + ': ' + ((e && e.message) || e)) }
    }
  }
  // text on fonts that are not installed (SF Mono, Times): rebuilt on the Oblivion style
  for (var x = 0; x < texts.length; x++) {
    if (Date.now() > deadline) { R.partial = true; break }
    var tn = texts[x]
    var fn0 = tn.fontName === figma.mixed ? tn.getRangeFontName(0, 1) : tn.fontName, sz0 = tn.fontSize === figma.mixed ? tn.getRangeFontSize(0, 1) : tn.fontSize
    var label = 'no style ' + fn0.family + ' ' + Math.round(sz0) + ' → ' + v15Role(sz0, v15Weight(fn0.style), fn0.family)
    add(R.fonts, label)
    if (apply) { try { await v17ReplaceText(C, tn) } catch (e) { fail('Text "' + tn.name + '": ' + ((e && e.message) || e)) } }
  }
  await figma.clientStorage.setAsync(V17_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + pageId, R)
  var st = await v17State(); st[apply ? 'apply' : 'preview'][pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V17_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  var sw = 0; for (var s1 in R.swaps) sw += R.swaps[s1]
  var fo = 0; for (var s2 in R.fonts) fo += R.fonts[s2]
  return { page: R.page, swaps: sw, faces: R.faces, raster: R.raster, defaults: R.defaults, overrides: R.overrides, fonts: fo, failed: R.failed.length, partial: R.partial }
}

// ── once, at the end ──
async function v17Final(apply, progress) {
  var C = await v17Ctx(true)
  var R = { apply: !!apply, temporarySets: {}, deleted: [], kept: [], photoFrames: 0, tempPage: null, archivePage: null, pageRenames: [], styles: { users: {}, deleted: [], kept: [] }, failed: [], partial: false }
  function fail(t) { if (R.failed.length < 40) R.failed.push(t) }
  var deadline = Date.now() + 240000
  // 1. if an earlier run parked the kit components on the archive page, put them back where the temporary ones sit
  var pairs = [['avatar', 'avatar'], ['group', 'group'], ['user', 'identity']]
  for (var i = 0; i < pairs.length; i++) {
    var kit = C.kit[pairs[i][0]], tmp = C.v13[pairs[i][1]]
    if (!kit || !C.archive || v17PageOf(kit) !== C.archive) continue
    if (!tmp || v17PageOf(tmp) === C.temp) { fail(kit.name + ' is on the archive page; move it back by hand'); continue }
    R.pageRenames.push('move ' + kit.name + ' back to ' + v17PageOf(tmp).name.trim())
    if (apply) { var par = tmp.parent, ix = par.children.indexOf(tmp), x = tmp.x, y = tmp.y; par.insertChild(ix, kit); kit.x = x; kit.y = y }
  }
  // 2. temporary sets: deleted only when nothing outside them uses them
  progress('Checking the temporary components…', 10); await tick()
  var order = ['identity', 'group', 'avatar']
  for (var o = 0; o < order.length; o++) {
    var s = C.v13[order[o]]; if (!s || s.removed) continue
    var live = 0, where = {}
    for (var v = 0; v < s.children.length; v++) {
      var list = await v9Timeout(s.children[v].getInstancesAsync().catch(function () { return null }), 30000, null)
      if (list === null) { live += 9999; where['(could not count)'] = 1; break }
      list.forEach(function (ins) { if (ins.removed || v17Inside(ins, C.v13setIds)) return; live++; var pg = v17PageOf(ins); var k = pg ? pg.name.trim() : '?'; where[k] = (where[k] || 0) + 1 })
    }
    R.temporarySets[s.name + ' (temporary)'] = { stillUsed: live, where: where }
    if (live === 0) { R.deleted.push(s.name + ' (temporary, ' + s.children.length + ' variants)'); if (apply) { try { s.remove(); delete C.v13setIds[s.id] } catch (e) { fail('Delete ' + s.name + ': ' + ((e && e.message) || e)) } } }
    else R.kept.push(s.name + ' (temporary): still used ' + live + '×')
  }
  // 3. raster photos frame(s) and the temporary page
  C.photoFrames.forEach(function (f) { if (f.removed) return; R.photoFrames++; if (apply) { try { f.remove() } catch (e) { fail('Photos frame: ' + ((e && e.message) || e)) } } })
  if (C.temp && !C.temp.removed) {
    await C.temp.loadAsync()
    var other = C.temp.children.filter(function (n) { return !n.removed && !(n.type === 'COMPONENT_SET' && C.v13setIds[n.id]) && !(n.type === 'FRAME' && n.name === 'Avatar photos') })
    var left = apply ? C.temp.children.filter(function (n) { return !n.removed && !(n.type === 'FRAME' && n.name === 'Avatar photos') }) : other
    if (!apply && !other.length) R.tempPage = 'will be removed (only the temporary components and the photo images are on it)'
    else if (!left.length) {
      R.tempPage = 'removed'
      if (apply) { try { if (figma.currentPage === C.temp) await figma.setCurrentPageAsync(figma.root.children.find(function (p) { return p !== C.temp })); C.temp.remove() } catch (e) { R.tempPage = 'kept'; fail('Temporary page: ' + ((e && e.message) || e)) } }
    } else R.tempPage = 'kept: ' + left.map(function (n) { return n.name }).slice(0, 10).join(', ')
  } else R.tempPage = 'already gone'
  if (C.archive && !C.archive.removed) {
    await C.archive.loadAsync()
    if (!C.archive.children.length) { R.archivePage = 'removed (empty)'; if (apply) { try { if (figma.currentPage === C.archive) await figma.setCurrentPageAsync(figma.root.children.find(function (p) { return p !== C.archive })); C.archive.remove() } catch (e) { fail('Archive page: ' + ((e && e.message) || e)) } } }
    else R.archivePage = 'kept (' + C.archive.children.length + ' items)'
  }
  // 4. page names
  figma.root.children.forEach(function (p) {
    var nm = p.name.trim(), to = /^❖\s*User$/.test(nm) ? '❖ Identity' : /^❖\s*AvatarGroup$/.test(nm) ? '❖ Avatar group' : null
    if (to) { R.pageRenames.push(nm + ' → ' + to); if (apply) p.name = to }
  })
  // 5. old text styles: move every user (main components first, then instance overrides), delete when unused
  progress('Old text styles…', 40); await tick()
  var styles = await figma.getLocalTextStylesAsync()
  var olds = styles.filter(function (s) { return V17_TEXT_OLD.test(s.name) })
  var fontsOk = {}
  async function font(f) { var k = f.family + '|' + f.style; if (fontsOk[k] === undefined) fontsOk[k] = await fLoad(f); return fontsOk[k] }
  async function restyle(node, os, target) {
    var names = node.getRangeAllFontNames(0, node.characters.length)
    for (var fi = 0; fi < names.length; fi++) if (!(await font(names[fi]))) return false
    if (!(await font(target.fontName))) return false
    var segs = node.getStyledTextSegments(['textStyleId', 'textDecoration'])
    for (var g = 0; g < segs.length; g++) if (segs[g].textStyleId === os.id) {
      if (segs[g].start === 0 && segs[g].end === node.characters.length) await node.setTextStyleIdAsync(target.id)
      else await node.setRangeTextStyleIdAsync(segs[g].start, segs[g].end, target.id)
      if (segs[g].textDecoration === 'STRIKETHROUGH' || /^line-through/.test(os.name)) node.setRangeTextDecoration(segs[g].start, segs[g].end, 'STRIKETHROUGH')
    }
    return true
  }
  for (var si = 0; si < olds.length; si++) {
    if (Date.now() > deadline) { R.partial = true; R.styles.kept.push(olds[si].name + ' (not reached yet)'); continue }
    var os = olds[si], role = v15Role(os.fontSize, v15Weight(os.fontName.style), os.fontName.family), target = C.S[role]
    var users = []
    try { users = await os.getStyleConsumersAsync() } catch (e) { fail('Users of ' + os.name + ': ' + ((e && e.message) || e)); R.styles.kept.push(os.name); continue }
    var texts = users.map(function (u) { return u.node }).filter(function (n) { return n && n.type === 'TEXT' })
    R.styles.users[os.name + ' → ' + role] = texts.length
    if (!apply) continue
    if (!target) { R.styles.kept.push(os.name + ' (no ' + role + ')'); continue }
    for (var pass = 1; pass <= 2; pass++) {
      if (pass === 2) { try { texts = (await os.getStyleConsumersAsync()).map(function (u) { return u.node }).filter(function (n) { return n && n.type === 'TEXT' }) } catch (e) { texts = [] } }
      for (var u = 0; u < texts.length; u++) {
        var node = texts[u]
        if (pass === 1 && v17InInstance(node)) continue
        if (Date.now() > deadline) { R.partial = true; break }
        try { if (!(await restyle(node, os, target))) fail('Text "' + node.name + '": font not available') } catch (e) { fail('Text "' + node.name + '": ' + ((e && e.message) || e)) }
        if (u % 200 === 199) { progress('Text styles ' + (si + 1) + ' / ' + olds.length + ' · ' + os.name + ' ' + (u + 1) + ' / ' + texts.length, 40 + Math.round(55 * si / Math.max(1, olds.length))); await tick() }
      }
    }
    if (R.partial) { R.styles.kept.push(os.name + ' (continuing next round)'); continue }
    var still = []; try { still = await os.getStyleConsumersAsync() } catch (e) { still = [1] }
    if (still.length === 0) { try { var sn = os.name; os.remove(); R.styles.deleted.push(sn) } catch (e) { R.styles.kept.push(os.name) } }
    else R.styles.kept.push(os.name + ' (' + still.length + ' still use it)')
    if (si % 5 === 0) { progress('Text styles ' + (si + 1) + ' / ' + olds.length, 40 + Math.round(55 * si / Math.max(1, olds.length))); await tick() }
  }
  R.styles.total = olds.length
  V17_CTX = null
  await figma.clientStorage.setAsync(V17_STORE + ':final:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'), R)
  progress('Done', 100)
  var users2 = 0; for (var uk in R.styles.users) users2 += R.styles.users[uk]
  return { deleted: R.deleted.length, kept: R.kept.length, tempPage: R.tempPage, photoFrames: R.photoFrames, styleUsers: users2, oldStyles: olds.length, stylesDeleted: R.styles.deleted.length, stylesKept: R.styles.kept.length, failed: R.failed.length, partial: R.partial }
}
async function v17SavePrep(apply, R) { await figma.clientStorage.setAsync(V17_STORE + ':prep:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'), R) }
async function v17Report(apply) {
  var pages = [], tot = { swaps: 0, faces: 0, raster: 0, defaults: 0, overrides: 0, fonts: 0, failed: 0 }, swaps = {}, fonts = {}, notes = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V17_STORE + ':page:' + figma.root.id + ':' + (apply ? 'apply' : 'preview') + ':' + figma.root.children[i].id)
    if (!r) continue
    pages.push(r)
    for (var k in r.swaps) { swaps[k] = (swaps[k] || 0) + r.swaps[k]; tot.swaps += r.swaps[k] }
    for (var f in r.fonts) { fonts[f] = (fonts[f] || 0) + r.fonts[f]; tot.fonts += r.fonts[f] }
    for (var n in r.notes) notes[n] = (notes[n] || 0) + r.notes[n]
    tot.faces += r.faces; tot.raster += r.raster; tot.defaults += r.defaults; tot.overrides += r.overrides; tot.failed += r.failed.length
  }
  var prep = await figma.clientStorage.getAsync(V17_STORE + ':prep:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'))
  var fin = await figma.clientStorage.getAsync(V17_STORE + ':final:' + figma.root.id + ':' + (apply ? 'apply' : 'preview'))
  return { tool: 'Oblivion final run: avatars + text v17', mode: apply ? 'apply' : 'preview', file: figma.root.name, date: new Date().toISOString(), totals: tot, prep: prep, swaps: swaps, fonts: fonts, notes: notes, final: fin, pages: pages }
}
// ==V17F-END==
// ==V18Q-BEGIN==
// ═════════════════════════════════════════════════════════════
// COMPONENT AUDIT (read-only: nothing in the file changes)
//  For every component on every page: properties and variants, interaction states, token links
//  (colour, radius, spacing, type), structure (auto layout, default layer names), descriptions,
//  naming leftovers, and how each nested icon gets its colour — the cause of icons turning the wrong
//  colour when their Style or icon is changed. Plus: the icon library, the last temporary avatars and
//  the old text styles still in use, with where they are.
// ═════════════════════════════════════════════════════════════
var V18_STORE = 'ob-audit18-v1'
var V18_SHAPES = { VECTOR: 1, BOOLEAN_OPERATION: 1, ELLIPSE: 1, RECTANGLE: 1, LINE: 1, POLYGON: 1, STAR: 1 }
var V18_INTERACTIVE = /^(Button|Link|Text field|Text area|Number field|Tag field|Select|Combobox|Code field|Checkbox|Radio|Switch|Slider|Tabs|Pagination|Breadcrumb|Dropdown menu|Navigation menu|Accordion|Collapsible|Color picker|Calendar|File upload|Chat composer|Search button|Docs search button|Theme switcher|Language select|Keyboard key|Stepper|Tree|Button group|Command palette|Previous and next links|Table of contents|Docs navigation)\b/i
var V18_FIELD = /^(Text field|Text area|Number field|Tag field|Select|Combobox|Code field|Checkbox|Radio|Switch|Slider|Color picker|File upload|Chat composer|Language select|Form field)\b/i
var V18_STATES = [['Default', /^(default|rest|normal|idle)$/i], ['Hover', /hover/i], ['Focused', /focus/i], ['Pressed', /press|active/i], ['Disabled', /disab/i]]
var V18_DEFAULT_NAME = /^(Frame|Group|Rectangle|Ellipse|Vector|Line|Polygon|Star|Union|Subtract|Intersect|Exclude|Text|Component|Instance)( \d+)?$/
var V18_LEGACY_NAME = /[^\x00-\x7FÀ-ɏ·–—]|^(IconLeadingName|IconTrailingName|LabelSlot|IconName|.*Slot)$|^Property \d/

async function v18Ctx() {
  if (V18_CTX) return V18_CTX
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), ob = {}
  cols.forEach(function (c) { if (/^Oblivion /.test(c.name)) ob[c.id] = c.name })
  var vars = await figma.variables.getLocalVariablesAsync(), V = {}
  vars.forEach(function (v) { V[v.id] = { name: v.name, ob: !!ob[v.variableCollectionId], col: v.variableCollectionId } })
  var styles = await figma.getLocalTextStylesAsync(), TS = {}
  styles.forEach(function (s) { TS[s.id] = { name: s.name, ob: /^Oblivion\//.test(s.name) } })
  var iconPage = figma.root.children.find(function (p) { return /^\s*❖\s*icons\s*$/i.test(p.name) || /^\s*icon\s*2\s*$/i.test(p.name) })
  var iconSets = {}
  if (iconPage) { await iconPage.loadAsync(); iconPage.findAllWithCriteria({ types: ['COMPONENT_SET'] }).forEach(function (s) { iconSets[s.id] = s }) }
  V18_CTX = { obCols: ob, masters: {}, V: V, TS: TS, iconPage: iconPage, iconSets: iconSets, varName: function (id) { return V[id] ? V[id].name : '(missing variable)' }, isOb: function (id) { return !!(V[id] && V[id].ob) } }
  return V18_CTX
}
var V18_CTX = null
function v18PaintVars(n, field) {
  var out = { bound: [], raw: 0 }, list = n[field]
  if (!Array.isArray(list)) return out
  list.forEach(function (p) {
    if (p.visible === false || (p.opacity !== undefined && p.opacity === 0)) return
    var b = p.boundVariables && p.boundVariables.color
    if (b) out.bound.push(b.id); else if (p.type === 'SOLID') out.raw++
  })
  return out
}
function v18IconColour(node) {
  // every visible shape's colour inside an icon instance or icon master: stroke or fill, token or raw
  var prev = figma.skipInvisibleInstanceChildren; figma.skipInvisibleInstanceChildren = false
  var shapes = []
  try { shapes = node.findAll(function (n) { return V18_SHAPES[n.type] && n.visible !== false && n.opacity !== 0 }) } finally { figma.skipInvisibleInstanceChildren = prev }
  var r = { shapes: shapes.length, strokeVars: {}, fillVars: {}, raw: 0, onStroke: 0, onFill: 0 }
  shapes.forEach(function (s) {
    var st = v18PaintVars(s, 'strokes'), fi = v18PaintVars(s, 'fills')
    if (st.bound.length || st.raw) r.onStroke++
    if (fi.bound.length || fi.raw) r.onFill++
    st.bound.forEach(function (id) { r.strokeVars[id] = 1 }); fi.bound.forEach(function (id) { r.fillVars[id] = 1 })
    r.raw += st.raw + fi.raw
  })
  return r
}
function v18Keys(o) { return Object.keys(o).sort().join(',') }
function v18Inside(n, stop) { var p = n.parent; while (p && p !== stop && p.type !== 'PAGE') { if (p.type === 'INSTANCE') return true; p = p.parent } return false }

async function v18Component(C, d, R, deadline) {
  var set = d.type === 'COMPONENT_SET', variants = set ? d.children.filter(function (c) { return c.type === 'COMPONENT' }) : [d]
  var pd = {}; try { pd = d.componentPropertyDefinitions || {} } catch (e) {}
  var props = Object.keys(pd).map(function (k) { var p = pd[k]; return { name: k.replace(/#[^#]*$/, ''), type: p.type, options: p.variantOptions || null } })
  var name = d.name.trim()
  var A = { name: name, page: R.page, kind: set ? 'set' : 'component', variants: variants.length, props: props.map(function (p) { return p.name + ' (' + p.type.toLowerCase().replace('instance_swap', 'swap') + (p.options ? ': ' + p.options.join(' / ') : '') + ')' }),
    description: !!(d.description && d.description.trim()), issues: [], tokens: { colourOb: 0, colourOld: 0, colourRaw: 0, radiusOb: 0, radiusRaw: 0, spaceOb: 0, spaceRaw: 0, effectsRaw: 0, textOb: 0, textOld: 0, textNone: 0 },
    structure: { noAutoLayout: 0, defaultNames: 0, groups: 0, hiddenLayers: 0 }, icons: { total: 0, followMaster: 0, override: 0, overrideStrokeOnly: 0, raw: 0, swapBound: 0, tokens: {} }, states: null, missingCombos: 0, legacyNames: [] }
  // naming
  props.forEach(function (p) { if (V18_LEGACY_NAME.test(p.name)) A.legacyNames.push('property "' + p.name + '"'); (p.options || []).forEach(function (o) { if (/^(xs|sm|md|lg|xl|2xl|3xl|2xs|3xs|Focus|Solid|Outline|Primary|Error)$/.test(o)) A.legacyNames.push('option "' + o + '" on ' + p.name) }) })
  if (/\(old\)|^_duplicate|[A-Z][a-z]+[A-Z][a-z]+$/.test(name)) A.legacyNames.push('component name "' + name + '"')
  // states and the variant matrix
  var vprops = props.filter(function (p) { return p.type === 'VARIANT' })
  var stateProp = vprops.find(function (p) { return /^(state|status|interaction)$/i.test(p.name.replace(/^[^A-Za-z]+/, '')) })
  if (V18_INTERACTIVE.test(name)) {
    var opts = stateProp ? stateProp.options : []
    A.states = { property: stateProp ? stateProp.name : null, has: [], missing: [] }
    V18_STATES.forEach(function (s) { (opts.some(function (o) { return s[1].test(o) }) ? A.states.has : A.states.missing).push(s[0]) })
    if (V18_FIELD.test(name)) { if (opts.some(function (o) { return /error|danger|invalid/i.test(o) }) || vprops.some(function (p) { return /intent|color|status/i.test(p.name) && (p.options || []).some(function (o) { return /danger|error/i.test(o) }) })) A.states.has.push('Error'); else A.states.missing.push('Error') }
    if (!stateProp && !/Link|Breadcrumb|Docs navigation|Table of contents|Keyboard key/i.test(name)) A.issues.push('no State property')
  }
  if (set && vprops.length) { var full = vprops.reduce(function (a, p) { return a * Math.max(1, (p.options || []).length) }, 1); A.missingCombos = Math.max(0, full - variants.length) }
  // walk the variants (nested instances are not opened, except to read icon colour)
  var iconNodes = []
  for (var vi = 0; vi < variants.length; vi++) {
    if (Date.now() > deadline) return null
    var stack = [variants[vi]]
    while (stack.length) {
      var n = stack.pop()
      if (n.visible === false && n !== variants[vi]) A.structure.hiddenLayers++
      if (n !== variants[vi] && V18_DEFAULT_NAME.test(n.name)) A.structure.defaultNames++
      if (n.type === 'GROUP') A.structure.groups++
      if ((n.type === 'FRAME' || n.type === 'COMPONENT') && n.layoutMode === 'NONE' && n.children && n.children.length > 1) A.structure.noAutoLayout++
      if ('fills' in n && n.type !== 'INSTANCE') ['fills', 'strokes'].forEach(function (f) { var pv = v18PaintVars(n, f); pv.bound.forEach(function (id) { if (C.isOb(id)) A.tokens.colourOb++; else A.tokens.colourOld++ }); A.tokens.colourRaw += pv.raw })
      var bv = n.boundVariables || {}
      if ('cornerRadius' in n && n.type !== 'TEXT' && n.type !== 'INSTANCE') { var rad = n.cornerRadius === figma.mixed ? 1 : n.cornerRadius; if (rad > 0) { if (bv.topLeftRadius || bv.cornerRadius) A.tokens.radiusOb++; else A.tokens.radiusRaw++ } }
      if (n.layoutMode && n.layoutMode !== 'NONE') ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'].forEach(function (f) { if (n[f] > 0 && !(f === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN')) { if (bv[f]) A.tokens.spaceOb++; else A.tokens.spaceRaw++ } })
      if (Array.isArray(n.effects) && n.effects.some(function (e) { return e.visible !== false && !(e.boundVariables && Object.keys(e.boundVariables).length) }) && !n.effectStyleId) A.tokens.effectsRaw++
      if (n.type === 'TEXT') {
        var sid = n.textStyleId
        if (sid === figma.mixed) { var segs = []; try { segs = n.getStyledTextSegments(['textStyleId']) } catch (e) {} segs.forEach(function (s) { if (!s.textStyleId) A.tokens.textNone++; else if (C.TS[s.textStyleId] && C.TS[s.textStyleId].ob) A.tokens.textOb++; else A.tokens.textOld++ }) }
        else if (!sid) A.tokens.textNone++; else if (C.TS[sid] && C.TS[sid].ob) A.tokens.textOb++; else A.tokens.textOld++
      }
      if (n.type === 'INSTANCE') { iconNodes.push(n); continue }
      if ('children' in n) for (var c = 0; c < n.children.length; c++) stack.push(n.children[c])
    }
    if (vi % 40 === 39) await tick()
  }
  // nested icons: where does their colour come from?
  for (var b = 0; b < iconNodes.length; b += 50) {
    if (Date.now() > deadline) return null
    var batch = iconNodes.slice(b, b + 50)
    var mains = await Promise.all(batch.map(function (x) { return v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) }))
    for (var j = 0; j < batch.length; j++) {
      var m = mains[j]; if (!m || !(m.parent && C.iconSets[m.parent.id])) continue
      var inst = batch[j], ic = A.icons
      ic.total++
      var mine = v18IconColour(inst), master = C.masters[m.id] || (C.masters[m.id] = v18IconColour(m))
      var mineVars = v18Keys(Object.assign({}, mine.strokeVars, mine.fillVars)), masterVars = v18Keys(Object.assign({}, master.strokeVars, master.fillVars))
      if (mine.raw) ic.raw++
      if (mineVars === masterVars && !mine.raw) ic.followMaster++
      else {
        ic.override++
        if (mine.onStroke && !mine.onFill) ic.overrideStrokeOnly++
        Object.keys(Object.assign({}, mine.strokeVars, mine.fillVars)).forEach(function (id) { var k = C.varName(id); ic.tokens[k] = (ic.tokens[k] || 0) + 1 })
      }
      if (inst.componentPropertyReferences && inst.componentPropertyReferences.mainComponent) ic.swapBound++
    }
    if (b % 500 === 0) await tick()
  }
  // verdict
  var t = A.tokens, s = A.structure, ic2 = A.icons
  if (t.colourRaw) A.issues.push(t.colourRaw + ' colours without a token')
  if (t.colourOld) A.issues.push(t.colourOld + ' colours on old (non-Oblivion) variables')
  if (t.textOld) A.issues.push(t.textOld + ' texts on old text styles')
  if (t.textNone) A.issues.push(t.textNone + ' texts with no text style')
  if (t.radiusRaw) A.issues.push(t.radiusRaw + ' corner radii without a token')
  if (t.spaceRaw) A.issues.push(t.spaceRaw + ' paddings/gaps without a token')
  if (t.effectsRaw) A.issues.push(t.effectsRaw + ' shadows without a token or style')
  if (ic2.override) A.issues.push(ic2.override + ' of ' + ic2.total + ' icons coloured by per-layer overrides (lost when the icon, its Style or theme-linked default changes)')
  if (ic2.raw) A.issues.push(ic2.raw + ' icons with a raw colour')
  if (A.states && A.states.missing.length) A.issues.push('missing states: ' + A.states.missing.join(', '))
  if (A.missingCombos) A.issues.push(A.missingCombos + ' variant combinations missing')
  if (s.noAutoLayout) A.issues.push(s.noAutoLayout + ' frames without auto layout')
  if (!A.description) A.issues.push('no description')
  if (A.legacyNames.length) A.issues.push('legacy names: ' + A.legacyNames.slice(0, 4).join('; '))
  var hard = t.colourRaw + t.colourOld + t.textOld + ic2.override + ic2.raw + (A.states ? A.states.missing.filter(function (x) { return x !== 'Pressed' }).length : 0)
  var soft = t.textNone + t.radiusRaw + t.spaceRaw + t.effectsRaw + A.missingCombos + s.noAutoLayout + (A.description ? 0 : 1) + A.legacyNames.length + (A.states && A.states.missing.indexOf('Pressed') >= 0 ? 1 : 0)
  A.verdict = hard ? 'Needs work' : soft ? 'Partial' : 'Complete'
  A.tokens.colourOld = t.colourOld
  return A
}

async function v18State() { return (await figma.clientStorage.getAsync(V18_STORE + ':' + figma.root.id)) || { done: {} } }
async function v18Init() {
  V18_CTX = null
  var s = await v9Timeout(v18State().catch(function () { return null }), 4000, null) || { done: {} }
  var skip = /icon|Oblivion Brand|^—+$|^〰️ Presets/i
  var pages = figma.root.children.filter(function (p) { return !skip.test(p.name.trim()) }).map(function (p) { return { id: p.id, name: p.name.trim() } })
  return { pages: pages, done: s.done }
}
async function v18Reset() {
  V18_CTX = null
  var keys = await figma.clientStorage.keysAsync(), prefix = V18_STORE
  for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(prefix) === 0) await figma.clientStorage.deleteAsync(keys[i])
}
async function v18Page(pageId, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Loading page…', 3); await tick()
  await page.loadAsync()
  var C = await v18Ctx()
  var key = V18_STORE + ':page:' + figma.root.id + ':' + pageId
  var R = (await figma.clientStorage.getAsync(key)) || { page: page.name.trim(), components: [], next: 0, partial: false, failed: [] }
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') && !v18Inside(d) })
  var deadline = Date.now() + 240000
  R.partial = false
  for (var i = R.next; i < defs.length; i++) {
    progress('Component ' + (i + 1) + ' / ' + defs.length + ' · ' + defs[i].name, 5 + Math.round(90 * i / Math.max(1, defs.length)))
    try {
      var A = await v18Component(C, defs[i], R, deadline)
      if (!A) { R.partial = true; R.next = i; break }
      R.components.push(A)
    } catch (e) { if (R.failed.length < 40) R.failed.push(defs[i].name + ': ' + ((e && e.message) || e)) }
    R.next = i + 1
    await tick()
  }
  // explicit theme modes on old collections left on this page's frames
  if (!R.partial) {
    var oldModes = 0
    page.findAll(function (n) { return n.explicitVariableModes && Object.keys(n.explicitVariableModes).length }).forEach(function (n) { for (var cid in n.explicitVariableModes) if (!C.obCols[cid]) oldModes++ })
    R.oldModeFrames = oldModes
  }
  await figma.clientStorage.setAsync(key, R)
  var st = await v18State(); st.done[pageId] = R.partial ? 'partial' : true
  await figma.clientStorage.setAsync(V18_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  return { page: R.page, components: R.components.length, partial: R.partial, failed: R.failed.length }
}

// once: the icon library, the last temporary avatars, old text styles still in use
function v18Path(n) { var parts = [], p = n; while (p && p.type !== 'PAGE' && parts.length < 8) { parts.unshift(p.name); p = p.parent } return (p ? p.name.trim() : '(no page)') + ' › ' + parts.join(' › ') }
async function v18Global(progress) {
  var C = await v18Ctx()
  var G = { icons: null, tempAvatars: null, oldTextStyles: [], oldCollections: [] }
  // 1. icon library: how each icon's colour is drawn and linked
  progress('Icon library…', 10); await tick()
  var sets = Object.keys(C.iconSets).map(function (k) { return C.iconSets[k] })
  var I = { sets: sets.length, variants: 0, styles: {}, colour: {}, strokeVariants: 0, fillVariants: 0, mixedVariants: 0, rawVariants: 0, multiLayer: 0, layerCounts: {}, examples: [] }
  for (var i = 0; i < sets.length; i++) {
    sets[i].children.forEach(function (v) {
      I.variants++
      var style = (/Style=([^,]+)/.exec(v.name.replace(/\s/g, '')) || [0, '(none)'])[1]; I.styles[style] = (I.styles[style] || 0) + 1
      var c = v18IconColour(v)
      if (c.onStroke && !c.onFill) I.strokeVariants++; else if (c.onFill && !c.onStroke) I.fillVariants++; else I.mixedVariants++
      if (c.raw) I.rawVariants++
      if (c.shapes > 1) I.multiLayer++
      var lc = c.shapes > 5 ? '6+' : String(c.shapes); I.layerCounts[lc] = (I.layerCounts[lc] || 0) + 1
      Object.keys(Object.assign({}, c.strokeVars, c.fillVars)).forEach(function (id) { var k = C.varName(id); I.colour[k] = (I.colour[k] || 0) + 1 })
      if (I.examples.length < 6 && c.shapes > 1) I.examples.push(sets[i].name + ' · ' + style + ': ' + c.shapes + ' layers, colour on ' + (c.onStroke ? 'strokes' : '') + (c.onStroke && c.onFill ? ' + ' : '') + (c.onFill ? 'fills' : ''))
    })
    if (i % 100 === 0) { progress('Icon library ' + i + ' / ' + sets.length, 10 + Math.round(40 * i / Math.max(1, sets.length))); await tick() }
  }
  G.icons = I
  // 2. the temporary Avatar (if still there): every place it is still used
  progress('Temporary avatars…', 55); await tick()
  var temp = figma.root.children.find(function (p) { return p.name.trim() === '❖ Avatar · Oblivion' })
  if (temp) {
    await temp.loadAsync()
    var tset = temp.findAllWithCriteria({ types: ['COMPONENT_SET'] }).find(function (s) { try { return /Shape/.test(Object.keys(s.componentPropertyDefinitions).join('|')) } catch (e) { return false } })
    if (tset) {
      var where = []
      for (var v = 0; v < tset.children.length; v++) {
        var list = await v9Timeout(tset.children[v].getInstancesAsync().catch(function () { return [] }), 30000, [])
        list.forEach(function (ins) { if (where.length < 40) where.push({ variant: tset.children[v].name, path: v18Path(ins), insideInstance: v18Inside(ins), removed: !!ins.removed, size: Math.round(ins.width) + 'x' + Math.round(ins.height) }) })
      }
      G.tempAvatars = { set: tset.name, uses: where.length, where: where, otherOnPage: temp.children.filter(function (n) { return n !== tset }).map(function (n) { return n.type + ' ' + n.name }) }
    }
  }
  // 3. old text styles still used: where, and why they could not move
  progress('Old text styles…', 70); await tick()
  var styles = await figma.getLocalTextStylesAsync()
  for (var s = 0; s < styles.length; s++) {
    if (/^Oblivion\//.test(styles[s].name)) continue
    var users = []; try { users = await styles[s].getStyleConsumersAsync() } catch (e) {}
    var nodes = users.map(function (u) { return u.node }).filter(function (n) { return n && n.type === 'TEXT' })
    var info = { style: styles[s].name, font: styles[s].fontName.family + ' ' + styles[s].fontName.style + ' ' + styles[s].fontSize, uses: nodes.length, missingFont: 0, insideInstance: 0, pages: {}, examples: [] }
    nodes.forEach(function (n) {
      if (n.hasMissingFont) info.missingFont++
      if (v18Inside(n)) info.insideInstance++
      var pth = v18Path(n), pg = pth.split(' › ')[0]; info.pages[pg] = (info.pages[pg] || 0) + 1
      if (info.examples.length < 6) info.examples.push(pth + (n.hasMissingFont ? ' (missing font)' : ''))
    })
    G.oldTextStyles.push(info)
  }
  // 4. variable collections that are not Oblivion's
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  cols.forEach(function (c) { if (!/^Oblivion /.test(c.name)) G.oldCollections.push({ name: c.name, variables: c.variableIds.length, modes: c.modes.map(function (m) { return m.name }) }) })
  await figma.clientStorage.setAsync(V18_STORE + ':global:' + figma.root.id, G)
  progress('Done', 100)
  return { iconSets: I.sets, iconVariants: I.variants, tempAvatarUses: G.tempAvatars ? G.tempAvatars.uses : 0, oldStylesInUse: G.oldTextStyles.filter(function (x) { return x.uses }).length }
}
async function v18Report() {
  var comps = [], pages = []
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(V18_STORE + ':page:' + figma.root.id + ':' + figma.root.children[i].id)
    if (!r) continue
    pages.push({ page: r.page, components: r.components.length, partial: r.partial, failed: r.failed, oldModeFrames: r.oldModeFrames || 0 })
    r.components.forEach(function (c) { comps.push(c) })
  }
  var by = { 'Complete': 0, 'Partial': 0, 'Needs work': 0 }; comps.forEach(function (c) { by[c.verdict]++ })
  var iconTot = { total: 0, followMaster: 0, override: 0, overrideStrokeOnly: 0, raw: 0, swapBound: 0 }
  comps.forEach(function (c) { for (var k in iconTot) iconTot[k] += c.icons[k] })
  var g = await figma.clientStorage.getAsync(V18_STORE + ':global:' + figma.root.id)
  return { tool: 'Oblivion component audit v18 (read-only)', file: figma.root.name, date: new Date().toISOString(), summary: { components: comps.length, verdicts: by, icons: iconTot }, global: g, pages: pages,
    components: comps.sort(function (a, b) { var o = { 'Needs work': 0, 'Partial': 1, 'Complete': 2 }; return o[a.verdict] - o[b.verdict] || a.page.localeCompare(b.page) }) }
}
// ==V18Q-END==
// ==V18L-BEGIN==
// ═════════════════════════════════════════════════════════════
// LIGHT CHECK · ONE PAGE PER CLICK (read-only, low memory)
//  Opens only the page you pick (never the icon library, no hidden layers, no deep walk into
//  instances). For every component on it:
//   • icons: does the icon get its colour from the component (an override on its inner layers) or
//     from the icon itself? On strokes or fills? Bound to an icon-swap property? Which token?
//     Icons are sampled per look (one size), not all 480 Button variants.
//   • tokens: every colour, radius, padding, gap, shadow and text on the component's own layers:
//     Oblivion token, old variable, or raw value.
// ═════════════════════════════════════════════════════════════
var V18L_STORE = 'ob-light18-v1'
var V18L_SIZE = /^(size)$/i
async function v18LCtx() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), ob = {}
  cols.forEach(function (c) { if (/^Oblivion /.test(c.name)) ob[c.id] = 1 })
  var V = {}
  ;(await figma.variables.getLocalVariablesAsync()).forEach(function (v) { V[v.id] = { name: v.name, ob: !!ob[v.variableCollectionId] } })
  var TS = {}
  ;(await figma.getLocalTextStylesAsync()).forEach(function (s) { TS[s.id] = /^Oblivion\//.test(s.name) ? 'ob' : 'old' })
  return { V: V, TS: TS }
}
async function v18LList() {
  var st = (await figma.clientStorage.getAsync(V18L_STORE + ':' + figma.root.id)) || {}
  return { pages: figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim() } }), done: st, current: figma.currentPage.id }
}
function v18LPaint(C, list, T) {
  if (!Array.isArray(list)) return
  list.forEach(function (p) {
    if (p.visible === false || p.opacity === 0) return
    var b = p.boundVariables && p.boundVariables.color
    if (b) { if (C.V[b.id] && C.V[b.id].ob) T.colourOb++; else { T.colourOld++; T.oldNames[(C.V[b.id] || {}).name || 'missing variable'] = 1 } }
    else if (p.type === 'SOLID') T.colourRaw++
    else if (p.type === 'IMAGE') T.images++
  })
}
async function v18LPage(pageId, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Opening ' + page.name.trim() + '…', 5); await tick()
  await page.loadAsync()
  var C = await v18LCtx()
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  var out = { page: page.name.trim(), date: new Date().toISOString(), components: [] }
  var deadline = Date.now() + 180000
  for (var di = 0; di < defs.length; di++) {
    if (Date.now() > deadline) { out.stoppedAt = defs[di].name; break }
    var d = defs[di], variants = d.type === 'COMPONENT_SET' ? d.children.filter(function (c) { return c.type === 'COMPONENT' }) : [d]
    progress(d.name + ' (' + (di + 1) + ' / ' + defs.length + ')', 10 + Math.round(85 * di / Math.max(1, defs.length)))
    var T = { colourOb: 0, colourOld: 0, colourRaw: 0, images: 0, radiusOb: 0, radiusRaw: 0, spaceOb: 0, spaceRaw: 0, shadowRaw: 0, textOb: 0, textOld: 0, textNone: 0, oldNames: {} }
    var I = { checked: 0, fromComponent: 0, fromIcon: 0, onStrokesOnly: 0, onFills: 0, swapProperty: 0, bold: 0, tokens: {}, examples: [] }
    // one variant per look: sizes do not change colour, so icons are read on the first size of each look
    var seen = {}, sample = []
    variants.forEach(function (v) { var key = String(v.name).split(',').filter(function (p) { return !V18L_SIZE.test(p.split('=')[0].replace(/^[^A-Za-z]+/, '').trim()) }).join(','); if (!seen[key] && sample.length < 48) { seen[key] = 1; sample.push(v) } })
    var sampled = {}; sample.forEach(function (v) { sampled[v.id] = 1 })
    var iconCandidates = []
    for (var vi = 0; vi < variants.length; vi++) {
      var stack = [variants[vi]]
      while (stack.length) {
        var n = stack.pop()
        if (n.type === 'INSTANCE') { if (sampled[variants[vi].id] && iconCandidates.length < 400) iconCandidates.push(n); continue }
        if ('fills' in n) { v18LPaint(C, n.fills, T); v18LPaint(C, n.strokes, T) }
        var bv = n.boundVariables || {}
        if ('cornerRadius' in n && n.type !== 'TEXT') { var r = n.cornerRadius === figma.mixed ? 1 : n.cornerRadius; if (r > 0) { if (bv.topLeftRadius || bv.cornerRadius) T.radiusOb++; else T.radiusRaw++ } }
        if (n.layoutMode && n.layoutMode !== 'NONE') ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'].forEach(function (f) { if (n[f] > 0 && !(f === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN')) { if (bv[f]) T.spaceOb++; else T.spaceRaw++ } })
        if (Array.isArray(n.effects) && n.effects.length && !n.effectStyleId && n.effects.some(function (e) { return e.visible !== false && !(e.boundVariables && Object.keys(e.boundVariables).length) })) T.shadowRaw++
        if (n.type === 'TEXT') { var sid = n.textStyleId; if (sid === figma.mixed) T.textOb++; else if (!sid) T.textNone++; else if (C.TS[sid] === 'ob') T.textOb++; else T.textOld++ }
        if (n.children) for (var c = 0; c < n.children.length; c++) stack.push(n.children[c])
      }
      if (vi % 60 === 59) await tick()
    }
    // icons in the sampled variants: read the instance's own override list (no walk into the icon)
    for (var k = 0; k < iconCandidates.length; k++) {
      var inst = iconCandidates[k], m = null
      try { m = await v9Timeout(inst.getMainComponentAsync(), 4000, null) } catch (e) {}
      if (!m || !m.parent || m.parent.type !== 'COMPONENT_SET' || !/Style\s*=/i.test(m.name)) continue
      I.checked++
      if (/Style\s*=\s*Bold/i.test(m.name)) I.bold++
      if (inst.componentPropertyReferences && inst.componentPropertyReferences.mainComponent) I.swapProperty++
      var ov = []; try { ov = inst.overrides || [] } catch (e) {}
      var colourOv = ov.filter(function (o) { return o.id !== inst.id && (o.overriddenFields || []).some(function (f) { return f === 'fills' || f === 'strokes' }) })
      if (!colourOv.length) { I.fromIcon++; continue }
      I.fromComponent++
      var fields = {}; colourOv.forEach(function (o) { o.overriddenFields.forEach(function (f) { if (f === 'fills' || f === 'strokes') fields[f] = 1 }) })
      if (fields.strokes && !fields.fills) I.onStrokesOnly++; if (fields.fills) I.onFills++
      try {
        var layer = await figma.getNodeByIdAsync(colourOv[0].id), list = layer ? (fields.strokes ? layer.strokes : layer.fills) : []
        var p0 = Array.isArray(list) && list.find(function (p) { return p.visible !== false })
        var tok = p0 && p0.boundVariables && p0.boundVariables.color ? ((C.V[p0.boundVariables.color.id] || {}).name || 'missing variable') : p0 ? 'raw colour' : 'none'
        I.tokens[tok] = (I.tokens[tok] || 0) + 1
        if (I.examples.length < 3) I.examples.push(inst.name + ' in "' + inst.parent.name + '" · ' + (fields.strokes ? 'strokes' : 'fills') + ' → ' + tok + ' (' + colourOv.length + ' layers overridden)')
      } catch (e) {}
      if (k % 40 === 39) await tick()
    }
    var issues = []
    if (T.colourRaw) issues.push(T.colourRaw + ' raw colours')
    if (T.colourOld) issues.push(T.colourOld + ' colours on old variables (' + Object.keys(T.oldNames).slice(0, 3).join(', ') + ')')
    if (T.radiusRaw) issues.push(T.radiusRaw + ' radii without a token')
    if (T.spaceRaw) issues.push(T.spaceRaw + ' paddings/gaps without a token')
    if (T.shadowRaw) issues.push(T.shadowRaw + ' shadows without a style or token')
    if (T.textOld) issues.push(T.textOld + ' texts on old styles')
    if (T.textNone) issues.push(T.textNone + ' texts without a style')
    if (I.fromComponent) issues.push(I.fromComponent + ' of ' + I.checked + ' icons coloured by inner-layer overrides' + (I.onStrokesOnly ? ' (' + I.onStrokesOnly + ' on strokes only: Bold style shows the wrong colour)' : ''))
    delete T.oldNames
    out.components.push({ name: d.name, variants: variants.length, sampledForIcons: sample.length, tokens: T, icons: I, issues: issues, verdict: issues.length ? 'Needs work' : 'Linked' })
    await tick()
  }
  var st = (await figma.clientStorage.getAsync(V18L_STORE + ':' + figma.root.id)) || {}
  st[pageId] = { name: out.page, date: out.date, components: out.components.length, needsWork: out.components.filter(function (c) { return c.issues.length }).length, partial: !!out.stoppedAt }
  await figma.clientStorage.setAsync(V18L_STORE + ':' + figma.root.id, st)
  await figma.clientStorage.setAsync(V18L_STORE + ':page:' + figma.root.id + ':' + pageId, out)
  progress('Done', 100)
  return out
}
async function v18LAll() {
  var st = (await figma.clientStorage.getAsync(V18L_STORE + ':' + figma.root.id)) || {}, pages = []
  for (var id in st) { var r = await figma.clientStorage.getAsync(V18L_STORE + ':page:' + figma.root.id + ':' + id); if (r) pages.push(r) }
  return { tool: 'Oblivion light check v18.1 (read-only)', file: figma.root.name, date: new Date().toISOString(), pages: pages }
}
async function v18LReset() { var keys = await figma.clientStorage.keysAsync(); for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(V18L_STORE) === 0 || keys[i].indexOf('ob-audit18') === 0) await figma.clientStorage.deleteAsync(keys[i]) }
// ==V18L-END==
// ==V19I-BEGIN==
// ═════════════════════════════════════════════════════════════
// ICONS + TOKEN LINKS · WHOLE FILE, ONE CLICK, LOW MEMORY
//  Preview (nothing in the file changes): every page in turn — each component's own colours, radius,
//  spacing, shadows and text (Oblivion token / old variable / raw), and every icon: where its colour
//  comes from and which Oblivion token it should use. One report at the end.
//  Apply: 1) records each icon's token, 2) rebuilds every icon drawing in ❖ Icons as one filled layer
//  "Icon" on color/icon/primary (so a colour set on it survives icon swaps and Style changes),
//  3) puts each recorded token on that layer, 4) checks again.
//  Memory: one page at a time, hidden layers skipped, never walks inside instances (reads their
//  override list instead), nothing kept between pages.
//  Token rule for an icon: the same token as the label next to it; otherwise the Oblivion
//  equivalent of its old variable (text roles); no new tokens or variables are created.
// ═════════════════════════════════════════════════════════════
var V19_STORE = 'ob-icons19-v1'
var V19_SHAPES = { VECTOR: 1, BOOLEAN_OPERATION: 1, ELLIPSE: 1, RECTANGLE: 1, LINE: 1, POLYGON: 1, STAR: 1 }
function v19Key(k) { return V19_STORE + ':' + k + ':' + figma.root.id }
function v19IsIcon(m) { return !!(m && m.parent && m.parent.type === 'COMPONENT_SET' && /Style\s*=/i.test(m.name)) }
function v19Bound(T, v) { return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0.5, g: 0.5, b: 0.5 } }, 'color', v) }
function v19Visible(list) { return (Array.isArray(list) ? list : []).filter(function (p) { return p.visible !== false && p.opacity !== 0 }) }
function v19LabelVar(idToNew, inst) {
  // the label next to the icon: a text sibling (or a sibling's text one level down) on an Oblivion colour
  var par = inst.parent; if (!par || !par.children) return null
  var kids = par.children
  for (var i = 0; i < kids.length; i++) {
    var t = kids[i]
    if (t.type === 'FRAME' && t.children && t.children.length <= 4) t = t.children.find(function (x) { return x.type === 'TEXT' }) || t
    if (t.type !== 'TEXT' || t.visible === false) continue
    var f = v19Visible(t.fills === figma.mixed ? [] : t.fills)[0], b = f && f.boundVariables && f.boundVariables.color
    if (b && idToNew[b.id]) return idToNew[b.id]
  }
  return null
}
async function v19State() { return (await figma.clientStorage.getAsync(v19Key('state'))) || { preview: {}, record: {}, apply: {}, lib: { next: 0, done: false, started: false } } }
async function v19SetState(s) { await figma.clientStorage.setAsync(v19Key('state'), s) }
async function v19Init() {
  var s = await v9Timeout(v19State().catch(function () { return null }), 4000, null) || { preview: {}, record: {}, apply: {}, lib: { next: 0, done: false, started: false } }
  if (!s.v197) { s.v197 = true; s.apply = {}; s.preview = {}; await v19SetState(s) }
  if (!s.v196) { s.v196 = true; s.v195 = true; s.v193 = true; s.lib.next = 0; s.lib.done = false; s.apply = {}; s.preview = {}; await v19SetState(s); await figma.clientStorage.deleteAsync(v19Key('lib:apply')) }
  if (!s.v195) { s.v195 = true; s.v193 = true; s.lib.next = 0; s.lib.done = false; s.apply = {}; s.preview = {}; await v19SetState(s); await figma.clientStorage.deleteAsync(v19Key('lib:apply')) }
  if (!s.v193) { s.v193 = true; s.lib.next = 0; s.lib.done = false; s.apply = {}; s.preview = {}; await v19SetState(s); await figma.clientStorage.deleteAsync(v19Key('lib:apply')) }
  var skip = /icon|Oblivion Brand|^—+$|^〰️ Presets|^❖ Avatar · Oblivion$/i
  return { pages: figma.root.children.filter(function (p) { return !skip.test(p.name.trim()) }).map(function (p) { return { id: p.id, name: p.name.trim() } }), state: s }
}
async function v19Reset(scope) {
  var s = await v19State()
  if (scope === 'all') { if (s.lib.started) throw new Error('The icon rebuild has started; the recorded tokens are still needed, so they are kept. Finish Apply first.'); var keys = await figma.clientStorage.keysAsync(); for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(V19_STORE) === 0) await figma.clientStorage.deleteAsync(keys[i]); return }
  s.preview = {}; await v19SetState(s)
}

// one page: mode 'preview' (audit + plan), 'record' (save each icon's token), 'apply' (colour the new Icon layer)
async function v19Page(pageId, mode, progress) {
  // hidden icons (e.g. a trailing icon that is switched off) must be reached too; the page walk itself never
  // opens instances, so this only lets us read the 1–2 layers inside each icon
  figma.skipInvisibleInstanceChildren = true // v20: hidden layers are never read again (v19.7 ran out of memory)
  var page = await figma.getNodeByIdAsync(pageId)
  if (!page) throw new Error('Page not found')
  progress('Opening page…', 3); await tick()
  await page.loadAsync()
  var T = await v14Tokens(), idToNew = {}
  for (var nk in T.NEW) idToNew[T.NEW[nk].id] = T.NEW[nk]
  var iconDefault = T.NEW['color/icon/primary']
  var deadline = Date.now() + 240000
  var S = await v19State()
  var R = { page: page.name.trim(), mode: mode, components: [], icons: { total: 0, ok: 0, toFix: 0, oldVariable: 0, perLayer: 0, invisible: 0, rawColour: 0, unresolved: 0, labelRule: 0, applied: 0, missingIconLayer: 0, map: {} }, failed: [], partial: false }
  function fail(t) { if (R.failed.length < 30) R.failed.push(t) }
  if (mode === 'apply') {
    var rec = (await figma.clientStorage.getAsync(v19Key('rec:' + pageId))) || []
    for (var a = 0; a < rec.length; a++) {
      if (Date.now() > deadline) { R.partial = true; break }
      try {
        var inst = await figma.getNodeByIdAsync(rec[a].id), v = idToNew[rec[a].v] || null
        if (!inst || inst.type !== 'INSTANCE' || !v) continue
        var layers = inst.children.filter(function (c) { return c.name === 'Icon' || c.name === 'Icon secondary' })
        if (!layers.length) { R.icons.missingIconLayer++; continue }
        layers.forEach(function (layer) { var cur = v19Visible(layer.fills)[0], cb = cur && cur.boundVariables && cur.boundVariables.color; if (!cb || cb.id !== v.id || layer.fills.length !== 1) layer.fills = [v19Bound(T, v)] })
        R.icons.applied++
      } catch (e) { fail('Icon ' + rec[a].id + ': ' + ((e && e.message) || e)) }
      if (a % 200 === 199) { progress('Colouring icons ' + (a + 1) + ' / ' + rec.length, 10 + Math.round(85 * a / rec.length)); await tick() }
    }
    S = await v19State(); S.apply[pageId] = R.partial ? 'partial' : true; await v19SetState(S)
    progress('Done', 100)
    return { page: R.page, applied: R.icons.applied, missingIconLayer: R.icons.missingIconLayer, failed: R.failed.length, partial: R.partial }
  }
  // walk the page without opening instances; component-own token counts go to the component they belong to
  var comps = {}, order = []
  function compOf(n) { var p = n; while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT_SET' || (p.type === 'COMPONENT' && !(p.parent && p.parent.type === 'COMPONENT_SET'))) return p; p = p.parent } return null }
  function bucket(c) { if (!comps[c.id]) { comps[c.id] = { name: c.name, variants: c.type === 'COMPONENT_SET' ? c.children.length : 1, t: { colourOb: 0, colourOld: 0, colourRaw: 0, radiusOb: 0, radiusRaw: 0, spaceOb: 0, spaceRaw: 0, shadowRaw: 0, textOb: 0, textOld: 0, textNone: 0 }, icons: { total: 0, ok: 0, toFix: 0 }, old: {} }; order.push(c.id) } return comps[c.id] }
  var olds = {}; (await figma.getLocalTextStylesAsync()).forEach(function (s) { olds[s.id] = !/^Oblivion\//.test(s.name) })
  var stack = page.children.slice(), insts = [], seen = 0
  while (stack.length) {
    var n = stack.pop()
    if (n.type === 'INSTANCE') { insts.push(n); continue }
    var c = mode === 'preview' ? compOf(n) : null
    if (c && n.type !== 'COMPONENT_SET') {
      var B = bucket(c).t
      if ('fills' in n) [n.fills, n.strokes].forEach(function (list) { v19Visible(list === figma.mixed ? [] : list).forEach(function (p) { var b = p.boundVariables && p.boundVariables.color; if (b) { if (idToNew[b.id]) B.colourOb++; else { B.colourOld++; comps[c.id].old[(T.OLD[b.id] || {}).name || 'missing variable'] = 1 } } else if (p.type === 'SOLID') B.colourRaw++ }) })
      var bv = n.boundVariables || {}
      if ('cornerRadius' in n && n.type !== 'TEXT') { var r0 = n.cornerRadius === figma.mixed ? 1 : n.cornerRadius; if (r0 > 0) { if (bv.topLeftRadius || bv.cornerRadius) B.radiusOb++; else B.radiusRaw++ } }
      if (n.layoutMode && n.layoutMode !== 'NONE') ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'].forEach(function (f) { if (n[f] > 0 && !(f === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN')) { if (bv[f]) B.spaceOb++; else B.spaceRaw++ } })
      if (Array.isArray(n.effects) && n.effects.length && !n.effectStyleId && n.effects.some(function (e) { return e.visible !== false && !(e.boundVariables && Object.keys(e.boundVariables).length) })) B.shadowRaw++
      if (n.type === 'TEXT') { var sid = n.textStyleId; if (sid === figma.mixed || (sid && !olds[sid])) B.textOb++; else if (!sid) B.textNone++; else B.textOld++ }
    }
    if (n.children) for (var k = n.children.length - 1; k >= 0; k--) stack.push(n.children[k])
    if (++seen % 3000 === 0) { progress('Reading layers… ' + seen, 5 + Math.min(30, seen / 2000)); await tick() }
  }
  // icons: read each icon instance's override list (no walk into it)
  var records = []
  for (var b0 = 0; b0 < insts.length; b0 += 40) {
    if (Date.now() > deadline) { R.partial = true; break }
    var batch = insts.slice(b0, b0 + 40)
    var mains = await Promise.all(batch.map(function (x) { return v9Timeout(x.getMainComponentAsync().catch(function () { return null }), 4000, null) }))
    for (var j = 0; j < batch.length; j++) {
      if (!v19IsIcon(mains[j])) continue
      var ic = batch[j], I = R.icons, cb2 = mode === 'preview' ? compOf(ic) : null, CI = cb2 ? bucket(cb2).icons : null
      I.total++; if (CI) CI.total++
      var kids = []; try { kids = ic.children || [] } catch (e) {}
      var iconLayers = kids.filter(function (c) { return /^Icon( secondary)?$/.test(c.name) })
      if (iconLayers.length) { // rebuilt icon: fine when every Icon layer has one fill on an Oblivion token
        var allGood = iconLayers.every(function (l) { var f = v19Visible(l.fills), b = f[0] && f[0].boundVariables && f[0].boundVariables.color; return f.length === 1 && b && idToNew[b.id] && !v19Visible(l.strokes).length })
        if (allGood) { I.ok++; if (CI) CI.ok++; continue }
        I.newLayerWrong = (I.newLayerWrong || 0) + 1
      }
      var ov = []; try { ov = ic.overrides || [] } catch (e) {}
      var colourOv = ov.filter(function (o) { return o.id !== ic.id && (o.overriddenFields || []).some(function (f) { return f === 'fills' || f === 'strokes' }) })
      if (!colourOv.length && !iconLayers.length) { I.ok++; if (CI) CI.ok++; continue }
      if (!colourOv.length) colourOv = [{ id: iconLayers[0].id, overriddenFields: ['fills'] }]
      // already fixed: one override on the "Icon" layer's fill, on an Oblivion token
      var first = null; try { first = await figma.getNodeByIdAsync(colourOv[0].id) } catch (e) {}
      if (colourOv.length <= 2 && colourOv.every(function (o) { return o.overriddenFields.indexOf('strokes') < 0 })) {
        var good = true
        for (var q = 0; q < colourOv.length && good; q++) {
          var ln = q === 0 ? first : await figma.getNodeByIdAsync(colourOv[q].id)
          var pf = ln && v19Visible(ln.fills)[0], pb = pf && pf.boundVariables && pf.boundVariables.color
          good = !!(ln && /^Icon( secondary)?$/.test(ln.name) && pb && idToNew[pb.id])
        }
        if (good) { I.ok++; if (CI) CI.ok++; continue }
      }
      I.toFix++; if (CI) CI.toFix++
      if (colourOv.length > 1 || colourOv[0].overriddenFields.indexOf('strokes') >= 0) I.perLayer++
      var paint = null
      if (first) { var vs = v19Visible(first.strokes), vf = v19Visible(first.fills); paint = vs[0] || vf[0] || null }
      var target = null, from = 'none'
      if (!paint) I.invisible++
      else if (paint.boundVariables && paint.boundVariables.color) {
        var id = paint.boundVariables.color.id
        if (idToNew[id]) { target = idToNew[id]; from = idToNew[id].name }
        else { I.oldVariable++; var oldV = T.OLD[id]; from = oldV ? oldV.name.split('/').pop() : 'missing variable'; var tn = oldV ? v14ColorTarget(oldV.name, true) : null; target = tn ? T.NEW[tn] : null }
      } else { I.rawColour++; from = 'raw colour' }
      var lab = v19LabelVar(idToNew, ic)
      if (!target && lab) { target = lab; I.labelRule++ } else if (target && lab && lab.id !== target.id) I.differsFromLabel = (I.differsFromLabel || 0) + 1
      if (!target) { I.unresolved++; target = iconDefault }
      var mk = from + ' → ' + (target ? target.name : '?'); I.map[mk] = (I.map[mk] || 0) + 1
      if (target) records.push({ id: ic.id, v: target.id })
    }
    if (b0 % 400 === 0) { progress('Icons ' + b0 + ' / ' + insts.length, 40 + Math.round(55 * b0 / Math.max(1, insts.length))); await tick() }
  }
  if (mode === 'record' && !R.partial && !S.lib.started) await figma.clientStorage.setAsync(v19Key('rec:' + pageId), records)
  if (mode === 'preview') {
    R.components = order.map(function (id) {
      var c = comps[id], t = c.t, issues = []
      if (t.colourRaw) issues.push(t.colourRaw + ' raw colours'); if (t.colourOld) issues.push(t.colourOld + ' colours on old variables (' + Object.keys(c.old).slice(0, 3).join(', ') + ')')
      if (t.radiusRaw) issues.push(t.radiusRaw + ' radii without a token'); if (t.spaceRaw) issues.push(t.spaceRaw + ' paddings/gaps without a token')
      if (t.shadowRaw) issues.push(t.shadowRaw + ' shadows without a style/token'); if (t.textOld) issues.push(t.textOld + ' texts on old styles'); if (t.textNone) issues.push(t.textNone + ' texts without a style')
      if (c.icons.toFix) issues.push(c.icons.toFix + ' of ' + c.icons.total + ' icons need their colour fixed')
      return { name: c.name, variants: c.variants, tokens: t, icons: c.icons, issues: issues, verdict: issues.length ? 'Needs work' : 'Linked' }
    })
    await figma.clientStorage.setAsync(v19Key('page:' + pageId), R)
  }
  S = await v19State(); S[mode][pageId] = R.partial ? 'partial' : true; await v19SetState(S)
  progress('Done', 100)
  return { page: R.page, components: R.components.length, needsWork: R.components.filter(function (c) { return c.issues.length }).length, icons: R.icons.total, toFix: R.icons.toFix, recorded: records.length, failed: R.failed.length, partial: R.partial }
}

// where a stroke actually paints (its outline), even when Figma has no render bounds yet
function v19Ink(n) { var r = n.absoluteRenderBounds; if (r && r.width > 0) return r; var b = n.absoluteBoundingBox, w = (typeof n.strokeWeight === 'number' ? n.strokeWeight : 1.5) / 2; return { x: b.x - w, y: b.y - w, width: b.width + 2 * w, height: b.height + 2 * w } }
// put a new node (copy or outline) next to ref, at the given on-screen position
function v19Place(n, ref, at) {
  if (n.parent !== ref.parent) ref.parent.insertChild(ref.parent.children.indexOf(ref) + 1, n)
  var b = n.absoluteBoundingBox; if (!b || !at) return
  n.x += at.x - b.x; n.y += at.y - b.y
}
function v19Union(boxes) { boxes = boxes.filter(Boolean); if (!boxes.length) return null; var x0 = Math.min.apply(null, boxes.map(function (b) { return b.x })), y0 = Math.min.apply(null, boxes.map(function (b) { return b.y })), x1 = Math.max.apply(null, boxes.map(function (b) { return b.x + b.width })), y1 = Math.max.apply(null, boxes.map(function (b) { return b.y + b.height })); return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 } }
// an outline Figma placed somewhere else: move it next to its source without moving it on screen
function v19KeepPlace(o, src) {
  if (o.parent === src.parent) return
  var A = o.absoluteTransform, P = src.parent.absoluteTransform
  src.parent.appendChild(o)
  var det = P[0][0] * P[1][1] - P[0][1] * P[1][0]
  var inv = [[P[1][1] / det, -P[0][1] / det, (P[0][1] * P[1][2] - P[1][1] * P[0][2]) / det], [-P[1][0] / det, P[0][0] / det, (P[1][0] * P[0][2] - P[0][0] * P[1][2]) / det]]
  o.relativeTransform = [[inv[0][0] * A[0][0] + inv[0][1] * A[1][0], inv[0][0] * A[0][1] + inv[0][1] * A[1][1], inv[0][0] * A[0][2] + inv[0][1] * A[1][2] + inv[0][2]],
                         [inv[1][0] * A[0][0] + inv[1][1] * A[1][0], inv[1][0] * A[0][1] + inv[1][1] * A[1][1], inv[1][0] * A[0][2] + inv[1][1] * A[1][2] + inv[1][2]]]
}
// the icon library: every icon drawing → one filled layer "Icon" on color/icon/primary (100 icons per call)
async function v19Library(apply, progress) {
  var page = figma.root.children.find(function (p) { return /^\s*❖\s*icons\s*$/i.test(p.name) || /^\s*icon\s*2\s*$/i.test(p.name) })
  if (!page) throw new Error('The ❖ Icons page was not found.')
  await page.loadAsync()
  var T = await v14Tokens(), def = T.NEW['color/icon/primary']
  var S = await v19State()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  var start = apply ? S.lib.next : 0, end = apply ? Math.min(sets.length, start + 100) : sets.length
  var L = { sets: sets.length, variants: 0, toRebuild: 0, rebuilt: 0, already: 0, empty: 0, emptyList: [], skipped: [], failed: [] }
  // an icon drawing with nothing visible left = damaged by the 19.0–19.2 run: stop, the version must be restored first
  for (var e0 = 0; e0 < sets.length; e0++) {
    if (/^(flags?|payment icons?|snow|logos?|brands?)$/i.test(sets[e0].name.trim())) continue
    sets[e0].children.forEach(function (c) { if (c.type === 'COMPONENT' && /Style\s*=/i.test(c.name) && !c.findOne(function (n) { return V19_SHAPES[n.type] && n.visible !== false && n.opacity > 0 && (v19Visible(n.strokes).length || v19Visible(n.fills).length) })) { L.empty++; if (L.emptyList.length < 10) L.emptyList.push(sets[e0].name + ' · ' + c.name) } })
  }
  // a handful of empty drawings were already in the library (e.g. game · Twotone); only hundreds mean a damaged file
  if (apply && S.lib.next === 0) { var touched = 0; for (var t0 = 0; t0 < sets.length && touched < 5; t0++) sets[t0].children.forEach(function (c) { if (c.type === 'COMPONENT' && c.findOne(function (n) { return n.name === 'Icon' && n.type === 'VECTOR' })) touched++ }); if (touched) throw new Error('Some icons were already rebuilt by an earlier run. Restore the 7:16 pm version first (File → Show version history), then press Apply again.') }
  if (L.empty > 25 && apply) throw new Error(L.empty + ' icons in ❖ Icons are empty (e.g. ' + L.emptyList.slice(0, 3).join(', ') + '). Restore the version "Before Oblivion icon fix" first (File → Show version history), then press Apply again.')
  if (apply) { try { await figma.setCurrentPageAsync(page) } catch (e) {} }
  if (apply && !S.lib.started) { S.lib.started = true; await v19SetState(S) }
  for (var i = start; i < end; i++) {
    var set = sets[i]
    // only one-colour Iconsax icons: flags, payment and brand logos keep their own colours
    if (/^(flags?|payment icons?|snow|logos?|brands?)$/i.test(set.name.trim()) || !set.children.some(function (c) { return /Style\s*=/i.test(c.name) })) { if (L.skipped.length < 60) L.skipped.push(set.name + ' (not a one-colour icon set)'); continue }
    for (var v = 0; v < set.children.length; v++) {
      var comp = set.children[v]; if (comp.type !== 'COMPONENT') continue
      L.variants++
      var shapes = comp.findAll(function (n) { return V19_SHAPES[n.type] && n.visible !== false && n.opacity > 0 && (v19Visible(n.strokes).length || v19Visible(n.fills).length) })
      if (!shapes.length) continue
      if (shapes.every(function (n) { return /^Icon( secondary)?$/.test(n.name) && n.type === 'VECTOR' && !v19Visible(n.strokes).length })) { L.already++; continue }
      var hues = {}
      shapes.forEach(function (n) { v19Visible(n.fills).concat(v19Visible(n.strokes)).forEach(function (p) { var b = p.boundVariables && p.boundVariables.color; hues[b ? b.id : p.type === 'SOLID' ? [p.color.r, p.color.g, p.color.b].map(function (x) { return Math.round(x * 255) }).join(',') : p.type] = 1 }) })
      if (Object.keys(hues).length > 1) { if (L.skipped.length < 60) L.skipped.push(set.name + ' · ' + comp.name + ' (several colours)'); continue }
      // group the drawing by tone: full strength → "Icon", see-through (Bulk / Twotone) → "Icon secondary"
      var tones = {}
      shapes.forEach(function (n) { var ps = v19Visible(n.fills).concat(v19Visible(n.strokes)), po = ps.length ? Math.min.apply(null, ps.map(function (p) { return p.opacity === undefined ? 1 : p.opacity })) : 1; var k = String(Math.round(n.opacity * po * 100) / 100); (tones[k] = tones[k] || []).push(n) })
      var keys = Object.keys(tones).map(Number).sort(function (x, y) { return x - y })
      if (keys.length > 2) { if (L.skipped.length < 60) L.skipped.push(set.name + ' · ' + comp.name + ' (' + keys.length + ' tones)'); continue }
      L.toRebuild++
      if (!apply) continue
      // work on COPIES; every copy is put back exactly over its original (Figma may create copies and outlines
      // elsewhere); the originals are deleted only when the new layer covers exactly the same area (±0.75px)
      var made = [], flats = []
      try {
        keys.forEach(function (k, ki) { // the lighter tone first, so the main tone sits on top
          var origs = tones[String(k)], parts = []
          var before = v19Union(origs.map(function (n) { return v19Visible(n.strokes).length ? v19Ink(n) : n.absoluteBoundingBox }))
          origs.forEach(function (s0) {
            var c = s0.clone(); made.push(c); v19Place(c, s0, s0.absoluteBoundingBox)
            if (v19Visible(c.strokes).length) {
              var ink = v19Ink(c), o = c.outlineStroke()
              if (o) { v19Place(o, c, ink); made.push(o); parts.push(o) }
              if (v19Visible(c.fills).length) { c.strokes = []; parts.push(c) }
            } else parts.push(c)
          })
          var flat = figma.flatten(parts, comp); flats.push(flat)
          var after = flat.absoluteBoundingBox
          if (!before || !after || Math.abs(before.width - after.width) > 0.75 || Math.abs(before.height - after.height) > 0.75) throw new Error('shape check failed (' + (before ? Math.round(before.width * 10) / 10 + '×' + Math.round(before.height * 10) / 10 : '?') + ' → ' + (after ? Math.round(after.width * 10) / 10 + '×' + Math.round(after.height * 10) / 10 : '?') + '), icon left as it was')
          flat.x += before.x - after.x; flat.y += before.y - after.y // same place as the original drawing
          var main = ki === keys.length - 1
          flat.name = main ? 'Icon' : 'Icon secondary'; flat.strokes = []; flat.fills = [v19Bound(T, def)]
          flat.opacity = k > 0 && k < 1 ? k : 1
          flat.constraints = { horizontal: 'SCALE', vertical: 'SCALE' }
        })
        shapes.forEach(function (n) { if (!n.removed) n.remove() })
        made.forEach(function (o) { try { if (!o.removed) o.remove() } catch (x) {} })
        L.rebuilt++
      } catch (e) {
        flats.forEach(function (f) { try { if (!f.removed) f.remove() } catch (x) {} })
        made.forEach(function (o) { try { if (!o.removed) o.remove() } catch (x) {} })
        if (L.failed.length < 40) L.failed.push(set.name + ' · ' + comp.name + ': ' + ((e && e.message) || e)); L.failedCount = (L.failedCount || 0) + 1
      }
    }
    // never grind through a whole library that keeps failing: stop after the first sets and report why
    if (apply && !L.rebuilt && (L.failedCount || 0) >= 30) throw new Error('Stopped: the first ' + L.failedCount + ' icons could not be rebuilt safely, so nothing was changed. Example: ' + L.failed[0])
    if (i % 10 === 9) { progress('Icons ' + (i + 1) + ' / ' + sets.length, Math.round(100 * (i + 1) / sets.length)); await tick() }
  }
  if (apply) { S = await v19State(); S.lib.next = end; S.lib.done = end >= sets.length; await v19SetState(S) }
  var agg = (await figma.clientStorage.getAsync(v19Key('lib:' + (apply ? 'apply' : 'preview')))) || { sets: sets.length, variants: 0, toRebuild: 0, rebuilt: 0, already: 0, skipped: [], failed: [] }
  if (!apply) agg = L; else { ['variants', 'toRebuild', 'rebuilt', 'already'].forEach(function (k) { agg[k] += L[k] }); agg.failedCount = (agg.failedCount || 0) + (L.failedCount || 0); agg.skipped = agg.skipped.concat(L.skipped).slice(0, 80); agg.failed = agg.failed.concat(L.failed).slice(0, 80) }
  await figma.clientStorage.setAsync(v19Key('lib:' + (apply ? 'apply' : 'preview')), agg)
  return { next: end, total: sets.length, done: !apply || end >= sets.length, toRebuild: L.toRebuild, rebuilt: L.rebuilt, skipped: L.skipped.length, failed: L.failedCount || 0, empty: L.empty }
}

async function v19Report(kind) {
  var pages = [], comps = [], icons = { total: 0, ok: 0, toFix: 0, oldVariable: 0, perLayer: 0, invisible: 0, rawColour: 0, unresolved: 0, labelRule: 0 }, map = {}
  for (var i = 0; i < figma.root.children.length; i++) {
    var r = await figma.clientStorage.getAsync(v19Key('page:' + figma.root.children[i].id))
    if (!r) continue
    pages.push({ page: r.page, components: r.components.length, needsWork: r.components.filter(function (c) { return c.issues.length }).length, icons: r.icons.total, iconsToFix: r.icons.toFix, partial: r.partial, failed: r.failed })
    r.components.forEach(function (c) { c.page = r.page; comps.push(c) })
    for (var k in icons) icons[k] += r.icons[k] || 0
    for (var m in r.icons.map) map[m] = (map[m] || 0) + r.icons.map[m]
  }
  var by = { Linked: 0, 'Needs work': 0 }; comps.forEach(function (c) { by[c.verdict]++ })
  return { tool: 'Oblivion icons + token links v19', kind: kind, file: figma.root.name, date: new Date().toISOString(), summary: { components: comps.length, verdicts: by, icons: icons },
    iconTokenMap: map, library: await figma.clientStorage.getAsync(v19Key('lib:preview')), libraryApplied: await figma.clientStorage.getAsync(v19Key('lib:apply')), state: await v19State(), pages: pages,
    components: comps.sort(function (a, b) { return (a.verdict === b.verdict ? 0 : a.verdict === 'Needs work' ? -1 : 1) || a.page.localeCompare(b.page) }) }
}
// ==V19I-END==
// ==V20-BEGIN==
var V20_CATS = ["Essential", "Arrows", "Users", "Emails & messages", "Notifications", "Call", "Search", "Settings", "Security", "Files", "Archive & saved", "Content & editing", "Text & typography", "Design tools", "Grid & layout", "Video, audio & image", "Computers & devices", "Programming", "AI", "Business", "Money", "Shop", "Delivery", "Crypto & companies", "Location", "Buildings", "Car & transport", "Time", "Weather", "School & learning", "Support & feedback", "Astrology", "Christmas"]
var V20_MAP = {"archive-add":10,"archive-minus":10,"archive-slash":10,"archive-tick":10,"archive":10,"book-saved":10,"book-square":10,"receipt-square":10,"save-2":10,"save-add":10,"save-minus":10,"save-remove":10,"arrange-horizontal-circle":1,"arrange-horizontal-square":1,"arrange-horizontal":1,"arrange-vertical-circle":1,"arrange-vertical-square":1,"arrange-vertical":1,"arrow-circle-down-2":1,"arrow-circle-down":1,"arrow-circle-left-2":1,"arrow-circle-left":1,"arrow-circle-right-2":1,"arrow-circle-right":1,"arrow-circle-up-2":1,"arrow-circle-up":1,"arrow-down-2":1,"arrow-down-3":1,"arrow-down":1,"arrow-forward-square":1,"arrow-forward":1,"arrow-left-2":1,"arrow-left-3":1,"arrow-left":1,"arrow-right-2":1,"arrow-right-3":1,"arrow-right":1,"arrow-rotate-left":1,"arrow-rotate-right":1,"arrow-square-down":1,"arrow-square-left":1,"arrow-square-right":1,"arrow-square-up":1,"arrow-swap-horizontal":1,"arrow-swap-vertical":1,"arrow-up-2":1,"arrow-up-3":1,"arrow-up":1,"back-square":1,"back":1,"convert":1,"export-circle":1,"export-curve":1,"export-square":1,"export":1,"import-circle":1,"import-curve":1,"import-square":1,"import":1,"login-curve":1,"login":1,"logout-curve":1,"logout":1,"receive-square-2":1,"receive-square":1,"receive":1,"refresh-2":1,"refresh-circle":1,"refresh-left-square":1,"refresh-right-square":1,"refresh-square":1,"refresh":1,"repeat-circle":1,"repeat":1,"transmit-sqaure-2":1,"transmit-square":1,"transmit":1,"aquarius":31,"gemini-2":31,"gemini":31,"man":31,"sagittarius":31,"woman":31,"bank":25,"building-3":25,"building-4":25,"building":25,"buildings-2":25,"buildings":25,"buliding":25,"courthouse":25,"hospital":25,"house-2":25,"house":25,"activity":19,"chart-1":19,"chart-2":19,"chart-21":19,"chart-fail":19,"chart-success":19,"chart":19,"diagram":19,"favorite-chart":19,"graph":19,"hashtag-square":19,"health":19,"home-hashtag":19,"home-trend-down":19,"home-trend-up":19,"personalcard":19,"presention-chart":19,"status-up":19,"trend-down":19,"trend-up":19,"call-add":5,"call-calling":5,"call-incoming":5,"call-minus":5,"call-outgoing":5,"call-received":5,"call-remove":5,"call-slash":5,"call":5,"airplane-square":26,"airplane":26,"bus":26,"car":26,"driving":26,"gas-station":26,"ship":26,"smart-car":26,"airdrop":16,"airpod":16,"airpods":16,"bluetooth-2":16,"bluetooth-circle":16,"bluetooth-rectangle":16,"bluetooth":16,"cloud-add":16,"cloud-change":16,"cloud-connection":16,"cloud-remove":16,"cpu-charge":16,"cpu-setting":16,"cpu":16,"devices":16,"driver-2":16,"driver-refresh":16,"driver":16,"electricity":16,"external-drive":16,"folder-connection":16,"game":16,"gameboy":16,"headphone":16,"headphones":16,"keyboard-open":16,"keyboard":16,"microscope":16,"mirroring-screen":16,"mobile":16,"monitor-mobbile":16,"monitor-recorder":16,"monitor":16,"mouse":16,"music-play":16,"printer-slash":16,"printer":16,"ram-2":16,"ram":16,"simcard-1":16,"simcard-2":16,"simcard":16,"speaker":16,"table-lamp":16,"watch-status":16,"watch":16,"weight-meter":16,"wrist-clock":16,"archive-book":11,"bill":11,"clipboard-close":11,"clipboard-export":11,"clipboard-import":11,"clipboard-text":11,"clipboard-tick":11,"copyright":11,"creative-commons":11,"document-cloud":11,"document-copy":11,"document-download":11,"document-favorite":11,"document-filter":11,"document-forward":11,"document-like":11,"document-previous":11,"document-sketch":11,"document-text-1":11,"document-text":11,"document-upload":11,"document":11,"edit-2":11,"edit":11,"menu-board":11,"note-1":11,"note-add":11,"note-favorite":11,"note-remove":11,"note-text":11,"note":11,"stickynote":11,"task-square":11,"task":11,"aave":23,"android":23,"ankr":23,"apple":23,"augur":23,"autonio":23,"avalanche":23,"be":23,"binance-coin":23,"binance-usd":23,"bitcoin":23,"blogger":23,"bootstrap":23,"cardano":23,"celo":23,"celsius":23,"chainlink":23,"civic":23,"dai":23,"dash":23,"decred":23,"dent":23,"dribbble":23,"dropbox":23,"educare":23,"emercoin":23,"enjin-coin":23,"eos":23,"ethereum-classic":23,"ethereum":23,"facebook":23,"figma-1":23,"figma":23,"framer":23,"ftx-token":23,"google-drive":23,"google-play":23,"google":23,"harmony":23,"hedera-hashgraph":23,"hex":23,"html-3":23,"html-5":23,"huobi-token":23,"icon":23,"illustrator":23,"iost":23,"java-script":23,"js":23,"kyber-network":23,"litecoin":23,"maker":23,"messenger":23,"monero":23,"nebulas":23,"nem":23,"nexo":23,"ocean-protocol":23,"okb":23,"okru":23,"ontology":23,"paypal":23,"photoshop":23,"polkadot":23,"polygon":23,"polyswarm":23,"python":23,"quant":23,"shutterstock":23,"siacoin":23,"slack":23,"snapchat":23,"solana":23,"spotify":23,"stacks":23,"stellar":23,"tenx":23,"tether":23,"the-graph":23,"theta":23,"thorchain":23,"trello":23,"triangle-logo":23,"trontron":23,"twitch":23,"ui-8":23,"usd-coin":23,"velas":23,"vibe":23,"wanchain-1":23,"wanchain":23,"whatsapp":23,"windows":23,"wing":23,"xd":23,"xiaomi":23,"xrp":23,"youtube":23,"zel":23,"zoom":23,"bitcoin-card":23,"bitcoin-convert":23,"bitcoin-refresh":23,"buy-crypto":23,"card-coin":23,"trade":23,"i-3-dcube-scan":22,"i-3-drotate":22,"i-3-dsquare":22,"box-1":22,"box-add":22,"box-remove":22,"box-search":22,"box-tick":22,"box-time":22,"box":22,"convert-3-dcube":22,"truck-fast":22,"truck-remove":22,"truck-tick":22,"truck-time":22,"truck":22,"additem":13,"backward-item":13,"bezier":13,"blend-2":13,"blend":13,"blur":13,"brush-2":13,"brush-3":13,"brush-big":13,"brush-square":13,"brush":13,"bucket-circle":13,"bucket-square":13,"bucket":13,"chemical-glass":13,"color-swatch":13,"colorfilter":13,"colors-square":13,"component":13,"copy-success":13,"copy":13,"designtools":13,"eraser":13,"forward-item":13,"layer":13,"lifebuoy":13,"magicpen":13,"main-component":13,"mask-left":13,"mask-right":13,"mask":13,"omega-circle":13,"omega-square":13,"paintbucket":13,"path-tool-2":13,"path-tool-square":13,"path-tool":13,"pen-add":13,"pen-close":13,"pen-remove":13,"pen-tool-2":13,"pen-tool":13,"recovery-convert":13,"ruler-pen":13,"ruler":13,"scissor":13,"shapes-1":13,"shapes":13,"size":13,"device-message":3,"direct-inbox":3,"direct-normal":3,"direct-notification":3,"direct-send":3,"direct":3,"directbox-default":3,"directbox-notif":3,"directbox-receive":3,"directbox-send":3,"message-2":3,"message-add-1":3,"message-add":3,"message-circle":3,"message-edit":3,"message-favorite":3,"message-minus":3,"message-notif":3,"message-remove":3,"message-search":3,"message-square":3,"message-text-1":3,"message-text":3,"message-tick":3,"message-time":3,"message":3,"messages-1":3,"messages-2":3,"messages-3":3,"messages":3,"sms-edit":3,"sms-notification":3,"sms-search":3,"sms-star":3,"sms-tracking":3,"sms":3,"i-3-dcube":0,"add-circle":0,"add-square":0,"add":0,"archive-box":0,"autobrightness":0,"battery-charging":0,"battery-disable":0,"battery-empty-1":0,"battery-empty":0,"battery-full":0,"box-2":0,"broom":0,"bubble":0,"cake":0,"cd":0,"chart-circle":0,"chrome":0,"close-circle":0,"close-square":0,"coffee":0,"computing":0,"crown-1":0,"crown":0,"cup":0,"danger":0,"diamonds":0,"discover":0,"emoji-happy":0,"emoji-normal":0,"emoji-sad":0,"filter-add":0,"filter-edit":0,"filter-remove":0,"filter-search":0,"filter-square":0,"filter-tick":0,"filter":0,"flag-2":0,"flag":0,"flash-circle":0,"flash-slash":0,"flash":0,"forbidden-2":0,"forbidden":0,"ghost":0,"glass":0,"grammerly":0,"hamberger-menu":0,"happyemoji":0,"home-2":0,"home-3":0,"home-wifi":0,"home":0,"info-circle":0,"information":0,"instagram":0,"judge":0,"lamp":0,"level":0,"milk":0,"minus-cirlce":0,"minus-square":0,"minus":0,"mirror":0,"more-circle":0,"more-square":0,"mouse-circle":0,"mouse-square":0,"pet":0,"pointer":0,"rank":0,"reserve":0,"safe-home":0,"send-2":0,"send":0,"share":0,"signpost":0,"slash":0,"slider":0,"smart-home":0,"sort":0,"sound":0,"speedometer":0,"status":0,"sticker":0,"story":0,"tag-cross":0,"tag-right":0,"tick-circle":0,"tick-square":0,"trash":0,"tree":0,"triangle":0,"trush-square":0,"verify":0,"warning-2":0,"weight":0,"wifi-square":0,"wifi":0,"folder-2":9,"folder-add":9,"folder-cloud":9,"folder-cross":9,"folder-favorite":9,"folder-minus":9,"folder-open":9,"folder":9,"i-3-square":14,"align-bottom":14,"align-horizontally":14,"align-left":14,"align-right":14,"align-top":14,"align-vertically":14,"convertshape-2":14,"convertshape":14,"crop":14,"element-2":14,"element-3":14,"element-4":14,"element-equal":14,"element-plus":14,"element":14,"fatrows":14,"format-circle":14,"format-square":14,"grid-1":14,"grid-2":14,"grid-3":14,"grid-4":14,"grid-5":14,"grid-6":14,"grid-7":14,"grid-8":14,"grid-9":14,"grid-edit":14,"grid-eraser":14,"grid-lock":14,"kanban":14,"maximize-1":14,"maximize-2":14,"maximize-3":14,"maximize-4":14,"maximize":14,"rotate-left":14,"rotate-right":14,"row-horizontal":14,"row-vertical":14,"slider-horizontal-1":14,"slider-horizontal":14,"slider-vertical-1":14,"slider-vertical":14,"arrow-square":24,"arrow":24,"direct-down":24,"direct-left":24,"direct-right":24,"direct-up":24,"global-edit":24,"global-refresh":24,"global-search":24,"global":24,"gps-slash":24,"gps":24,"location-add":24,"location-cross":24,"location-discover":24,"location-minus":24,"location-slash":24,"location-tick":24,"location":24,"map-1":24,"map":24,"picture-frame":24,"radar-2":24,"radar":24,"route-square":24,"routing-2":24,"routing":24,"card-add":20,"card-edit":20,"card-pos":20,"card-receive":20,"card-remove-1":20,"card-remove":20,"card-send":20,"card-slash":20,"card-tick-1":20,"card-tick":20,"card":20,"cards":20,"chart-square":20,"coin-1":20,"coin":20,"convert-card":20,"discount-circle":20,"discount-shape":20,"dollar-circle":20,"dollar-square":20,"empty-wallet-add":20,"empty-wallet-change":20,"empty-wallet-remove":20,"empty-wallet-tick":20,"empty-wallet-time":20,"empty-wallet":20,"math":20,"money-2":20,"money-3":20,"money-4":20,"money-add":20,"money-archive":20,"money-change":20,"money-forbidden":20,"money-recive":20,"money-remove":20,"money-send":20,"money-tick":20,"money-time":20,"money":20,"moneys":20,"percentage-circle":20,"percentage-square":20,"receipt-1":20,"receipt-21":20,"receipt-2":20,"receipt-add":20,"receipt-discount":20,"receipt-disscount":20,"receipt-edit":20,"receipt-item":20,"receipt-minus":20,"receipt-search":20,"receipt-text":20,"receipt":20,"security-card":20,"strongbox-2":20,"strongbox":20,"table-document":20,"tag-2":20,"tag":20,"ticket-2":20,"ticket-discount":20,"ticket-expired":20,"ticket-star":20,"ticket":20,"transaction-minus":20,"wallet-1":20,"wallet-2":20,"wallet-3":20,"wallet-add-1":20,"wallet-add":20,"wallet-check":20,"wallet-minus":20,"wallet-money":20,"wallet-remove":20,"wallet-search":20,"wallet":20,"lamp-charge":4,"lamp-on":4,"lamp-slash":4,"notification-1":4,"notification-bing":4,"notification-circle":4,"notification-favorite":4,"notification-status":4,"notification":4,"code-1":17,"code-circle":17,"code":17,"command-square":17,"command":17,"data-2":17,"data":17,"document-code-2":17,"document-code":17,"hashtag-down":17,"hashtag-up":17,"hashtag":17,"hierarchy-2":17,"hierarchy-3":17,"hierarchy-square-2":17,"hierarchy-square-3":17,"hierarchy-square":17,"hierarchy":17,"message-programming":17,"mobile-programming":17,"programming-arrow":17,"programming-arrows":17,"scroll":17,"sidebar-bottom":17,"sidebar-left":17,"sidebar-right":17,"sidebar-top":17,"award":29,"book-1":29,"book":29,"bookmark-2":29,"bookmark":29,"briefcase":29,"brifecase-cross":29,"brifecase-tick":29,"brifecase-timer":29,"calculator":29,"clipboard":29,"gift":29,"notepad-2":29,"notepad":29,"teacher":29,"search-favorite-1":6,"search-favorite":6,"search-normal-1":6,"search-normal":6,"search-status-1":6,"search-status":6,"search-zoom-in-1":6,"search-zoom-in":6,"search-zoom-out-1":6,"search-zoom-out":6,"alarm":8,"brodcast":8,"check":8,"eye-slash":8,"eye":8,"finger-cricle":8,"finger-scan":8,"key-square":8,"key":8,"lock-1":8,"lock-circle":8,"lock-slash":8,"lock":8,"password-check":8,"scan-barcode":8,"scan":8,"scanner":8,"scanning":8,"security-safe":8,"security-user":8,"security":8,"shield-cross":8,"shield-search":8,"shield-security":8,"shield-slash":8,"shield-tick":8,"shield":8,"unlock":8,"candle-2":7,"candle":7,"category-2":7,"category":7,"menu":7,"more-2":7,"more":7,"setting-2":7,"setting-3":7,"setting-4":7,"setting-5":7,"setting":7,"settings":7,"toggle-off-circle":7,"toggle-off":7,"toggle-on-circle":7,"toggle-on":7,"bag-2":21,"bag-cross-1":21,"bag-cross":21,"bag-happy":21,"bag-tick-2":21,"bag-tick":21,"bag-timer":21,"bag":21,"barcode":21,"shop-add":21,"shop-remove":21,"shop":21,"shopping-bag":21,"shopping-cart":21,"i-24-support":30,"dislike":30,"heart-add":30,"heart-circle":30,"heart-edit":30,"heart-remove":30,"heart-search":30,"heart-slash":30,"heart-tick":30,"heart":30,"like-1":30,"like-dislike":30,"like-shapes":30,"like-tag":30,"like":30,"lovely":30,"magic-star":30,"medal-star":30,"medal":30,"message-question":30,"ranking":30,"smileys":30,"star-1":30,"star-slash":30,"star":30,"unlimited":30,"calendar-1":27,"calendar-2":27,"calendar-add":27,"calendar-circle":27,"calendar-edit":27,"calendar-remove":27,"calendar-search":27,"calendar-tick":27,"calendar":27,"clock":27,"security-time":27,"timer-1":27,"timer-pause":27,"timer-start":27,"timer":27,"attach-circle":12,"attach-square":12,"eraser-square":12,"firstline":12,"language-circle":12,"language-square":12,"layout-maximize":12,"link-1":12,"link-2":12,"link-21":12,"link-circle":12,"link-square":12,"link":12,"paperclip-2":12,"paperclip":12,"pharagraphspacing":12,"quote-down-circle":12,"quote-down-square":12,"quote-down":12,"quote-up-circle":12,"quote-up-square":12,"quote-up":12,"smallcaps":12,"text-block":12,"text-bold":12,"text-italic":12,"text-underline":12,"text":12,"textalign-center":12,"textalign-justifycenter":12,"textalign-justifyleft":12,"textalign-justifyright":12,"textalign-left":12,"textalign-right":12,"translate":12,"people":2,"profile-2-user":2,"profile-add":2,"profile-circle":2,"profile-delete":2,"profile-remove":2,"profile-tick":2,"profile":2,"tag-user":2,"user-add":2,"user-cirlce-add":2,"user-edit":2,"user-minus":2,"user-octagon":2,"user-remove":2,"user-search":2,"user-square":2,"user-tag":2,"user-tick":2,"user":2,"audio-square":15,"backward-10-seconds":15,"backward-15-seconds":15,"backward-5-seconds":15,"backward":15,"camera-slash":15,"camera":15,"cut":15,"forward-10-seconds":15,"forward-15-seconds":15,"forward-5-seconds":15,"forward":15,"gallery-add":15,"gallery-edit":15,"gallery-export":15,"gallery-favorite":15,"gallery-import":15,"gallery-remove":15,"gallery-slash":15,"gallery-tick":15,"gallery":15,"image":15,"maximize-circle":15,"microphone-2":15,"microphone-slash-1":15,"microphone-slash":15,"microphone":15,"mini-music-sqaure":15,"music-circle":15,"music-dashboard":15,"music-filter":15,"music-library-2":15,"music-playlist":15,"music-square-add":15,"music-square-remove":15,"music-square-search":15,"music-square":15,"music":15,"musicnote":15,"next":15,"note-square":15,"pause-circle":15,"pause":15,"play-add":15,"play-circle":15,"play-cricle":15,"play-remove":15,"play":15,"previous":15,"radio":15,"record-circle":15,"record":15,"repeate-music":15,"repeate-one":15,"screenmirroring":15,"shuffle":15,"stop-circle":15,"stop":15,"subtitle":15,"video-add":15,"video-circle":15,"video-horizontal":15,"video-octagon":15,"video-play":15,"video-remove":15,"video-slash":15,"video-square":15,"video-tick":15,"video-time":15,"video-vertical":15,"video":15,"voice-cricle":15,"voice-square":15,"volume-cross":15,"volume-high":15,"volume-low-1":15,"volume-low":15,"volume-mute":15,"volume-slash":15,"volume-up":15,"volume":15,"cloud-cross":28,"cloud-drizzle":28,"cloud-fog":28,"cloud-lightning":28,"cloud-minus":28,"cloud-notif":28,"cloud-plus":28,"cloud-snow":28,"cloud-sunny":28,"cloud":28,"drop":28,"flashy":28,"moon":28,"sun-1":28,"sun-fog":28,"sun":28,"wind-2":28,"wind":28,"ai-ac":18,"ai-add":18,"ai-antenna":18,"ai-commentary":18,"ai-fuel-tank":18,"ai-heart-square":18,"ai-homepage":18,"ai-hospital":18,"ai-housing":18,"ai-landscape":18,"ai-loveletter":18,"ai-record-video":18,"ai-sand-timer":18,"ai-send-message":18,"ai-shape-triangle":18,"ai-syringe":18,"ai-tag-price":18,"ai-tools":18,"ai-users":18,"ai-water-cycle":18,"ai-weight":18,"enhance-prize":18,"enhance-user-ai":18,"musical-note-ai":18,"smart-bag":18,"smart-cursor":18,"smart-lock-ai":18,"arrow-back":1,"arrow-down-01":1,"arrow-down-02":1,"arrow-down-03":1,"arrow-down-04":1,"arrow-left-01":1,"arrow-left-02":1,"arrow-left-03":1,"arrow-left-04":1,"arrow-right-01":1,"arrow-right-02":1,"arrow-right-03":1,"arrow-right-04":1,"arrow-swap-01":1,"arrow-swap-02":1,"arrow-swap-03":1,"arrow-transfer-01":1,"arrow-transfer-02":1,"arrow-up-01":1,"arrow-up-02":1,"arrow-up-03":1,"arrow-up-04":1,"convert-arrow":1,"export-arrow-01":1,"export-arrow-02":1,"export-circle-01":1,"export-circle-02":1,"import-arrow-01":1,"import-arrow-02":1,"import-circle-01":1,"import-circle-02":1,"login-01":1,"login-02":1,"logout-01":1,"logout-02":1,"receive-square-01":1,"receive-square-02":1,"received":1,"redo-arrow":1,"refresh-arrow-01":1,"refresh-arrow-02":1,"refresh-left":1,"refresh-right":1,"repeat-arrow":1,"send-square-01":1,"send-square-02":1,"swap-horizontal-01":1,"swap-horizontal-02":1,"swap-horizontal-03":1,"undo-arrow":1,"building-5":25,"chart-3":19,"presentation-chart":19,"angel-1":32,"angel-2":32,"ball-10":32,"ball-11":32,"ball-12":32,"ball-13":32,"ball-14":32,"ball-16":32,"ball-19":32,"ball-20":32,"ball-21":32,"ball-22":32,"ball-23":32,"ball-25":32,"ball-26":32,"ball-27":32,"ball-28":32,"ball-29":32,"ball-2":32,"ball-3":32,"ball-4":32,"ball-5":32,"ball-6":32,"ball-7":32,"ball-8":32,"ball-9":32,"balll-24":32,"baloons-1":32,"bell-2":32,"bell":32,"birds":32,"booking-snow":32,"cake-4":32,"calendar-3":32,"calendar-4":32,"calendar-christmas":32,"calendar-tree":32,"candy-1":32,"candy-2":32,"candy-3":32,"candy-cane-3":32,"candy-cane-6":32,"candy-cane-7":32,"candy-cane":32,"candy":32,"christmas-bell":32,"christmas-bow":32,"christmas-card":32,"christmas-house":32,"christmas-shoes":32,"christmas-sweater":32,"christmas-tree":32,"christmas-wreath":32,"clock-2":32,"decor":32,"deer":32,"email-snow":32,"fire-11":32,"fire-9":32,"fire":32,"fireworks-2":32,"fireworks-3":32,"fireworks-7":32,"fireworks":32,"gift-11":32,"gift-13":32,"gift-14":32,"gift-15":32,"gift-16":32,"gift-17":32,"gift-18":32,"gift-20":32,"gift-21":32,"gift-3":32,"gift-4":32,"gift-5":32,"gift-6":32,"gift-7":32,"gift-9":32,"gift-bag":32,"gift-cupcake":32,"hanging-ornament":32,"hat-3":32,"hat":32,"ho-ho-ho":32,"holiday-icons":32,"horseshoe":32,"lamp-christmas":32,"lantern-star":32,"lollipop":32,"magic-wand":32,"magic":32,"mistletoe":32,"mitten":32,"paper-1":32,"paper-3":32,"party-hat":32,"party-popper":32,"reindeer-antlers":32,"reindeer-arch":32,"reindeer-face":32,"santa-2":32,"santa-face":32,"santa-hat":32,"santa-mouth":32,"santa":32,"serving-dome":32,"shop-gift":32,"shop-snow":32,"ski":32,"sleigh-2":32,"sleigh-3":32,"snow-10":32,"snow-11":32,"snow-12":32,"snow-13":32,"snow-14":32,"snow-15":32,"snow-16":32,"snow-2":32,"snow-3":32,"snow-4":32,"snow-5":32,"snow-8":32,"snow-9":32,"snow":32,"snowman-2":32,"snowman-3":32,"snowman-5":32,"snowman-6":32,"snowman-7":32,"snowman":32,"socks-2":32,"socks":32,"sparkler":32,"star-2":32,"star-3":32,"star-4":32,"star-6":32,"star-garland":32,"stars":32,"stick-2":32,"stick-3":32,"stick":32,"toy-2":32,"toy-3":32,"toy-4":32,"toy-5":32,"toy-6":32,"toy-9":32,"tree-2":32,"tree-3":32,"winter-boots":32,"winter-mitten":32,"winter-pattern":32,"zipline":32,"gift-10":32,"gift-2":32,"hat-2":32,"socks-3":32,"ball-15":32,"christmas-ball-05":32,"fire-10":32,"snowman-1":32,"candy-cane-8":32,"fireworks-7celebration-festivity-event-party-display-explosions":32,"mitten-2":32,"monitor-mobile":16,"telescope":16,"document-normal":11,"document-text-2":11,"aave-(aave)":23,"ankr-(ankr)":23,"augur-(rep)":23,"autonio-(niox)":23,"avalanche-avax":23,"behance":23,"binance-coin-(bnb)":23,"binance-usd-busd":23,"bitcoin-(btc)":23,"cardano-(ada)":23,"celo-celo":23,"celsius-(cel)-":23,"chainlink-(link)":23,"civic-cvc":23,"dai-(dai)":23,"dash-dash-navigation-control-speed-transportation-route":23,"decred-(dcr)":23,"dent-dental-care-toothbrush-oral-hygiene-checkup-smile":23,"educare-(ekt)":23,"emercoin-(emc)":23,"enjin-coin-(enj)":23,"eos-(eos)":23,"ethereum-(eth)":23,"ethereum-classic-(etc)":23,"figma-circle":23,"ftx-token-(ftt)":23,"harmony-(one)":23,"hedera-hashgraph-(hbar)":23,"hex-(hex)":23,"huobi-token-(ht)":23,"icon-(icx)":23,"iost-iost":23,"javascript":23,"kyber-network-(knc)":23,"litecoin(ltc)":23,"maker-(mkr)":23,"monero-(xmr)":23,"nebulas-(nas)":23,"nem-(xem)":23,"nexo-nexo":23,"ocean-protocol-ocean":23,"ok-app":23,"okb-(okb)":23,"ontology-knowledge-structure-concept-map-semantics-information":23,"polkadot-(dot)":23,"polygon-(matic)":23,"polyswarm-(nct)":23,"quant-(qnt)":23,"siacoin-(sc)":23,"solana-(sol)":23,"stacks-stx":23,"stellar-(xlm)":23,"tenx-(pay)":23,"tether-usdt":23,"the-graph-(grt)":23,"theta-(theta)":23,"thorchain-(rune)":23,"trontron-(trx)":23,"ui8":23,"usd-coin-(usdc)":23,"velas-(vlx)":23,"vibe-(vibe)":23,"vuesax":23,"wanchain-(wan)-1":23,"wanchain-(wan)":23,"wing-wing-fly-flight-aircraft-aerodynamics-wingspan":23,"xrp-(xrp)":23,"zel-(zel)":23,"avalanche-(avax)":23,"binance-usd-(busd)":23,"celo-(celo)":23,"civic-(cvc)":23,"dash-(dash)":23,"dent-(dent)":23,"icon-icx":23,"iost-(iost)":23,"monero-xmr":23,"ocean-protocol-(ocean)":23,"ontology-ontology-knowledge-structure-concept-map-data-relationships":23,"polkadot-dot":23,"tether-(usdt)":23,"vibe-vibe":23,"wing-(wing)":23,"xrp-xrp-cryptocurrency-digital-asset-blockchain-payment-transactions":23,"ankr-ankr":23,"dash-dash":23,"dent-dental-care-oral-health-toothbrush-teeth-cleaning":23,"hex-hex":23,"huobi-token-ht":23,"maker-mkr":23,"nexo-(nexo)":23,"ontology-(ont)":23,"solana-sol":23,"trontron-trx":23,"wing-wing-flight-aviation-aircraft-freedom-soar":23,"xrp-xrp":23,"celsius-(cel)":23,"dent-dental-care-tooth-health-hygiene-checkup":23,"emercoin-emc":23,"ethereum-eth":23,"tenx-pay":23,"wing-wing":23,"ontology-knowledge-structure-concept-map-relationship-data-model":23,"stellar-xlm":23,"dent-dental-care-tooth-hygiene-oral-health-cleaning":23,"ontology-knowledge-structure-concept-mapping-semantic-relation-data-model":23,"wing-wing-flight-aerodynamics-transportation-freedom-aviation":23,"3d-cube-scan":22,"3d-rotate":22,"3d-square":22,"convert-3d-cube":22,"add-item":13,"mask-1":13,"mask-2":13,"paint-brush-2":13,"paint-brush":13,"paint-roller":13,"path-2":13,"path-square":13,"path":13,"chatbox":3,"conversation-box":3,"message-bubble":3,"messages-bubbles-2":3,"3dcube":0,"battery-2bars":0,"happy":0,"minus-circle":0,"trash-square":0,"3square":14,"align-left-2":14,"align-top-2":14,"grid-add":14,"grid-equal":14,"grids-4":14,"layout-adjust":14,"left-bar-grid":14,"left-sidebar-grid":14,"top-bottom-grid":14,"receipt-2-1":20,"notification-2":4,"book-open":29,"note-2":29,"search":6,"finger-circle":8,"padlock":8,"3-dots-more":7,"24-support":30,"ranking-2":30,"calendar-date":27,"hourglass":27,"link-3":12,"link-4":12,"paragraphspacing":12,"profile-2user":2,"user-circle-add":2,"user-hexagon":2,"mini-music-square":15,"play-circle-1":15,"voice-circle":15,"repeat-music":15,"snowflake":28}
// ═════════════════════════════════════════════════════════════
// ICONS PAGE LAYOUT (v20)
//  Gives ❖ Icons the same look as the other component pages: the page frame, the
//  structural-component-header (title "Icons" + description) and one section per Iconsax
//  category, each icon set in a tile with its name under it. Brands, flags, payment and other
//  multi-colour sets go in their own section at the end.
//  Only moves the icon sets into the new frame: nothing is redrawn, renamed or deleted, and
//  instances elsewhere keep working. Layout and tokens are copied from a real page (Button).
//  Low memory: one page loaded for reference, small batches, no walk into instances.
// ═════════════════════════════════════════════════════════════
var V20_STORE = 'ob-iconpage20-v1'
var V20_SPECIAL = /^(flags?|payment icons?|snow|logos?|brands?)$/i
var V20_SPECIAL_LABEL = 'Brands, flags & payment'
var V20_OTHER_LABEL = 'Other icons'
function v20Key() { return V20_STORE + ':' + figma.root.id }
async function v20State() { return (await figma.clientStorage.getAsync(v20Key())) || null }
async function v20SetState(s) { await figma.clientStorage.setAsync(v20Key(), s) }
async function v20Reset() { await figma.clientStorage.deleteAsync(v20Key()) }
function v20IconsPage() { return figma.root.children.find(function (p) { return /^\s*❖\s*icons\s*$/i.test(p.name) || /^\s*icon\s*2\s*$/i.test(p.name) }) }
var V20_TOK = null
function v20Cat(name) {
  var n = String(name).trim().toLowerCase().replace(/[\s_]+/g, '-')
  if (V20_MAP[n] !== undefined) return V20_CATS[V20_MAP[n]]
  var m = n.replace(/-?\d+$/, '')
  if (V20_MAP[m] !== undefined) return V20_CATS[V20_MAP[m]]
  if (!V20_TOK) {
    var cnt = {}
    Object.keys(V20_MAP).forEach(function (k) { var t = k.split('-')[0]; cnt[t] = cnt[t] || {}; cnt[t][V20_MAP[k]] = (cnt[t][V20_MAP[k]] || 0) + 1 })
    V20_TOK = {}
    Object.keys(cnt).forEach(function (t) { var best = null, tot = 0; for (var c in cnt[t]) { tot += cnt[t][c]; if (best === null || cnt[t][c] > cnt[t][best]) best = c } if (tot >= 2 && cnt[t][best] / tot >= 0.6) V20_TOK[t] = V20_CATS[best] })
  }
  var t0 = m.split('-')[0]
  if (V20_TOK[t0]) return V20_TOK[t0]
  return V20_OTHER_LABEL
}
function v20IsSpecial(set) { return V20_SPECIAL.test(set.name.trim()) || !set.children.some(function (c) { return /Style\s*=/i.test(c.name) }) }
function v20Texts(root, depth) {
  var out = [], stack = [[root, 0]]
  while (stack.length) {
    var it = stack.pop(), n = it[0]
    if (n.type === 'TEXT') { out.push(n); continue }
    if (n.type === 'INSTANCE' && n !== root) continue
    if (it[1] < depth && n.children) for (var i = 0; i < n.children.length; i++) stack.push([n.children[i], it[1] + 1])
  }
  return out
}
function v20Size(t) { return t.fontSize === figma.mixed ? 0 : t.fontSize }
// finds a real component page with the standard header, its page frame and a section to copy
async function v20FindRef(iconsPage) {
  var pages = figma.root.children.filter(function (p) { return p !== iconsPage && /^\s*❖/.test(p.name) })
  pages.sort(function (a, b) { return (/^\s*❖\s*button\s*$/i.test(b.name) ? 1 : 0) - (/^\s*❖\s*button\s*$/i.test(a.name) ? 1 : 0) })
  for (var pi = 0; pi < pages.length && pi < 8; pi++) {
    var p = pages[pi]
    await p.loadAsync()
    var level = p.children.slice(), header = null, mainChecks = 0
    for (var d = 0; d < 3 && !header && level.length; d++) {
      var nextLevel = []
      for (var i = 0; i < level.length && !header && i < 600; i++) {
        var n = level[i]
        if (n.type === 'INSTANCE') {
          if (/structural-component-header/i.test(n.name)) header = n
          else if (mainChecks < 30) { mainChecks++; var mc = null; try { mc = await v9Timeout(n.getMainComponentAsync(), 3000, null) } catch (e) {} if (mc && (/structural-component-header/i.test(mc.name) || (mc.parent && mc.parent.type === 'COMPONENT_SET' && /structural-component-header/i.test(mc.parent.name)))) header = n }
          continue
        }
        if (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') continue
        if (n.children) for (var c = 0; c < n.children.length; c++) nextLevel.push(n.children[c])
      }
      level = nextLevel
    }
    if (!header) continue
    var frame = header; while (frame.parent && frame.parent.type !== 'PAGE') frame = frame.parent
    if (frame === header) frame = null
    // the header's own parent is the column the sections sit in
    var column = header.parent && header.parent.type !== 'PAGE' ? header.parent : null
    var section = null, title = null, desc = null
    if (column && column.children) {
      for (var s = 0; s < column.children.length && !section; s++) {
        var cand = column.children[s]
        if (cand === header || cand.type !== 'FRAME' || !cand.layoutMode || cand.layoutMode === 'NONE') continue
        var ts = v20Texts(cand, 3)
        if (!ts.length) continue
        section = cand
        ts.sort(function (a, b) { return v20Size(b) - v20Size(a) })
        title = ts[0]
        var rest = ts.slice(1).filter(function (t) { return t.characters.length > 20 }).sort(function (a, b) { return b.characters.length - a.characters.length })
        desc = rest[0] || null
      }
    }
    return { page: p, header: header, frame: frame, column: column, section: section, title: title, desc: desc }
  }
  return null
}
function v20Describe(n) {
  if (!n) return null
  var o = { name: n.name, type: n.type, w: Math.round(n.width), h: Math.round(n.height) }
  if ('layoutMode' in n) { o.layout = n.layoutMode; o.padding = [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft]; o.gap = n.itemSpacing; o.tokens = Object.keys(n.boundVariables || {}) }
  if (n.type === 'TEXT') { o.text = n.characters.slice(0, 80); o.size = v20Size(n); o.styled = !!n.textStyleId }
  return o
}
var V20_FIELDS = ['layoutMode', 'layoutWrap', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing', 'cornerRadius', 'clipsContent', 'strokeWeight', 'strokeAlign']
var V20_BIND = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing', 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'width', 'minWidth', 'maxWidth']
async function v20CopyLook(from, to) {
  V20_FIELDS.forEach(function (f) { try { if (f in from && from[f] !== figma.mixed && !(f === 'layoutWrap' && from.layoutMode !== 'HORIZONTAL')) to[f] = from[f] } catch (e) {} })
  try { to.fills = from.fills } catch (e) {}
  try { to.strokes = from.strokes } catch (e) {}
  try { if (from.effectStyleId) await to.setEffectStyleIdAsync(from.effectStyleId); else to.effects = from.effects } catch (e) {}
  var bv = from.boundVariables || {}
  for (var i = 0; i < V20_BIND.length; i++) {
    var f = V20_BIND[i]; if (!bv[f] || f === 'width') continue
    try { var v = await figma.variables.getVariableByIdAsync(bv[f].id); if (v) to.setBoundVariable(f, v) } catch (e) {}
  }
  var modes = from.explicitVariableModes || {}
  for (var cid in modes) { try { var col = await figma.variables.getVariableCollectionByIdAsync(cid); if (col) to.setExplicitVariableModeForCollection(col, modes[cid]) } catch (e) {} }
}
async function v20LoadFonts(t) { var fs = []; try { fs = t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : [t.fontName] } catch (e) {} for (var i = 0; i < fs.length; i++) { try { await figma.loadFontAsync(fs[i]) } catch (e) {} } }
async function v20SetText(t, s) { await v20LoadFonts(t); t.characters = s }
function v20Var(T, names) { for (var i = 0; i < names.length; i++) if (T.NEW[names[i]]) return T.NEW[names[i]]; return null }
function v20Bind(node, field, v, fallback) { try { node[field] = fallback; if (v) node.setBoundVariable(field, v) } catch (e) {} }

// read-only: what the page will look like
async function v20Plan(progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = v20IconsPage(); if (!page) throw new Error('The ❖ Icons page was not found.')
  progress('Looking at a normal component page (Button) to copy its layout…', 10); await tick()
  var ref = await v20FindRef(page)
  progress('Reading ❖ Icons…', 50); await tick()
  await page.loadAsync()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  var groups = {}, other = [], special = []
  sets.forEach(function (s) {
    var label = v20IsSpecial(s) ? V20_SPECIAL_LABEL : v20Cat(s.name)
    groups[label] = (groups[label] || 0) + 1
    if (label === V20_OTHER_LABEL) other.push(s.name)
    if (label === V20_SPECIAL_LABEL) special.push(s.name)
  })
  var loose = page.findAllWithCriteria({ types: ['COMPONENT'] }).filter(function (c) { return !(c.parent && c.parent.type === 'COMPONENT_SET') })
  var st = await v20State(), existing = st && st.frameId ? await figma.getNodeByIdAsync(st.frameId) : null
  var order = V20_CATS.concat([V20_OTHER_LABEL, V20_SPECIAL_LABEL]).filter(function (l) { return groups[l] })
  return {
    tool: 'Oblivion icons page layout v20 (preview, nothing changed)', file: figma.root.name, date: new Date().toISOString(),
    reference: ref ? { page: ref.page.name.trim(), header: v20Describe(ref.header), pageFrame: v20Describe(ref.frame), column: v20Describe(ref.column), section: v20Describe(ref.section), sectionTitle: v20Describe(ref.title), sectionDescription: v20Describe(ref.desc) } : null,
    iconsPage: { name: page.name.trim(), topLevel: page.children.slice(0, 60).map(function (n) { return n.type + ' · ' + n.name + ' (' + Math.round(n.width) + '×' + Math.round(n.height) + ')' }), topLevelCount: page.children.length, iconSets: sets.length, looseComponents: loose.length, looseExamples: loose.slice(0, 20).map(function (c) { return c.name }) },
    sections: order.map(function (l) { return { label: l, sets: groups[l] } }),
    otherIcons: other, specialSets: special,
    alreadyStarted: !!existing, ready: !!ref && sets.length > 0
  }
}

// apply step 1: build the empty page frame, header and sections
async function v20Setup(progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = v20IconsPage(); if (!page) throw new Error('The ❖ Icons page was not found.')
  var st = await v20State()
  if (st && st.frameId && await figma.getNodeByIdAsync(st.frameId)) return { resumed: true, next: st.next, total: st.total }
  var T = await v14Tokens()
  progress('Reading the Button page layout…', 5); await tick()
  var ref = await v20FindRef(page)
  if (!ref) throw new Error('Could not find a component page with the standard header to copy. Nothing was changed.')
  await page.loadAsync()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] })
  if (!sets.length) throw new Error('No icon sets found on ❖ Icons. Nothing was changed.')
  // where the old content starts: the new page frame goes there, the rest moves right at the end
  var minX = Infinity, minY = Infinity
  page.children.forEach(function (n) { minX = Math.min(minX, n.x); minY = Math.min(minY, n.y) })
  if (!isFinite(minX)) { minX = 0; minY = 0 }
  try { await figma.setCurrentPageAsync(page) } catch (e) {}
  progress('Building the page frame and header…', 15); await tick()
  // page frame (outer) and column (where the header and sections sit) — same as the reference
  var outer = figma.createFrame(); page.appendChild(outer)
  outer.name = ref.frame ? ref.frame.name.replace(/button/ig, 'Icons') : 'Icons'
  outer.setPluginData('oblivionIconsPage', '1')
  var src = ref.frame || ref.column
  if (src) await v20CopyLook(src, outer)
  if (!ref.column || ref.column === ref.frame || !ref.frame) { try { outer.layoutWrap = 'NO_WRAP' } catch (e) {} outer.layoutMode = 'VERTICAL' }
  if (!outer.layoutMode || outer.layoutMode === 'NONE') { outer.layoutMode = 'VERTICAL'; v20Bind(outer, 'itemSpacing', v20Var(T, ['space/layout/section']), 48); ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'].forEach(function (f) { v20Bind(outer, f, v20Var(T, ['space/layout/page-margin']), 64) }); if (!outer.fills.length) { var cv = v20Var(T, ['color/surface/canvas']); if (cv) outer.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', cv)] } }
  outer.resize(src ? src.width : Math.max(1200, ref.header.width + 128), 400)
  try { outer.primaryAxisSizingMode = outer.layoutMode === 'VERTICAL' ? 'AUTO' : 'FIXED'; outer.counterAxisSizingMode = outer.layoutMode === 'VERTICAL' ? 'FIXED' : 'AUTO' } catch (e) {}
  outer.x = minX; outer.y = minY
  var column = outer
  if (ref.frame && ref.column && ref.column !== ref.frame) {
    column = figma.createFrame(); outer.appendChild(column); column.name = ref.column.name
    await v20CopyLook(ref.column, column)
    try { column.layoutWrap = 'NO_WRAP' } catch (e) {} column.layoutMode = 'VERTICAL'
    column.resize(ref.column.width, 400)
    try { column.primaryAxisSizingMode = 'AUTO'; column.layoutSizingHorizontal = ref.column.layoutSizingHorizontal || 'FIXED'; column.layoutSizingVertical = 'HUG' } catch (e) {}
  }
  // header: a copy of the real header instance, with the page name and description changed
  var refName = ref.page.name.replace(/[❖☐]/g, '').trim()
  var header = ref.header.clone(); column.appendChild(header)
  try { header.layoutSizingHorizontal = ref.header.layoutSizingHorizontal || 'FILL' } catch (e) {}
  var hts = header.findAll(function (n) { return n.type === 'TEXT' })
  var nIcons = sets.filter(function (s) { return !v20IsSpecial(s) }).length
  var descText = nIcons + ' Iconsax icons, each in 6 styles (Linear, Outline, Bold, Bulk, Broken, Twotone), grouped by category. Every one-colour icon is one shape named "Icon", coloured by color/icon/primary; components override it with their own icon token. Brands, flags and payment logos keep their own colours.'
  var longest = null
  hts.forEach(function (t) { if (t.characters.length > 40 && (!longest || t.characters.length > longest.characters.length)) longest = t })
  var esc = refName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), word = new RegExp('\\b' + esc + '\\b', 'g')
  for (var h = 0; h < hts.length; h++) {
    var t = hts[h], ch = t.characters
    try {
      if (t === longest) await v20SetText(t, descText)
      else if (ch.trim().toLowerCase() === refName.toLowerCase()) await v20SetText(t, 'Icons')
      else if (ch.length < 80 && word.test(ch)) { word.lastIndex = 0; await v20SetText(t, ch.replace(word, 'Icons')) }
      word.lastIndex = 0
    } catch (e) {}
  }
  // sections
  var groups = {}
  sets.forEach(function (s) { var l = v20IsSpecial(s) ? V20_SPECIAL_LABEL : v20Cat(s.name); (groups[l] = groups[l] || []).push(s) })
  var order = V20_CATS.concat([V20_OTHER_LABEL, V20_SPECIAL_LABEL]).filter(function (l) { return groups[l] })
  var gapVar = v20Var(T, ['space/gap/2x-large', 'space/layout/gutter']), smallVar = v20Var(T, ['space/gap/small'])
  var styles = await figma.getLocalTextStylesAsync()
  var hStyle = styles.find(function (s) { return s.name === 'Oblivion/Heading/Medium' }), bStyle = styles.find(function (s) { return s.name === 'Oblivion/Body/Medium' })
  var txtPrimary = v20Var(T, ['color/text/primary']), txtSecondary = v20Var(T, ['color/text/secondary'])
  async function newText(style, colour, s) {
    try { await figma.loadFontAsync({ family: 'Inter', style: 'Regular' }) } catch (e) {}
    var t = figma.createText()
    if (style) { try { await figma.loadFontAsync(style.fontName); await t.setTextStyleIdAsync(style.id) } catch (e) {} }
    t.characters = s
    if (colour) t.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', colour)]
    return t
  }
  var S = { frameId: outer.id, pageId: page.id, sections: [], next: { s: 0, i: 0 }, total: sets.length, moved: 0, ref: ref.page.name.trim(), started: new Date().toISOString() }
  for (var g = 0; g < order.length; g++) {
    var label = order[g], list = groups[label]
    progress('Section ' + (g + 1) + ' / ' + order.length + ': ' + label, 20 + Math.round(70 * g / order.length)); await tick()
    var sec = figma.createFrame(); column.appendChild(sec); sec.name = label
    if (ref.section) await v20CopyLook(ref.section, sec)
    if (!sec.layoutMode || sec.layoutMode === 'NONE') { sec.fills = []; v20Bind(sec, 'itemSpacing', v20Var(T, ['space/gap/large', 'space/gap/medium']), 16) }
    try { sec.layoutWrap = 'NO_WRAP' } catch (e) {} sec.layoutMode = 'VERTICAL'; sec.counterAxisAlignItems = 'MIN'
    try { sec.layoutSizingHorizontal = 'FILL'; sec.layoutSizingVertical = 'HUG' } catch (e) {}
    var title = null
    if (ref.title) { title = ref.title.clone(); sec.appendChild(title); try { await v20SetText(title, label) } catch (e) {} }
    else { title = await newText(hStyle, txtPrimary, label); sec.appendChild(title) }
    var dtext = label === V20_SPECIAL_LABEL ? list.length + ' multi-colour sets. These keep their own colours and are not linked to color/icon/primary.' : label === V20_OTHER_LABEL ? list.length + ' icons without an Iconsax category.' : list.length + ' icons · Iconsax category "' + label + '".'
    if (ref.desc) { var dd = ref.desc.clone(); sec.appendChild(dd); try { await v20SetText(dd, dtext) } catch (e) {} }
    else { var dn = await newText(bStyle, txtSecondary, dtext); sec.appendChild(dn) }
    var grid = figma.createFrame(); sec.appendChild(grid); grid.name = 'Icons · ' + label; grid.fills = []; grid.clipsContent = false
    grid.layoutMode = 'HORIZONTAL'; grid.layoutWrap = 'WRAP'
    v20Bind(grid, 'itemSpacing', gapVar, 32); v20Bind(grid, 'counterAxisSpacing', gapVar, 32)
    try { grid.layoutSizingHorizontal = 'FILL'; grid.layoutSizingVertical = 'HUG' } catch (e) {}
    list.sort(function (a, b) { return a.name.localeCompare(b.name) })
    S.sections.push({ label: label, gridId: grid.id, ids: list.map(function (s) { return s.id }) })
    await tick()
  }
  await v20SetState(S)
  try { figma.viewport.scrollAndZoomIntoView([header]) } catch (e) {}
  progress('Header and sections ready', 100)
  return { resumed: false, sections: S.sections.length, total: S.total, next: S.next }
}

// apply step 2 (repeated): move up to 60 icon sets into their section, each in a small tile with its name
async function v20Move(progress) {
  figma.skipInvisibleInstanceChildren = true
  var S = await v20State(); if (!S) throw new Error('Press Apply again: the layout was not set up yet.')
  var page = await figma.getNodeByIdAsync(S.pageId); await page.loadAsync()
  var T = await v14Tokens(), smallVar = v20Var(T, ['space/gap/small']), cap = v20Var(T, ['color/text/secondary'])
  var styles = await figma.getLocalTextStylesAsync(), cs = styles.find(function (s) { return s.name === 'Oblivion/Caption/Medium' }) || styles.find(function (s) { return s.name === 'Oblivion/Body/Small' })
  try { await figma.loadFontAsync({ family: 'Inter', style: 'Regular' }) } catch (e) {}
  if (cs) { try { await figma.loadFontAsync(cs.fontName) } catch (e) {} }
  var done = 0, failed = []
  while (done < 60 && S.next.s < S.sections.length) {
    var sec = S.sections[S.next.s]
    if (S.next.i >= sec.ids.length) { S.next = { s: S.next.s + 1, i: 0 }; continue }
    var grid = await figma.getNodeByIdAsync(sec.gridId), set = await figma.getNodeByIdAsync(sec.ids[S.next.i])
    S.next.i++
    if (!grid) throw new Error('The section "' + sec.label + '" was deleted. Press Start over, restore the version "Before Oblivion icons page layout" and run again.')
    if (!set || set.type !== 'COMPONENT_SET') { failed.push(sec.ids[S.next.i - 1] + ' (not found)'); continue }
    if (set.parent && set.parent.getPluginData && set.parent.getPluginData('oblivionIconTile') === '1') { done++; S.moved++; continue }
    try {
      var tile = figma.createFrame(); grid.appendChild(tile)
      tile.name = set.name; tile.setPluginData('oblivionIconTile', '1'); tile.fills = []; tile.clipsContent = false
      tile.layoutMode = 'VERTICAL'; tile.primaryAxisSizingMode = 'AUTO'; tile.counterAxisSizingMode = 'AUTO'; tile.counterAxisAlignItems = 'MIN'
      v20Bind(tile, 'itemSpacing', smallVar, 8)
      tile.appendChild(set)
      var t = figma.createText(); tile.appendChild(t)
      try {
        if (cs) { try { await t.setTextStyleIdAsync(cs.id) } catch (e) {} }
        t.characters = set.name
        if (cap) t.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0.6, g: 0.6, b: 0.6 } }, 'color', cap)]
      } catch (e) { try { t.remove() } catch (e2) {} failed.push(set.name + ' (name label only): ' + ((e && e.message) || e)) }
      done++; S.moved++
    } catch (e) { failed.push(set.name + ': ' + ((e && e.message) || e)) }
    if (done % 10 === 0) { progress('Moving icons… ' + S.moved + ' / ' + S.total + ' (' + sec.label + ')', Math.round(100 * S.moved / S.total)); await tick() }
  }
  S.failed = (S.failed || []).concat(failed).slice(0, 80)
  var finished = S.next.s >= S.sections.length
  await v20SetState(S)
  return { moved: S.moved, total: S.total, failed: failed.length, done: finished }
}

// apply step 3: tidy the canvas and check
async function v20Finish(progress) {
  var S = await v20State(); if (!S) throw new Error('Nothing to finish.')
  var page = await figma.getNodeByIdAsync(S.pageId), outer = await figma.getNodeByIdAsync(S.frameId)
  await page.loadAsync()
  progress('Checking…', 40); await tick()
  var all = page.findAllWithCriteria({ types: ['COMPONENT_SET'] }).length
  var inside = outer.findAllWithCriteria({ types: ['COMPONENT_SET'] }).length
  // old content moves to the right of the new page frame, keeping its own arrangement
  var others = page.children.filter(function (n) { return n !== outer })
  var minX = Infinity; others.forEach(function (n) { minX = Math.min(minX, n.x) })
  var wantX = outer.x + outer.width + 800
  if (others.length && minX < wantX) { var dx = wantX - minX; others.forEach(function (n) { try { n.x += dx } catch (e) {} }) }
  var leftovers = others.map(function (n) { var hasComp = n.type === 'COMPONENT' || n.type === 'COMPONENT_SET' || (n.findOne ? !!n.findOne(function (c) { return c.type === 'COMPONENT' || c.type === 'COMPONENT_SET' }) : false); return { name: n.name, type: n.type, hasComponents: hasComp } })
  try { figma.viewport.scrollAndZoomIntoView([outer]) } catch (e) {}
  var R = { tool: 'Oblivion icons page layout v20 (after apply)', file: figma.root.name, date: new Date().toISOString(), referencePage: S.ref, iconSetsOnPage: all, iconSetsInNewLayout: inside, notMoved: all - inside, sections: S.sections.map(function (s) { return { label: s.label, sets: s.ids.length } }), problems: S.failed || [], oldItemsMovedRight: leftovers, note: 'Old items were only moved to the right, never deleted. Those with hasComponents=false are empty and can be deleted by hand after you check them.' }
  S.finished = true; S.result = R; await v20SetState(S)
  progress('Done', 100)
  return R
}
// ==V20-END==
// ==V21-BEGIN==
// ═════════════════════════════════════════════════════════════
// FINAL TIDY (v21) · the last run before the docs
//  1. ❖ Icons: dark Oblivion theme (page + frame on "Oblivion 2 · Theme" → Dark, canvas colour token,
//     dark page background like every other page), sections arranged in side-by-side columns
//     (each column a stack of sections, page roughly landscape), old empty frames/text removed.
//  2. Temporary Avatar (❖ Avatar · Oblivion): every instance is checked; the set and the page are
//     deleted only if no instance sits on a real page (the 18 left had no page = leftovers).
//  3. Old text styles (text-*, line-through/*): every remaining user moves to its Oblivion role
//     style; a style is deleted only when nothing uses it.
//  Preview changes nothing. Apply saves a version first. Never reads hidden layers.
// ═════════════════════════════════════════════════════════════
var V21_STORE = 'ob-tidy21-v1'
var V21_COL_W = 1200
function v21PageOf(n) { var p = n; try { while (p && p.type !== 'PAGE') p = p.parent } catch (e) { return null } return p }
async function v21Theme() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var theme = cols.find(function (c) { return c.name === 'Oblivion 2 · Theme' })
  var dark = theme && theme.modes.find(function (m) { return /dark/i.test(m.name) })
  return { theme: theme, dark: dark }
}
function v21HasComp(n) { if (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') return true; return !!(n.findOne && n.findOne(function (c) { return c.type === 'COMPONENT' || c.type === 'COMPONENT_SET' })) }
function v21White(p) { return p && p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color) && p.color.r > 0.97 && p.color.g > 0.97 && p.color.b > 0.97 }
// layout plan: section heights at the column width, split into K columns in reading order
function v21Split(heights, gap) {
  var total = heights.reduce(function (a, b) { return a + b + gap }, 0)
  var k = Math.max(2, Math.min(8, Math.round(Math.sqrt(total / (0.6 * (V21_COL_W + gap))))))
  var target = total / k, cols = [[]], h = 0
  heights.forEach(function (x, i) {
    var left = heights.length - i
    if (cols[cols.length - 1].length && h + x / 2 > target && cols.length < k && left >= 1) { cols.push([]); h = 0 }
    cols[cols.length - 1].push(i); h += x + gap
  })
  return cols
}

async function v21Icons(apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var R = { found: false, theme: null, columns: 0, sections: 0, removed: [], kept: [], failed: [] }
  var page = v20IconsPage(); if (!page) { R.failed.push('❖ Icons page not found'); return R }
  await page.loadAsync()
  var outer = page.children.find(function (n) { return n.getPluginData && n.getPluginData('oblivionIconsPage') === '1' })
  if (!outer) { R.failed.push('The new Icons layout was not found on ❖ Icons (run the Icons page layout first).'); return R }
  R.found = true
  var T = await v14Tokens(), th = await v21Theme()
  var header = outer.children.find(function (n) { return n.type === 'INSTANCE' }) || null
  if (!header) outer.children.forEach(function (c) { if (!header && c.children) header = c.children.find(function (n) { return n.type === 'INSTANCE' }) || null })
  var col = header ? header.parent : outer
  var sections = col.children.filter(function (n) { return n !== header && n.type === 'FRAME' && n.getPluginData('oblivionIconsSections') !== '1' })
  var existingWrap = col.children.find(function (n) { return n.getPluginData && n.getPluginData('oblivionIconsSections') === '1' })
  if (existingWrap) existingWrap.children.forEach(function (c) { c.children.forEach(function (s) { sections.push(s) }) })
  R.sections = sections.length
  var others = page.children.filter(function (n) { return n !== outer })
  others.forEach(function (n) { if (v21HasComp(n)) R.kept.push(n.type + ' · ' + n.name + ' (has components, kept)'); else R.removed.push(n.type + ' · ' + n.name) })
  R.theme = { pageDark: !!(th.theme && (page.explicitVariableModes || {})[th.theme.id] === (th.dark && th.dark.modeId)), frameDark: !!(th.theme && (outer.explicitVariableModes || {})[th.theme.id] === (th.dark && th.dark.modeId)), themeFound: !!th.dark }
  // estimated columns from the current section sizes (tiles wrap at the column width)
  var gap = col.itemSpacing || 64
  var est = sections.map(function (s) { return s.height * Math.max(1, s.width / V21_COL_W) })
  R.columns = v21Split(est, gap).length
  if (!apply) return R
  try { await figma.setCurrentPageAsync(page) } catch (e) {}
  // 1. theme: like every other page
  progress('Dark theme on ❖ Icons…', 5); await tick()
  try { page.backgrounds = [{ type: 'SOLID', color: hexToRgb('#050505'), opacity: 1, visible: true }] } catch (e) { R.failed.push('Background: ' + e.message) }
  if (th.theme && th.dark) {
    try { page.setExplicitVariableModeForCollection(th.theme, th.dark.modeId) } catch (e) {}
    try { outer.setExplicitVariableModeForCollection(th.theme, th.dark.modeId) } catch (e) { R.failed.push('Frame mode: ' + e.message) }
  } else R.failed.push('Oblivion 2 · Theme / Dark mode not found')
  var canvas = T.NEW['color/surface/canvas']
  if (canvas && !(outer.fills.length && outer.fills[0].boundVariables && outer.fills[0].boundVariables.color)) outer.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', canvas)]
  // any plain white frame inside the layout (default fill of new frames) becomes see-through
  outer.findAll(function (n) { return n.type === 'FRAME' }).forEach(function (f) { try { if (f.fills.length === 1 && v21White(f.fills[0])) f.fills = [] } catch (e) {} })
  if (col !== outer) { try { if (col.fills.length === 1 && v21White(col.fills[0])) col.fills = [] } catch (e) {} }
  // 2. columns
  progress('Arranging the sections in columns…', 25); await tick()
  var wrap = existingWrap
  if (!wrap) {
    wrap = figma.createFrame(); col.insertChild(col.children.indexOf(header) + 1, wrap)
    wrap.name = 'Sections'; wrap.setPluginData('oblivionIconsSections', '1'); wrap.fills = []; wrap.clipsContent = false
    wrap.layoutMode = 'HORIZONTAL'; wrap.counterAxisAlignItems = 'MIN'
  }
  var secVar = col.boundVariables && col.boundVariables.itemSpacing ? await figma.variables.getVariableByIdAsync(col.boundVariables.itemSpacing.id) : T.NEW['space/layout/section']
  v20Bind(wrap, 'itemSpacing', secVar, gap)
  try { wrap.layoutSizingHorizontal = 'HUG'; wrap.layoutSizingVertical = 'HUG' } catch (e) { wrap.primaryAxisSizingMode = 'AUTO'; wrap.counterAxisSizingMode = 'AUTO' }
  // sections to the column width; park them in the wrap first so the width is real
  var park = figma.createFrame(); wrap.appendChild(park); park.fills = []; park.layoutMode = 'VERTICAL'; park.clipsContent = false
  try { park.layoutSizingHorizontal = 'HUG'; park.layoutSizingVertical = 'HUG' } catch (e) {}
  for (var i = 0; i < sections.length; i++) {
    park.appendChild(sections[i])
    try { sections[i].layoutSizingHorizontal = 'FIXED'; sections[i].resize(V21_COL_W, sections[i].height); sections[i].layoutSizingVertical = 'HUG' } catch (e) { R.failed.push('Size ' + sections[i].name + ': ' + e.message) }
    if (i % 5 === 4) { progress('Sizing sections ' + (i + 1) + ' / ' + sections.length, 25 + Math.round(40 * i / sections.length)); await tick() }
  }
  var heights = sections.map(function (s) { return s.height })
  var plan = v21Split(heights, gap)
  // old column frames (from an earlier run) are emptied first, then removed
  wrap.children.filter(function (c) { return c !== park }).forEach(function (c) { if (!c.children.length) c.remove() })
  for (var k = 0; k < plan.length; k++) {
    var c = figma.createFrame(); wrap.appendChild(c); c.name = 'Column ' + (k + 1); c.fills = []; c.clipsContent = false
    c.layoutMode = 'VERTICAL'; v20Bind(c, 'itemSpacing', secVar, gap)
    try { c.layoutSizingHorizontal = 'HUG'; c.layoutSizingVertical = 'HUG' } catch (e) {}
    plan[k].forEach(function (idx) { c.appendChild(sections[idx]) })
    await tick()
  }
  if (!park.children.length) park.remove()
  wrap.children.filter(function (c) { return !c.children.length }).forEach(function (c) { c.remove() })
  R.columns = plan.length
  // the page frame and column hug the new width; the header keeps its own width on the left
  try { if (header) { var hw = header.width; header.layoutSizingHorizontal = 'FIXED'; header.resize(hw, header.height) } } catch (e) {}
  try { if (col !== outer) col.layoutSizingHorizontal = 'HUG' } catch (e) { try { col.counterAxisSizingMode = 'AUTO' } catch (e2) {} }
  try { outer.counterAxisSizingMode = 'AUTO'; outer.primaryAxisSizingMode = 'AUTO' } catch (e) {}
  // 3. old frames and text on the page: removed only if they hold no components
  progress('Removing the old empty frames…', 85); await tick()
  others.forEach(function (n) { if (n.removed || v21HasComp(n)) return; try { n.remove() } catch (e) { R.failed.push('Remove ' + n.name + ': ' + e.message) } })
  try { outer.x = 0; outer.y = 0; figma.viewport.scrollAndZoomIntoView([outer]) } catch (e) {}
  return R
}

async function v21Avatar(apply, progress) {
  var R = { page: null, sets: [], deleted: [], kept: [], pageRemoved: false, failed: [] }
  var temp = figma.root.children.find(function (p) { return p.name.trim() === '❖ Avatar · Oblivion' })
  if (!temp) { R.page = 'already gone'; return R }
  R.page = temp.name.trim()
  await temp.loadAsync()
  var sets = temp.findAllWithCriteria({ types: ['COMPONENT_SET'] }).concat(temp.children.filter(function (n) { return n.type === 'COMPONENT' }))
  var ids = {}; sets.forEach(function (s) { ids[s.id] = 1 })
  function inside(n) { var p = n.parent; while (p && p.type !== 'PAGE') { if (ids[p.id]) return true; p = p.parent } return false }
  for (var i = 0; i < sets.length; i++) {
    var s = sets[i], variants = s.type === 'COMPONENT_SET' ? s.children : [s], real = 0, ghost = 0, where = {}, unknown = false
    for (var v = 0; v < variants.length; v++) {
      progress('Checking ' + s.name + ' · ' + (v + 1) + ' / ' + variants.length, 5 + Math.round(80 * i / Math.max(1, sets.length)))
      var list = await v9Timeout(variants[v].getInstancesAsync().catch(function () { return null }), 30000, null)
      if (list === null) { unknown = true; break }
      list.forEach(function (ins) {
        if (ins.removed || inside(ins)) return
        var pg = v21PageOf(ins)
        if (!pg) { ghost++; return }
        real++; var k = pg.name.trim(); where[k] = (where[k] || 0) + 1
      })
      if (v % 10 === 9) await tick()
    }
    var info = { name: s.name, usedOnPages: real, leftoversWithoutPage: ghost, where: where }
    R.sets.push(info)
    if (unknown) { R.kept.push(s.name + ' (could not count its uses)'); continue }
    if (real > 0) { R.kept.push(s.name + ' (still used ' + real + '× on pages)'); continue }
    R.deleted.push(s.name)
    if (apply) { try { s.remove() } catch (e) { R.failed.push('Delete ' + s.name + ': ' + e.message) } }
  }
  var rest = temp.children.filter(function (n) { return !n.removed && !(n.type === 'FRAME' && /avatar photos/i.test(n.name)) && !(ids[n.id] && R.deleted.indexOf(n.name) >= 0) })
  if (!R.kept.length && !rest.length) {
    R.pageRemoved = true
    if (apply) { try { if (figma.currentPage === temp) await figma.setCurrentPageAsync(figma.root.children.find(function (p) { return p !== temp })); temp.remove() } catch (e) { R.pageRemoved = false; R.failed.push('Page: ' + e.message) } }
  } else R.pageKeptBecause = rest.map(function (n) { return n.type + ' ' + n.name }).slice(0, 10)
  return R
}

// v22: Figma's "users" list for the old styles is out of date (it lists texts that no longer use them),
// so each text's own segments decide: every text found in any old style's list is checked for ANY old
// style and moved to the matching Oblivion style. Old styles nobody really uses any more are deleted.
async function v21Styles(apply, progress) {
  var R = { styles: [], deleted: [], kept: [], failed: [], partial: false, checked: 0, realUses: {}, changed: 0 }
  var all = await figma.getLocalTextStylesAsync(), S = {}
  all.forEach(function (s) { if (/^Oblivion\//.test(s.name)) S[s.name] = s })
  var olds = all.filter(function (s) { return V17_TEXT_OLD.test(s.name) })
  var base = function (id) { return String(id || '').split(',')[0] }
  var OLD = {}
  olds.forEach(function (os) { var role = v15Role(os.fontSize, v15Weight(os.fontName.style), os.fontName.family); OLD[base(os.id)] = { style: os, target: S[role], role: role } })
  var fonts = {}
  async function font(f) { var k = f.family + '|' + f.style; if (fonts[k] === undefined) fonts[k] = await fLoad(f); return fonts[k] }
  // every text that Figma links to any old style, once
  var seen = {}, texts = []
  for (var i = 0; i < olds.length; i++) {
    var us = []; try { us = await olds[i].getStyleConsumersAsync() } catch (e) { R.failed.push(olds[i].name + ': ' + e.message) }
    R.styles.push({ name: olds[i].name, to: OLD[base(olds[i].id)].role, listedUsers: us.length })
    us.forEach(function (u) { var n = u.node; if (n && !n.removed && n.type === 'TEXT' && !seen[n.id]) { seen[n.id] = 1; texts.push(n) } })
  }
  texts.sort(function (a, b) { return (v17InInstance(a) ? 1 : 0) - (v17InInstance(b) ? 1 : 0) })
  for (var t = 0; t < texts.length; t++) {
    var n = texts[t]; R.checked++
    try {
      var segs = n.getStyledTextSegments(['textStyleId', 'textDecoration'])
      var hits = segs.filter(function (g) { return OLD[base(g.textStyleId)] })
      if (!hits.length) continue
      hits.forEach(function (g) { var nm = OLD[base(g.textStyleId)].style.name; R.realUses[nm] = (R.realUses[nm] || 0) + 1 })
      if (!apply) continue
      var names = n.getRangeAllFontNames(0, n.characters.length), ok = true
      for (var f = 0; f < names.length; f++) if (!(await font(names[f]))) ok = false
      if (!ok) { if (R.failed.length < 60) R.failed.push(v18Path(n) + ': its font is not installed'); continue }
      for (var h = 0; h < hits.length; h++) {
        var g = hits[h], o = OLD[base(g.textStyleId)]
        if (!o.target || !(await font(o.target.fontName))) { if (R.failed.length < 60) R.failed.push(o.style.name + ': ' + o.role + ' missing'); continue }
        if (g.start === 0 && g.end === n.characters.length) await n.setTextStyleIdAsync(o.target.id)
        else await n.setRangeTextStyleIdAsync(g.start, g.end, o.target.id)
        if (/^line-through/.test(o.style.name) || g.textDecoration === 'STRIKETHROUGH') n.setRangeTextDecoration(g.start, g.end, 'STRIKETHROUGH')
      }
      R.changed++
    } catch (e) { if (R.failed.length < 60) R.failed.push(v18Path(n) + ': ' + ((e && e.message) || e)) }
    if (t % 50 === 49) { progress('Text styles: ' + (t + 1) + ' / ' + texts.length, 5 + Math.round(85 * t / Math.max(1, texts.length))); await tick() }
  }
  if (apply) {
    // second look: does any of these texts still really use an old style?
    var still = {}
    texts.forEach(function (n) { try { if (n.removed) return; n.getStyledTextSegments(['textStyleId']).forEach(function (g) { if (OLD[base(g.textStyleId)]) still[base(g.textStyleId)] = 1 }) } catch (e) {} })
    for (var k in OLD) {
      var os = OLD[k].style
      if (still[k]) { R.kept.push(os.name + ' (still on some text)'); continue }
      var nm = os.name; try { os.remove(); R.deleted.push(nm) } catch (e) { R.kept.push(nm + ': ' + e.message) }
    }
  }
  R.total = olds.length
  return R
}

async function v21StylesOnly(apply, progress) {
  var out = { tool: 'Oblivion old text styles v21.1 (' + (apply ? 'after apply' : 'preview, nothing changed') + ')', file: figma.root.name, date: new Date().toISOString() }
  out.textStyles = await v21Styles(apply, progress)
  out.icons = { found: true, columns: '-', removed: [], failed: [] }; out.avatar = { page: 'already gone', sets: [], failed: [] }
  return out
}
async function v21Run(apply, progress) {
  var key = V21_STORE + ':' + figma.root.id + ':' + (apply ? 'apply' : 'preview')
  var out = { tool: 'Oblivion final tidy v21 (' + (apply ? 'after apply' : 'preview, nothing changed') + ')', file: figma.root.name, date: new Date().toISOString() }
  progress('❖ Icons…', 2); out.icons = await v21Icons(apply, progress); await tick()
  progress('Temporary avatar…', 2); out.avatar = await v21Avatar(apply, progress); await tick()
  progress('Old text styles…', 2); out.textStyles = await v21Styles(apply, progress)
  await figma.clientStorage.setAsync(key, out)
  return out
}
// ==V21-END==
// ==V23-BEGIN==
// ═════════════════════════════════════════════════════════════
// BUTTON DOCS · STEP 1: READ-ONLY EXPORT (v23)
//  Changes nothing. Writes one JSON with everything needed to document the Button without guessing:
//   • every component on ❖ Button: properties, every variant, its layers, layout, and the exact
//     variable / style behind each colour, padding, gap, radius, border, shadow and text;
//   • the documentation frames already on the page (their text) and where they sit;
//   • every variable (collection, value per mode, alias, scopes, code syntax, description) and
//     every text / effect style;
//   • where the Button is used in other components (from Figma's own instance list);
//   • the text of the style-guide pages (Foundations, Typography…).
//  Hidden layers are not read. Instances are read one level deep only (icon + its colour).
// ═════════════════════════════════════════════════════════════
function v23Num(x) { return x === figma.mixed ? 'mixed' : (typeof x === 'number' ? Math.round(x * 100) / 100 : x) }
function v23Hex(c) { function h(v) { var s = Math.round(v * 255).toString(16); return s.length < 2 ? '0' + s : s } return '#' + h(c.r) + h(c.g) + h(c.b) }
async function v23Ctx() {
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), vars = await figma.variables.getLocalVariablesAsync()
  var C = { col: {}, v: {}, ts: {}, es: {}, used: {} }
  cols.forEach(function (c) { C.col[c.id] = c })
  vars.forEach(function (v) { C.v[v.id] = v })
  ;(await figma.getLocalTextStylesAsync()).forEach(function (s) { C.ts[s.id] = s })
  ;(await figma.getLocalEffectStylesAsync()).forEach(function (s) { C.es[s.id] = s })
  return C
}
function v23VarName(C, id, where) {
  var v = C.v[id]; if (!v) return 'missing variable ' + id
  if (where) { var u = C.used[v.id] = C.used[v.id] || { count: 0, where: {} }; u.count++; if (Object.keys(u.where).length < 40) u.where[where] = (u.where[where] || 0) + 1 }
  return v.name
}
function v23Paints(C, list, where) {
  if (!Array.isArray(list)) return list === figma.mixed ? 'mixed' : undefined
  return list.map(function (p) {
    var o = { type: p.type }
    if (p.visible === false) o.hidden = true
    if (p.opacity !== undefined && p.opacity !== 1) o.opacity = v23Num(p.opacity)
    if (p.boundVariables && p.boundVariables.color) o.token = v23VarName(C, p.boundVariables.color.id, where)
    else if (p.type === 'SOLID') o.raw = v23Hex(p.color)
    return o
  })
}
var V23_LAYOUT = ['layoutMode', 'layoutWrap', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'primaryAxisSizingMode', 'counterAxisSizingMode', 'layoutSizingHorizontal', 'layoutSizingVertical', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight']
async function v23Node(C, n, depth, where) {
  var o = { name: n.name, type: n.type, w: v23Num(n.width), h: v23Num(n.height) }
  if (n.visible === false) o.visible = false
  if (n.componentPropertyReferences && Object.keys(n.componentPropertyReferences).length) o.propertyRefs = n.componentPropertyReferences
  if ('opacity' in n && n.opacity !== 1) o.opacity = v23Num(n.opacity)
  var w = where + ' › ' + n.name
  if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') { o.layout = {}; V23_LAYOUT.forEach(function (f) { if (f in n && n[f] !== null && n[f] !== undefined && n[f] !== 0) o.layout[f] = v23Num(n[f]) }) }
  else if ('layoutSizingHorizontal' in n) { o.sizing = [n.layoutSizingHorizontal, n.layoutSizingVertical] }
  if (n.layoutPositioning === 'ABSOLUTE') o.absolute = true
  var bv = n.boundVariables || {}, b = {}
  Object.keys(bv).forEach(function (k) { if (k === 'fills' || k === 'strokes' || k === 'effects' || k === 'componentProperties') return; var e = bv[k]; if (Array.isArray(e)) e = e[0]; if (e && e.id) b[k] = v23VarName(C, e.id, w + ' (' + k + ')') })
  if (Object.keys(b).length) o.tokens = b
  if ('fills' in n) { var f = v23Paints(C, n.fills, w + ' (fill)'); if (f && f.length) o.fills = f }
  if ('strokes' in n && n.strokes && n.strokes.length) { o.strokes = v23Paints(C, n.strokes, w + ' (stroke)'); o.strokeWeight = v23Num(n.strokeWeight); o.strokeAlign = n.strokeAlign }
  if ('cornerRadius' in n && n.type !== 'TEXT') { var r = v23Num(n.cornerRadius); if (r) o.radius = r }
  if ('effects' in n && n.effects && n.effects.length) { o.effects = n.effectStyleId ? { style: (C.es[n.effectStyleId] || {}).name || n.effectStyleId } : n.effects.filter(function (e) { return e.visible !== false }).map(function (e) { return e.type + (e.radius ? ' blur ' + e.radius : '') + (e.offset ? ' y ' + e.offset.y : '') + (e.color ? ' ' + v23Hex(e.color) + ' a' + v23Num(e.color.a) : '') }) }
  if (n.type === 'TEXT') {
    o.text = n.characters.slice(0, 200)
    o.textStyle = n.textStyleId === figma.mixed ? 'mixed' : n.textStyleId ? ((C.ts[n.textStyleId] || {}).name || 'unknown style') : null
    if (!n.textStyleId) o.font = { family: n.fontName === figma.mixed ? 'mixed' : n.fontName.family, style: n.fontName === figma.mixed ? 'mixed' : n.fontName.style, size: v23Num(n.fontSize) }
    o.align = n.textAlignHorizontal; o.autoResize = n.textAutoResize
    if (n.textDecoration && n.textDecoration !== 'NONE') o.decoration = n.textDecoration
  }
  if (n.type === 'INSTANCE') {
    var m = null; try { m = await v9Timeout(n.getMainComponentAsync(), 4000, null) } catch (e) {}
    if (m) { o.main = m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent.name + ' / ' + m.name : m.name; o.mainKey = m.key }
    try { var ov = n.overrides || []; if (ov.length) o.overrides = ov.slice(0, 12).map(function (x) { return x.overriddenFields.join(',') }) } catch (e) {}
    try { if (n.componentProperties) { o.instanceProps = {}; for (var pk in n.componentProperties) o.instanceProps[pk.split('#')[0]] = n.componentProperties[pk].value } } catch (e) {}
    // one level inside (e.g. the icon's "Icon" layer and its colour)
    if (n.children) o.inside = n.children.slice(0, 6).map(function (c) { var x = { name: c.name, type: c.type }; if ('fills' in c) x.fills = v23Paints(C, c.fills, w + ' › ' + c.name + ' (icon fill)'); return x })
    return o
  }
  if (n.children && depth < 8) { o.children = []; for (var i = 0; i < n.children.length; i++) o.children.push(await v23Node(C, n.children[i], depth + 1, w)) }
  return o
}
function v23Texts(root, max) {
  var out = [], stack = [root]
  while (stack.length && out.length < max) {
    var n = stack.shift()
    if (n.visible === false) continue
    if (n.type === 'TEXT') { var t = n.characters.trim(); if (t) out.push({ frame: n.parent ? n.parent.name : '', text: t.slice(0, 600) }); continue }
    if (n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') continue
    if (n.children) for (var i = 0; i < n.children.length; i++) stack.push(n.children[i])
  }
  return out
}
async function v23Export(progress) {
  figma.skipInvisibleInstanceChildren = true
  var C = await v23Ctx(), out = { tool: 'Oblivion Button export v23 (read-only, nothing changed)', file: figma.root.name, date: new Date().toISOString() }
  out.pages = figma.root.children.map(function (p) { return p.name })
  var page = figma.root.children.find(function (p) { return /^\s*❖\s*button\s*$/i.test(p.name) })
  if (!page) throw new Error('The ❖ Button page was not found.')
  progress('Opening ❖ Button…', 3); await page.loadAsync()
  out.page = { name: page.name, explicitModes: page.explicitVariableModes, background: v23Paints(C, page.backgrounds), topLevel: page.children.map(function (n) { return { name: n.name, type: n.type, x: Math.round(n.x), y: Math.round(n.y), w: Math.round(n.width), h: Math.round(n.height), modes: n.explicitVariableModes || {} } }) }
  // components on the page
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  out.components = []
  for (var di = 0; di < defs.length; di++) {
    var d = defs[di], comp = { name: d.name, type: d.type, id: d.id, key: d.key, description: d.description, links: (d.documentationLinks || []).map(function (l) { return l.uri }), parentFrame: d.parent && d.parent.type !== 'PAGE' ? d.parent.name : null, properties: {}, variants: [] }
    try { var pd = d.componentPropertyDefinitions; for (var k in pd) { var p = pd[k], o = { type: p.type, default: p.defaultValue }; if (p.variantOptions) o.options = p.variantOptions; if (p.preferredValues) o.preferred = p.preferredValues.length; if (p.type === 'INSTANCE_SWAP') { try { var dm = await figma.getNodeByIdAsync(p.defaultValue); o.defaultName = dm ? (dm.parent && dm.parent.type === 'COMPONENT_SET' ? dm.parent.name + ' / ' : '') + dm.name : null } catch (e) {} } comp.properties[k] = o } } catch (e) { comp.propertiesError = e.message }
    var variants = d.type === 'COMPONENT_SET' ? d.children.filter(function (c) { return c.type === 'COMPONENT' }) : [d]
    for (var vi = 0; vi < variants.length; vi++) {
      var v = variants[vi]
      if (vi % 10 === 0) { progress(d.name + ': variant ' + (vi + 1) + ' / ' + variants.length, 5 + Math.round(55 * (di + vi / variants.length) / defs.length)); await tick() }
      var node = await v23Node(C, v, 0, d.name)
      node.variant = v.name; node.description = v.description || undefined
      comp.variants.push(node)
    }
    out.components.push(comp)
  }
  // the documentation already on the page
  progress('Reading the existing documentation frames…', 62); await tick()
  out.existingDocs = page.children.filter(function (n) { return n.type === 'FRAME' || n.type === 'SECTION' }).map(function (f) { return { name: f.name, x: Math.round(f.x), y: Math.round(f.y), w: Math.round(f.width), h: Math.round(f.height), texts: v23Texts(f, 400) } })
  // where the Button is used (Figma's own instance list), per variant
  progress('Finding where the Button is used…', 66); await tick()
  out.usage = { byPage: {}, byParentComponent: {}, byVariant: {}, examples: [] }
  var main = defs.find(function (d) { return /^button$/i.test(d.name.trim()) }) || defs[0]
  var deadline = Date.now() + 120000
  if (main) {
    var mv = main.type === 'COMPONENT_SET' ? main.children : [main]
    for (var u = 0; u < mv.length && Date.now() < deadline; u++) {
      var list = await v9Timeout(mv[u].getInstancesAsync().catch(function () { return [] }), 15000, [])
      if (list.length) out.usage.byVariant[mv[u].name] = list.length
      list.forEach(function (ins) {
        var p = ins, owner = null, pg = null
        try { while (p) { if (!owner && p !== ins && (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET')) owner = p.type === 'COMPONENT' && p.parent && p.parent.type === 'COMPONENT_SET' ? p.parent : p; if (p.type === 'PAGE') { pg = p; break } p = p.parent } } catch (e) {}
        var pk = pg ? pg.name.trim() : '(no page)'; out.usage.byPage[pk] = (out.usage.byPage[pk] || 0) + 1
        if (owner && owner.id !== main.id) { var ok = owner.name; out.usage.byParentComponent[ok] = (out.usage.byParentComponent[ok] || 0) + 1 }
        if (out.usage.examples.length < 150 && owner && owner.id !== main.id) { var sib = ins.parent && ins.parent.children ? ins.parent.children.filter(function (s) { return s.type === 'INSTANCE' && s !== ins }).length : 0; out.usage.examples.push({ variant: mv[u].name, inComponent: owner.name, page: pk, parentLayer: ins.parent ? ins.parent.name : null, parentLayout: ins.parent && ins.parent.layoutMode ? { mode: ins.parent.layoutMode, gap: v23Num(ins.parent.itemSpacing), gapToken: ins.parent.boundVariables && ins.parent.boundVariables.itemSpacing ? v23VarName(C, ins.parent.boundVariables.itemSpacing.id) : null, align: ins.parent.primaryAxisAlignItems } : null, siblingInstances: sib, sizing: [ins.layoutSizingHorizontal, ins.layoutSizingVertical] }) }
      })
      if (u % 10 === 9) { progress('Where it is used: ' + (u + 1) + ' / ' + mv.length, 66 + Math.round(16 * u / mv.length)); await tick() }
    }
    if (Date.now() > deadline) out.usage.partial = true
  }
  // every variable, text style and effect style
  progress('Variables and styles…', 84); await tick()
  out.collections = Object.keys(C.col).map(function (id) { var c = C.col[id]; return { name: c.name, modes: c.modes.map(function (m) { return m.name }), count: (c.variableIds || []).length } })
  out.variables = Object.keys(C.v).map(function (id) {
    var v = C.v[id], c = C.col[v.variableCollectionId], vals = {}
    c.modes.forEach(function (m) { var x = v.valuesByMode[m.modeId]; if (x && x.type === 'VARIABLE_ALIAS') vals[m.name] = '→ ' + ((C.v[x.id] || {}).name || x.id); else if (x && typeof x === 'object' && 'r' in x) vals[m.name] = v23Hex(x) + (x.a !== undefined && x.a < 1 ? ' a' + v23Num(x.a) : ''); else vals[m.name] = x })
    return { name: v.name, collection: c.name, type: v.resolvedType, values: vals, scopes: v.scopes, code: v.codeSyntax, description: v.description || '', hidden: v.hiddenFromPublishing || undefined, usedInButtonPage: C.used[id] ? C.used[id].count : 0, buttonWhere: C.used[id] ? C.used[id].where : undefined }
  })
  out.textStyles = Object.keys(C.ts).map(function (id) { var s = C.ts[id]; return { name: s.name, family: s.fontName.family, style: s.fontName.style, size: s.fontSize, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, description: s.description || '' } })
  out.effectStyles = Object.keys(C.es).map(function (id) { var s = C.es[id]; return { name: s.name, description: s.description || '', effects: s.effects.map(function (e) { return e.type + (e.radius ? ' blur ' + e.radius : '') + (e.offset ? ' x ' + e.offset.x + ' y ' + e.offset.y : '') + (e.spread ? ' spread ' + e.spread : '') }) } })
  // the style guide pages (text only, no components)
  var guide = figma.root.children.filter(function (p) { return /foundation|style ?guide|typograph|colou?r|presets|token|readme|getting started/i.test(p.name) })
  out.styleGuide = []
  for (var gi = 0; gi < guide.length; gi++) {
    progress('Style guide: ' + guide[gi].name.trim(), 88 + Math.round(10 * gi / guide.length)); await tick()
    try { await guide[gi].loadAsync() } catch (e) { continue }
    out.styleGuide.push({ page: guide[gi].name.trim(), frames: guide[gi].children.map(function (f) { return f.name }).slice(0, 80), texts: v23Texts(guide[gi], 1500) })
    await tick()
  }
  progress('Done', 100)
  return out
}
// ==V23-END==
// ==V24-BEGIN==
// ═════════════════════════════════════════════════════════════
// ALL COMPONENTS · READ-ONLY EXPORT (v24)
//  Changes nothing. One page per call; the panel collects the results and downloads them.
//  Per component: properties, every variant name, and a compact "token signature" per variant
//  (layers up to 5 deep: layout, padding/gap/radius tokens, fills/strokes tokens, effect styles,
//  text styles, nested component names). Identical signatures are stored once.
//  Plus: existing documentation text on the page, and where the component is used
//  (Figma's own instance list, sampled, time-capped).
//  Hidden layers are not read. Instances are never opened (only their main component's name).
// ═════════════════════════════════════════════════════════════
var V24_STORE = 'ob-export24-v1'
function v24Pages() {
  return figma.root.children.filter(function (p) { return /^\s*[❖☐]/.test(p.name) && !/^\s*❖\s*icons\s*$/i.test(p.name) || /^\s*FOUNDATIONS\s*$/.test(p.name) })
}
async function v24List() {
  var st = (await figma.clientStorage.getAsync(V24_STORE + ':' + figma.root.id)) || {}
  return { pages: v24Pages().map(function (p) { return { id: p.id, name: p.name.trim() } }), done: st }
}
async function v24Reset() { await figma.clientStorage.deleteAsync(V24_STORE + ':' + figma.root.id) }
async function v24Sig(C, n, depth) {
  var o = [n.type.slice(0, 4), n.name]
  var x = {}
  if (n.visible === false) x.hid = 1
  if (n.componentPropertyReferences && Object.keys(n.componentPropertyReferences).length) x.p = Object.keys(n.componentPropertyReferences).map(function (k) { return k + ':' + String(n.componentPropertyReferences[k]).split('#')[0] }).join(',')
  if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') { x.l = n.layoutMode[0] + (n.layoutWrap === 'WRAP' ? 'w' : ''); x.pad = [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].join(' '); x.gap = n.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 'auto' : n.itemSpacing }
  if ('layoutSizingHorizontal' in n) x.sz = (n.layoutSizingHorizontal || '')[0] + (n.layoutSizingVertical || '')[0]
  x.wh = Math.round(n.width) + 'x' + Math.round(n.height)
  var bv = n.boundVariables || {}, t = {}
  Object.keys(bv).forEach(function (k) { if (k === 'fills' || k === 'strokes' || k === 'effects' || k === 'componentProperties') return; var e = bv[k]; if (Array.isArray(e)) e = e[0]; if (e && e.id) t[k.replace(/Radius$/, 'R').replace(/^padding/, 'p').replace('itemSpacing', 'gap')] = v23VarName(C, e.id) })
  if (Object.keys(t).length) x.t = t
  if ('fills' in n) { var f = v23Paints(C, n.fills); if (f && f.length) x.f = f.map(function (p) { return (p.token || p.raw || p.type) + (p.opacity ? '@' + p.opacity : '') + (p.hidden ? '(h)' : '') }).join('+') }
  if ('strokes' in n && n.strokes && n.strokes.length) { x.s = v23Paints(C, n.strokes).map(function (p) { return (p.token || p.raw || p.type) + (p.opacity ? '@' + p.opacity : '') }).join('+') + ' ' + v23Num(n.strokeWeight) }
  if ('cornerRadius' in n && n.type !== 'TEXT') { var r = v23Num(n.cornerRadius); if (r) x.r = r }
  if ('effects' in n && n.effects && n.effects.length) x.e = n.effectStyleId ? (C.es[n.effectStyleId] || {}).name || 'style?' : 'raw:' + n.effects.length
  if ('opacity' in n && n.opacity !== 1) x.o = v23Num(n.opacity)
  if (n.type === 'TEXT') { x.ts = n.textStyleId === figma.mixed ? 'mixed' : n.textStyleId ? (C.ts[n.textStyleId] || {}).name || 'old?' : 'none:' + (n.fontName === figma.mixed ? 'mixed' : n.fontName.family + ' ' + n.fontName.style) + ' ' + v23Num(n.fontSize); x.tx = n.characters.slice(0, 40) }
  if (n.type === 'INSTANCE') { var m = null; try { m = await v9Timeout(n.getMainComponentAsync(), 3000, null) } catch (e) {} x.m = m ? (m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent.name + ' / ' + m.name : m.name) : '?'; o.push(x); return o }
  o.push(x)
  if (n.children && depth < 5) { var kids = []; for (var i = 0; i < n.children.length && i < 40; i++) kids.push(await v24Sig(C, n.children[i], depth + 1)); o.push(kids) }
  return o
}
async function v24Page(pageId, startAt, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId); if (!page) throw new Error('Page not found')
  progress('Opening ' + page.name.trim() + '…', 3); await tick()
  await page.loadAsync()
  var C = await v23Ctx()
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  var out = { page: page.name.trim(), startAt: startAt || 0, totalComponents: defs.length, components: [], docs: [], deadlineHit: false }
  var deadline = Date.now() + 240000
  for (var di = startAt || 0; di < defs.length; di++) {
    var d = defs[di]
    if (Date.now() > deadline) { out.deadlineHit = true; out.nextAt = di; break }
    progress(d.name + ' (' + (di + 1) + ' / ' + defs.length + ')', 5 + Math.round(80 * di / Math.max(1, defs.length)))
    var comp = { name: d.name, type: d.type, description: d.description || '', parent: d.parent && d.parent.type !== 'PAGE' ? d.parent.name : null, properties: {}, variants: [], sigs: [] }
    try { var pd = d.componentPropertyDefinitions; for (var k in pd) { var p = pd[k], o = { type: p.type, default: p.defaultValue }; if (p.variantOptions) o.options = p.variantOptions; if (p.type === 'INSTANCE_SWAP') { try { var dm = await figma.getNodeByIdAsync(p.defaultValue); o.default = dm ? (dm.parent && dm.parent.type === 'COMPONENT_SET' ? dm.parent.name + ' / ' : '') + dm.name : p.defaultValue } catch (e) {} } comp.properties[k.split('#')[0]] = o } } catch (e) {}
    var variants = d.type === 'COMPONENT_SET' ? d.children.filter(function (c) { return c.type === 'COMPONENT' }) : [d]
    var index = {}
    for (var vi = 0; vi < variants.length; vi++) {
      var sig = JSON.stringify(await v24Sig(C, variants[vi], 0))
      var key = index[sig]; if (key === undefined) { key = index[sig] = comp.sigs.length; comp.sigs.push(JSON.parse(sig)) }
      comp.variants.push([variants[vi].name, key])
      if (vi % 20 === 19) await tick()
    }
    // where it is used (sampled)
    var use = { count: 0, inComponents: {}, pages: {}, sampled: 0 }, stop = Date.now() + 6000
    for (var ui = 0; ui < variants.length && ui < 40 && Date.now() < stop; ui++) {
      var list = await v9Timeout(variants[ui].getInstancesAsync().catch(function () { return [] }), 3000, [])
      use.sampled++; use.count += list.length
      for (var li = 0; li < list.length && li < 300; li++) {
        var ins = list[li], q = ins.parent, owner = null, pg = null
        try { while (q) { if (!owner && (q.type === 'COMPONENT' || q.type === 'COMPONENT_SET')) owner = q.type === 'COMPONENT' && q.parent && q.parent.type === 'COMPONENT_SET' ? q.parent : q; if (q.type === 'PAGE') { pg = q; break } q = q.parent } } catch (e) {}
        if (owner && owner.id !== d.id) use.inComponents[owner.name] = (use.inComponents[owner.name] || 0) + 1
        if (pg) use.pages[pg.name.trim()] = (use.pages[pg.name.trim()] || 0) + 1
      }
    }
    use.allVariantsSampled = use.sampled === variants.length
    comp.usage = use
    out.components.push(comp)
    await tick()
  }
  // existing documentation text on the page (first call only)
  if (!startAt) page.children.filter(function (n) { return (n.type === 'FRAME' || n.type === 'SECTION') && !/component$/i.test(n.name) }).forEach(function (f) { out.docs.push({ frame: f.name, texts: v23Texts(f, 120).map(function (t) { return t.text.slice(0, 300) }) }) })
  var st = (await figma.clientStorage.getAsync(V24_STORE + ':' + figma.root.id)) || {}
  st[pageId] = out.deadlineHit ? 'partial' : true
  await figma.clientStorage.setAsync(V24_STORE + ':' + figma.root.id, st)
  progress('Done', 100)
  return out
}
async function v24Globals() {
  var C = await v23Ctx(), d = await v23ExportGlobals(C)
  d.pages = figma.root.children.map(function (p) { return p.name.trim() })
  return d
}
async function v23ExportGlobals(C) {
  var out = {}
  out.collections = Object.keys(C.col).map(function (id) { var c = C.col[id]; return { name: c.name, modes: c.modes.map(function (m) { return m.name }), count: (c.variableIds || []).length } })
  out.variables = Object.keys(C.v).map(function (id) {
    var v = C.v[id], c = C.col[v.variableCollectionId], vals = {}
    c.modes.forEach(function (m) { var x = v.valuesByMode[m.modeId]; if (x && x.type === 'VARIABLE_ALIAS') vals[m.name] = '→ ' + ((C.v[x.id] || {}).name || x.id); else if (x && typeof x === 'object' && 'r' in x) vals[m.name] = v23Hex(x) + (x.a !== undefined && x.a < 1 ? ' a' + v23Num(x.a) : ''); else vals[m.name] = x })
    return { name: v.name, collection: c.name, type: v.resolvedType, values: vals, scopes: v.scopes, css: (v.codeSyntax || {}).WEB, description: v.description || '' }
  })
  out.textStyles = Object.keys(C.ts).map(function (id) { var s = C.ts[id]; return { name: s.name, family: s.fontName.family, style: s.fontName.style, size: s.fontSize, lineHeight: s.lineHeight, description: s.description || '' } })
  out.effectStyles = Object.keys(C.es).map(function (id) { var s = C.es[id]; return { name: s.name, description: s.description || '', effects: s.effects.map(function (e) { return e.type + (e.radius ? ' blur ' + e.radius : '') + (e.offset ? ' x ' + e.offset.x + ' y ' + e.offset.y : '') + (e.spread ? ' spread ' + e.spread : '') + (e.color ? ' ' + v23Hex(e.color) + ' a' + v23Num(e.color.a) : '') + (e.boundVariables && e.boundVariables.color ? ' token ' + ((C.v[e.boundVariables.color.id] || {}).name || '?') : '') }) } })
  return out
}
// ==V24-END==
// ==V25-BEGIN==
// ═════════════════════════════════════════════════════════════
// DESCRIPTIONS (v25): writes the documentation into the file's own description fields.
//  • every documented component set: its existing description + Use for / Not for + where its spec is
//  • the 51 legacy variables without a description: "Legacy, do not use, use X instead"
//  • the 13 legacy effect styles without a description
//  Nothing else changes: no names, values, variants, properties or Oblivion tokens.
//  Preview lists every change first. Apply saves a version first. One page per call.
//  Also re-exports FOUNDATIONS (read-only) for the docs.
// ═════════════════════════════════════════════════════════════
var V25_DESC = {"Accordion": "A stacked set of collapsible panels.\nUse for: Long, scannable content where users need only some sections (settings groups, FAQs inside an app, details panels).\nNot for: Primary navigation (use Navigation menu or Sidebar). A single show/hide region (use Collapsible). Content users must compare side by side (use Tabs or a Table).\nSpec: Oblivion skill › components/accordion.md (rules, tokens, known issues).", "Alert": "A callout to draw user's attention.\nUse for: Persistent, in-context information, success, warning or error about the current view or form.\nNot for: Temporary confirmations after an action (use Toast). Site-wide announcements at the top of the app (use Banner). Field-level errors (use Form field's error message).\nSpec: Oblivion skill › components/alert.md (rules, tokens, known issues).", "Sign-in form": "A customizable Form to create login, register or password reset forms.\nUse for: Authentication screens.\nNot for: General forms (compose Form field + inputs instead).\nSpec: Oblivion skill › components/sign-in-form.md (rules, tokens, known issues).", "Avatar": "Avatar: a person as a vector portrait (Photo), Initials or an Icon. Sizes 3x small (16) to 3x large (48). Status puts a presence dot in a corner. Change the face with the Portrait property (16 original Oblivion portraits), the letters with Initials. Code: <Avatar size=\"medium\" appearance=\"photo\" status=\"bottom-right\" />\nUse for: Representing a person or account next to their name or content.\nNot for: Logos or product images (use an image). Placing a Portrait component directly: always place Avatar and choose the face through its Portrait property.\nSpec: Oblivion skill › components/avatar.md (rules, tokens, known issues).", "Avatar group": "Avatar group: overlapping avatars of one size. Change a face by selecting that avatar and picking a Portrait. Code: <AvatarGroup size=\"medium\" max={4} />\nUse for: Showing participants, assignees or members when names are secondary.\nNot for: When each person must be identified by name (use a list of Identity).\nSpec: Oblivion skill › components/avatar-group.md (rules, tokens, known issues).", "Badge": "A short text to represent a status or a category.\nUse for: Status (Active, Draft), categories, counts, 'New' markers next to an item.\nNot for: Anything clickable (use Button or a filter chip pattern). Long text (keep to 1–2 words). Presence dots (use Status dot).\nSpec: Oblivion skill › components/badge.md (rules, tokens, known issues).", "Banner": "Display a banner at the top of your website to inform users about important information.\nUse for: Announcements, maintenance notices, trial or account warnings that apply everywhere.\nNot for: Messages about one section or form (use Alert). Short confirmations (use Toast).\nSpec: Oblivion skill › components/banner.md (rules, tokens, known issues).", "Blog post": "A customizable article to display in a blog.\nUse for: Marketing or docs pages listing articles.\nNot for: App data lists (use Table or Card).\nSpec: Oblivion skill › components/blog-post.md (rules, tokens, known issues).", "Blog posts": "Display a list of blog posts horizontally or vertically.\nUse for: Article index pages.\nNot for: Mixing with other card types in the same grid.\nSpec: Oblivion skill › components/blog-posts.md (rules, tokens, known issues).", "Breadcrumb ": "A hierarchy of links to navigate through a website.\nUse for: Hierarchies deeper than two levels (projects › folder › file).\nNot for: Flat apps with one level. As the only navigation.\nSpec: Oblivion skill › components/breadcrumb.md (rules, tokens, known issues).", "Button / Neutral": "A button element that can act as a link or trigger an action. Actions without brand emphasis and all utility controls (Cancel, toolbar, close). The default choice when not Primary or Danger.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Primary": "A button element that can act as a link or trigger an action. The main action of a view, dialog or step (Oblivion green, the one accent). One Filled per region.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Secondary": "A button element that can act as a link or trigger an action. A quieter neutral alternative to Neutral. When unsure, use Neutral.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Success": "A button element that can act as a link or trigger an action. Actions inside a success Alert, Banner or Toast only. Not a \"positive\" main action.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Info": "A button element that can act as a link or trigger an action. Actions inside an info Alert, Banner or Toast only.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Warning": "A button element that can act as a link or trigger an action. Actions inside a warning Alert, Banner or Toast only.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button / Danger": "A button element that can act as a link or trigger an action. Destructive or irreversible actions (Delete, Remove). Filled to confirm; Ghost/Link in rows and menus.\nPick: Appearance by importance (Filled › Outlined/Subtle › Soft › Ghost › Link), Size by density, icon-only = Square True + Show label off.\nNot for: navigation in text (Link), on/off settings (Switch), choosing a value (Radio group/Select).\nSpec: Oblivion skill › components/button.md (rules, tokens, known issues).", "Button group": "Group multiple button-like elements together.\nUse for: Closely related actions or a compact toggle set (view switch, text alignment).\nNot for: Unrelated actions (place separate Buttons with space/gap/small). Choosing one value in a form (use Radio group or Tabs).\nSpec: Oblivion skill › components/button-group.md (rules, tokens, known issues).", "Calendar": "A calendar component for selecting single dates, multiple dates or date ranges.\nUse for: Date selection inside a Popover or a dedicated scheduling view.\nNot for: Entering a known date quickly (a text field with format hint can be faster).\nSpec: Oblivion skill › components/calendar.md (rules, tokens, known issues).", "Card": "Display content in a card with a header, body and footer.\nUse for: Grouping one object's content and actions (a project, a setting group, a summary).\nNot for: Wrapping every section of a page (cards inside cards). Tabular data (use Table).\nSpec: Oblivion skill › components/card.md (rules, tokens, known issues).", "Carousel": "A carousel with motion and swipe built using Embla.\nUse for: Marketing image or testimonial sequences.\nNot for: Important content users must see (hidden slides are rarely viewed). App data.\nSpec: Oblivion skill › components/carousel.md (rules, tokens, known issues).", "Changelog version": "A customizable article to display in a changelog.\nUse for: Changelog / release notes pages.\nSpec: Oblivion skill › components/changelog-version.md (rules, tokens, known issues).", "Changelog versions": "Display a list of changelog versions in a timeline.\nUse for: Release notes index.\nSpec: Oblivion skill › components/changelog-versions.md (rules, tokens, known issues).", "Chat message": "Display a chat message with icon, avatar, and actions.\nUse for: AI assistant and messaging threads.\nNot for: Comments on documents (use a comment pattern built from Identity + text).\nSpec: Oblivion skill › components/chat-message.md (rules, tokens, known issues).", "Chat thread": "Chat thread (Oblivion). Uses Oblivion tokens only. Code: <ChatThread />\nUse for: The conversation area of an assistant or chat view.\nSpec: Oblivion skill › components/chat-thread.md (rules, tokens, known issues).", "Assistant panel": "Assistant panel (Oblivion). Properties: Show background (False, True). Uses Oblivion tokens only. Code: <AssistantPanel />\nUse for: Docked AI assistant inside the app (e.g. 'Ask Oblivion').\nSpec: Oblivion skill › components/assistant-panel.md (rules, tokens, known issues).", "Chat composer": "Chat composer (Oblivion). Properties: Appearance (Naked, Outlined, Soft, Subtle); Show header; Show footer; Show leading; Chat prompt submit; Text. Uses Oblivion tokens only. Code: <ChatComposer />\nUse for: Bottom of a chat thread or assistant panel.\nNot for: General multi-line text entry in forms (use Text area).\nSpec: Oblivion skill › components/chat-composer.md (rules, tokens, known issues).", "Checkbox": "An input element to toggle between checked and unchecked states.\nUse for: Multiple selection in lists; opt-ins; settings that apply on Save.\nNot for: Instant on/off settings (use Switch). Choosing one of several options (use Radio group).\nSpec: Oblivion skill › components/checkbox.md (rules, tokens, known issues).", "Status dot": "An indicator of a numeric value or a state.\nUse for: Presence (online), unread counts on icons or avatars.\nNot for: Status with text (use Badge).\nSpec: Oblivion skill › components/status-dot.md (rules, tokens, known issues).", "Collapsible": "A collapsible element to toggle visibility of its content.\nUse for: Optional details ('Show advanced options').\nNot for: Several related sections (use Accordion).\nSpec: Oblivion skill › components/collapsible.md (rules, tokens, known issues).", "Theme switcher / Select": "A Select to switch between system, dark & light mode.\nUse for: App header, settings or footer, once per app.\nSpec: Oblivion skill › components/theme-switcher.md (rules, tokens, known issues).", "Theme switcher / Switch": "Theme switcher / Switch (Oblivion). Properties: Color mode (Dark, Light). Uses Oblivion tokens only. Code: <ThemeSwitcher />\nUse for: App header, settings or footer, once per app.\nSpec: Oblivion skill › components/theme-switcher.md (rules, tokens, known issues).", "Color picker": "A component to select a color.\nUse for: Theme or token editing tools (e.g. inside Oblivion's token editor).\nNot for: Choosing from a small fixed palette (use Radio group of swatches).\nSpec: Oblivion skill › components/color-picker.md (rules, tokens, known issues).", "Command palette": "A command palette to search and execute commands with full-text search.\nUse for: Power-user navigation and actions across the app.\nNot for: As the only way to reach a feature.\nSpec: Oblivion skill › components/command-palette.md (rules, tokens, known issues).", "Docs navigation": "An accordion-style navigation component for organizing page links.\nUse for: Left navigation of docs sites.\nSpec: Oblivion skill › components/docs-navigation.md (rules, tokens, known issues).", "Docs search": "Docs search (Oblivion). Uses Oblivion tokens only. Code: <DocsSearch />\nUse for: Docs sites; opened from Docs search button.\nSpec: Oblivion skill › components/docs-search.md (rules, tokens, known issues).", "Docs search button": "A pre-styled Button to open the ContentSearch modal.\nUse for: Docs header.\nSpec: Oblivion skill › components/docs-search-button.md (rules, tokens, known issues).", "Previous and next links": "Previous and next links (Oblivion). Uses Oblivion tokens only. Code: <PreviousAndNextLinks />\nUse for: Sequential documentation.\nSpec: Oblivion skill › components/previous-and-next-links.md (rules, tokens, known issues).", "Table of contents": "Table of contents (Oblivion). Properties: Breakpoint (Desktop, Mobile); Title. Uses Oblivion tokens only. Code: <TableOfContents />\nUse for: Long documentation pages (desktop: aside; mobile: collapsed).\nSpec: Oblivion skill › components/table-of-contents.md (rules, tokens, known issues).", "Top bar": "A responsive navbar to display in a dashboard.\nUse for: Top of every app screen; once per screen.\nSpec: Oblivion skill › components/top-bar.md (rules, tokens, known issues).", "Panel": "A resizable panel to display in a dashboard.\nUse for: Main content and secondary columns in app layouts.\nSpec: Oblivion skill › components/panel.md (rules, tokens, known issues).", "Search dialog": "Search dialog (Oblivion). Uses Oblivion tokens only. Code: <SearchDialog />\nUse for: Global search opened from Search button or a shortcut.\nSpec: Oblivion skill › components/search-dialog.md (rules, tokens, known issues).", "Search button": "A pre-styled Button to open the ContentSearch modal.\nUse for: Top bar or Sidebar.\nSpec: Oblivion skill › components/search-button.md (rules, tokens, known issues).", "Sidebar": "A resizable and collapsible sidebar to display in a dashboard.\nUse for: Primary navigation with 5+ destinations in desktop apps.\nNot for: Page-level filters (use Panel or Toolbar). Fewer than 4 destinations (consider Tabs or Navigation menu).\nSpec: Oblivion skill › components/sidebar.md (rules, tokens, known issues).", "Toolbar": "A toolbar to display under the navbar in a dashboard.\nUse for: Lists, tables and editors that need filtering or view controls.\nSpec: Oblivion skill › components/toolbar.md (rules, tokens, known issues).", "Bottom sheet": "A drawer that smoothly slides in & out of the screen.\nUse for: Mobile-sized layouts: extra actions or details without leaving the screen.\nNot for: Desktop layouts (use Dialog, Popover or Side sheet).\nSpec: Oblivion skill › components/bottom-sheet.md (rules, tokens, known issues).", "Dropdown menu": "A menu to display actions when clicking on an element.\nUse for: Secondary actions ('More' menu), account menus, sort options.\nNot for: Choosing a form value (use Select). Primary actions (show them as Buttons).\nSpec: Oblivion skill › components/dropdown-menu.md (rules, tokens, known issues).", "Error page": "A pre-built error component with OblivionError support.\nUse for: Route-level errors.\nSpec: Oblivion skill › components/error-page.md (rules, tokens, known issues).", "Footer": "A responsive footer component.\nUse for: Marketing and docs pages; rarely inside the app.\nSpec: Oblivion skill › components/footer.md (rules, tokens, known issues).", "Footer columns": "A list of links as columns to display in your Footer.\nUse for: Large site footers.\nSpec: Oblivion skill › components/footer-columns.md (rules, tokens, known issues).", "Form field": "A wrapper for form elements that provides validation and error handling.\nUse for: Every input in a form (Text field, Select, Text area, Number field…).\nNot for: Inputs in toolbars or search bars where a label is not shown (use the input alone with a placeholder and an accessible label).\nSpec: Oblivion skill › components/form-field.md (rules, tokens, known issues).", "Header": "A responsive header component.\nUse for: Websites and docs; in the app use Top bar.\nSpec: Oblivion skill › components/header.md (rules, tokens, known issues).", "Text field / Subtle": "An input element to enter text.\nUse for: Short free text: names, emails, search, URLs.\nNot for: Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field).\nSpec: Oblivion skill › components/text-field.md (rules, tokens, known issues).", "Text field / Ghost": "An input element to enter text.\nUse for: Short free text: names, emails, search, URLs.\nNot for: Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field).\nSpec: Oblivion skill › components/text-field.md (rules, tokens, known issues).", "Text field / Plain": "An input element to enter text.\nUse for: Short free text: names, emails, search, URLs.\nNot for: Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field).\nSpec: Oblivion skill › components/text-field.md (rules, tokens, known issues).", "Text field / Soft": "An input element to enter text.\nUse for: Short free text: names, emails, search, URLs.\nNot for: Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field).\nSpec: Oblivion skill › components/text-field.md (rules, tokens, known issues).", "Text field / Outlined": "An input element to enter text.\nUse for: Short free text: names, emails, search, URLs.\nNot for: Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field).\nSpec: Oblivion skill › components/text-field.md (rules, tokens, known issues).", "Combobox / Input": "An autocomplete input with real-time suggestions.\nUse for: Choosing from long lists (10+ options) or when typing is faster than scrolling.\nNot for: Short lists (use Select or Radio group).\nSpec: Oblivion skill › components/combobox.md (rules, tokens, known issues).", "Number field": "Input numerical values with a customizable range.\nUse for: Quantities and small numeric ranges.\nNot for: Large or imprecise ranges (use Slider).\nSpec: Oblivion skill › components/number-field.md (rules, tokens, known issues).", "Tag field / Outlined": "Tag field / Outlined (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content; Trailing content 2. Uses Oblivion tokens only. Code: <TagField />\nUse for: Multiple free or suggested values (labels, recipients).\nNot for: A single value (use Text field).\nSpec: Oblivion skill › components/tag-field.md (rules, tokens, known issues).", "Tag field / Soft": "Tag field / Soft (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />\nUse for: Multiple free or suggested values (labels, recipients).\nNot for: A single value (use Text field).\nSpec: Oblivion skill › components/tag-field.md (rules, tokens, known issues).", "Tag field / Subtle": "Tag field / Subtle (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />\nUse for: Multiple free or suggested values (labels, recipients).\nNot for: A single value (use Text field).\nSpec: Oblivion skill › components/tag-field.md (rules, tokens, known issues).", "Tag field / Ghost": "Tag field / Ghost (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />\nUse for: Multiple free or suggested values (labels, recipients).\nNot for: A single value (use Text field).\nSpec: Oblivion skill › components/tag-field.md (rules, tokens, known issues).", "Tag field / Plain": "Tag field / Plain (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />\nUse for: Multiple free or suggested values (labels, recipients).\nNot for: A single value (use Text field).\nSpec: Oblivion skill › components/tag-field.md (rules, tokens, known issues).", "Keyboard key": "A kbd element to display a keyboard key.\nUse for: Shortcut hints in menus, tooltips, command palette.\nSpec: Oblivion skill › components/keyboard-key.md (rules, tokens, known issues).", "Link": "A wrapper around with extra props.\nUse for: Navigation inside running text.\nNot for: Actions that change data (use Button).\nSpec: Oblivion skill › components/link.md (rules, tokens, known issues).", "Language select": "Language select (Oblivion). Uses Oblivion tokens only. Code: <LanguageSelect />\nUse for: Settings, footer or header, once per app.\nSpec: Oblivion skill › components/language-select.md (rules, tokens, known issues).", "Dialog": "A dialog window that can be used to display a message or request user input.\nUse for: Confirmations (especially destructive), short focused tasks, required decisions.\nNot for: Long forms or complex flows (use a page or Side sheet). Non-blocking information (use Popover, Toast or Alert).\nSpec: Oblivion skill › components/dialog.md (rules, tokens, known issues).", "Navigation menu": "A list of links that can be displayed horizontally or vertically.\nUse for: Site or section navigation with a few destinations.\nNot for: Main app navigation with many destinations (use Sidebar).\nSpec: Oblivion skill › components/navigation-menu.md (rules, tokens, known issues).", "FAQ": "A pre-styled Accordion to display in your pages.\nUse for: Marketing and help pages.\nSpec: Oblivion skill › components/faq.md (rules, tokens, known issues).", "Page anchors": "A list of anchors to be displayed in the page.\nUse for: Docs pages with sections.\nSpec: Oblivion skill › components/page-anchors.md (rules, tokens, known issues).", "Page aside": "A sticky aside to display your page navigation.\nUse for: Docs layouts.\nSpec: Oblivion skill › components/page-aside.md (rules, tokens, known issues).", "Page card": "A pre-styled card component that displays a title, description and optional link.\nUse for: Feature lists, link grids on marketing/docs pages.\nSpec: Oblivion skill › components/page-card.md (rules, tokens, known issues).", "Page columns": "A responsive multi-column layout system for organizing content side-by-side.\nUse for: Marketing/docs page layout.\nSpec: Oblivion skill › components/page-columns.md (rules, tokens, known issues).", "Call-to-action section": "A call to action section to display in your pages.\nUse for: End of marketing pages.\nSpec: Oblivion skill › components/call-to-action-section.md (rules, tokens, known issues).", "Page feature": "A component to showcase key features of your application.\nUse for: Inside Feature section.\nSpec: Oblivion skill › components/page-feature.md (rules, tokens, known issues).", "Page grid": "A responsive grid system for displaying content in a flexible layout.\nUse for: Marketing/docs grids.\nSpec: Oblivion skill › components/page-grid.md (rules, tokens, known issues).", "Page header": "A responsive page header with title, description and actions.\nUse for: Top of each app page under the Top bar.\nSpec: Oblivion skill › components/page-header.md (rules, tokens, known issues).", "Hero section": "A responsive hero for your pages.\nUse for: Landing pages; once per page.\nSpec: Oblivion skill › components/hero-section.md (rules, tokens, known issues).", "Page links": "A list of links to be displayed in the page.\nUse for: Docs/marketing page asides.\nSpec: Oblivion skill › components/page-links.md (rules, tokens, known issues).", "Logo strip": "A list of logos or images to display on your pages.\nUse for: Marketing pages.\nSpec: Oblivion skill › components/logo-strip.md (rules, tokens, known issues).", "Feature section": "A responsive section for your pages.\nUse for: Marketing pages.\nSpec: Oblivion skill › components/feature-section.md (rules, tokens, known issues).", "Pagination": "A list of buttons or links to navigate through pages.\nUse for: Long tables or lists split into pages.\nNot for: Infinite feeds (load more on scroll or a 'Load more' Button).\nSpec: Oblivion skill › components/pagination.md (rules, tokens, known issues).", "Code field": "An input element to enter a pin.\nUse for: Verification codes.\nSpec: Oblivion skill › components/code-field.md (rules, tokens, known issues).", "Popover": "A non-modal dialog that floats around a trigger element.\nUse for: Extra details or small controls (date picker, filters) without leaving context.\nNot for: Blocking decisions (use Dialog). One-line hints (use Tooltip).\nSpec: Oblivion skill › components/popover.md (rules, tokens, known issues).", "Pricing plan": "A customizable pricing plan to display in a pricing page.\nUse for: Pricing pages.\nSpec: Oblivion skill › components/pricing-plan.md (rules, tokens, known issues).", "Pricing plans": "Display a list of pricing plans in a responsive grid layout.\nUse for: Pricing pages.\nSpec: Oblivion skill › components/pricing-plans.md (rules, tokens, known issues).", "Pricing table": "Pricing table (Oblivion). Uses Oblivion tokens only. Code: <PricingTable />\nUse for: Pricing pages under the plan cards.\nSpec: Oblivion skill › components/pricing-table.md (rules, tokens, known issues).", "Progress bar": "An indicator showing the progress of a task.\nUse for: Uploads, multi-step processing, quotas.\nNot for: Steps the user moves through (use Stepper). Content loading placeholders (use Skeleton).\nSpec: Oblivion skill › components/progress-bar.md (rules, tokens, known issues).", "Radio": "A set of radio buttons to select a single option from a list.\nUse for: 2–6 mutually exclusive options that should all be visible.\nNot for: Long lists (use Select or Combobox). Instant mode switches (use Tabs or Button group).\nSpec: Oblivion skill › components/radio-group.md (rules, tokens, known issues).", "Radio group": "A set of radio buttons to select a single option from a list.\nUse for: 2–6 mutually exclusive options that should all be visible.\nNot for: Long lists (use Select or Combobox). Instant mode switches (use Tabs or Button group).\nSpec: Oblivion skill › components/radio-group.md (rules, tokens, known issues).", "Select / Ghost": "A select element to choose from a list of options.\nUse for: 7+ options, or when space is tight.\nNot for: Fewer than 5 options that fit on screen (use Radio group). Searching long lists (use Combobox).\nSpec: Oblivion skill › components/select.md (rules, tokens, known issues).", "Select / Plain": "A select element to choose from a list of options.\nUse for: 7+ options, or when space is tight.\nNot for: Fewer than 5 options that fit on screen (use Radio group). Searching long lists (use Combobox).\nSpec: Oblivion skill › components/select.md (rules, tokens, known issues).", "Select / Subtle": "A select element to choose from a list of options.\nUse for: 7+ options, or when space is tight.\nNot for: Fewer than 5 options that fit on screen (use Radio group). Searching long lists (use Combobox).\nSpec: Oblivion skill › components/select.md (rules, tokens, known issues).", "Select / Soft": "A select element to choose from a list of options.\nUse for: 7+ options, or when space is tight.\nNot for: Fewer than 5 options that fit on screen (use Radio group). Searching long lists (use Combobox).\nSpec: Oblivion skill › components/select.md (rules, tokens, known issues).", "Select / Outlined": "A select element to choose from a list of options.\nUse for: 7+ options, or when space is tight.\nNot for: Fewer than 5 options that fit on screen (use Radio group). Searching long lists (use Combobox).\nSpec: Oblivion skill › components/select.md (rules, tokens, known issues).", "Combobox / Select": "An advanced searchable select element.\nUse for: Choosing from long lists (10+ options) or when typing is faster than scrolling.\nNot for: Short lists (use Select or Radio group).\nSpec: Oblivion skill › components/combobox.md (rules, tokens, known issues).", "Divider": "Separates content horizontally or vertically.\nUse for: Separating groups in menus, toolbars and long lists.\nNot for: Separating every item (use spacing instead).\nSpec: Oblivion skill › components/divider.md (rules, tokens, known issues).", "Skeleton": "A placeholder to show while content is loading.\nUse for: Initial loading of lists, cards and text.\nNot for: Actions in progress (use Progress bar or a loading message).\nSpec: Oblivion skill › components/skeleton.md (rules, tokens, known issues).", "Side sheet": "A dialog that slides in from any side of the screen.\nUse for: Details, editing or filters for an item while keeping the list visible.\nNot for: Short confirmations (use Dialog).\nSpec: Oblivion skill › components/side-sheet.md (rules, tokens, known issues).", "Slider": "An input to select a numeric value within a range.\nUse for: Approximate values in a range (volume, opacity, price range).\nNot for: Exact values (use Number field).\nSpec: Oblivion skill › components/slider.md (rules, tokens, known issues).", "Stepper": "A set of steps that are used to indicate progress through a multi-step process.\nUse for: Wizards and onboarding with 3–7 steps.\nNot for: Progress of a background task (use Progress bar).\nSpec: Oblivion skill › components/stepper.md (rules, tokens, known issues).", "Switch": "A control that toggles between two states.\nUse for: Settings that apply instantly.\nNot for: Options applied on Save or in forms (use Checkbox).\nSpec: Oblivion skill › components/switch.md (rules, tokens, known issues).", "Table": "A responsive table element to display data in rows and columns.\nUse for: Comparing many items across the same attributes.\nNot for: Few items with rich content (use Card list).\nSpec: Oblivion skill › components/table.md (rules, tokens, known issues).", "Tabs": "A set of tab panels that are displayed one at a time.\nUse for: 2–6 peer views of one object (Overview, Activity, Settings).\nNot for: Sequential steps (use Stepper). Navigating between unrelated pages (use Navigation menu or Sidebar).\nSpec: Oblivion skill › components/tabs.md (rules, tokens, known issues).", "Text area": "A textarea element to input multi-line text.\nUse for: Descriptions, comments, notes.\nNot for: Single-line values (use Text field).\nSpec: Oblivion skill › components/text-area.md (rules, tokens, known issues).", "Timeline": "A component that displays a sequence of events with dates, titles, icons or avatars.\nUse for: Activity history, audit logs, version history.\nSpec: Oblivion skill › components/timeline.md (rules, tokens, known issues).", "Toast": "A succinct message to provide information or feedback to the user.\nUse for: Confirming that something happened ('Saved', 'Pushed to Figma'), with an optional Undo.\nNot for: Errors the user must act on (use Alert or Dialog). Persistent information (use Alert or Banner).\nSpec: Oblivion skill › components/toast.md (rules, tokens, known issues).", "Tooltip": "A popup that reveals information when hovering over an element.\nUse for: Naming icon-only buttons; brief hints.\nNot for: Essential information or interactive content (use Popover).\nSpec: Oblivion skill › components/tooltip.md (rules, tokens, known issues).", "Tree": "A tree view component to display and interact with hierarchical data structures.\nUse for: File or layer hierarchies (e.g. a design-system structure).\nNot for: Flat lists (use a list or Table).\nSpec: Oblivion skill › components/tree.md (rules, tokens, known issues).", "Identity": "Identity: an avatar with a name and an optional description (role, email). Horizontal or vertical. Code: <Identity name=\"Alex Morgan\" description=\"Product designer\" size=\"medium\" />\nUse for: Showing who a person is in lists, comments, assignee fields.\nNot for: Avatar alone when the name matters.\nSpec: Oblivion skill › components/identity.md (rules, tokens, known issues)."}
var V25_LEGACY = {"Rounded|rounded-xs": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/small instead.", "Rounded|rounded-sm": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the nearest radius/* token (no exact Oblivion match for 6px) instead.", "Rounded|rounded-md": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/control instead.", "Rounded|rounded-lg": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the nearest radius/* token (no exact Oblivion match for 10px) instead.", "Rounded|rounded-xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/container instead.", "Rounded|rounded-2xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/card or radius/overlay instead.", "Rounded|rounded-3xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/large instead.", "Rounded|rounded-full": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/pill instead.", "4 - Font|font-size/text-xs": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-sm": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-base": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-lg": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-2xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-3xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-4xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-5xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-6xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-7xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-8xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-9xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-xs": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-sm": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-base": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-lg": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-2xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-3xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-4xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-5xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-6xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-7xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-8xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|line-height/text-9xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/thin": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/extralight": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/light": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/normal": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/medium": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/semibold": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/bold": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/extrabold": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-weight/black": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "4 - Font|font-size/text-xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "Rounded|rounded-4xl": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the nearest radius/* token (no exact Oblivion match for 32px) instead.", "6 - Radius|radius": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use radius/control instead.", "4 - Font|font-weight/italic": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use the Oblivion/* text styles (typography/* tokens) instead.", "Spacing|6,5": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use space/inset/*, space/gap/* or space/layout/* (no exact Oblivion match for 26px) instead.", "Spacing|7,5": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use space/inset/*, space/gap/* or space/layout/* (no exact Oblivion match for 30px) instead.", "Spacing|8,5": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use space/inset/*, space/gap/* or space/layout/* (no exact Oblivion match for 34px) instead.", "Spacing|4,5": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use space/inset/*, space/gap/* or space/layout/* (no exact Oblivion match for 18px) instead.", "Spacing|5,5": "Legacy (original Nuxt UI kit). Not an Oblivion token: do not use in new work. Use space/inset/*, space/gap/* or space/layout/* (no exact Oblivion match for 22px) instead."}
var V25_EFFECT = {"shadows/drop-shadow-sm": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "shadows/drop-shadow": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "shadows/drop-shadow-md": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "shadows/drop-shadow-lg": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "shadows/drop-shadow-xl": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "shadows/drop-shadow-2xl": "Legacy shadow (original kit). Do not use in new work; use Oblivion/Elevation/Raised, /Floating or /Overlay.", "focus/neutral": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (neutral). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/primary": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (primary). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/secondary": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (secondary). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/info": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (info). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/warning": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (warning). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/success": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (success). Do not apply to new layers; use color/focus/ring + border-width/focus.", "focus/error": "Legacy focus ring (original kit), still used by the Focused state of Filled buttons (error). Do not apply to new layers; use color/focus/ring + border-width/focus."}
async function v25Page(pageId, apply, progress) {
  figma.skipInvisibleInstanceChildren = true
  var page = await figma.getNodeByIdAsync(pageId); if (!page) throw new Error('Page not found')
  progress('Opening ' + page.name.trim() + '…', 5); await page.loadAsync()
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  var R = { page: page.name.trim(), changed: [], same: 0, notInDocs: [], failed: [] }
  for (var i = 0; i < defs.length; i++) {
    var d = defs[i], want = V25_DESC[d.name]
    if (!want) { if (!/^(Portrait \d+|_)/.test(d.name)) R.notInDocs.push(d.name); continue }
    if ((d.description || '') === want) { R.same++; continue }
    R.changed.push({ name: d.name, before: (d.description || '').slice(0, 160), after: want.slice(0, 160) })
    if (apply) { try { d.description = want } catch (e) { R.failed.push(d.name + ': ' + ((e && e.message) || e)) } }
    if (i % 20 === 19) await tick()
  }
  return R
}
async function v25Globals(apply) {
  var R = { variables: [], effects: [], failed: [], skippedHasText: 0 }
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), cn = {}
  cols.forEach(function (c) { cn[c.id] = c.name })
  var vars = await figma.variables.getLocalVariablesAsync()
  for (var i = 0; i < vars.length; i++) {
    var v = vars[i], key = cn[v.variableCollectionId] + '|' + v.name, want = V25_LEGACY[key]
    if (!want) continue
    if ((v.description || '').trim()) { R.skippedHasText++; continue }
    R.variables.push({ name: key, after: want })
    if (apply) { try { v.description = want } catch (e) { R.failed.push(key + ': ' + e.message) } }
  }
  var es = await figma.getLocalEffectStylesAsync()
  for (var j = 0; j < es.length; j++) {
    var s = es[j], w = V25_EFFECT[s.name]
    if (!w || (s.description || '').trim()) continue
    R.effects.push({ name: s.name, after: w })
    if (apply) { try { s.description = w } catch (e) { R.failed.push(s.name + ': ' + e.message) } }
  }
  return R
}
// FOUNDATIONS export (read-only), each component guarded so one error cannot stop the page
async function v25Foundations(progress) {
  var page = figma.root.children.find(function (p) { return /^\s*FOUNDATIONS\s*$/.test(p.name) })
  if (!page) return { page: null }
  await page.loadAsync()
  var C = await v23Ctx(), out = { page: page.name.trim(), components: [], errors: [] }
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  for (var i = 0; i < defs.length; i++) {
    var d = defs[i]
    try {
      if (i % 5 === 0) { progress('FOUNDATIONS: ' + d.name + ' (' + (i + 1) + ' / ' + defs.length + ')', Math.round(100 * i / defs.length)); await tick() }
      var comp = { name: d.name, description: d.description || '', properties: {}, variants: [], sigs: [] }
      try { var pd = d.componentPropertyDefinitions; for (var k in pd) comp.properties[k.split('#')[0]] = { type: pd[k].type, default: pd[k].defaultValue, options: pd[k].variantOptions } } catch (e) {}
      var variants = d.type === 'COMPONENT_SET' ? d.children.filter(function (c) { return c.type === 'COMPONENT' }) : [d], index = {}
      for (var vi = 0; vi < variants.length; vi++) { var sig = JSON.stringify(await v24Sig(C, variants[vi], 0)); var key = index[sig]; if (key === undefined) { key = index[sig] = comp.sigs.length; comp.sigs.push(JSON.parse(sig)) } comp.variants.push([variants[vi].name, key]) }
      out.components.push(comp)
    } catch (e) { out.errors.push({ name: d && d.name, error: (e && e.message) || String(e), stack: String((e && e.stack) || '').slice(0, 300) }) }
  }
  return out
}
// ==V25-END==
// ==V26-BEGIN==
// ═════════════════════════════════════════════════════════════
// LEGACY RELINK (v26): no visual change
//  In every component (main components only, never inside instances), each padding, gap, radius or
//  font value that is linked to an external (missing) or legacy variable is relinked to the Oblivion
//  token with exactly the same value. The value is checked before and after; if anything moved, the
//  layer is put back. Values with no exact Oblivion match (e.g. 2px, 6px, 10px) are only reported.
//  Text layers that have a text style are left alone. Preview first; Apply saves a version.
// ═════════════════════════════════════════════════════════════
var V26_PAD = { paddingLeft: 1, paddingRight: 1, paddingTop: 1, paddingBottom: 1 }
var V26_GAP = { itemSpacing: 1, counterAxisSpacing: 1 }
var V26_RAD = { topLeftRadius: 1, topRightRadius: 1, bottomLeftRadius: 1, bottomRightRadius: 1 }
var V26_FONT = { fontFamily: 1, fontWeight: 1, fontSize: 1, lineHeight: 1 }
var V26_CTX = null
async function v26Ctx() {
  if (V26_CTX) return V26_CTX
  var cols = await figma.variables.getLocalVariableCollectionsAsync(), ob = {}
  cols.forEach(function (c) { if (/^Oblivion [1-4] · /.test(c.name)) ob[c.id] = c })
  var vars = await figma.variables.getLocalVariablesAsync(), byId = {}
  vars.forEach(function (v) { byId[v.id] = v })
  function resolve(v, guard) {
    if (!v || guard > 8) return undefined
    var col = ob[v.variableCollectionId]; if (!col) return undefined
    var x = v.valuesByMode[col.defaultModeId] !== undefined ? v.valuesByMode[col.defaultModeId] : v.valuesByMode[Object.keys(v.valuesByMode)[0]]
    if (x && x.type === 'VARIABLE_ALIAS') return resolve(byId[x.id], (guard || 0) + 1)
    return x
  }
  var list = []
  vars.forEach(function (v) { if (ob[v.variableCollectionId] && !/^Oblivion 1 · /.test(ob[v.variableCollectionId].name)) { var val = resolve(v, 0); if (val !== undefined && typeof val !== 'object') list.push({ v: v, val: val }) } })
  V26_CTX = { ob: ob, byId: byId, list: list }
  return V26_CTX
}
function v26Target(C, field, value) {
  var pref = V26_PAD[field] ? /^space\/inset\// : V26_GAP[field] ? /^space\/gap\// : V26_RAD[field] ? /^radius\// : null
  var cands
  if (pref) cands = C.list.filter(function (x) { return pref.test(x.v.name) && x.val === value })
  else {
    var part = { fontFamily: 'font-family', fontWeight: 'font-weight', fontSize: 'font-size', lineHeight: 'line-height' }[field]
    cands = C.list.filter(function (x) { return x.v.name.indexOf('typography/') === 0 && x.v.name.slice(-part.length) === part && String(x.val).toLowerCase() === String(value).toLowerCase() })
    cands.sort(function (a, b) { var r = function (n) { return /label\/medium/.test(n) ? 0 : /label\/large/.test(n) ? 1 : /body\/large/.test(n) ? 2 : /body/.test(n) ? 3 : 4 }; return r(a.v.name) - r(b.v.name) })
    if (field === 'fontSize' || field === 'lineHeight') cands.sort(function (a, b) { return (/body\/large/.test(a.v.name) ? 0 : 1) - (/body\/large/.test(b.v.name) ? 0 : 1) })
  }
  return cands.length ? cands[0].v : null
}
function v26Value(n, field) {
  if (field === 'fontFamily') return n.fontName === figma.mixed ? undefined : n.fontName.family
  if (field === 'fontWeight') return n.fontWeight === figma.mixed ? undefined : n.fontWeight
  if (field === 'lineHeight') { var lh = n.lineHeight; return lh === figma.mixed || !lh || lh.unit !== 'PIXELS' ? undefined : lh.value }
  var x = n[field]; return x === figma.mixed ? undefined : x
}
async function v26Page(pageId, apply, progress) {
  var page = await figma.getNodeByIdAsync(pageId); if (!page) throw new Error('Page not found')
  progress('Opening ' + page.name.trim() + '…', 5); await page.loadAsync()
  var C = await v26Ctx()
  var R = { page: page.name.trim(), relinked: {}, noMatch: {}, reverted: [], failed: [], count: 0 }
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  for (var di = 0; di < defs.length; di++) {
    var d = defs[di], stack = d.type === 'COMPONENT_SET' ? d.children.slice() : [d], seen = 0
    progress(d.name + ' (' + (di + 1) + ' / ' + defs.length + ')', 10 + Math.round(85 * di / Math.max(1, defs.length)))
    while (stack.length) {
      var n = stack.pop(); seen++
      if (seen % 300 === 0) await tick()
      if (n.type === 'INSTANCE') continue
      if (n.children) for (var i = 0; i < n.children.length; i++) stack.push(n.children[i])
      var bv = n.boundVariables; if (!bv) continue
      for (var field in bv) {
        if (!(V26_PAD[field] || V26_GAP[field] || V26_RAD[field] || V26_FONT[field])) continue
        if (V26_FONT[field] && (n.type !== 'TEXT' || (n.textStyleId && n.textStyleId !== figma.mixed))) continue
        var b = bv[field]; if (Array.isArray(b)) b = b[0]; if (!b || !b.id) continue
        var cur = C.byId[b.id]
        if (cur && C.ob[cur.variableCollectionId]) continue // already Oblivion
        var oldName = cur ? cur.name : 'external variable'
        var value = v26Value(n, field); if (value === undefined) continue
        var target = v26Target(C, field, value)
        var key = d.name + ' · ' + field.replace(/^padding/, 'padding ').replace('itemSpacing', 'gap').replace(/Radius$/, ' radius') + ' ' + value
        if (!target) { R.noMatch[key] = (R.noMatch[key] || 0) + 1; continue }
        var tk = d.name + ' · ' + oldName + ' → ' + target.name
        R.relinked[tk] = (R.relinked[tk] || 0) + 1; R.count++
        if (!apply) continue
        try {
          if (V26_FONT[field] && n.fontName !== figma.mixed) await figma.loadFontAsync(n.fontName)
          n.setBoundVariable(field, target)
          var after = v26Value(n, field)
          if (String(after) !== String(value)) { try { n.setBoundVariable(field, null); if (!V26_FONT[field]) n[field] = value } catch (e2) {} R.reverted.push(tk + ' (value changed ' + value + ' → ' + after + ', put back)') }
        } catch (e) { if (R.failed.length < 40) R.failed.push(tk + ': ' + ((e && e.message) || e)) }
      }
    }
    await tick()
  }
  return R
}
// ==V26-END==
// ==V27-BEGIN==
// ═════════════════════════════════════════════════════════════
// FINAL FIXES (v27). Preview first; Apply saves one version first.
//  A. Light/Dark demo rows: each "Light" / "Dark" row in the documentation gets that mode on
//     Oblivion 2 · Theme (and on the old 3 - Tokens collection), so they stop showing the reverse.
//  B. Double transparency: a layer opacity on top of a token that already has transparency is
//     removed (the token's own transparency stays). All component pages.
//  C. Remaining external spacing: 6 px and 10 px → 8 px Oblivion token (space/gap/small or
//     space/inset/small); Switch's 2 px knob inset keeps its value but drops the external link.
//  D. Badge: text without a style gets Oblivion/Label/Medium.
//  E. Button: Soft and Ghost get a 2 px focus border (same token as Subtle Focused);
//     Large becomes 40 px (today's Extra large) and Extra large becomes 48 px, so all five sizes differ.
//  Never reads hidden instance layers; never creates variables, styles or properties.
// ═════════════════════════════════════════════════════════════
var V27 = null
async function v27Ctx() {
  if (V27) return V27
  var C = await v26Ctx()
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var theme = cols.find(function (c) { return c.name === 'Oblivion 2 · Theme' }), old = cols.find(function (c) { return c.name === '3 - Tokens' })
  function mode(col, re) { return col ? col.modes.find(function (m) { return re.test(m.name) }) : null }
  var alpha = {}
  function hasAlpha(id, guard) {
    if (alpha[id] !== undefined) return alpha[id]
    var v = C.byId[id]; if (!v || (guard || 0) > 8) return false
    var res = false
    Object.keys(v.valuesByMode).forEach(function (m) { var x = v.valuesByMode[m]; if (x && x.type === 'VARIABLE_ALIAS') { if (hasAlpha(x.id, (guard || 0) + 1)) res = true } else if (x && typeof x === 'object' && 'a' in x && x.a < 0.999) res = true })
    alpha[id] = res; return res
  }
  var byName = {}; Object.keys(C.byId).forEach(function (id) { var v = C.byId[id]; if (C.ob[v.variableCollectionId]) byName[v.name] = v })
  var styles = await figma.getLocalTextStylesAsync()
  V27 = { C: C, theme: theme, old: old, light: mode(theme, /light/i), dark: mode(theme, /dark/i), oldLight: mode(old, /light/i), oldDark: mode(old, /dark/i), hasAlpha: hasAlpha, byName: byName, label: styles.find(function (s) { return s.name === 'Oblivion/Label/Medium' }) }
  return V27
}
function v27Inside(n) { var p = n.parent; while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE' || p.type === 'COMPONENT' || p.type === 'COMPONENT_SET') return true; p = p.parent } return false }
function v27Lca(a, b) { var s = {}, p = a; while (p) { s[p.id] = 1; p = p.parent } p = b; while (p && !s[p.id]) p = p.parent; return p }
function v27Contains(anc, n) { var p = n; while (p) { if (p === anc) return true; p = p.parent } return false }
// A. the Light / Dark demo rows on one page
function v27Rows(page) {
  function inComp(n) { var p = n.parent; while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET') return true; p = p.parent } return false }
  function anchor(t) { var a = t, p = t.parent; while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE') a = p; p = p.parent } return a }
  var kind = {}, seenTag = {}, tags = []
  page.findAllWithCriteria({ types: ['TEXT'] }).forEach(function (t) { var c = t.characters.trim(); if ((c === 'Light' || c === 'Dark') && !inComp(t)) { var a = anchor(t); if (!seenTag[a.id]) { seenTag[a.id] = 1; kind[a.id] = c; tags.push(a) } } })
  var lights = tags.filter(function (t) { return kind[t.id] === 'Light' }), darks = tags.filter(function (t) { return kind[t.id] === 'Dark' })
  var rows = []
  lights.forEach(function (L) {
    // the Dark tag that belongs with this Light tag: the closest one below it
    var lb = L.absoluteBoundingBox; if (!lb) return
    var D = null, best = 1e9
    darks.forEach(function (d) { var db = d.absoluteBoundingBox; if (!db) return; var dy = db.y - lb.y, dx = Math.abs(db.x - lb.x); if (dy > 0 && dx < 60 && dy < best) { best = dy; D = d } })
    if (!D) return
    var sec = v27Lca(L, D); if (!sec || sec.type === 'PAGE') return
    var host = sec; for (var up = 0; up < 3 && host.parent && host.parent.type !== 'PAGE'; up++) host = host.parent
    if (!host.findOne(function (t) { return t.type === 'TEXT' && /light\s*\/\s*dark|light and dark/i.test(t.characters) })) return
    var db = D.absoluteBoundingBox
    var tagIds = {}; tags.forEach(function (t) { tagIds[t.id] = 1 })
    var inst = [], right = []
    for (var climb = 0; climb < 5; climb++) {
      inst = sec.findAll(function (n) { if (n.type !== 'INSTANCE' || n.visible === false || tagIds[n.id] || inComp(n)) return false; var p = n.parent; while (p && p !== sec) { if (p.type === 'INSTANCE') return false; p = p.parent } return true })
      right = inst.filter(function (n) { var b = n.absoluteBoundingBox; return b && b.x > lb.x + lb.width && b.y + b.height / 2 >= lb.y - 12 && b.y < db.y + 600 })
      if (right.length || !sec.parent || sec.parent.type === 'PAGE') break
      sec = sec.parent
    }
    var lightRow = right.filter(function (n) { var b = n.absoluteBoundingBox; return b.y + b.height / 2 >= lb.y - 12 && b.y + b.height / 2 < db.y - 12 })
    var darkRow = right.filter(function (n) { var b = n.absoluteBoundingBox; return b.y + b.height / 2 >= db.y - 12 && b.y < db.y + best + 400 })
    function holder(row, other) {
      if (!row.length) return []
      var a = row[0]; for (var i = 1; i < row.length; i++) a = v27Lca(a, row[i])
      // climb while the ancestor contains no instance of the other row and no tag
      while (a.parent && a.parent !== sec && !other.some(function (o) { return v27Contains(a.parent, o) }) && !v27Contains(a.parent, L) && !v27Contains(a.parent, D)) a = a.parent
      if (other.some(function (o) { return v27Contains(a, o) }) || v27Contains(a, L) || v27Contains(a, D)) return row // fall back to each instance
      return [a]
    }
    // every frame between a row item and the section that holds only that row (its background frames too)
    function wraps(row, other) {
      var out = [], seenW = {}
      row.forEach(function (n) { var p = n.parent; while (p && p !== sec && p.type !== 'PAGE') { if (other.some(function (o) { return v27Contains(p, o) }) || v27Contains(p, L) || v27Contains(p, D)) break; if (!seenW[p.id]) { seenW[p.id] = 1; out.push(p) } p = p.parent } })
      return out
    }
    var lh = holder(lightRow, darkRow), dh = holder(darkRow, lightRow)
    rows.push({ section: sec.name, light: lh.concat(wraps(lightRow, darkRow).filter(function (w) { return lh.indexOf(w) < 0 })), dark: dh.concat(wraps(darkRow, lightRow).filter(function (w) { return dh.indexOf(w) < 0 })), lightCount: lightRow.length, darkCount: darkRow.length })
  })
  return rows
}
function v27SetMode(K, node, dark) {
  if (K.theme) node.setExplicitVariableModeForCollection(K.theme, (dark ? K.dark : K.light).modeId)
  if (K.old && K.oldLight && K.oldDark) { try { node.setExplicitVariableModeForCollection(K.old, (dark ? K.oldDark : K.oldLight).modeId) } catch (e) {} }
}
function v27ModeName(K, node) { var em = node.explicitVariableModes || {}, m = em[K.theme ? K.theme.id : ''], o = K.old ? em[K.old.id] : null; var a = !m ? 'inherits' : m === (K.dark && K.dark.modeId) ? 'Dark' : m === (K.light && K.light.modeId) ? 'Light' : 'other'; var b = !o ? 'inherits' : o === (K.oldDark && K.oldDark.modeId) ? 'Dark' : o === (K.oldLight && K.oldLight.modeId) ? 'Light' : 'other'; return 'Oblivion ' + a + ', old ' + b }
async function v27Page(pageId, apply, progress, noRows) {
  var K = await v27Ctx(), C = K.C
  var page = await figma.getNodeByIdAsync(pageId); if (!page) throw new Error('Page not found')
  progress('Opening ' + page.name.trim() + '…', 5); await page.loadAsync()
  var R = { page: page.name.trim(), rows: [], opacity: 0, opacityWhere: {}, spacing: {}, unlinked2: 0, badgeText: 0, failed: [] }
  // A
  if (!noRows) try {
    var rows = v27Rows(page)
    rows.forEach(function (r) {
      R.rows.push({ section: r.section, light: r.light.map(function (n) { return n.name + ' (now ' + v27ModeName(K, n) + ')' }).slice(0, 8), lightItems: r.lightCount, dark: r.dark.map(function (n) { return n.name + ' (now ' + v27ModeName(K, n) + ')' }).slice(0, 8), darkItems: r.darkCount })
      if (apply) { r.light.forEach(function (n) { try { v27SetMode(K, n, false) } catch (e) { R.failed.push('mode ' + n.name + ': ' + e.message) } }); r.dark.forEach(function (n) { try { v27SetMode(K, n, true) } catch (e) { R.failed.push('mode ' + n.name + ': ' + e.message) } }) }
    })
  } catch (e) { R.failed.push('rows: ' + e.message) }
  // B, C, D inside components
  var defs = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter(function (d) { return !(d.type === 'COMPONENT' && d.parent && d.parent.type === 'COMPONENT_SET') })
  for (var di = 0; di < defs.length; di++) {
    var d = defs[di], stack = d.type === 'COMPONENT_SET' ? d.children.slice() : [d], seen = 0
    if (/^Portrait \d+/.test(d.name)) continue
    progress(d.name + ' (' + (di + 1) + ' / ' + defs.length + ')', 10 + Math.round(85 * di / Math.max(1, defs.length)))
    while (stack.length) {
      var n = stack.pop(); if (++seen % 300 === 0) await tick()
      if (n.type === 'INSTANCE') continue
      if (n.children) for (var i = 0; i < n.children.length; i++) stack.push(n.children[i])
      try {
        // B
        ;['fills', 'strokes'].forEach(function (f) {
          if (!(f in n) || !Array.isArray(n[f])) return
          var list = n[f], hit = false
          var next = list.map(function (p) { if (p.type === 'SOLID' && p.boundVariables && p.boundVariables.color && p.opacity !== undefined && p.opacity < 0.999 && K.hasAlpha(p.boundVariables.color.id)) { hit = true; var q = JSON.parse(JSON.stringify(p)); q.opacity = 1; return q } return p })
          if (hit) { R.opacity++; R.opacityWhere[d.name] = (R.opacityWhere[d.name] || 0) + 1; if (apply) n[f] = next }
        })
        // C
        var bv = n.boundVariables || {}
        for (var field in bv) {
          if (!(V26_PAD[field] || V26_GAP[field])) continue
          var b = bv[field]; if (Array.isArray(b)) b = b[0]; if (!b || !b.id) continue
          var cur = C.byId[b.id]; if (cur && C.ob[cur.variableCollectionId]) continue
          var val = n[field]
          if (val === 2) { R.unlinked2++; if (apply) { n.setBoundVariable(field, null); n[field] = 2 } continue }
          if (val === 6 || val === 10) {
            var t = K.byName[V26_PAD[field] ? 'space/inset/small' : 'space/gap/small']
            var key = d.name + ' · ' + (V26_PAD[field] ? 'padding' : 'gap') + ' ' + val + ' → 8'
            R.spacing[key] = (R.spacing[key] || 0) + 1
            if (apply && t) n.setBoundVariable(field, t)
          }
        }
        // D
        if (/^Badge$/.test(d.name) && n.type === 'TEXT' && !n.textStyleId && K.label) {
          R.badgeText++
          if (apply) { await figma.loadFontAsync(K.label.fontName); ['fontFamily', 'fontWeight', 'fontSize', 'lineHeight'].forEach(function (f) { try { n.setBoundVariable(f, null) } catch (e) {} }); if (n.fontName !== figma.mixed) await figma.loadFontAsync(n.fontName); await n.setTextStyleIdAsync(K.label.id) }
        }
      } catch (e) { if (R.failed.length < 40) R.failed.push(d.name + ' · ' + n.name + ': ' + ((e && e.message) || e)) }
    }
    await tick()
  }
  return R
}
// E. Button
function v27Props(name) { var o = {}; name.split(', ').forEach(function (p) { var kv = p.split('='); o[kv[0].trim()] = (kv[1] || '').trim() }); return o }
function v27Key(o, skip) { return Object.keys(o).filter(function (k) { return skip.indexOf(k) < 0 }).sort().map(function (k) { return k + '=' + o[k] }).join(',') }
async function v27Button(apply, progress) {
  var K = await v27Ctx()
  var page = figma.root.children.find(function (p) { return /^\s*❖\s*button\s*$/i.test(p.name) })
  var R = { focus: 0, large: 0, xl: 0, checked: [], failed: [] }
  if (!page) { R.failed.push('Button page not found'); return R }
  await page.loadAsync()
  var sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] }).filter(function (s) { return /^Button \/ /.test(s.name) })
  var inset = function (n) { return K.byName['space/inset/' + n] }
  for (var si = 0; si < sets.length; si++) {
    var set = sets[si], vs = set.children.filter(function (c) { return c.type === 'COMPONENT' }), idx = {}
    progress(set.name + '…', Math.round(100 * si / sets.length)); await tick()
    vs.forEach(function (v) { idx[v27Key(v27Props(v.name), [])] = v })
    for (var pass = 1; pass <= 2; pass++) for (var vi = 0; vi < vs.length; vi++) {
      var v = vs[vi], p = v27Props(v.name)
      if ((pass === 1) === (p.Size === 'Extra large')) continue
      try {
        // focus ring for Soft and Ghost: copy the border of the matching Subtle Focused variant
        if ((p.Appearance === 'Soft' || p.Appearance === 'Ghost') && p.State === 'Focused') {
          var q = Object.assign({}, p, { Appearance: 'Subtle' }), src = idx[v27Key(q, [])]
          if (src && src.strokes.length && !(v.strokes.length && v.strokeWeight === src.strokeWeight)) { R.focus++; if (apply) { v.strokes = src.strokes; v.strokeWeight = src.strokeWeight; v.strokeAlign = src.strokeAlign } }
        }
        // sizes: Large takes today's Extra large; Extra large grows to 48
        if (p.Size === 'Large') {
          var x = idx[v27Key(Object.assign({}, p, { Size: 'Extra large' }), [])]
          if (x && Math.round(v.height) !== 40) {
            R.large++
            if (apply) {
              ;['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'].forEach(function (f) { var b = x.boundVariables && x.boundVariables[f]; if (b) { var tv = K.C.byId[b.id]; if (tv) v.setBoundVariable(f, tv) } else v[f] = x[f] })
              var vk = v.children, xk = x.children
              for (var c = 0; c < vk.length && c < xk.length; c++) {
                var a = vk[c], bb = xk[c]
                if (a.type === 'TEXT' && bb.type === 'TEXT' && bb.textStyleId) { var st = await figma.getStyleByIdAsync(bb.textStyleId); if (st) { await figma.loadFontAsync(st.fontName); ['fontFamily', 'fontWeight', 'fontSize', 'lineHeight'].forEach(function (f) { try { a.setBoundVariable(f, null) } catch (e) {} }); if (a.fontName !== figma.mixed) await figma.loadFontAsync(a.fontName); await a.setTextStyleIdAsync(st.id); var bvv = bb.boundVariables || {}; for (var ff in bvv) { if (['fontFamily', 'fontWeight', 'fontSize', 'lineHeight'].indexOf(ff) >= 0) { var tv2 = K.C.byId[(Array.isArray(bvv[ff]) ? bvv[ff][0] : bvv[ff]).id]; if (tv2) a.setBoundVariable(ff, tv2) } } } }
                else if (a.type === 'INSTANCE' && bb.type === 'INSTANCE') {
                  var am = await a.getMainComponentAsync(), bm = await bb.getMainComponentAsync()
                  if (bm && am && /^Avatar/.test((bm.parent && bm.parent.name) || bm.name) && am.id !== bm.id) a.swapComponent(bm)
                  else if (Math.round(a.width) !== Math.round(bb.width) && a.width > 0) a.rescale(bb.width / a.width)
                }
              }
            }
          }
        }
        if (p.Size === 'Extra large' && Math.round(v.height) === 40) {
          R.xl++
          if (apply) {
            var sq = p.Square === 'True'
            v.setBoundVariable('paddingTop', inset('medium')); v.setBoundVariable('paddingBottom', inset('medium'))
            v.setBoundVariable('paddingLeft', sq ? inset('medium') : inset('large')); v.setBoundVariable('paddingRight', sq ? inset('medium') : inset('large'))
          }
        }
      } catch (e) { if (R.failed.length < 40) R.failed.push(v.name + ': ' + ((e && e.message) || e)) }
      if (vi % 40 === 39) await tick()
    }
  }
  if (apply) {
    // check
    sets.forEach(function (s) { var h = {}; s.children.forEach(function (v) { var p = v27Props(v.name); if (p.Square === 'False' && p.Slot === 'Icon' && p.State === 'Default' && p.Appearance === 'Filled') h[p.Size] = Math.round(v.height) }); R.checked.push(s.name + ': ' + ['Extra small', 'Small', 'Medium', 'Large', 'Extra large'].map(function (z) { return z + ' ' + h[z] }).join(', ')) })
  }
  return R
}
// ==V27-END==
// ==V28-BEGIN==
// ═════════════════════════════════════════════════════════════
// FINAL RUN (v28)
//  1. Removes the "Tokens - Light/Dark" example section from every documentation page
//     (the box with the Light / Dark rows, its label pill and its sentence). Never removes
//     anything that contains a main component.
//  2. Re-checks every fix of v27 and finishes whatever is not done yet (double transparency,
//     6/10 px spacing, Switch 2 px, Badge text, Button focus + sizes). Already-fixed items are skipped.
//  Preview changes nothing. Apply saves a version first.
// ═════════════════════════════════════════════════════════════
function v28InComp(n) { var p = n.parent; while (p && p.type !== 'PAGE') { if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET') return true; p = p.parent } return false }
function v28Anchor(t) { var a = t, p = t.parent; while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE') a = p; p = p.parent } return a }
function v28HasComp(n) { return n.type === 'COMPONENT' || n.type === 'COMPONENT_SET' || !!(n.findOne && n.findOne(function (c) { return c.type === 'COMPONENT' || c.type === 'COMPONENT_SET' })) }
function v28Sections(page) {
  var texts = page.findAllWithCriteria({ types: ['TEXT'] }).filter(function (t) { return !v28InComp(t) })
  var pills = texts.filter(function (t) { return /tokens[^a-z]{0,6}light[^a-z]{0,4}dark/i.test(t.characters) }).map(v28Anchor)
  var sentences = texts.filter(function (t) { return /light and dark mode/i.test(t.characters) })
  if (!pills.length) pills = sentences.slice()
  var tags = texts.filter(function (t) { var c = t.characters.trim(); return c === 'Light' || c === 'Dark' }).map(v28Anchor)
  var out = [], used = {}
  out.debug = { pills: pills.length, sentences: sentences.length, tags: tags.length, pillText: pills.slice(0, 2).map(function (p) { return p.name }) }
  pills.forEach(function (pill) {
    if (used[pill.id]) return; used[pill.id] = 1
    // smallest ancestor of the pill that also holds a Light and a Dark tag
    var a = pill.parent, box = null
    while (a && a.type !== 'PAGE') {
      var hasL = tags.some(function (t) { return t !== pill && v27Contains(a, t) && /Light/.test((t.type === 'TEXT' ? t.characters : (t.findOne(function (x) { return x.type === 'TEXT' }) || {}).characters) || '') })
      if (hasL) { box = a; break }
      a = a.parent
    }
    if (!box) return
    var remove = [], why = ''
    var big = box.parent && box.parent.type === 'PAGE' || box.height > 2200 || !!box.findOne(function (x) { return x.type === 'TEXT' && /how it is built|properties|structure/i.test(x.characters) && !v27Contains(pill, x) })
    if (!big) remove.push(box)
    else {
      // the pill sits on a bigger frame: remove the child that holds the tags, the pill and the sentence
      var holder = box.children.filter(function (c) { return tags.some(function (t) { return v27Contains(c, t) }) && c !== pill })
      holder.forEach(function (c) { if (c.height < 2200) remove.push(c) })
      if (box.children.indexOf(pill) >= 0 || pill.parent === box) remove.push(pill)
      sentences.forEach(function (s) { if (s.parent === box) remove.push(s) })
      why = 'parts of ' + box.name
    }
    sentences.forEach(function (s) { if (remove.some(function (r) { return v27Contains(r, s) })) return; var sb = s.absoluteBoundingBox, bb = remove[0] && remove[0].absoluteBoundingBox; if (sb && bb && Math.abs(sb.y - bb.y) < 120 && s.parent === (remove[0] && remove[0].parent)) remove.push(s) })
    remove = remove.filter(function (r, i) { return remove.indexOf(r) === i && !v28HasComp(r) })
    if (remove.length) out.push({ box: box, remove: remove, why: why })
  })
  return out
}
async function v28Page(pageId, apply, progress) {
  var page = await figma.getNodeByIdAsync(pageId); if (!page) throw new Error('Page not found')
  await page.loadAsync()
  var R = await v27Page(pageId, apply, progress, true)
  R.rows = undefined
  R.removedSections = []
  try {
    var secs = v28Sections(page)
    R.found = secs.debug
    secs.forEach(function (s) {
      R.removedSections.push({ in: s.box.name, items: s.remove.map(function (r) { return r.type + ' · ' + r.name + ' (' + Math.round(r.width) + '×' + Math.round(r.height) + ')' }), note: s.why })
      if (apply) s.remove.forEach(function (r) { try { if (!r.removed) r.remove() } catch (e) { R.failed.push('remove ' + r.name + ': ' + e.message) } })
    })
  } catch (e) { R.failed.push('sections: ' + e.message) }
  return R
}
// ==V28-END==





// Saved progress (inside the file, so it survives a restart)
function v5GetProgress() { try { return JSON.parse(figma.root.getPluginData('oblivionV5') || '{}') } catch (e) { return {} } }
function v5SetProgress(p) { figma.root.setPluginData('oblivionV5', JSON.stringify(p)) }
function v5PagesMsg(progress) { return { type: 'v5Pages', pages: figma.root.children.map(function (p) { return { id: p.id, name: p.name.trim() } }), progress: progress, current: figma.currentPage.id } }

// ===== v29 · New tokens (approved 30 Nov 2026): chart colours, motion, density modes, brand themes =====
async function v29Tokens(apply, step) {
  var log = []
  function hex(h, a) { var n = parseInt(h.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: a == null ? 1 : a } }
  var cols = await figma.variables.getLocalVariableCollectionsAsync()
  var vars = await figma.variables.getLocalVariablesAsync()
  function col(prefix) { for (var i = 0; i < cols.length; i++) if (cols[i].name.indexOf(prefix) === 0) return cols[i]; return null }
  var P = col('Oblivion 1 · Primitives'), T = col('Oblivion 2 · Theme'), S = col('Oblivion 3 · Scale')
  if (!P || !T || !S) throw new Error('Could not find the Oblivion 1–3 collections')
  function find(c, name) { for (var i = 0; i < vars.length; i++) if (vars[i].variableCollectionId === c.id && vars[i].name === name) return vars[i]; return null }
  function mode(c, name) { for (var i = 0; i < c.modes.length; i++) if (c.modes[i].name === name) return c.modes[i].modeId; return null }
  function alias(c, name) { var v = find(c, name); if (!v) throw new Error('Missing ' + name); return { type: 'VARIABLE_ALIAS', id: v.id } }
  // value spec: {modeName: value} ; value = '#hex' | ['#hex', alpha] | 'p:palette/green/81' (alias to primitive) | number | string | {alias: var}
  function resolve(v, type) {
    if (v && v.alias) return { type: 'VARIABLE_ALIAS', id: v.alias.id }
    if (typeof v === 'string' && v.indexOf('p:') === 0) return alias(P, v.slice(2))
    if (type === 'COLOR') return Array.isArray(v) ? hex(v[0], v[1]) : hex(v)
    return v
  }
  function put(c, name, type, values, opts) {
    opts = opts || {}
    var v = find(c, name), action = v ? 'update' : 'create'
    var miss = []
    for (var k in values) { var val = values[k]; if (typeof val === 'string' && val.indexOf('p:') === 0 && !find(P, val.slice(2)) && ['palette/violet/72', 'palette/violet/55', 'palette/teal/79', 'palette/teal/60', 'duration/600'].indexOf(val.slice(2)) < 0) miss.push(val.slice(2)) }
    log.push({ action: miss.length ? 'missing ' + miss.join(', ') : action, collection: c.name, name: name, values: JSON.stringify(values).replace(/"p:/g, '"').slice(0, 160) })
    if (!apply) return v
    if (!v) { v = figma.variables.createVariable(name, c, type); vars.push(v) }
    if (opts.desc) v.description = opts.desc
    if (opts.scopes) v.scopes = opts.scopes
    if (opts.hidden) v.hiddenFromPublishing = true
    for (var m in values) { var id = mode(c, m) || (m === '*' ? c.defaultModeId : null); if (!id) throw new Error('No mode ' + m + ' in ' + c.name); v.setValueForMode(id, resolve(values[m], type)) }
    return v
  }
  var PM = P.defaultModeId ? P.modes[0].name : 'Value'
  function one(val) { var o = {}; o[PM] = val; return o }

  // --- 1 · new primitives (5) ---
  step('Primitives…', 5)
  var prim = { scopes: [], hidden: true }
  put(P, 'palette/violet/72', 'COLOR', one('#b48cff'), Object.assign({ desc: 'Violet, 72% lightness. Primitive for chart series 5 (Dark).' }, prim))
  put(P, 'palette/violet/55', 'COLOR', one('#7c4ddb'), Object.assign({ desc: 'Violet, 55% lightness. Primitive for chart series 5 (Light).' }, prim))
  put(P, 'palette/teal/79', 'COLOR', one('#3dd6c6'), Object.assign({ desc: 'Teal, 79% lightness. Primitive for chart series 6 (Dark).' }, prim))
  put(P, 'palette/teal/60', 'COLOR', one('#0f9488'), Object.assign({ desc: 'Teal, 60% lightness. Primitive for chart series 6 (Light).' }, prim))
  put(P, 'duration/600', 'FLOAT', one(600), Object.assign({ desc: '600 ms. Primitive; use motion/duration/page.' }, prim))
  if (apply) vars = await figma.variables.getLocalVariablesAsync()

  // --- 2 · chart colours (20, Theme Light/Dark) ---
  step('Chart colours…', 20)
  var chart = [
    ['categorical/1', 'p:palette/green/53', 'p:palette/green/81', 'Chart series 1 (Oblivion green). Always the first series.'],
    ['categorical/2', 'p:palette/blue/55', 'p:palette/blue/71', 'Chart series 2.'],
    ['categorical/3', 'p:palette/amber/56', 'p:palette/amber/81', 'Chart series 3.'],
    ['categorical/4', 'p:palette/red/58', 'p:palette/red/71', 'Chart series 4.'],
    ['categorical/5', 'p:palette/violet/55', 'p:palette/violet/72', 'Chart series 5.'],
    ['categorical/6', 'p:palette/teal/60', 'p:palette/teal/79', 'Chart series 6. More than 6 series: group the rest as "other".'],
    ['categorical/other', 'p:palette/neutral/54', 'p:palette/neutral/66', 'Grouped "other" series.'],
    ['sequential/1', 'p:palette/green/91', 'p:palette/green/39', 'Sequential scale, lowest value.'],
    ['sequential/2', 'p:palette/green/81', 'p:palette/green/53', 'Sequential scale, step 2.'],
    ['sequential/3', 'p:palette/green/66', 'p:palette/green/66', 'Sequential scale, step 3.'],
    ['sequential/4', 'p:palette/green/53', 'p:palette/green/81', 'Sequential scale, step 4.'],
    ['sequential/5', 'p:palette/green/39', 'p:palette/green/91', 'Sequential scale, highest value.'],
    ['diverging/neg-2', 'p:palette/red/58', 'p:palette/red/71', 'Diverging scale, strongly negative.'],
    ['diverging/neg-1', 'p:palette/red/71', 'p:palette/red/58', 'Diverging scale, negative.'],
    ['diverging/mid', 'p:palette/neutral/87', 'p:palette/neutral/37', 'Diverging scale, neutral midpoint.'],
    ['diverging/pos-1', 'p:palette/green/66', 'p:palette/green/66', 'Diverging scale, positive.'],
    ['diverging/pos-2', 'p:palette/green/53', 'p:palette/green/81', 'Diverging scale, strongly positive.'],
    ['grid', 'p:palette/neutral/92', 'p:palette/neutral/23', 'Chart gridlines.'],
    ['axis', 'p:palette/neutral/87', 'p:palette/neutral/37', 'Chart axis lines and ticks.'],
    ['label', 'p:palette/neutral/47', 'p:palette/neutral/76', 'Chart labels and legends.'],
  ]
  chart.forEach(function (c) { put(T, 'color/chart/' + c[0], 'COLOR', { Light: c[1], Dark: c[2] }, { desc: c[3] + ' Never use a colour alone to carry meaning.' }) })

  // --- 3 · motion (7, Scale) ---
  step('Motion…', 40)
  if (apply) vars = await figma.variables.getLocalVariablesAsync()
  var SM = S.modes[0].name
  function sv(val) { var o = {}; o[SM] = val; return o }
  put(S, 'motion/duration/deliberate', 'FLOAT', sv('p:duration/400'), { desc: '400 ms. Larger moves: panels, drawers.' })
  put(S, 'motion/duration/page', 'FLOAT', sv('p:duration/600'), { desc: '600 ms. Page and route changes.' })
  ;[['standard', 'cubic-bezier(0.2, 0, 0, 1)', 'Default easing: hover, focus, press, small moves.'],
    ['enter', 'cubic-bezier(0, 0, 0, 1)', 'Things arriving: menus, popovers, toasts in.'],
    ['exit', 'cubic-bezier(0.3, 0, 1, 1)', 'Things leaving: menus, toasts out.'],
    ['emphasized', 'cubic-bezier(0.16, 1, 0.3, 1)', 'Dialogs, sheets, page changes.'],
    ['linear', 'linear', 'Spinners and progress only.']].forEach(function (e) { put(S, 'motion/easing/' + e[0], 'STRING', sv(e[1]), { desc: e[2] + ' With reduced motion, use motion/duration/instant.' }) })

  // --- 4 · density modes on Scale (Default = today) ---
  step('Density modes…', 55)
  var dens = [
    ['size/control/small', 24, 28, 32], ['size/control/medium', 32, 36, 40], ['size/control/large', 40, 44, 48],
    ['space/inset/medium', 8, 12, 16], ['space/inset/large', 12, 16, 20], ['space/gap/medium', 8, 12, 16], ['space/gap/large', 12, 16, 20],
  ]
  log.push({ action: S.modes.length > 1 ? 'exists' : 'modes', collection: S.name, name: 'Modes → Default, Compact, Comfortable', values: 'Default keeps every current value' })
  if (apply && S.modes.length === 1) { S.renameMode(S.modes[0].modeId, 'Default'); S.addMode('Compact'); S.addMode('Comfortable') }
  if (apply) { cols = await figma.variables.getLocalVariableCollectionsAsync(); S = col('Oblivion 3 · Scale'); vars = await figma.variables.getLocalVariablesAsync() }
  var DM = apply ? 'Default' : SM
  dens.forEach(function (d) {
    var o = { Compact: 'p:dimension/' + d[1], Comfortable: 'p:dimension/' + d[3] }; o[DM] = 'p:dimension/' + d[2]
    if (!apply) { log.push({ action: 'update', collection: S.name, name: d[0], values: 'Compact ' + d[1] + ' · Default ' + d[2] + ' · Comfortable ' + d[3] }); return }
    var v = find(S, d[0]); if (!v) throw new Error('Missing ' + d[0])
    v.setValueForMode(mode(S, 'Compact'), resolve(o.Compact)); v.setValueForMode(mode(S, 'Comfortable'), resolve(o.Comfortable))
  })
  var row = { Compact: 'p:dimension/32', Comfortable: 'p:dimension/48' }; row[DM] = 'p:dimension/40'
  if (apply) put(S, 'size/row/medium', 'FLOAT', row, { desc: 'Height of a table or list row. Follows density.' })
  else log.push({ action: 'create', collection: S.name, name: 'size/row/medium', values: 'Compact 32 · Default 40 · Comfortable 48' })

  // --- 5 · Brand collection: Green / Blue / Purple ---
  step('Brand themes…', 70)
  var B = col('Oblivion 1b · Brand')
  log.push({ action: B ? 'exists' : 'create', collection: 'Oblivion 1b · Brand', name: 'Collection with modes Green, Blue, Purple', values: '' })
  if (apply && !B) { B = figma.variables.createVariableCollection('Oblivion 1b · Brand'); B.renameMode(B.modes[0].modeId, 'Green'); B.addMode('Blue'); B.addMode('Purple'); cols = await figma.variables.getLocalVariableCollectionsAsync() }
  var brand = [
    ['dark/base', 'p:palette/green/81', '#68a5ff', '#b688ff'],
    ['dark/hover', 'p:palette/green/84', '#7fb3ff', '#c09aff'],
    ['dark/strong', 'p:palette/green/86', '#9dc4ff', '#cdb2ff'],
    ['dark/subtle', ['#5be36b', 0.16], ['#68a5ff', 0.16], ['#b688ff', 0.16]],
    ['light/base', 'p:palette/green/53', '#346ab9', '#7855ad'],
    ['light/hover', 'p:palette/green/45', '#295392', '#5f4389'],
    ['light/strong', 'p:palette/green/39', '#234373', '#4c376c'],
    ['light/subtle', ['#15803d', 0.12], ['#346ab9', 0.12], ['#7855ad', 0.12]],
  ]
  var bv = {}
  brand.forEach(function (b) { bv[b[0]] = put(B || { name: 'Oblivion 1b · Brand', id: '-' }, 'brand/accent/' + b[0], 'COLOR', { Green: b[1], Blue: b[2], Purple: b[3] }, { desc: 'Brand accent (' + b[0] + '). Switch the Brand mode to change the theme colour. Bind Theme tokens, not this.', scopes: [] }) })
  ;[['font/display', 'Urbanist'], ['font/body', 'Inter']].forEach(function (f) { put(B || { name: 'Oblivion 1b · Brand', id: '-' }, 'brand/' + f[0], 'STRING', { Green: f[1], Blue: f[1], Purple: f[1] }, { desc: 'Brand font family.', scopes: ['FONT_FAMILY'] }) })

  // --- 6 · re-point Theme accent tokens to Brand ---
  step('Re-pointing Theme accent…', 85)
  var rep = [
    ['color/accent/default', 'light/base', 'dark/base'], ['color/accent/hover', 'light/hover', 'dark/hover'], ['color/accent/pressed', 'light/strong', 'dark/strong'],
    ['color/accent/text', 'light/base', 'dark/strong'], ['color/accent/subtle', 'light/subtle', 'dark/subtle'],
    ['color/action/primary/fill/default', 'light/base', 'dark/base'], ['color/action/primary/fill/hover', 'light/hover', 'dark/hover'], ['color/action/primary/fill/pressed', 'light/strong', 'dark/strong'],
    ['color/action/text/label/default', 'light/base', 'dark/base'], ['color/action/text/label/hover', 'light/hover', 'dark/hover'],
    ['color/border/focus', 'light/base', 'dark/base'], ['color/focus/ring', 'light/base', 'dark/base'], ['color/text/link', 'light/base', 'dark/base'],
  ]
  rep.forEach(function (r) {
    var v = find(T, r[0])
    log.push({ action: v ? 'repoint' : 'missing', collection: T.name, name: r[0], values: 'Light → brand/accent/' + r[1] + ' · Dark → brand/accent/' + r[2] })
    if (apply && v) { v.setValueForMode(mode(T, 'Light'), { type: 'VARIABLE_ALIAS', id: bv[r[1]].id }); v.setValueForMode(mode(T, 'Dark'), { type: 'VARIABLE_ALIAS', id: bv[r[2]].id }) }
  })
  step('Done', 100)
  return { applied: apply, changes: log }
}

// ===== v30 · Export the component map (read-only): every component set with its key and node id =====
async function v30Map(step) {
  await figma.loadAllPagesAsync()
  var out = [], pages = figma.root.children
  for (var i = 0; i < pages.length; i++) {
    var pg = pages[i]
    step('Reading ' + pg.name + '…', Math.round(100 * i / pages.length))
    var sets = pg.findAllWithCriteria({ types: ['COMPONENT_SET'] })
    for (var j = 0; j < sets.length; j++) {
      var s = sets[j], defs = {}
      try { var d = s.componentPropertyDefinitions; for (var k in d) defs[k.replace(/#.*$/, '')] = { type: d[k].type, options: d[k].variantOptions || undefined, default: d[k].defaultValue } } catch (e) {}
      out.push({ name: s.name, key: s.key, id: s.id, page: pg.name, variants: s.children.length, properties: defs })
    }
    var singles = pg.findAllWithCriteria({ types: ['COMPONENT'] }).filter(function (c) { return !c.parent || c.parent.type !== 'COMPONENT_SET' })
    for (var m = 0; m < singles.length; m++) out.push({ name: singles[m].name, key: singles[m].key, id: singles[m].id, page: pg.name, variants: 1, single: true })
  }
  step('Done', 100)
  return { fileKey: figma.fileKey || null, fileName: figma.root.name, count: out.length, components: out }
}

var OBLIVION_PLUGIN_VERSION = '30 · component map'
figma.ui.onmessage = async function (msg) {
  if (msg && msg.type === 'ping') { figma.ui.postMessage({ type: 'pong', version: OBLIVION_PLUGIN_VERSION }); return }
  if (msg && /^v(9|11|14|15|16|17|18|19)[A-Z]/.test(msg.type)) { console.log('[Oblivion] received', msg.type); figma.ui.postMessage({ type: msg.type.indexOf('v11') === 0 ? 'v11Ack' : msg.type.indexOf('v14') === 0 ? 'v14Ack' : msg.type.indexOf('v15') === 0 ? 'v15Ack' : msg.type.indexOf('v16') === 0 ? 'v16Ack' : msg.type.indexOf('v17') === 0 ? 'v17Ack' : msg.type.indexOf('v18') === 0 ? 'v18Ack' : msg.type.indexOf('v19') === 0 ? 'v19Ack' : 'v9Ack', of: msg.type }) }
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
    } else if (msg.type === 'v30Map') {
      try { figma.ui.postMessage({ type: 'v30Done', data: await v30Map(function (t, pct) { figma.ui.postMessage({ type: 'v30Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v30Done', data: { error: (e && e.message) || String(e) } }) }
    } else if (msg.type === 'v29Checkpoint') {
      var ok29 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion v29 tokens', 'Saved by the Oblivion plugin.') } catch (e) { ok29 = false }
      figma.ui.postMessage({ type: 'v29Checkpointed', ok: ok29 })
    } else if (msg.type === 'v29Run') {
      try { figma.ui.postMessage({ type: 'v29Done', data: await v29Tokens(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v29Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v29Done', data: { error: (e && e.message) || String(e), changes: [] } }) }
    } else if (msg.type === 'v28Checkpoint') {
      var ok28 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion final run (remove Light/Dark examples)', 'Saved by the Oblivion plugin.') } catch (e) { ok28 = false }
      figma.ui.postMessage({ type: 'v28Checkpointed', ok: ok28 })
    } else if (msg.type === 'v28Page') {
      try { figma.ui.postMessage({ type: 'v28PageDone', id: msg.id, data: await v28Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v28Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v28PageDone', id: msg.id, data: { page: msg.id, removedSections: [], opacity: 0, spacing: {}, failed: [(e && e.message) || String(e)] } }) }
    } else if (msg.type === 'v27Checkpoint') {
      var ok27 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion final fixes', 'Saved by the Oblivion plugin.') } catch (e) { ok27 = false }
      figma.ui.postMessage({ type: 'v27Checkpointed', ok: ok27 })
    } else if (msg.type === 'v27Page') {
      try { figma.ui.postMessage({ type: 'v27PageDone', id: msg.id, data: await v27Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v27Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v27PageDone', id: msg.id, data: { page: msg.id, rows: [], opacity: 0, spacing: {}, failed: [(e && e.message) || String(e)] } }) }
    } else if (msg.type === 'v27Button') {
      try { figma.ui.postMessage({ type: 'v27ButtonDone', data: await v27Button(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v27Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v27ButtonDone', data: { failed: [(e && e.message) || String(e)] } }) }
    } else if (msg.type === 'v26Checkpoint') {
      var ok26 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion legacy relink', 'Saved by the Oblivion plugin.') } catch (e) { ok26 = false }
      figma.ui.postMessage({ type: 'v26Checkpointed', ok: ok26 })
    } else if (msg.type === 'v26Page') {
      try { figma.ui.postMessage({ type: 'v26PageDone', id: msg.id, data: await v26Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v26Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v26PageDone', id: msg.id, data: { page: msg.id, relinked: {}, noMatch: {}, reverted: [], failed: [(e && e.message) || String(e)], count: 0 } }) }
    } else if (msg.type === 'v25Checkpoint') {
      var ok25 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion descriptions', 'Saved by the Oblivion plugin.') } catch (e) { ok25 = false }
      figma.ui.postMessage({ type: 'v25Checkpointed', ok: ok25 })
    } else if (msg.type === 'v25Page') {
      try { figma.ui.postMessage({ type: 'v25PageDone', id: msg.id, data: await v25Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v25Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v25PageDone', id: msg.id, data: { page: msg.id, changed: [], same: 0, notInDocs: [], failed: [(e && e.message) || String(e)] } }) }
    } else if (msg.type === 'v25Globals') {
      try { figma.ui.postMessage({ type: 'v25GlobalsDone', data: await v25Globals(!!msg.apply) }) } catch (e) { figma.ui.postMessage({ type: 'v25Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v25Foundations') {
      try { figma.ui.postMessage({ type: 'v25FoundationsDone', data: await v25Foundations(function (t, pct) { figma.ui.postMessage({ type: 'v25Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v25FoundationsDone', data: { error: (e && e.message) || String(e) } }) }
    } else if (msg.type === 'v24List') {
      try { figma.ui.postMessage({ type: 'v24Listed', data: await v24List() }) } catch (e) { figma.ui.postMessage({ type: 'v24Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v24Globals') {
      try { figma.ui.postMessage({ type: 'v24GlobalsDone', data: await v24Globals() }) } catch (e) { figma.ui.postMessage({ type: 'v24Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v24Reset') {
      try { await v24Reset(); figma.ui.postMessage({ type: 'v24Listed', data: await v24List() }) } catch (e) { figma.ui.postMessage({ type: 'v24Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v24Page') {
      var t24 = Date.now()
      try { figma.ui.postMessage({ type: 'v24PageDone', id: msg.id, data: await v24Page(msg.id, msg.startAt || 0, function (t, pct) { figma.ui.postMessage({ type: 'v24Step', text: t, pct: pct }) }), secs: Math.round((Date.now() - t24) / 1000) }) } catch (e) { figma.ui.postMessage({ type: 'v24PageError', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v23Export') {
      try { figma.ui.postMessage({ type: 'v23Done', data: await v23Export(function (t, pct) { figma.ui.postMessage({ type: 'v23Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v23Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v22Run') {
      try { await figma.saveVersionHistoryAsync('Before Oblivion old text styles removed', 'Saved by the Oblivion plugin.') } catch (e) {}
      try { figma.ui.postMessage({ type: 'v22Done', data: await v21StylesOnly(true, function (t, pct) { figma.ui.postMessage({ type: 'v22Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v22Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v21Run') {
      if (msg.apply && msg.first) { try { await figma.saveVersionHistoryAsync('Before Oblivion final tidy', 'Saved by the Oblivion plugin.') } catch (e) {} }
      try { figma.ui.postMessage({ type: 'v21Done', data: await (msg.stylesOnly ? v21StylesOnly : v21Run)(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v21Step', text: t, pct: pct }) }), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v21Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v20Plan') {
      try { figma.ui.postMessage({ type: 'v20Planned', data: await v20Plan(function (t, pct) { figma.ui.postMessage({ type: 'v20Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v20Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v20Checkpoint') {
      var ok20 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion icons page layout', 'Saved by the Oblivion plugin.') } catch (e) { ok20 = false }
      figma.ui.postMessage({ type: 'v20Checkpointed', ok: ok20 })
    } else if (msg.type === 'v20Setup') {
      try { figma.ui.postMessage({ type: 'v20SetupDone', data: await v20Setup(function (t, pct) { figma.ui.postMessage({ type: 'v20Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v20Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v20Move') {
      try { figma.ui.postMessage({ type: 'v20MoveDone', data: await v20Move(function (t, pct) { figma.ui.postMessage({ type: 'v20Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v20Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v20Finish') {
      try { figma.ui.postMessage({ type: 'v20Finished', data: await v20Finish(function (t, pct) { figma.ui.postMessage({ type: 'v20Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v20Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v20Reset') {
      try { await v20Reset(); figma.ui.postMessage({ type: 'v20WasReset' }) } catch (e) { figma.ui.postMessage({ type: 'v20Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v19Init') {
      try { figma.ui.postMessage({ type: 'v19Ready', data: await v19Init() }) } catch (e) { figma.ui.postMessage({ type: 'v19Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v19Reset') {
      try { await v19Reset(msg.scope); figma.ui.postMessage({ type: 'v19Ready', data: await v19Init() }) } catch (e) { figma.ui.postMessage({ type: 'v19Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v19Checkpoint') {
      var ok19 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion icon fix', 'Saved by the Oblivion plugin.') } catch (e) { ok19 = false }
      figma.ui.postMessage({ type: 'v19Checkpointed', ok: ok19 })
    } else if (msg.type === 'v19Page') {
      var t19 = Date.now()
      try { var r19 = await v19Page(msg.id, msg.mode, function (t, pct) { figma.ui.postMessage({ type: 'v19Step', id: msg.id, text: t, pct: pct }) }); figma.ui.postMessage({ type: 'v19PageDone', id: msg.id, data: r19, secs: Math.round((Date.now() - t19) / 1000) }) }
      catch (e) { figma.ui.postMessage({ type: 'v19Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v19Library') {
      try { figma.ui.postMessage({ type: 'v19LibraryDone', data: await v19Library(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v19Step', id: 'library', text: t, pct: pct }) }) }) }
      catch (e) { figma.ui.postMessage({ type: 'v19Error', id: 'library', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v19Report') {
      try { figma.ui.postMessage({ type: 'v19ReportData', data: await v19Report(msg.kind), kind: msg.kind }) } catch (e) { figma.ui.postMessage({ type: 'v19Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18LList') {
      try { figma.ui.postMessage({ type: 'v18LListed', data: await v18LList() }) } catch (e) { figma.ui.postMessage({ type: 'v18LError', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18LPage') {
      var tL = Date.now()
      try { var rL = await v18LPage(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v18LStep', text: t, pct: pct }) }); figma.ui.postMessage({ type: 'v18LDone', data: rL, secs: Math.round((Date.now() - tL) / 1000) }) }
      catch (e) { figma.ui.postMessage({ type: 'v18LError', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18LAll') {
      try { figma.ui.postMessage({ type: 'v18LAllData', data: await v18LAll() }) } catch (e) { figma.ui.postMessage({ type: 'v18LError', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18LReset') {
      await v18LReset(); figma.ui.postMessage({ type: 'v18LListed', data: await v18LList() })
    } else if (msg.type === 'v18Init') {
      try { figma.ui.postMessage({ type: 'v18Ready', data: await v18Init() }) } catch (e) { figma.ui.postMessage({ type: 'v18Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18Reset') {
      await v18Reset(); figma.ui.postMessage({ type: 'v18Ready', data: await v18Init() })
    } else if (msg.type === 'v18Page') {
      var t18 = Date.now()
      try { var r18 = await v18Page(msg.id, function (t, pct) { figma.ui.postMessage({ type: 'v18Step', id: msg.id, text: t, pct: pct }) }); figma.ui.postMessage({ type: 'v18PageDone', id: msg.id, data: r18, secs: Math.round((Date.now() - t18) / 1000) }) }
      catch (e) { figma.ui.postMessage({ type: 'v18Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18Global') {
      try { figma.ui.postMessage({ type: 'v18GlobalDone', data: await v18Global(function (t, pct) { figma.ui.postMessage({ type: 'v18Step', id: 'global', text: t, pct: pct }) }) }) }
      catch (e) { figma.ui.postMessage({ type: 'v18Error', id: 'global', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v18Report') {
      try { figma.ui.postMessage({ type: 'v18ReportData', data: await v18Report() }) } catch (e) { figma.ui.postMessage({ type: 'v18Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v17Init') {
      try { figma.ui.postMessage({ type: 'v17Ready', data: await v17Init() }) } catch (e) { figma.ui.postMessage({ type: 'v17Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v17Reset') {
      await v17Reset(msg.scope); figma.ui.postMessage({ type: 'v17Ready', data: await v17Init() })
    } else if (msg.type === 'v17Checkpoint') {
      var ok17 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion final run (avatars + text)', 'Saved by the Oblivion plugin.') } catch (e) { ok17 = false }
      figma.ui.postMessage({ type: 'v17Checkpointed', ok: ok17 })
    } else if (msg.type === 'v17Prep') {
      try { var rp17 = await v17Prep(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v17Step', id: 'prep', text: t, pct: pct }) }); await v17SavePrep(!!msg.apply, rp17); figma.ui.postMessage({ type: 'v17PrepDone', data: { photoVariants: rp17.photoVariants, portraits: rp17.portraits, sets: rp17.sets.length, renames: rp17.variantRenames + rp17.propRenames.length, labels: rp17.docsLabels, noPhotoLayer: rp17.noPhotoLayer, failed: rp17.failed.length } }) }
      catch (e) { figma.ui.postMessage({ type: 'v17Error', id: 'prep', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v17Page') {
      var t17 = Date.now()
      try {
        var r17 = await v17Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v17Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v17PageDone', id: msg.id, data: r17, secs: Math.round((Date.now() - t17) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v17Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v17Final') {
      try { figma.ui.postMessage({ type: 'v17FinalDone', data: await v17Final(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v17Step', id: 'final', text: t, pct: pct }) }) }) }
      catch (e) { figma.ui.postMessage({ type: 'v17Error', id: 'final', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v17Report') {
      try { figma.ui.postMessage({ type: 'v17ReportData', data: await v17Report(!!msg.apply), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v17Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v16Init') {
      try { figma.ui.postMessage({ type: 'v16Ready', data: await v16Init() }) } catch (e) { figma.ui.postMessage({ type: 'v16Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v16Reset') {
      await v16Reset(msg.scope); figma.ui.postMessage({ type: 'v16Ready', data: await v16Init() })
    } else if (msg.type === 'v16Checkpoint') {
      var ok16 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion avatar replacement and text style removal', 'Saved by the Oblivion plugin.') } catch (e) { ok16 = false }
      figma.ui.postMessage({ type: 'v16Checkpointed', ok: ok16 })
    } else if (msg.type === 'v16Page') {
      var t16 = Date.now()
      try {
        var r16 = await v16Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v16Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v16PageDone', id: msg.id, data: r16, secs: Math.round((Date.now() - t16) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v16Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v16Final') {
      try { figma.ui.postMessage({ type: 'v16FinalDone', data: await v16Final(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v16Step', id: 'final', text: t, pct: pct }) }) }) }
      catch (e) { figma.ui.postMessage({ type: 'v16Error', id: 'final', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v16Report') {
      try { figma.ui.postMessage({ type: 'v16ReportData', data: await v16Report(!!msg.apply), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v16Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v15Init') {
      try { figma.ui.postMessage({ type: 'v15Ready', data: await v15Init() }) } catch (e) { figma.ui.postMessage({ type: 'v15Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v15Reset') {
      await v15Reset(msg.scope); figma.ui.postMessage({ type: 'v15Ready', data: await v15Init() })
    } else if (msg.type === 'v15Checkpoint') {
      var ok15 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion text styles and page modes', 'Saved by the Oblivion plugin.') } catch (e) { ok15 = false }
      figma.ui.postMessage({ type: 'v15Checkpointed', ok: ok15 })
    } else if (msg.type === 'v15Page') {
      var t15 = Date.now()
      try {
        var r15 = await v15Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v15Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v15PageDone', id: msg.id, data: r15, secs: Math.round((Date.now() - t15) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v15Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v15Report') {
      try { figma.ui.postMessage({ type: 'v15ReportData', data: await v15Report(!!msg.apply), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v15Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v14Init') {
      try { figma.ui.postMessage({ type: 'v14Ready', data: await v14Init() }) } catch (e) { figma.ui.postMessage({ type: 'v14Error', id: 'init', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v14Reset') {
      await v14Reset(msg.scope); figma.ui.postMessage({ type: 'v14Ready', data: await v14Init() })
    } else if (msg.type === 'v14Checkpoint') {
      var ok14 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion component renames and token switch', 'Saved by the Oblivion plugin.') } catch (e) { ok14 = false }
      figma.ui.postMessage({ type: 'v14Checkpointed', ok: ok14 })
    } else if (msg.type === 'v14Page') {
      var t14 = Date.now()
      try {
        var r14 = await v14Page(msg.id, !!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v14Step', id: msg.id, text: t, pct: pct }) })
        figma.ui.postMessage({ type: 'v14PageDone', id: msg.id, data: r14, secs: Math.round((Date.now() - t14) / 1000) })
      } catch (e) { figma.ui.postMessage({ type: 'v14Error', id: msg.id, message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v14Report') {
      try { figma.ui.postMessage({ type: 'v14ReportData', data: await v14Report(!!msg.apply), apply: !!msg.apply }) } catch (e) { figma.ui.postMessage({ type: 'v14Error', id: 'report', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v13Plan') {
      try { figma.ui.postMessage({ type: 'v13Planned', data: await v13Plan() }) } catch (e) { figma.ui.postMessage({ type: 'v13Error', message: (e && e.message) || String(e) }) }
    } else if (msg.type === 'v13Build') {
      try {
        try { await figma.saveVersionHistoryAsync('Before Oblivion Avatar', 'Saved by the Oblivion plugin before building the new Avatar.') } catch (e) {}
        var r13 = await v13Build(function (t, pct) { figma.ui.postMessage({ type: 'v13Step', text: t, pct: pct }) })
        try { var built = await figma.getNodeByIdAsync(r13.setId); if (built) { await figma.setCurrentPageAsync(built.parent); figma.viewport.scrollAndZoomIntoView([built]) } } catch (e) {}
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
