"""Builds @oblivion/tokens from the skill's OblivionTokens.md (the Figma export) + the v29 tokens."""
import re, json, os, sys
SRC = sys.argv[1]; OUT = sys.argv[2]
md = open(SRC).read()
layer_of = {}
sections = re.split(r'\n## ', md)
data = {'primitives': {}, 'theme': {}, 'scale': {}, 'layout': {}, 'styles': {}}
def cells(line): return [c.strip() for c in line.strip().strip('|').split('|')]
for sec in sections:
    head = sec.split('\n', 1)[0]
    key = 'theme' if head.startswith('Layer 2') else 'scale' if head.startswith('Layer 3') else 'layout' if head.startswith('Layer 4') else 'primitives' if head.startswith('Layer 1') else None
    if not key: continue
    for line in sec.split('\n'):
        m = re.match(r'^\| `([a-z0-9/-]+)` \|', line)
        if not m: continue
        c = cells(line); name = m.group(1)
        if key == 'theme': data[key][name] = {'light': c[1], 'dark': c[2], 'desc': c[3]}
        elif key == 'layout': data[key][name] = {'compact': c[1], 'medium': c[2], 'expanded': c[3], 'desc': c[4]}
        else: data[key][name] = {'value': c[1], 'desc': c[2]}
# text + effect styles
for line in md.split('\n'):
    m = re.match(r'^\| `Oblivion/([A-Za-z/]+)` \| ([^|]+)\| ([^|]+)\|', line)
    if m and 'DROP_SHADOW' not in line:
        fam, w = m.group(2).strip().rsplit(' ', 1) if m.group(2).strip().split(' ')[-1] in ('Regular','Medium','SemiBold','Bold') else (m.group(2).strip().replace(' Semi Bold','').replace(' Regular',''), 'SemiBold' if 'Semi Bold' in m.group(2) else 'Regular')
        size, lh = [int(x) for x in m.group(3).split('/')]
        data['styles']['text/' + m.group(1).lower()] = {'family': fam.strip(), 'weight': {'Regular': 400, 'Medium': 500, 'SemiBold': 600, 'Bold': 700}[w], 'size': size, 'lineHeight': lh}
    m2 = re.match(r'^\| `Oblivion/Elevation/([A-Za-z]+)` \| DROP_SHADOW blur (\d+) x (-?\d+) y (-?\d+)', line)
    if m2: data['styles']['elevation/' + m2.group(1).lower()] = {'blur': int(m2.group(2)), 'x': int(m2.group(3)), 'y': int(m2.group(4))}

# ---- v29 additions (approved 30 Nov 2026) ----
P = data['primitives']
P['palette/violet/72'] = {'value': '#b48cff', 'desc': 'Chart series 5 (Dark).'}
P['palette/violet/55'] = {'value': '#7c4ddb', 'desc': 'Chart series 5 (Light).'}
P['palette/teal/79'] = {'value': '#3dd6c6', 'desc': 'Chart series 6 (Dark).'}
P['palette/teal/60'] = {'value': '#0f9488', 'desc': 'Chart series 6 (Light).'}
P['duration/600'] = {'value': '600', 'desc': '600 ms.'}
chart = [('categorical/1','green/53','green/81'),('categorical/2','blue/55','blue/71'),('categorical/3','amber/56','amber/81'),('categorical/4','red/58','red/71'),('categorical/5','violet/55','violet/72'),('categorical/6','teal/60','teal/79'),('categorical/other','neutral/54','neutral/66'),
 ('sequential/1','green/91','green/39'),('sequential/2','green/81','green/53'),('sequential/3','green/66','green/66'),('sequential/4','green/53','green/81'),('sequential/5','green/39','green/91'),
 ('diverging/neg-2','red/58','red/71'),('diverging/neg-1','red/71','red/58'),('diverging/mid','neutral/87','neutral/37'),('diverging/pos-1','green/66','green/66'),('diverging/pos-2','green/53','green/81'),
 ('grid','neutral/92','neutral/23'),('axis','neutral/87','neutral/37'),('label','neutral/47','neutral/76')]
for n,l,d in chart: data['theme']['color/chart/'+n] = {'light': '→ palette/'+l, 'dark': '→ palette/'+d, 'desc': 'Chart colour.'}
S = data['scale']
S['motion/duration/deliberate'] = {'value': '→ duration/400', 'desc': '400 ms.'}
S['motion/duration/page'] = {'value': '→ duration/600', 'desc': '600 ms.'}
for n,v in [('standard','cubic-bezier(0.2, 0, 0, 1)'),('enter','cubic-bezier(0, 0, 0, 1)'),('exit','cubic-bezier(0.3, 0, 1, 1)'),('emphasized','cubic-bezier(0.16, 1, 0.3, 1)'),('linear','linear')]:
    S['motion/easing/'+n] = {'value': v, 'desc': 'Easing.'}
S['size/row/medium'] = {'value': '→ dimension/40', 'desc': 'Table/list row height.'}
density = {'compact': {'size/control/small':24,'size/control/medium':32,'size/control/large':40,'space/inset/medium':8,'space/inset/large':12,'space/gap/medium':8,'space/gap/large':12,'size/row/medium':32},
           'comfortable': {'size/control/small':32,'size/control/medium':40,'size/control/large':48,'space/inset/medium':16,'space/inset/large':20,'space/gap/medium':16,'space/gap/large':20,'size/row/medium':48}}
brand = {'green': {'dark/base':'→ palette/green/81','dark/hover':'→ palette/green/84','dark/strong':'→ palette/green/86','dark/subtle':'#5be36b a0.16','light/base':'→ palette/green/53','light/hover':'→ palette/green/45','light/strong':'→ palette/green/39','light/subtle':'#15803d a0.12'},
 'blue': {'dark/base':'#68a5ff','dark/hover':'#7fb3ff','dark/strong':'#9dc4ff','dark/subtle':'#68a5ff a0.16','light/base':'#346ab9','light/hover':'#295392','light/strong':'#234373','light/subtle':'#346ab9 a0.12'},
 'purple': {'dark/base':'#b688ff','dark/hover':'#c09aff','dark/strong':'#cdb2ff','dark/subtle':'#b688ff a0.16','light/base':'#7855ad','light/hover':'#5f4389','light/strong':'#4c376c','light/subtle':'#7855ad a0.12'}}
repoint = {'color/accent/default':('base','base'),'color/accent/hover':('hover','hover'),'color/accent/pressed':('strong','strong'),'color/accent/text':('base','strong'),'color/accent/subtle':('subtle','subtle'),
 'color/action/primary/fill/default':('base','base'),'color/action/primary/fill/hover':('hover','hover'),'color/action/primary/fill/pressed':('strong','strong'),
 'color/action/text/label/default':('base','base'),'color/action/text/label/hover':('hover','hover'),'color/border/focus':('base','base'),'color/focus/ring':('base','base'),'color/text/link':('base','base')}
for t,(l,d) in repoint.items():
    if t in data['theme']: data['theme'][t]['light'] = '⇢ brand/accent/light/'+l; data['theme'][t]['dark'] = '⇢ brand/accent/dark/'+d

# ---- emit ----
def cssname(n): return '--ob-' + n.replace('/', '-')
NUM_PX = ('dimension/', 'font-size/', 'line-height/')
def val(v, name=''):
    v = v.strip()
    if v.startswith('→ '): return f'var({cssname(v[2:].strip())})'
    if v.startswith('⇢ '): return f'var({cssname(v[2:].strip())})'
    m = re.match(r'^(#[0-9a-fA-F]{6}) a([0-9.]+)$', v)
    if m:
        h = m.group(1); r,g,b = int(h[1:3],16),int(h[3:5],16),int(h[5:7],16); return f'rgb({r} {g} {b} / {float(m.group(2))})'
    if re.match(r'^-?\d+(\.\d+)?$', v):
        if name.startswith(NUM_PX): return v + 'px'
        if name.startswith('duration/'): return v + 'ms'
        if name.startswith('opacity/'): return str(float(v) / 100)
        return v
    if name.startswith('font-family/'): return f'"{v}", system-ui, sans-serif'
    return v
L = ['/* @oblivion/tokens · generated from Figma (OblivionTokens.md) + v29. Do not edit by hand. */', '', ':root {', '  /* Layer 1 · Primitives (never use directly in components) */']
for n,t in sorted(P.items()): L.append(f'  {cssname(n)}: {val(t["value"], n)};')
L.append('  /* Brand (Green default) */')
for k,v in brand['green'].items(): L.append(f'  --ob-brand-accent-{k.replace("/","-")}: {val(v)};')
L.append('  /* Layer 3 · Scale (Default density) */')
for n,t in sorted(S.items()): L.append(f'  {cssname(n)}: {val(t["value"], n)};')
L.append('  /* Layer 4 · Layout (Compact) */')
for n,t in sorted(data['layout'].items()): L.append(f'  {cssname(n)}: {val(t["compact"], n)};')
for n,t in sorted(data['styles'].items()):
    if n.startswith('elevation/'): L.append(f'  --ob-{n.replace("/","-")}: {t["x"]}px {t["y"]}px {t["blur"]}px rgb(5 5 5 / 0.08);')
L.append('}')
for theme in ('dark','light'):
    sel = ':root, [data-theme="dark"]' if theme=='dark' else '[data-theme="light"]'
    L.append(f'\n/* Layer 2 · Theme · {theme.title()} */\n{sel} {{\n  color-scheme: {theme};')
    for n,t in sorted(data['theme'].items()): L.append(f'  {cssname(n)}: {val(t[theme], n)};')
    L.append('}')
for b in ('blue','purple'):
    L.append(f'\n/* Brand theme · {b.title()} */\n[data-brand="{b}"] {{')
    for k,v in brand[b].items(): L.append(f'  --ob-brand-accent-{k.replace("/","-")}: {val(v)};')
    L.append('}')
for d,vals in density.items():
    L.append(f'\n/* Density · {d.title()} */\n[data-density="{d}"] {{')
    for n,v in vals.items(): L.append(f'  {cssname(n)}: {v}px;')
    L.append('}')
for bp,mode in (('600px','medium'),('1024px','expanded')):
    L.append(f'\n/* Layout · {mode.title()} */\n@media (min-width: {bp}) {{\n  :root {{')
    for n,t in sorted(data['layout'].items()): L.append(f'    {cssname(n)}: {val(t[mode], n)};')
    L.append('  }\n}')
L.append('\n/* Text styles */')
for n,t in sorted(data['styles'].items()):
    if n.startswith('text/'):
        fam = 'var(--ob-brand-font-display, "Urbanist"), system-ui, sans-serif' if 'Urbanist' in t['family'] else ('"JetBrains Mono", ui-monospace, monospace' if 'Mono' in t['family'] else 'var(--ob-brand-font-body, "Inter"), system-ui, sans-serif')
        L.append(f'.ob-{n.replace("/","-")} {{ font-family: {fam}; font-weight: {t["weight"]}; font-size: {t["size"]}px; line-height: {t["lineHeight"]}px; }}')
L.append('\n@media (prefers-reduced-motion: reduce) {\n  :root { --ob-motion-duration-quick: 0ms; --ob-motion-duration-moderate: 0ms; --ob-motion-duration-slow: 0ms; --ob-motion-duration-deliberate: 0ms; --ob-motion-duration-page: 0ms; }\n}')
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'oblivion.css'), 'w').write('\n'.join(L) + '\n')
json.dump({'primitives': P, 'theme': data['theme'], 'scale': S, 'layout': data['layout'], 'styles': data['styles'], 'brand': brand, 'density': density}, open(os.path.join(OUT, 'tokens.json'), 'w'), indent=1)
counts = {k: len(v) for k, v in data.items()}
print(counts, 'brand', sum(len(v) for v in brand.values()))
