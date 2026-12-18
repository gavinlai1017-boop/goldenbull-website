import json, re, html
from pathlib import Path

for path, lang in [('index', 'en'), ('zh', 'zh-Hant')]:
    page = Path(f'out/{path}.html').read_text()
    blocks = [json.loads(s) for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S)]
    faq = [b for b in blocks if b.get('@type') == 'FAQPage']
    assert len(faq) == 1 and faq[0]['inLanguage'] == lang, path
    visible = html.unescape(re.sub('<[^>]+>', '', re.sub('<script.*?</script>', '', page, flags=re.S)))
    items = faq[0]['mainEntity']
    assert len(items) == page.count('<details') >= 8
    for item in items:
        assert item['name'] in visible and item['acceptedAnswer']['text'] in visible
    assert 'independently verified' not in visible and '均由 Myfxbook 獨立驗證' not in visible
    print(lang, len(items), 'static answers match JSON-LD')
