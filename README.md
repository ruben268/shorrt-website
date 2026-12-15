# shorrt.be

Statische website van Shorrt Video Marketing, overgezet van Webflow naar GitHub Pages.

- **Testadres:** https://ruben268.github.io/shorrt-website/
- **Definitief adres:** https://shorrt.be/ (ingesteld via `CNAME`)

## Opbouw

| Pad | Inhoud |
| --- | --- |
| `*.html` | Eén bestand per pagina. `contact.html` is bereikbaar als `/contact`. |
| `assets/css`, `assets/js` | Stijl en scripts uit Webflow, plus `fonts.css` en `forms.js`. |
| `assets/img`, `video`, `lottie`, `docs`, `fonts` | Alle media, lokaal gehost. |
| `assets/lijsten` | Vervolgpagina's van de portfoliolijst ("Show more" en filters) op /agencies, /animatievideo en /explainer. |
| `video-filter.html`, `fiverr-aanpassing-backup.html` | Enkel een doorverwijzing naar /agencies (oude mailings). |
| `animatievideos.html` | Enkel een doorverwijzing naar /animatievideo (oude link, stond ook zo in Webflow). |

Alle paden zijn relatief, zodat de site zowel in de submap van github.io als op shorrt.be werkt.
Alleen `404.html` gebruikt een `<base>`, omdat die pagina ook op diepere adressen verschijnt.

## Formulieren

`assets/js/forms.js` verstuurt formulieren met `data-web3forms` naar Web3Forms. De access key in de
HTML is publiek bedoeld. Het filterformulier en de cookievoorkeuren worden niet verstuurd.

## Tracking

- Laadt meteen, zoals voorheen: GA4 (G-WKD6L0WCH2), Google Tag Manager, Meta-pixel, LinkedIn, AdSense.
- Laadt pas na toestemming (Finsweet-cookiebanner): Hotjar en Drift.

## Publiceren

Elke push naar `main` publiceert de site via GitHub Pages.
