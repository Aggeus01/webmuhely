# Londinium Android app (Google Play)

Az app egy **Trusted Web Activity**: a telefonon teljes képernyőn a https://aggeus01.github.io/webmuhely/ oldalt nyitja meg, címsor nélkül. Ami az oldalon változik, az az appban is azonnal frissül, ezért új app-verzió csak akkor kell, ha az ikon, a név vagy a csomag beállításai változnak.

- Csomagnév: `io.github.aggeus01.linguaport` (a Play-en végleges, nem változtatható)
- Beállítások: [`twa-manifest.json`](twa-manifest.json) ([Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) formátum)
- Ellenőrző fájl: [`assetlinks.json`](assetlinks.json)

## Az ellenőrző fájl (assetlinks.json)

A Chrome csak akkor rejti el a címsort, ha a domain **gyökerében** elérhető ez a fájl:
`https://aggeus01.github.io/.well-known/assetlinks.json`.
A `webmuhely` repó a `/webmuhely/` alatt él, ezért ehhez egy külön nyilvános repó kell, `aggeus01.github.io` néven, benne `.well-known/assetlinks.json`, és egy üres `.nojekyll` fájl (különben a GitHub Pages a pontos mappát nem szolgálja ki).

Az `assetlinks.json`-ban két ujjlenyomat legyen:
1. a feltöltő kulcsé (már benne van),
2. a Google Play alkalmazás-aláíró kulcsáé: Play Console → az app → *Tesztelés és kiadás → Alkalmazás integritása → Alkalmazás-aláírás* → „SHA-256 tanúsítvány-ujjlenyomat”.

## Új verzió építése

Az ikonok az `icons/logo.svg` rajzból készülnek: `node tools/ikonok.mjs` a webes, `node tools/ikonok.mjs --android <mappa>` az androidos képeket állítja elő (az app `res` mappájába kell másolni).

Az aláíró kulcs (`linguaport-upload.keystore`) és a jelszava **nem** kerülhet a repóba (a `.gitignore` kizárja).

```
npm i -g @bubblewrap/cli
cd android
# a keystore-t ide másolni, majd az appVersionCode-ot eggyel növelni a twa-manifest.json-ban
bubblewrap update
bubblewrap build
```

A Play Console-ba az `app-release-bundle.aab` fájl megy.
