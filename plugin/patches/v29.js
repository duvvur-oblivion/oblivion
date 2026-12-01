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
