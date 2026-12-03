# LOTOS Digital Growth Network V1.0

Dva transparentno brendirana portala sa originalnim vodičima i alatima. Nema prodaje, kopiranja kataloga, lažnih recenzija niti prikupljanja podataka kupaca. Promotivni linkovi su označeni sponsored nofollow i UTM parametrima. Prodavnica ostaje neizmenjena.

## Lokalno (Node 22+)
```powershell
node scripts/build.mjs --test
$env:SITE_URL="https://cvetni-vodic-lotos.pages.dev"
$env:INDEXABLE="false"
node scripts/build.mjs care
python -m http.server 8080 --directory dist/care
```

## Cloudflare Pages (dva projekta, isti private repo)
Workers & Pages > Create > Pages > Import existing Git repository. Production branch main. Framework preset None. Root directory prazno (repo root).

| Project name (predlog, proveriti dostupnost) | Build command | Build output directory |
|---|---|---|
| cvetni-vodic-lotos | node scripts/build.mjs care | dist/care |
| poklon-inspiracija-lotos | node scripts/build.mjs gift | dist/gift |

Environment variables: NODE_VERSION=22, SITE_URL=https://<stvarna pages.dev adresa ili custom domain>, INDEXABLE=false. Nakon ručnog pregleda tekstova, alata, mobilnog prikaza i live URL-ova, postaviti INDEXABLE=true SAMO u production i redeploy. Preview branch automatski noindex. Ne blokirati crawler robots.txt tokom noindex faze. Canonical i sitemap se generišu iz SITE_URL. Ako pređete na custom domain, ažurirajte SITE_URL i podesite redirect sa pages.dev na canonical domen (Cloudflare Bulk Redirects). Ne menjati DNS glavnog sajta ili maila.

## QA
`node scripts/build.mjs --test` proverava oba portala u oba režima, interne linkove, osnovne metapodatke, sitemap i noindex. Browser QA: tastatura, mobilni prikaz, kalkulator sa rezervom većom od budžeta, checklista, 404, HTTP headers i linkovi ka prodavnici. Nakon odobrenja prijaviti sitemap u Search Console za svaki URL prefix. U GA4 na prodavnici proveriti session source i campaign lotos_content; nema novih analitičkih skripti na portalima. Ne garantuje se indeksacija/rang.

## Urednički proces
Menjati content/sites.json. Svaki tekst mora imati stvarnu korisnost, ljudsku proveru, bez izmišljenih cena i dostupnosti. Ne praviti klonirane lokalne stranice, link razmene niti masovno objavljivati radi rangiranja. Izvori za negu su navedeni u člancima.

## Referentna dokumentacija
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.cloudflare.com/pages/configuration/monorepos/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Rollback
Cloudflare Pages > Deployments > poslednji poznati ispravan production deployment > Rollback. U Git-u revert problematičnog commita (bez force push).

## Cloudflare Workers Static Assets (alternativa za Pages)
Postojeći Worker: cvecararuma-support. Root /, branch main, build: node scripts/build.mjs care, deploy: npx wrangler deploy. Za drugi Worker cvecararuma-support-gift: build node scripts/build.mjs gift, deploy npx wrangler deploy --env gift. Isključiti preview builds. Build variables: SITE_URL=https://<tačan workers.dev hostname>, INDEXABLE=false, NODE_VERSION=22. Ne koristiti runtime variables. Nakon pregleda, INDEXABLE=true samo u produkciji. Wrangler konfiguracija definiše statičke direktorijume i 404. Ne menjati glavni sajt.

## V1.1
Operativni plan: [Growth V1.1](docs/GROWTH-V11.md). Kampanje: [14 dana](marketing/social-14-days.md), [Google Ads](marketing/ads-search.md). Dodatni sadržaj i generator čestitki zahtevaju CONTENT_V11_APPROVED=true posle uredničkog pregleda. npm test uključuje prošireni build i monitor fixtures; npm run monitor proverava javne URL-ove. GitHub Actions LOTOS Portal Health na 6 sati.
