#!/usr/bin/env python3
"""Build: concatenates modules from manifest.json into ONE self-contained HTML (dist/moscow-city-run.html). Usage: python3 build.py (Python 3 only)."""
import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
man=json.load(open('manifest.json'))
js=''.join(open(p,encoding='utf-8').read() for p in man)
css=open('css/main.css',encoding='utf-8').read()
html=open('index.template.html',encoding='utf-8').read().replace('{{CSS}}',css).replace('{{JS}}',js)
os.makedirs('dist',exist_ok=True)
open('dist/moscow-city-run.html','w',encoding='utf-8').write(html)
print('built dist/moscow-city-run.html (%d KB, %d modules)'%(len(html)//1024,len(man)))
