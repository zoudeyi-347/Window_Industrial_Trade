"""Import a UTF-8 CSV or the first XLSX sheet as reviewable draft Markdown."""
import argparse
import csv
import datetime
import json
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('source', type=Path)
parser.add_argument('--dry-run', action='store_true')
parser.add_argument('--map', action='append', default=[], metavar='FIELD=COLUMN')
args = parser.parse_args()
mapping = dict(item.split('=', 1) for item in args.map)
if args.source.suffix.lower() == '.xlsx':
    from openpyxl import load_workbook
    rows = load_workbook(args.source, read_only=True, data_only=True).active.values
    header = next(rows)
    records = [dict(zip(header, row)) for row in rows]
else:
    with args.source.open(encoding='utf-8-sig', newline='') as stream:
        records = list(csv.DictReader(stream))

def existing(collection):
    for path in (ROOT / 'src/content' / collection).glob('*.md'):
        yield yaml.safe_load(path.read_text().split('---', 2)[1])

directory = ROOT / 'src/content/products'
products = list(existing('products'))
ids = {p['productId'] for p in products}
slugs = {p['slug'] for p in products}
categories = {c['categoryId'] for c in existing('categories')}
issues = 0
for number, row in enumerate(records, 2):
    def field(key):
        return str(row.get(mapping.get(key, key)) or '').strip()
    name = field('name')
    slug = re.sub('[^a-z0-9]+', '-', (field('slug') or name).lower()).strip('-')
    pid = re.sub('[^A-Z0-9]+', '-', field('productId').upper()).strip('-')
    category = field('categoryId')
    target = directory / (slug + '.md')
    if not (slug and pid and name and field('summary')) or category not in categories or pid in ids or slug in slugs or target.exists():
        print(f'Row {number}: skipped (missing, invalid or duplicate record)')
        issues += 1
        continue
    ids.add(pid)
    slugs.add(slug)
    data = dict(productId=pid, slug=slug, categoryId=category, name=name, summary=field('summary'),
                status='draft', images=[], specifications=[], seo={'noindex': True},
                updatedAt=datetime.date.today().isoformat())
    if not args.dry_run:
        with target.open('x', encoding='utf-8') as out:
            out.write('---\n' + yaml.safe_dump(data, sort_keys=False) + '---\n\nDraft awaiting verification.\n')
    print(json.dumps(dict(row=number, file=target.name, action='planned' if args.dry_run else 'created')))
raise SystemExit(bool(issues))
