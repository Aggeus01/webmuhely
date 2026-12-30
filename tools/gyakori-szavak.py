#!/usr/bin/env python3
"""A 3000 leggyakoribb szó sorrendje (js/data/vocab/top/order.js): ebből lesz „A legfontosabb szavak” (#/vocab/top).

Futtatás a repó gyökeréből:  pip install wordfreq lemminflect  &&  python3 tools/gyakori-szavak.py  &&  node js/data/vocab/count.mjs
A gyakoriság forrása a wordfreq (https://github.com/rspeer/wordfreq, az adat licence CC BY-SA 4.0): könyvek, hírek,
filmfeliratok, Wikipédia és internetes szövegek. A ragozott alakokat (went, books) a szótári alakhoz számoljuk.
Csak olyan szó kerül a listára, amely önállóan benne van a szótárban; ami hiányzik, azt a program a végén kiírja.
"""
import json, re, subprocess
from collections import defaultdict
from lemminflect import getAllLemmas
from wordfreq import get_frequency_dict

SIZE, STEP = 3000, 1000
DUMP = "const m=await import('./js/data/vocab/index.js');console.log(JSON.stringify((await m.loadAll()).map(w=>w.en)))"
# rövidítések, tulajdonnevek, országok, és amit egy másik szó alakjaként tanulunk
SKIP = set('''r u lol tbh idk bbc mp dj ex nba ai con jay frank jordan bob nick jack matt robin dean georgia phoenix oscar potter baker
brook mars jersey ram chile london england china australia india canada russia france africa japan germany europe ireland scotland
wales britain italy asia iran brazil spain pakistan israel mexico usa egypt singapore sweden syria nigeria amazon iraq ukraine
vietnam malaysia greece philippines netherlands indonesia switzerland poland thailand argentina hawaii belgium norway turkey
minutes trying spent missing running calling results hours kids eyes arms feet moving cutting benefits skills highlights bearing
friends parents suck joint mount vice bound bishop render pat sole bust fig jan mar xbox android chick bass rev ion par nut
allowed limited required connected married determined organised inspired accused engaged isolated qualified retired sponsored
troop lieutenant colonel allege clothe franchise duke commissioner danny premier
got gotten flowers soldiers eggs tears troops coins symptoms supporters facilities followers wounded stolen confused'''.split())
# itt a töves alak mást jelent, a szó magában is tanulandó
KEEP = set('''news clothes politics economics physics glasses goods headquarters lyrics pants series species statistics ethics savings
expenses criteria data media women children people left better best worse worst shot less more most last used born lost'''.split())
# amerikai írásmód -> ahogy a szótárban áll
US = dict(color='colour', favorite='favourite', center='centre', theater='theatre', behavior='behaviour', neighbor='neighbour',
          honor='honour', realize='realise', organization='organisation', recognize='recognise', organize='organise', flavor='flavour',
          apologize='apologise', humor='humour', labor='labour', defense='defence', offense='offence', program='programme', gray='grey',
          tire='tyre', mom='mum', favor='favour', neighborhood='neighbourhood', rumor='rumour', harbor='harbour', jewelry='jewellery',
          license='licence', toward='towards', criticize='criticise', emphasize='emphasise', analyze='analyse')
SHORT = {"can't": 'can', "won't": 'will', "shan't": 'shall', "ain't": 'be', "let's": 'let', 'gotta': 'gotta', 'cannot': 'can', 'found': 'find'}

entries = json.loads(subprocess.run(['node', '--input-type=module', '-e', DUMP], capture_output=True, text=True, check=True).stdout)
known = set()
for en in entries:
    word = re.sub(r"^(to|an?|the) (?=[a-z'-]+$)", '', en.lower().replace('’', "'"))
    if re.fullmatch(r"[a-z][a-z'-]*", word):
        known.add(word)
freq = get_frequency_dict('en', wordlist='large')


def in_dictionary(word):
    return word if word in known else US.get(word, word)


def base_form(form):
    """A szótári alak, amelyhez a szövegben talált alakot számoljuk (went -> go, dogs -> dog, don't -> do)."""
    form = SHORT.get(form) or re.sub(r"(n't|'s|'re|'ve|'ll|'d|'m|')$", '', form)
    if form in KEEP:
        return form
    lemmas = {l for ls in getAllLemmas(form).values() for l in ls} - {form}
    plural = form.endswith('s') and any(in_dictionary(l) in known for l in lemmas if len(l) < len(form))
    if in_dictionary(form) not in known or plural:
        found = {l for l in lemmas if in_dictionary(l) in known}
        return max(found or lemmas or {form}, key=lambda l: freq.get(l, 0))
    if form.endswith('ing'):
        return form
    return max(lemmas | {form}, key=lambda l: freq.get(l, 0))


score, total = defaultdict(float), 0
for form, f in freq.items():
    if re.fullmatch(r"[a-z][a-z'-]*", form):
        total += f
        score[in_dictionary(base_form(form))] += f
ranked = sorted(score, key=lambda w: -score[w])
top = [w for w in ranked if w in known and w not in SKIP and (len(w) > 1 or w in 'ai')][:SIZE]
cover = [round(100 * sum(score[w] for w in top[:n]) / total) for n in range(STEP, SIZE + 1, STEP)]
lines = '\n'.join(' '.join(top[i:i + 20]) for i in range(0, SIZE, 20))
NOTE = ('// GENERALT FAJL: python3 tools/gyakori-szavak.py  (utana: node js/data/vocab/count.mjs)\n'
        '// Forras: wordfreq, CC BY-SA 4.0 (https://github.com/rspeer/wordfreq)\n')
with open('js/data/vocab/top/order.js', 'w', encoding='utf-8') as f:
    f.write(f'{NOTE}// a leggyakoribb szavak sorrendben\nexport const ORDER = `\n{lines}`.trim().split(/\\s+/);\n')
with open('js/data/vocab/top/cover.js', 'w', encoding='utf-8') as f:
    f.write(f'{NOTE}export const STEP = {STEP};\n// lepcsonkent: a hetkoznapi szovegek hany szazalekat adjak eddig a szavak\nexport const COVER = {json.dumps(cover)};\n')
print('lefedettség:', cover)
last = ranked.index(top[-1])
print('gyakori, de nincs a szótárban:', ' '.join(w for w in ranked[:last] if w not in known and len(w) > 2))
