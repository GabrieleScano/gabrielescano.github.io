---
title: api-performance-suite
tagline: Test di API e di contratto (Playwright + OpenAPI) e test di carico K6 contro un'API containerizzata, con soglie come gate e un andamento delle prestazioni pubblicato.
order: 3
repo: https://github.com/GabrieleScano/api-performance-suite
reportUrl: https://gabrielescano.github.io/api-performance-suite/
trendsUrl: https://gabrielescano.github.io/api-performance-suite/trends/
testCount: 29
stack:
  - Playwright
  - TypeScript
  - OpenAPI
  - ajv
  - K6
  - Docker
  - GitHub Actions
metrics:
  - label: Check di API live + suite di contratto offline
    value: 29 test
  - label: Breaking change che il contratto deve respingere
    value: 13 casi
  - label: Esecuzioni K6 registrate (p95 · errori · throughput)
    value: andamento
highlights:
  - Ogni risposta viene validata contro un contratto OpenAPI con ajv (status code, content type e body), non solo gli status code.
  - Una suite dedicata dimostra che il contratto intercetta i breaking change, come campi rinominati, cambi di tipo o status code alterati.
  - La CI gira contro un container Docker fissato dell'API, quindi i risultati sono deterministici e confrontabili tra un'esecuzione e l'altra.
  - Le soglie di K6 fanno da gate della CI, e ogni esecuzione viene registrata e mostrata in una pagina pubblica dell'andamento.
---

Le due discipline che completano l'automazione della UI: validare i contratti
a livello di servizio, dove i test sono più veloci e stabili che passando
dalla UI, e osservare come si comportano latenza, tasso di errore e throughput
sotto carico. I test puntano a restful-booker, un'API REST open source pensata
per fare pratica di testing.

## Un target deterministico

La CI non testa la sandbox pubblica condivisa. Ogni job avvia l'immagine
Docker ufficiale dell'API come **service container**, fissata per digest e con
health check prima dell'esecuzione, così ogni esecuzione parte dagli stessi
dati puliti. La stessa suite gira in locale contro l'istanza pubblica
cambiando solo `BASE_URL`.

## Contract testing (OpenAPI + ajv)

restful-booker non ha un documento OpenAPI ufficiale, quindi **l'ho scritto
io** a partire dalla documentazione e l'ho corretto confrontandolo con il
comportamento reale del servizio. La documentazione sbaglia in alcuni punti:
`DELETE` restituisce 201, non 200; i prezzi sono interi; un campo è opzionale.

- Ogni risposta live viene verificata con `expectContract(response, operationId)`.
  Lo status code deve essere documentato, così come il content type, e il body
  deve rispettare lo schema (ajv, modalità strict).
- Una suite offline sottopone al contratto **13 breaking change realistici**,
  come un campo rimosso o rinominato, un numero inviato come stringa, una data
  in un altro formato o uno status code diverso. Tutti devono essere respinti.
  I campi aggiunti sono tollerati.
- Un controllo di copertura fallisce se un'operazione del contratto non ha un
  test live, e il documento stesso viene validato con Redocly nella CI.

## API testing (Playwright)

- Ciclo di vita CRUD completo: crea → leggi → aggiorna → elimina, con una
  verifica del 404 dopo l'eliminazione.
- Aggiornamento parziale (PATCH) che verifica che i campi non toccati restino
  invariati.
- Autenticazione tramite token: token con credenziali valide, rifiuto con
  credenziali non valide.
- Casi negativi: 404 per risorse inesistenti, 403 sulle scritture senza un
  token valido.

## Performance testing (K6)

- **smoke**: verifica di base con un solo utente.
- **load**: salita a gradini → regime stabile → picco → discesa, con metriche
  personalizzate.
- **spike**: un'improvvisa raffica di traffico e il successivo recupero.

Le soglie su latenza p95 e tasso di errore **fanno fallire la build** se
vengono superate. I limiti di latenza dipendono dall'ambiente, perché il
container risponde in millisecondi e la sandbox pubblica in centinaia di
millisecondi.

Ogni esecuzione della CI (a ogni push e una volta al giorno) esporta il
riepilogo di K6. I risultati vengono aggiunti a uno storico salvato in un
branch `data` dedicato e pubblicati in una **[pagina dell'andamento delle prestazioni](https://gabrielescano.github.io/api-performance-suite/trends/)**
con p95, tasso di errore e throughput delle ultime N esecuzioni. Le regressioni
si vedono come una linea che si sposta, non solo come una build rossa.
