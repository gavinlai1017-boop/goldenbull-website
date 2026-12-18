from pathlib import Path
import re,json,sys,subprocess
base='https://www.goldenbullnet.com'
def get(path):
    if '--live' in sys.argv:
        return subprocess.check_output(['curl','-fsS','--max-time','25',base+path]).decode()
    return Path('out'+('/index' if path=='/' else path)+('' if '.' in path else '.html')).read_text()
site=get('/sitemap.xml'); llms=get('/llms.txt')
for prefix,lang in [('/zh','zh-Hant'),('','en')]:
    home=get(prefix or '/')
    assert f'<html lang="{lang}"' in home,lang
    for slug in ('/about','/performance','/guides/evaluate-gold-copy-trading'):
        path=prefix+slug
        assert path in home and base+path in site and base+path in llms,path
        page=get(path)
        assert f'<html lang="{lang}"' in page and f'rel="canonical" href="{base+path}"' in page
        assert all(f'hrefLang="{key}" href="{base+p+slug}"' in page for key,p in [('en',''),('zh-Hant','/zh')])
        if slug in ['/about','/performance']:
            blocks=[json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>',page,re.S)]
            assert any(b.get('url')==base+path and b.get('inLanguage')==lang for b in blocks)
            assert '11928842' in page and '/legal/disclaimer' in page
        print(path,'OK')
