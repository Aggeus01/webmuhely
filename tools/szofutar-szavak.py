#!/usr/bin/env python3
"""A Szófutár szólistája (szofutar/words.json) a tematikus szótárból (js/data/vocab).

Futtatás a repó gyökeréből:  pip install wordfreq  &&  python3 tools/szofutar-szavak.py
A szótár bővítése után érdemes újra lefuttatni. Szintenként könnyűtől nehézig rendez (gyakoriság és hossz),
a játék erre épít: futás közben a lista vége felé halad.
"""
import json, re, subprocess
from wordfreq import zipf_frequency as zipf

PER_LEVEL = 1000
# többjelentésű vagy magában félreérthető szavak
SKIP = set('can saw march will broke fine hit mine may lead times still cover content boom nap like fat fast cross add mark homely base abode garb teeth bunny drab residence'.split())
DUMP = "const m=await import('./js/data/vocab/index.js');console.log(JSON.stringify(await m.loadAll()))"

words = json.loads(subprocess.run(['node', '--input-type=module', '-e', DUMP], capture_output=True, text=True, check=True).stdout)
out = []
for level in ['A1', 'A2', 'B1', 'B2', 'C1']:
    seen, topics = set(), {}
    for w in words:
        en = re.sub(r'^to ', '', w['en'])
        hu = re.split(r'[;(,/]', w['hu'])[0].strip()
        if (w['level'] != level or not w.get('ex') or len(w['ex']) > 60 or not re.fullmatch(r'[A-Za-z]{3,12}', en) or not 2 <= len(hu) <= 15
                or re.search(r'[…?!]|\.\.|-$|^-', hu) or hu.lower() == en.lower() or en.lower() in seen or en.lower() in SKIP):
            continue
        seen.add(en.lower())
        topics.setdefault(w['topic'], []).append([level, en, hu, w['ph'], w['ex'], w['topic']])
    # egy témából legalább három szó kell, hogy legyenek rokon rossz válaszok; minden témából nagyjából ugyanannyi
    groups = [g for g in topics.values() if len(g) >= 3]
    cap = 3
    while cap < 60 and sum(min(cap + 1, len(g)) for g in groups) <= PER_LEVEL:
        cap += 1
    rows = [x for g in groups for x in sorted(g, key=lambda x: -zipf(x[1], 'en'))[:cap]]
    rows.sort(key=lambda x: -(zipf(x[1], 'en') - .12 * max(0, len(x[1]) - 5)))
    print(level, len(rows))
    out += rows
with open('szofutar/words.json', 'w', encoding='utf-8') as f:
    f.write('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in out) + '\n]\n')
