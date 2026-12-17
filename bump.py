"""Run before every push: stamps each css/js link in index.html so that browsers fetch the new files at once."""
import hashlib, re
page = open('index.html', encoding='utf-8').read()
stamp = lambda m: f'{m[1]}{m[2]}?v={hashlib.sha1(open(m[2], "rb").read()).hexdigest()[:8]}"'
page = re.sub(r'((?:src|href)=")((?:js|css)/[\w.-]+|icon\.svg)(?:\?v=\w+)?"', stamp, page)
open('index.html', 'w', encoding='utf-8').write(page)
