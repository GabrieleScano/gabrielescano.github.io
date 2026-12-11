---
title: requirements-analyzer
tagline: Una CLI che analizza le user story alla ricerca di ambiguità e casi limite mancanti, con regole deterministiche più un livello opzionale di IA.
order: 2
repo: https://github.com/GabrieleScano/requirements-analyzer
testCount: 80
stack:
  - TypeScript
  - Node.js
  - node:test
  - Anthropic API
metrics:
  - label: Test unitari + CLI + livello IA
    value: 80 test
  - label: Motore di regole deterministico, zero dipendenze
    value: offline
  - label: Exit code diverso da zero su problemi ad alta severità
    value: gate di CI
highlights:
  - Il motore di regole è la fonte di verità; il livello di IA è aggiuntivo e best-effort.
  - Segnala linguaggio vago, soglie non misurabili, verbi modali deboli e casi negativi mancanti.
  - Produce un punteggio di chiarezza e fa fallire una pipeline davanti a requisiti mal specificati.
---

Shift-left, reso concreto: il difetto più economico da correggere è un
requisito ambiguo. Questa CLI trasforma quella pratica in qualcosa di
ripetibile - il tipo di revisione che un QA engineer o un analista funzionale
fa durante il refinement del backlog.

## Due livelli

- **Motore di regole deterministico** - nessuna dipendenza, completamente
  offline. Segnala linguaggio vago, soglie non misurabili, verbi modali deboli,
  criteri duplicati, casi negativi mancanti e criteri che non seguono il
  formato Given/When/Then. Produce un punteggio di chiarezza.
- **Livello di IA opzionale** - quando è presente una API key, aggiunge le
  osservazioni semantiche che le regole non possono cogliere: contraddizioni
  logiche, assunzioni implicite, termini di business non definiti, flussi
  mancanti.

Il motore di regole è la **fonte di verità**; l'IA è aggiuntiva e
best-effort - un errore di rete non interrompe mai l'analisi.

## Utilizzabile come gate di CI

La CLI restituisce un exit code diverso da zero quando trova problemi ad alta
severità, quindi può far fallire una pipeline davanti a requisiti mal
specificati prima che venga scritta una sola riga di codice. Il motore di
regole, il livello di IA (con un client stub) e gli exit code della CLI sono
coperti da test.

> Questo stesso motore alimenta la **demo live nel browser** - incolla una
> user story e guarda le segnalazioni e il punteggio di chiarezza in tempo
> reale.
