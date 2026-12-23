"""Check immutable catalog references without restricting future product additions."""
import csv
from pathlib import Path
import yaml

records = {}
for path in Path('src/content/products').glob('*.md'):
    data = yaml.safe_load(path.read_text().split('---', 2)[1])
    records[data['productId']] = data
with open('tests/fixtures/original-catalog.csv') as source:
    rows = list(csv.DictReader(source))
assert len({r['productId'] for r in rows}) == len(rows) == 80
for row in rows:
    product = records[row['productId']]
    for field in ('originalEnglishName', 'categoryId', 'subcategoryId'):
        assert row[field] == product[field], (row['productId'], field)
    priority = row['priority']
    assert product['featured'] == bool(priority), row['productId']
    if priority:
        assert product['featuredWeight'] == 11 - int(priority), row['productId']
print('Verified 80 original catalog records and their featured priorities.')
