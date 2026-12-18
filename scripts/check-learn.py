from pathlib import Path
import concurrent.futures as f,sys,json,re,subprocess,hashlib,xml.etree.ElementTree as ET
base='https://www.goldenbullnet.com'
def get(p):
    fn=Path('out'+('/index' if p=='/' else p)+('' if '.' in p else '.html'))
    data=subprocess.check_output(['curl','-fsS','--retry','1','--max-time','24',base+p]) if '--live' in sys.argv else fn.read_bytes()
    if p.endswith('.png'):
        assert data==fn.read_bytes() and data.startswith(b'\x89PNG');return data
    return data.decode()
assert '--live' in sys.argv or Path('out/learn.html').exists(), 'missing academy'
urls=[x.text for x in ET.fromstring(get('/sitemap.xml')).findall('.//{*}loc')];llms=get('/llms.txt')
assert len(urls)==len(set(urls))==30
with f.ThreadPoolExecutor(4) as pool:
    pages=dict(zip(urls,pool.map(get,[u[len(base):] for u in urls])))
    assert all('<h1' in s for s in pages.values())
    imgs=[]
    for prefix,lang in [('/zh','zh-Hant'),('','en')]:
        root=base+prefix+'/learn';assert prefix+'/learn' in pages[base+(prefix or '/')]
        articles=[u for u in urls if u.startswith(root+'/')];assert len(articles)==6
        for u in [root]+articles:
            s=pages[u];assert u in llms and f'<html lang="{lang}"' in s and f'rel="canonical" href="{u}"' in s and 'noindex' not in s,u
            for k,p in [('zh-Hant','/zh'),('en','')]:assert f'hrefLang="{k}" href="{base+p+u[len(base+prefix):]}"' in s
            blocks=[json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S)]
            assert any(b.get('@type')=='BreadcrumbList' for b in blocks)
            if u!=root:
                assert u[len(base):] in pages[root]
                a=next(b for b in blocks if b.get('@type')=='Article');assert a['inLanguage']==lang and a['url']==u
                assert '<figure' in s and 'href="#s1"' in s and 'id="s1"' in s and a['image'][len(base):] in s
                imgs.append(a['image'][len(base):])
    assert len(set(imgs))==12; list(pool.map(get,imgs));print('OK: 30 pages, 2 hubs, 12 articles, 12 exact image matches')
