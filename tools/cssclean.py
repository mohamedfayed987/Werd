# Remove CSS declarations that a later declaration of the same property, on the
# exact same selector in the same @media/@supports context, always overrides.
import re, sys, tinycss2
P = sys.argv[1] if len(sys.argv)>1 else '/home/user/prod/index.html'
h = open(P, encoding='utf-8').read()
MODERN = ('dvh', 'svh', 'lvh', 'dvw', 'svw', 'color-mix', 'env(', 'clamp(', 'min(', 'max(', ':has', 'oklch', 'lab(', 'round(', 'mod(', 'rem(')

blocks = list(re.finditer(r'(<style[^>]*>)(.*?)(</style>)', h, re.S))
parsed = []  # per block: list of top-level nodes
for m in blocks:
    parsed.append(tinycss2.parse_stylesheet(m.group(2), skip_comments=False, skip_whitespace=True))

# Collect qualified rules in document order with context
items = []  # (ctx, selector, rule_obj, decls list)
KIDS = {}
def walk(nodes, ctx):
    for n in nodes:
        if n.type == 'qualified-rule':
            sel = re.sub(r'\s+', ' ', tinycss2.serialize(n.prelude)).strip()
            decls = tinycss2.parse_blocks_contents(n.content, skip_comments=True, skip_whitespace=True)
            items.append([ctx, sel, n, decls])
        elif n.type == 'at-rule' and n.lower_at_keyword in ('media', 'supports') and n.content is not None:
            pre = re.sub(r'\s+', ' ', tinycss2.serialize(n.prelude)).strip()
            KIDS[id(n)] = tinycss2.parse_rule_list(n.content, skip_comments=True, skip_whitespace=True)
            walk(KIDS[id(n)], ctx + ((n.lower_at_keyword, pre),))
for nodes in parsed:
    walk(nodes, ())

seen = {}
dropped = 0
total = 0
for it in reversed(items):
    ctx, sel, n, decls = it
    key = (ctx, sel)
    S = seen.setdefault(key, {})
    keep = []
    for d in reversed(decls):
        if d.type != 'declaration':
            keep.append(d); continue
        total += 1
        name = d.name if d.name.startswith('--') else d.lower_name
        later = S.get(name)
        if later is not None and later[0] >= d.important and not any(x in later[1] for x in MODERN) and not name.startswith('--') or (later is not None and name.startswith('--') and later[0] >= d.important):
            dropped += 1
            continue
        keep.append(d)
        if later is None:
            S[name] = (d.important, tinycss2.serialize(d.value))
    it[3] = list(reversed(keep))

def ser_decls(decls):
    out = []
    for d in decls:
        if d.type == 'declaration':
            out.append(f"{d.name}:{tinycss2.serialize(d.value).strip()}{'!important' if d.important else ''}")
        else:
            out.append(tinycss2.serialize([d]).strip().rstrip(';'))
    return ';'.join(out)

bydecl = {id(it[2]): it for it in items}
def ser(nodes):
    out = []
    for n in nodes:
        if n.type == 'qualified-rule':
            it = bydecl[id(n)]
            body = ser_decls([d for d in it[3]])
            if not body.strip():
                continue
            out.append(f"{it[1]}{{{body}}}")
        elif n.type == 'at-rule' and id(n) in KIDS:
            inner = ser(KIDS[id(n)])
            if inner:
                out.append(f"@{n.at_keyword} {tinycss2.serialize(n.prelude).strip()}{{{inner}}}")
        else:
            out.append(tinycss2.serialize([n]).strip())
    return ''.join(out)

res = []
last = 0
for m, nodes in zip(blocks, parsed):
    res.append(h[last:m.start()])
    res.append(m.group(1) + ser(nodes) + m.group(3))
    last = m.end()
res.append(h[last:])
out = ''.join(res)
open(P, 'w', encoding='utf-8').write(out)
print('declarations', total, 'dropped', dropped, 'bytes', len(h.encode()), '->', len(out.encode()))
