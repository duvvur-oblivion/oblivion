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
