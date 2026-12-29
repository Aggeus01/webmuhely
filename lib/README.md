# Külső csomagok

Ezek nem saját fájlok, kézzel ne szerkeszd őket. Az oldal innen tölti be, nem külső szerverről, így csak az fut le, ami itt van.

| Fájl | Csomag |
| --- | --- |
| `bootstrap.min.css`, `bootstrap.bundle.min.js` | bootstrap 5.3.3 |
| `fontawesome.min.css`, `webfonts/fa-*` | @fortawesome/fontawesome-free 6.5.2 (csak a woff2 betűkkel) |
| `supabase.js` | @supabase/supabase-js 2.121.0, egy fájlba csomagolva |
| `caveat.css`, `webfonts/caveat-*` | @fontsource/caveat 5 |

A `supabase.js` frissítése: `npm i @supabase/supabase-js esbuild`, majd egy `be.js` fájlból (`export { createClient } from '@supabase/supabase-js';`):
`npx esbuild be.js --bundle --format=esm --minify --target=es2020 --outfile=lib/supabase.js`

Ha az oldal új külső címet használ (kép, hang, adat), az `index.html` `Content-Security-Policy` sorába is fel kell venni, különben a böngésző letiltja.
