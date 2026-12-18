from pathlib import Path
import sys,subprocess,re,json
origin='https://www.goldenbullnet.com'
def page(path):
    if '--live' in sys.argv: return subprocess.check_output(['curl','-fsS','--retry','1','--max-time','20',origin+path]).decode()
    p=Path('out'+path+('' if '.' in path else '.html'));assert p.exists(),path
    return p.read_text()
site=page('/sitemap.xml'); llms=page('/llms.txt')
for pre,lang in [('/zh','zh-Hant'),('','en')]:
    hub=page(pre+'/learn')
    for s in ['/tools','/research','/compare']:
        u=pre+s;t=page(u);assert origin+u in site and origin+u in llms and f'href="{u}"' in hub
        assert f'<html lang="{lang}"' in t and 'noindex' not in t and f'rel="canonical" href="{origin+u}"' in t
        assert all(f'hrefLang="{k}" href="{origin+p+s}"' in t for k,p in [('zh-Hant','/zh'),('en','')])
        blocks=[json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>',t,re.S)]
        assert any(x.get('url')==origin+u and x.get('inLanguage')==lang for x in blocks)
        if s=='/tools': assert t.count('<input')>=6
        if s=='/compare':assert t.count('<h2')>=4
        if s=='/research':assert '69.64' in t and '/learn/drawdown' in t
        print(u,'OK')
