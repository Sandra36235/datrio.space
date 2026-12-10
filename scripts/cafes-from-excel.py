"""Turn datos/mis-cafes.xlsx into cafes-data.js, the list the Road Coffee map reads.

    python scripts/cafes-from-excel.py           # rewrite cafes-data.js from the Excel
    python scripts/cafes-from-excel.py --check   # exit 1 if cafes-data.js is out of date

Only rows with Visité = SÍ reach the site. Favorito = SÍ makes the pin gold.
Rows without Latitud/Longitud are looked up on OpenStreetMap (Nominatim) and the
coordinates are written back into the Excel, so the lookup happens only once.
"""
import json, sys, time, unicodedata, urllib.parse, urllib.request
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent.parent
XLSX, OUT = ROOT / 'datos' / 'mis-cafes.xlsx', ROOT / 'cafes-data.js'
COLS = ['ID', 'Café', 'Marca', 'Ciudad', 'Calle', 'Latitud', 'Longitud', 'Visité', 'Favorito', 'Qué tomé', 'Nota']


def yes(v):
    s = unicodedata.normalize('NFKD', str(v or '')).encode('ascii', 'ignore').decode().strip().lower()
    return s in ('si', 'x', 'yes', '1', 'true')


def text(v):
    return str(v).strip() if v not in (None, '') else ''


def geocode(name, street, city):
    for q in (f'{name}, {street}, {city}, Bolivia' if street else None, f'{name}, {city}, Bolivia', f'{street}, {city}, Bolivia' if street else None):
        if not q:
            continue
        url = 'https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode({'q': q, 'format': 'json', 'limit': 1, 'countrycodes': 'bo'})
        req = urllib.request.Request(url, headers={'User-Agent': 'datrio-cafes-map/1.0'})
        with urllib.request.urlopen(req, timeout=20) as r:
            hits = json.load(r)
        time.sleep(1.1)  # Nominatim asks for at most one request per second
        if hits:
            return round(float(hits[0]['lat']), 5), round(float(hits[0]['lon']), 5)
    return None


def read(check):
    wb = load_workbook(XLSX)
    ws = wb['Cafés']
    head = [c.value for c in ws[1]]
    col = {name: head.index(name) for name in COLS}
    cafes, missing, changed = [], [], False
    for row in ws.iter_rows(min_row=2):
        v = lambda k: row[col[k]].value
        name = text(v('Café'))
        if not name or not yes(v('Visité')):
            continue
        lat, lon = v('Latitud'), v('Longitud')
        if lat in (None, '') or lon in (None, ''):
            hit = None if check else geocode(name, text(v('Calle')), text(v('Ciudad')))
            if not hit:
                missing.append(f'{name} ({text(v("Ciudad"))})')
                continue
            lat, lon = hit
            row[col['Latitud']].value, row[col['Longitud']].value = lat, lon
            changed = True
        c = {'n': name, 'brand': text(v('Marca')) or name, 'city': text(v('Ciudad')), 'lat': round(float(lat), 5), 'lon': round(float(lon), 5), 's': text(v('Calle'))}
        if yes(v('Favorito')):
            c['top'] = True
        if text(v('Qué tomé')):
            c['drink'] = text(v('Qué tomé'))
        if text(v('Nota')):
            c['note'] = text(v('Nota'))
        cafes.append(c)
    if changed:
        wb.save(XLSX)
    return cafes, missing


def render(cafes):
    lines = ',\n'.join(' ' + json.dumps(c, ensure_ascii=False, separators=(',', ':')) for c in cafes)
    return ('// The cafés Sandra has visited (her Road Coffee map). Generated from datos/mis-cafes.xlsx:\n'
            '// edit the Excel, then run  python scripts/cafes-from-excel.py\n'
            f'export const CAFES=[\n{lines}\n];\n')


def main():
    check = '--check' in sys.argv
    cafes, missing = read(check)
    js = render(cafes)
    if check:
        same = OUT.exists() and OUT.read_text(encoding='utf8').replace('\r\n', '\n') == js
        print('cafes-data.js is up to date' if same else 'cafes-data.js is out of date: run python scripts/cafes-from-excel.py')
        sys.exit(0 if same else 1)
    OUT.write_text(js, encoding='utf8', newline='\n')
    print(f'{len(cafes)} cafés visitados → cafes-data.js ({sum(1 for c in cafes if c.get("top"))} favoritos, {len({c["city"] for c in cafes})} ciudades)')
    if missing:
        print('Sin ubicación (completa Latitud/Longitud en el Excel):', '; '.join(missing))


if __name__ == '__main__':
    main()
