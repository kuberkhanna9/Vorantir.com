with open('nuxt_Conk4VfX.js', 'r', encoding='utf-8') as f:
    code = f.read()

import re

# Find all components defined in this file
# They are typically defined as const X=f({__name:"ComponentName" ...}) or similar
components = re.findall(r'__name:\s*["\']([^"\']+)["\']', code)
print('Components in home page bundle:', components)

for comp in components:
    idx = code.find(f'__name:"{comp}"')
    if idx == -1:
        idx = code.find(f"__name:'{comp}'")
    if idx != -1:
        snippet = code[max(0, idx - 150):min(len(code), idx + 2500)]
        print(f'\n================== COMPONENT: {comp} ==================')
        print(snippet[:1800])
