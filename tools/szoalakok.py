#!/usr/bin/env python3
"""A szavak alakjai a Szótárfüzethez (js/data/vocab/wordforms.js): melyik szó ige és mi a múlt ideje, melyik melléknév és hogyan fokozzuk.

Futtatás a repó gyökeréből (kb. 3 perc), szótárbővítés után:
  pip install lemminflect wordfreq spylls cmudict  &&  npm pack dictionary-hu   (kicsomagolva: package/index.dic, index.aff)
  python3 tools/szoalakok.py <mappa>/package/index

Ige az, aminek az angol szótári alakja lehet ige, ÉS a magyar jelentése is ige (a magyar szó + „-ni” létezik: elhagy -> elhagyni).
Melléknév ugyanígy, a magyar szó + „-bb” próbával (sárga -> sárgább).
Ami más jelentéssel is szerepel a szótárban (book: könyv, foglal), * jelet kap: ott csak „igeként” van múlt ideje.
Rendhagyó igék: js/data/verbs.js és verbs_rare.js, rendhagyó fokozás: js/wordforms.js; itt csak a * jelesek állnak.
"""
import json, re, subprocess, sys
import cmudict
from lemminflect import getAllLemmas, getInflection
from spylls.hunspell import Dictionary
from wordfreq import top_n_list, zipf_frequency

OUT = 'js/data/vocab/wordforms.js'
DUMP = """const v=await import('./js/data/vocab/index.js'), a=await import('./js/data/verbs.js'), b=await import('./js/data/verbs_rare.js'), l=await import('./js/data/library.js');
console.log(JSON.stringify({words:[...await v.loadAll(),...Object.values(l.LIBRARY_VOCAB)].map(w=>[w.en||'',w.hu||'']),irregular:[...a.VERBS,...b.RARE_VERBS].map(x=>x.v1)}))"""

# ---------- igék ----------
# rendhagyó magyar igék, amelyeket a „+ni” próba nem ismer fel
HU_ODD_VERB = re.compile(r'(tesz|vesz|visz|hisz|lesz|eszik|iszik|alszik|fekszik|megy|jön|nő|lő|van)$')
DOUBLED_L = re.compile(r'(?<![aeiou])[aeiou]l$')        # brit írásmód: travelled, cancelled
SINGLE_L = {'parallel'}
NOT_VERB = set('can could may might must shall should will would ought wed bust up ok bide rabbit'.split())
MAINLY_VERB = set('go have let take undergo'.split())      # a más szófajú jelentése elenyésző, nem kell a * jel
RARE_PAST = 2.5         # más szófajú szónál csak akkor említjük az igét, ha a múlt ideje legalább ennyire gyakori (Zipf-skála)

# ---------- melléknevek ----------
HU_ODD_ADJECTIVE = set('jó szép sok kicsi kis kevés könnyű nehéz hosszú bátor rossz lassú'.split())
HU_LONG = {'a': 'á', 'e': 'é'}
# egy és két szótagú, -er / -est végű; a két szótagú, -y végűek maguktól ide kerülnek
SHORT = set('''big scarce bald bland bleak blunt bold brash brave brief bright brisk broad brown calm cheap clean clear close coarse cold cool
crisp crude cute damp dark dear deep dense dim drab dry dull dumb faint fair fast fat fierce fine firm fit flat foul frail fresh full
glum grand great green grey grim gross hard harsh high hip hot huge kind lame large late lean light limp lithe long loose loud low
lush mad mean mild moist near neat new nice numb odd old pale pink plain plump poor posh proud pure quaint quick rare raw red rich
ripe rough round rude sad safe sharp sheer short shrewd shrill shy sick slack sleek slight slim slow sly small smart smooth smug soft
sore sparse stale steep stiff straight strange strict strong sure sweet swift tall tame taut tense thick thin tight tough true vague
vain vast warm weak weird wet white wide wild wise young black blue heavy
clever narrow shallow quiet simple gentle humble noble subtle feeble supple nimble'''.split())
MORE_Y = set('wary weary likely'.split())
# rövid szó, mégis more / most
MORE = set('''real chic frank fraught prompt scared pleased stressed skilled bruised cramped scratched spooked stunned shocked
strained tired bored trite gaunt gay drained vexed miffed peeved pumped bummed staid'''.split())
MORE_EXTRA = set('difficult afraid ashamed aware responsive interested sensational'.split())
# nem fokozzuk, vagy a fokozott alakja furcsa volna
NO_DEGREE = set('''abandoned abridged absent absolute absorbed accessory acclaimed actual additional administrative adolescent adorable adult aged aghast agnostic ahead
alive allowed alternative amateur amazed amazing anaesthetic analgesic ancestral ancient angular animated annual anonymous antique antiseptic apart
appalled appalling apparent arable artificial ascetic asleep astonished astounded astringent asymmetrical automatic available average away awesome
awry back backhand bad balding bankrupt beaming bearded beat begrudging behavioural belated besotted betrothed big-headed bilateral bilingual
biodegradable biological bipartisan bipolar blocked blonde bloodcurdling blurred boiling boneless born brand-new brilliant broke broken built-in bully
burgeoning bygone cancelled capital carving catholic celestial centenarian central centrifugal certain characteristic charming cheating checked
chemical chequered cherubic childless chill chipped chiselled christening chronic circular circumstantial civic civil civilian classic classical
clear-cut clinical close-up cloth cloudless co-op codependent colossal commonplace communal communist compact composite compulsory concave congenital
connected consecutive constant contestant contraceptive convex cordless corked corkscrew corporal corporate corrugated cosmic counter counterfeit
countless cream creased crescent criminal crimson cross crossing culinary cultural current curved daily damaged dappled daring dead deaf deafening
decentralised deciduous decimal defective deformed dehydrated delayed delicious delighted demonic depilatory deported deprived derelict descendant
deserted detective devastated diagonal diametric diesel digital dire disabled disembodied disinfectant disparate divorced domestic dormant double
downstairs draining drenched dressing dried dubbed ductile due dumbfounded dwarf early eastern ecological economic ecstatic edible educational
effortless electric electrical electronic eligible elite elliptical emaciated embedded embossed embroidered emerald emigrant emollient empty encrusted
encrypted endangered endless enormous enough entire environmental epic equal equivalent erstwhile essential estranged eternal ethnic even eventual
evergreen everyday exact excellent exclusive executive exempt exhausted expectorant expert expired explicable exponential express exterior external
extinct extra extracurricular extrovert fabulous faded fake false fantastic fascinated fatal father-in-law fatty favourite federal female feral
fertile few filthy final financial fireproof first-class first-rate fiscal flabbergasted flawless fledgling floral fool forbidden forehand foreign
forensic former fortified forward foster frayed free freelance freezing frozen full-time fuming fun fundamental funicular furious furnished future
general generic genetic geometric geothermal giant gigantic ginger glacial gleaming glib global gnarled gobsmacked golden good gorgeous gourmet
gradual granted graphic grilled hacked halcyon handcuffed handmade hardback headstrong healing heartbroken hereditary heuristic hideous historic
historical homegrown homeless homemade homeschooling homesick horizontal horrible horrified housewarming human humanoid hurt hydrated hydraulic
hydroelectric hypothetical ideal identical igneous ill illegal immaculate immense immigrant immortal immutable impeccable impossible inalienable
incandescent incapacitated incensed incessant incorrect incumbent indefatigable independent indigenous individual industrial inedible ineffable inert
inevitable infamous inferior infinite infinitesimal infirm inflamed inflatable initial injured inner innocent inseparable insolvent instant insured
intellectual interactive interdependent interdisciplinary intermittent internal international interstellar invertebrate invincible invisible irate
irreversible jobless jumbo junior juvenile keyring kindling king knackered laminate landing landlocked last leeward left legal legendary lightweight
lilac limited little live livid loaded local long-term looming lukewarm lunar magnificent main major makeshift malignant mammoth manual marginal
marginalised marine maritime maroon marooned married marsupial marvellous massive matt matted maverick mechanic medical medieval medium mental
mercenary metamorphic microscopic military mini miniature minimalist minor minus minuscule minute missing mnemonic mobile modern monetary monochrome
monthly moped moral mortal mortified mottled moved moving much muffled multicoloured multicultural multilateral multiplayer multiple municipal
mythical naked national nationwide native nautical naval nearby necessary net neutral newborn newlywed next no-show nocturnal nomadic nondescript
nonplussed north novel nuclear numerate numerous nuptial objective obligatory obsolete occupied octogenarian official offshore olfactory olive
omnipresent ongoing only opaque open optional orange ordinary organic outdated outgoing outstanding oval overbooked overcast overdue overexposed
overgrown overjoyed overseas oversized overweight overworked own packed paediatric pagan palliative paperback parallel parental part-time particular
partisan party past pastoral patterned peacekeeping pedestrian penniless perennial perfect permanent perpendicular personal petrified physical plane
platonic plumb plus pneumatic pocked pockmarked polarised political polluted possessed possible postgraduate potential precipitate prefabricated
pregnant prehistoric premiere preschool present presidential priceless primary prime principal prior pristine provincial purple qualified qualifying
qualitative quantitative racial radioactive random rapt ready receding recessive rectangular recyclable reduced redundant refundable regional regular
relative relegated renewable representative republican required reserved resident respondent retired reusable right ring rival royal ruby rural rustic
sacred sage satisfied savage scalding scant scarlet scorching scripted seasick seasonal secluded secondary secular sedative sedentary sedimentary seed
seething seismic semi senior separated serrated settled several shattered shortlisted shrivelled signal silver similar single sleeveless sliding
smiling snowy so soaked solar solo solvent something soprano southern sovereign specialist specific speechless spellbound spherical spiritual splendid
sponsored spotless spotted square stable stacked stained stamped stand-in standard starving sterile still stranded stray striped subconscious
subjective subliminal substandard succeed sugarless summary super superb superior supplementary supreme suspect sweltering swollen synthetic tabby
tailored tan tangible tantamount tapered tasting tearful technical temporary terminal terrible terrific terrified territorial thermal thinning
threadbare thrilled throwaway timeless tiny top topless torrential torrid total totalitarian touched tousled transatlantic transient translucent
trapped tremendous trending triangular triple tropical truant trying twelfth twin ubiquitous ultimate unable unanimous unbreakable uncharted
unconditional unconscious undeniable underage undercooked undercover underground underrepresented underwater underweight undocumented unemployed
unequivocal unforeseen unfurnished unique universal unkempt unknown unleaded unmotivated unnecessary unpaid unprecedented unrequited unripe unspoilt
unused unwell upcoming upmarket upper upset upstairs urban used usual vacant vacuous valedictorian valid variegated various ventilated vertebrate
vertical vibrant vintage viral virgin virtual visual vital vocal vocational wan washable waterproof watershed wearable wedding weekly welcome west
western whole wholesale whopping wired wireless wiry wizened wonder wonderful wooden workaholic worthless wounded wrinkled wrong yearly yellow'''.split())
HYPHENED = set('''hard-working easy-going good-looking old-fashioned open-minded user-friendly eco-friendly energy-efficient time-consuming
self-confident self-conscious level-headed laid-back short-sighted bad-tempered light-hearted down-to-earth eye-catching absent-minded'''.split())

hungarian = Dictionary.from_files(sys.argv[1])
sounds = cmudict.dict()
cache = {}


def exists(stem, endings):
    key = stem, endings
    if key not in cache:
        cache[key] = len(stem) > 1 and any(hungarian.lookup(stem + end) for end in endings)
    return cache[key]


def is_hungarian_verb(word):
    return bool(HU_ODD_VERB.search(word)) or exists(word[:-2] if word.endswith('ik') else word, ('ni', 'ani', 'eni'))


def is_hungarian_adjective(word):
    return word in HU_ODD_ADJECTIVE or exists(word[:-1] + HU_LONG.get(word[-1], word[-1]), ('bb', 'abb', 'ebb', 'obb'))


def means(test, meaning):
    """A jelentés valamelyik része átmegy-e a próbán: „elhagy, felad”, „könyvet foglal”; a zárójeles magyarázat nem számít."""
    parts = [p.split() for p in re.split(r'[,;/]', re.sub(r'\([^)]*\)|…', ' ', meaning.lower()))]
    return any(test(p[-1]) for p in parts if p)


def with_ending(word, ending):
    """A sima végződés, ahogy a js/wordforms.js is képzi: like -> liked, study -> studied, work -> worked."""
    if word.endswith('e'):
        return word + ending[1:]
    return word[:-1] + 'i' + ending if re.search(r'[^aeiou]y$', word) else word + ending


def regular_past(verb):
    """A szabályos múlt idő, vagy None, ha az ige rendhagyó."""
    if DOUBLED_L.search(verb) and verb not in SINGLE_L:
        return verb + 'led'
    return next((f for f in getInflection(verb, tag='VBD') if f.endswith('ed') and len(f) > len(verb)), None)


def entry(word, mark, form, plain):
    return word + mark + ('' if form == plain else '|' + form)


def syllables(word):
    return sum(s[-1].isdigit() for s in sounds[word][0]) if word in sounds else 0


def comparative(word):
    """'bigger', 'more', vagy None, ha nem fokozzuk."""
    if word in NO_DEGREE or ('-' in word and word not in HYPHENED):
        return None
    if word in SHORT or (re.search(r'[^aeiou]y$', word) and syllables(word) == 2 and word not in MORE_Y):
        double = re.search(r'[^aeiou][aeiou][bdgmnpt]$', word) and syllables(word) == 1
        return word + word[-1] + 'er' if double else with_ending(word, 'er')
    if syllables(word) == 1 and word not in MORE:
        unsure.append(word)
        return None
    return 'more'


data = json.loads(subprocess.run(['node', '--input-type=module', '-e', DUMP], capture_output=True, text=True, check=True).stdout)
irregular = set(data['irregular'])
senses = {}
for en, hu in data['words']:
    word = re.sub(r'^to (?=[a-z-]+$)', '', en if en[:1].islower() else '')
    if re.fullmatch(r'[a-z-]{2,}', word):
        senses.setdefault(word, []).append(hu)

verbs, adjectives, missing, unsure = [], [], [], []
for word, meanings in senses.items():
    lemmas = getAllLemmas(word)
    if word not in NOT_VERB and word in lemmas.get('VERB', ()):
        kinds = [means(is_hungarian_verb, hu) for hu in meanings]
        mark = '' if all(kinds) or word in MAINLY_VERB else '*'
        past = None if word in irregular else regular_past(word)
        if any(kinds) and word in irregular:
            verbs += [word + mark] if mark else []
        elif any(kinds) and not past:
            missing.append(word)
        elif any(kinds) and not (mark and zipf_frequency(past, 'en') < RARE_PAST):
            verbs.append(entry(word, mark, past, with_ending(word, 'ed')))
    if word in lemmas.get('ADJ', ()) or re.search(r'(ed|ing)$|-', word):
        kinds = [word in MORE_EXTRA or means(is_hungarian_adjective, hu) for hu in meanings]
        form = comparative(word) if any(kinds) else None
        if form:
            mark = '' if all(kinds) else '*'
            adjectives.append(word + mark + '|more' if form == 'more' else entry(word, mark, form, with_ending(word, 'er')))
# ami nincs a szótárban, de csak ige lehet (a diák olvasás közben is menthet ilyet)
for word in top_n_list('en', 60000):
    if word in senses or word in irregular or word in NOT_VERB or not re.fullmatch(r'[a-z]{4,}', word):
        continue
    lemmas = getAllLemmas(word)
    if set(lemmas) == {'VERB'} and lemmas['VERB'] == (word,) and not re.search(r'(ed|ing|[^s]s)$', word):
        past = regular_past(word)
        if past:
            verbs.append(entry(word, '', past, with_ending(word, 'ed')))
        else:
            missing.append(word)

with open(OUT, 'w', encoding='utf-8') as out:
    out.write('// GENERALT FAJL: tools/szoalakok.py. Egy tetel: szo[*][|alak]; * = mas szofajkent is el; az alak csak ott all, ahol nem sima -ed / -er.\n')
    out.write('export const REGULAR_VERBS = `' + ' '.join(sorted(verbs)) + '`;\n')
    out.write('export const ADJECTIVES = `' + ' '.join(sorted(adjectives)) + '`;\n')
print(len(verbs), 'ige,', len(adjectives), 'melléknév')
print('rendhagyó ige, de egyik listában sincs:', ' '.join(missing))
print('rövid melléknév, döntsd el (SHORT, MORE vagy NO_DEGREE):', ' '.join(unsure))
