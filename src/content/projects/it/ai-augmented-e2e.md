---
title: ai-augmented-e2e
tagline: Framework E2E multi-SUT (Playwright + TypeScript) con test funzionali, di regressione visiva e di accessibilità, abbastanza sicuro da girare contro un'app in produzione.
order: 1
repo: https://github.com/GabrieleScano/ai-augmented-e2e
reportUrl: https://gabrielescano.github.io/ai-augmented-e2e/
testCount: 55
stack:
  - Playwright
  - TypeScript
  - Page Object Model
  - axe-core
  - Docker
  - GitHub Actions
  - Anthropic API
metrics:
  - label: Funzionali · visivi · a11y · unitari, ognuno con un ID di tracciabilità stabile
    value: 55 test
  - label: Un negozio demo e una PWA in produzione usata da famiglie reali
    value: 2 SUT
  - label: Problemi WCAG reali trovati in produzione e corretti in giornata
    value: 4 bug
highlights:
  - Un progetto Playwright per ogni sistema sotto test, con i propri page object, fixture e spec. Aggiungere un SUT significa aggiungere una cartella.
  - Sicuro in produzione by design. Qualsiasi richiesta di scrittura viene interrotta e fa fallire il test, i tracker vengono bloccati, e la suite usa un solo worker e nessun test di carico.
  - Regressione visiva deterministica con orologio congelato, dati simulati e maschere solo dove il contenuto varia davvero. Le baseline vengono generate nell'immagine Docker ufficiale di Playwright.
  - Gate di accessibilità (axe, WCAG 2 A/AA) con una allowlist esplicita che fallisce sia con nuove violazioni sia con correzioni già pubblicate.
---

Un framework E2E costruito per essere ispezionabile dall'inizio alla fine, che
ora testa due sistemi molto diversi. Il primo è SauceDemo, un negozio demo
pubblico. Il secondo è
[Menú Escolar](https://menu-escolar-poble-sec-i62w.vercel.app/), la mia app
del menù della mensa scolastica, una PWA mobile in produzione usata ogni
giorno dalle famiglie della scuola.

## Due sistemi sotto test

| SUT | Ambiente | Copertura |
|---|---|---|
| SauceDemo | Desktop: Chromium, Firefox, WebKit | 16 funzionali · 2 visivi · 2 a11y |
| Menú Escolar | Mobile: Pixel 7 (Chromium), iPhone 13 (WebKit) | 14 funzionali · 6 visivi · 6 a11y |

Ogni SUT ha i propri progetti Playwright, page object, fixture e spec, separati
per cartella. Ogni titolo di test inizia con un ID stabile (`MENU-E2E-007`,
`SAUCE-VIS-002`, ...), e un test unitario fallisce se un ID manca o è
duplicato, così la suite può alimentare una matrice di tracciabilità.

## Testare la produzione senza toccarla

Menú Escolar ha utenti reali, quindi le regole di sicurezza vivono in una
fixture e non in ogni singolo test. Qualsiasi richiesta che non sia GET viene
interrotta e **fa fallire il test**. L'unico endpoint di scrittura, i tag delle
notifiche push, è irraggiungibile. Analytics e servizi push vengono bloccati,
per non alterare le statistiche reali. Il service worker è disattivato, il SUT
usa **un solo worker** e non ci sono test di carico.

## Regressione visiva deterministica

Il menù cambia ogni giorno, il che renderebbe inutili degli screenshot
ingenui. Per questo l'orologio viene congelato con `page.clock`, i file
mensili del menù vengono sostituiti con dati fissi tramite `page.route` mentre
il codice dell'app resta live, e si attende il caricamento dei font. L'unica
casualità rimasta è un saluto del fine settimana scelto a caso, ed è l'unica
cosa mascherata.

Le baseline vengono generate nell'**immagine Docker ufficiale di Playwright**,
la stessa su cui gira la CI, tramite un workflow manuale che le committa. Un
test unitario fallisce se il tag dell'immagine e la versione di Playwright non
sono allineati.

## Accessibilità che trova bug reali

axe (WCAG 2 A/AA) gira su ogni schermata di entrambe le app. Le violazioni note
finiscono in una allowlist esplicita con motivazione e correzione prevista, mai
ignorate in silenzio. Il checker fallisce anche quando una violazione in
allowlist *smette* di riprodursi, così la lista si riduce man mano che le
correzioni vengono pubblicate.

La prima esecuzione ha trovato problemi di contrasto e di ARIA su Menú Escolar.
Sono stati corretti e pubblicati in giornata, e la suite stessa ha segnalato le
voci obsolete della allowlist. In seguito, il testing esplorativo ha trovato
una fuga del focus da tastiera fuori dai pannelli modali, ora corretta e
coperta da un test di regressione.

## IA, con giudizio (e opzionale)

Il modulo di IA trasforma una user story e i suoi criteri di accettazione in
casi di test strutturati più osservazioni shift-left. Il suo output **non
viene mai accettato alla cieca**: un parser ne valida la forma e i valori enum,
e quel parser è coperto da test unitari senza browser. Il modulo è opzionale:
la CI non lo chiama mai, e senza API key spiega come attivarlo ed esce senza
errori.

## Triage dei fallimenti

Ogni job di CI alimenta
[test-triage-kit](https://github.com/GabrieleScano/test-triage-kit), che
classifica i fallimenti (bug / flaky / infrastruttura), li deduplica per causa
radice e pubblica i verdetti. I report di ogni job vengono uniti in un unico
report HTML live.
