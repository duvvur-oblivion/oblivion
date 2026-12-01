"""Turns the skill's Markdown (docs/skill/oblivion) into content.json for the docs site."""
import json, re, sys, os, markdown
SK = sys.argv[1]; OUT = sys.argv[2]
idx = json.load(open(os.path.join(SK, 'index.json')))
CATS = {
 'Actions': ['Button', 'Button group', 'Link', 'Keyboard key', 'Divider', 'Toolbar'],
 'Forms': ['Form field', 'Text field', 'Text area', 'Number field', 'Select', 'Combobox', 'Checkbox', 'Radio group', 'Switch', 'Slider', 'Tag field', 'Color picker', 'Code field', 'Sign-in form', 'Calendar'],
 'Feedback': ['Alert', 'Banner', 'Toast', 'Tooltip', 'Progress bar', 'Skeleton', 'Status dot', 'Badge'],
 'Overlays': ['Dialog', 'Side sheet', 'Bottom sheet', 'Popover', 'Dropdown menu', 'Command palette', 'Search dialog', 'Search button'],
 'Navigation': ['Tabs', 'Breadcrumb', 'Pagination', 'Previous and next links', 'Stepper', 'Navigation menu', 'Top bar', 'Header', 'Sidebar', 'Tree', 'Table of contents', 'Page anchors', 'Theme switcher', 'Language select'],
 'Data display': ['Table', 'Card', 'Panel', 'Avatar', 'Avatar group', 'Identity', 'Timeline', 'Accordion', 'Collapsible', 'Carousel'],
 'Assistant': ['Chat message', 'Chat thread', 'Chat composer', 'Assistant panel'],
 'Pages & marketing': ['Page header', 'Page columns', 'Page aside', 'Page grid', 'Page card', 'Page feature', 'Page links', 'Hero section', 'Feature section', 'Call-to-action section', 'Logo strip', 'FAQ', 'Pricing plan', 'Pricing plans', 'Pricing table', 'Blog post', 'Blog posts', 'Changelog version', 'Changelog versions', 'Footer', 'Footer columns', 'Error page'],
 'Docs': ['Docs navigation', 'Docs search', 'Docs search button'],
}
cat_of = {n: c for c, ns in CATS.items() for n in ns}
def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
def render(md_text):
    md_text = re.sub(r'^---\n.*?\n---\n', '', md_text, flags=re.S)
    md_text = re.sub(r'\*\*\[(F|T|P|!)\]\*\*', lambda m: f'<span class="tag tag-{ {"F":"f","T":"t","P":"p","!":"x"}[m.group(1)] }">{m.group(1)}</span>', md_text)
    h = markdown.markdown(md_text, extensions=['tables', 'fenced_code', 'toc', 'sane_lists'], extension_configs={'toc': {'toc_depth': '2-3'}})
    heads = [{'id': i, 'label': re.sub('<[^>]+>', '', t), 'depth': int(d) - 2} for d, i, t in re.findall(r'<h([23]) id="([^"]+)">(.*?)</h\1>', h)]
    return h, heads
pages = []
for f, title, group in [('Oblivion.md', 'Rules for agents and people', 'Agents'), ('OblivionTokens.md', 'Token reference', 'Foundations')]:
    h, heads = render(open(os.path.join(SK, f)).read())
    pages.append({'slug': slug(title), 'title': title, 'group': group, 'html': h, 'headings': heads})
missing = []
for c in idx:
    name = c['name']
    if name.startswith('Foundations'): continue
    p = os.path.join(SK, c['file'])
    h, heads = render(open(p).read())
    pages.append({'slug': slug(name), 'title': name, 'group': 'Components', 'category': cat_of.get(name, 'Other'), 'description': c.get('description', ''), 'variants': c.get('variants'), 'html': h, 'headings': heads})
    if name not in cat_of: missing.append(name)
json.dump({'pages': pages, 'categories': list(CATS.keys())}, open(OUT, 'w'))
print(len(pages), 'pages; uncategorised:', missing, '; size', os.path.getsize(OUT))
