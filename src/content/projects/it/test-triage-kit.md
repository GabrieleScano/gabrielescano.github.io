---
title: test-triage-kit
tagline: Pipeline di triage dei fallimenti per Playwright - classifica i fallimenti, li deduplica per causa radice, rileva la flakiness e scrive bug report arricchiti dall'IA su GitHub Issues o Jira.
order: 4
repo: https://github.com/GabrieleScano/test-triage-kit
reportUrl: https://gabrielescano.github.io/test-triage-kit/
testCount: 54
stack:
  - TypeScript
  - Node.js
  - node:test
  - Anthropic API
  - Jira REST API
  - GitHub Actions
metrics:
  - label: Test unitari su ogni fase della pipeline
    value: 54 test
  - label: Classificazione → fingerprint → verdetto, deterministico
    value: 5 fasi
  - label: Output verso GitHub Issues o Jira Cloud
    value: 2 destinazioni
highlights:
  - Il fingerprinting normalizza le parti volatili (id, durate, porte), così dieci test rotti da un solo selettore diventano un unico report.
  - Lo storico delle esecuzioni alimenta il rilevamento della flakiness - "fallito 2 volte su 10, mai due volte di fila" non viene aperto come bug.
  - L'IA scrive il report che uno sviluppatore vuole leggere; i verdetti restano deterministici e riproducibili.
  - Lo stesso ciclo di deduplicazione per fingerprint viene pubblicato su Jira Cloud (piano gratuito, Atlassian Document Format) oltre che su GitHub Issues.
---

Aprire automaticamente un bug per ogni test rosso genera rumore, non triage.
Questo kit risponde alle domande a cui un singolo test fallito non può
rispondere: **è un bug o sono dieci? È davvero un bug? È nuovo?** - in modo
deterministico, usando l'IA solo per ciò che le regole non possono fare.

## La pipeline

```
ingestione → classificazione → fingerprint/cluster → storico → verdetto → (arricchimento IA) → output
```

Un motore di regole classifica ogni fallimento (`assertion` / `timeout` /
`network` / `crash` / `setup`); il fingerprinting calcola l'hash di categoria
normalizzata + selettore + messaggio, così i fallimenti con la stessa causa
radice vengono raggruppati; uno storico delle esecuzioni in sola aggiunta
rileva i pattern di flakiness; e ogni fallimento riceve un verdetto esplicito -
`likely-bug`, `likely-flaky` o `infrastructure` - con le sue motivazioni. Gli
output includono report in Markdown, una pagina HTML statica di triage, un
ciclo di vita su GitHub Issues / Jira (aggiornare, non duplicare) e un
riepilogo per Slack.

## Due issue tracker, un solo ciclo di vita

`--github` e `--jira` condividono lo stesso contratto: cercano le issue aperte
ed etichettate tramite il fingerprint incorporato nel loro corpo, commentano un
fallimento noto invece di duplicarlo, e propongono (senza mai forzarla) la
chiusura quando un fingerprint resta verde abbastanza a lungo. La destinazione
Jira costruisce il corpo della issue in **Atlassian Document Format** invece
che in Markdown, e gira sul piano gratuito di Jira Cloud - non serve un piano a
pagamento per provarlo dall'inizio alla fine. Poiché il piano gratuito non
offre una vista pubblica anonima delle issue, l'[anteprima Jira
live](https://gabrielescano.github.io/test-triage-kit/jira-preview.html)
mostra il payload ADF reale sotto forma di schede issue.

## IA, solo aggiuntiva

L'arricchimento aggiunge ciò che le regole non possono scrivere: un titolo
leggibile, un'ipotesi sulla causa radice, una proposta di severità e i passi
di riproduzione in linguaggio naturale, oltre a una sintesi tra esecuzioni
("12 fallimenti, una causa sistemica"). Usa output strutturati, e la pipeline
è pienamente funzionante anche senza.

## Un'integrazione reale, non una demo

Il kit è distribuito come pacchetto riutilizzabile con un reporter
personalizzato per Playwright, e gira davvero all'interno di
**ai-augmented-e2e**: ogni esecuzione di CI lì carica
`test-triage-kit/reporter`, fa il triage dei suoi fallimenti e pubblica i
verdetti come artefatto di build.
