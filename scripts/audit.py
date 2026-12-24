"""Audit a finished Astro build against its visible Markdown catalog."""
import argparse
import yaml
import json
import os
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

parser = argparse.ArgumentParser()
parser.add_argument('--demo', action='store_true')
demo = parser.parse_args().demo
root = Path('dist-demo' if demo else 'dist')
assert root.is_dir(), root
origin = os.getenv('PUBLIC_SITE_URL', 'http://localhost:4321').rstrip('/')
base = urlsplit(origin).path


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.contents = {}
        self.current = ''
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        self.current = 'json' if attrs.get('type') == 'application/ld+json' else tag
    def handle_data(self, data):
        self.contents[self.current] = self.contents.get(self.current, '') + data
    def handle_endtag(self, tag):
        self.current = ''

pages = {}
titles, descriptions = set(), set()
for file in root.rglob('*.html'):
    path = '/' + file.relative_to(root).as_posix().removesuffix('index.html')
    if path == '/404.html':
        path = '/404/'
    page = Page()
    page.feed(file.read_text())
    pages[path] = set()
    metas = {a.get('name') or a.get('property'): a.get('content') for t,a in page.tags if t=='meta'}
    title = page.contents['title']
    assert title and title not in titles, file
    titles.add(title)
    assert metas['description'] and metas['description'] not in descriptions, file
    descriptions.add(metas['description'])
    assert metas['robots']=='noindex, follow' and metas['og:url']==origin+path, file
    assert sum(t=='h1' for t,a in page.tags)==1, file
    assert [a['href'] for t,a in page.tags if a.get('rel')=='canonical']==[origin+path], file
    assert json.loads(page.contents['json'])['@graph'], file
    for tag, attrs in page.tags:
        if tag=='img':
            assert attrs.get('alt') or attrs.get('src') == base + '/mark.svg', file
        value = attrs.get('src') or attrs.get('href')
        if not value or value.startswith('#') or attrs.get('rel')=='canonical':
            continue
        url = urlsplit(urljoin(origin+path,value))
        if url.netloc!=urlsplit(origin).netloc:
            continue
        assert url.path.startswith(base + '/'), (file, value)
        local_path = url.path.removeprefix(base)
        target = root / local_path.lstrip('/')
        assert target.is_file() or (target/'index.html').is_file(), (file,value)
        if tag=='a':
            pages[path].add(local_path)
reachable = {'/'}
for _ in pages:
    reachable |= set().union(*(pages.get(p,set()) for p in reachable))
assert set(pages)-reachable <= {'/404/'}, 'Orphan pages'
# ElementTree wildcard matching is supported by findall.
sitemap = {node.text for f in root.glob('sitemap-*.xml') if f.name!='sitemap-index.xml' for node in ElementTree.parse(f).findall('.//{*}loc')}
if demo:
    assert not list(root.glob('sitemap*.xml')), 'Unexpected demo sitemap'
else:
    assert sitemap == {origin+p for p in pages if p not in {'/404/','/privacy-policy/','/request-quote/'}}, 'Sitemap mismatch'
print(f'{len(pages)} HTML pages, {len(sitemap)} sitemap entries verified.')

# Compare surfaces against current Markdown, so later approvals and additions remain testable.
records = {}
for file in Path('src/content/products').glob('*.md'):
    record = yaml.safe_load(file.read_text().split('---', 2)[1])
    records[record['productId']] = record
category_slugs = {}
for file in Path('src/content/categories').glob('*.md'):
    category = yaml.safe_load(file.read_text().split('---', 2)[1])
    if category['status'] == 'published':
        category_slugs[category['categoryId']] = category['slug']
visible = {i:p for i,p in records.items() if p['categoryId'] in category_slugs and (
    (p['status']=='published' and p.get('verificationStatus')=='supplier_verified') or
    (demo and p['status']=='draft' and p.get('demoVisibility'))
)}
def tags(path):
    page = Page()
    page.feed((root/path/'index.html').read_text())
    return page.tags

def cards(path):
    return [a['data-id'] for t,a in tags(path) if 'data-id' in a]

assert sorted(cards('products')) == sorted(visible)
featured = sorted((i for i,p in visible.items() if p.get('featured')),
                  key=lambda i:(-visible[i].get('featuredWeight',0), i))
assert cards('') == featured[:10]
assert sorted(a['value'] for t,a in tags('request-quote') if t=='option' and a['value']) == sorted(visible)
for category, slug in category_slugs.items():
    assert sorted(cards('products/'+slug)) == sorted(i for i,p in visible.items() if p['categoryId']==category)
for i,p in visible.items():
    detail = root/'products'/category_slugs[p['categoryId']]/p['slug']/'index.html'
    markup = detail.read_text()
    assert '/request-quote/?productId='+i in markup, i
    if not p['images']:
        assert 'Product image pending supplier confirmation' in markup, i
    if p.get('verificationStatus') != 'supplier_verified':
        assert '"@type":"Product"' not in markup, i
    peers = sorted((j for j in visible if j != i), key=lambda j:(
        not (p.get('subcategoryId') and visible[j].get('subcategoryId') == p['subcategoryId']),
        visible[j]['categoryId'] != p['categoryId'],
        not visible[j].get('featured'), -visible[j].get('featuredWeight', 0), j
    ))
    assert cards(detail.parent.relative_to(root)) == peers[:3], i
for file in root.rglob('*'):
    if file.suffix in {'.html','.xml','.js','.json','.css'}:
        content = file.read_text()
        assert 'SUP-001' not in content, file
        for i in records.keys()-visible.keys():
            assert i not in content, (file,i)
print(f'{len(visible)} visible product routes, category lists, featured order and RFQ options verified.')
