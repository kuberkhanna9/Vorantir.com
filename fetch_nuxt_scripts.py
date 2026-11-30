import urllib.request, re

with open('dnd_full.html', 'r', encoding='utf-8') as f:
    html = f.read()

scripts = re.findall(r'href=[\'"](/_nuxt/[^\'"]+\.js)[\'"]', html)
scripts += re.findall(r'src=[\'"](/_nuxt/[^\'"]+\.js)[\'"]', html)
scripts = list(set(scripts))

for s in scripts:
    url = 'https://dnd.dreamystudio.tech' + s
    fname = 'nuxt_' + s.split('/')[-1]
    try:
        content = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})).read().decode('utf-8', errors='ignore')
        with open(fname, 'w', encoding='utf-8') as out:
            out.write(content)
        
        # Check for Services / Section 2
        for kw in ['kv-design', 'Services', 'Product', 'Development', 'works_bg', 'Our work', 'footer_bg', 'Creativity']:
            if kw in content:
                print(f'[{kw}] found in {fname}')
    except Exception as e:
        print(f'Error {s}: {e}')
