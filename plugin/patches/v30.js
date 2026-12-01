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
