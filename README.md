# ro-tools

Strumenti e guide per Ragnarok Online in un solo sito statico, pubblicato su GitHub Pages e raggiungibile da `https://ro.albgri.com/`. Anche il vecchio indirizzo `https://albgri.github.io/ro/` resta valido, ma codice di accesso, scelte e timer salvati nel browser non passano dall'uno all'altro.

La home chiede un codice di accesso e poi fa scegliere il servizio.

| Servizio | Indirizzo | Cartella |
|---|---|---|
| Timer di respawn per MVP e quest, web e desktop | `/timers/`; l'eseguibile per Windows e' nelle [release](https://github.com/AlbGri/ro/releases) | [`timers/`](timers/README.md) |
| Guida uaRO "Nuovo Mondo", passo per passo | `/guide/new-world/` | `guide/`, con il suo [changelog](guide/CHANGELOG.md) |
| Guida all'evento Halloween 2026 di uaRO, finito (nella home fra gli eventi passati): la strada piu' veloce per lo Scatleton Egg e le Halloween Coin | `/guide/halloween-2026/` | `guide/` |
| Livelli fino all'84: il piano piu' economico con le quest ripetibili di uaRO | `/levels/` | `levels/`, con il suo [changelog](levels/CHANGELOG.md) |
| Party: le run migliori di un'istanza (Horror Toy Factory ed Endless Cellar) con i giocatori e gli Account Gilda | `/party/` | `party/`, con il suo [changelog](party/CHANGELOG.md) |
| Calcolatore di statistiche e danni per uaRO, dal calcolatore di Thrice | `/calculator/` | [`calculator/`](calculator/README.md), con il suo [changelog](calculator/CHANGELOG.md) |
| Promemoria pet: conto alla rovescia di 9 minuti che suona quando e' ora di nutrire il pet | `/pet/` | `pet/` |
| lgp: kit da scaricare per il plugin LGP del client di uaRO, le skill a terra con la loro icona | `/lgp/` | `lgp/` |

Tutto e' HTML, CSS e JavaScript senza framework ne' passaggi di build. Le pagine vengono servite cosi' come sono nel repository.

## Codice di accesso

`gate.js` contiene l'impronta SHA-256 di un codice, mai il codice. Ogni pagina lo include e resta coperta finche' il codice non viene inserito; il browser lo ricorda, quindi si inserisce una volta sola per tutto il sito.

```bash
node tools/set-access-code.mjs "codice scelto"
node tools/set-access-code.mjs --clear     # toglie il codice
```

Non e' una protezione. Il contenuto si legge comunque dal sorgente, perche' il sito e' statico e il repository e' pubblico. Un codice corto si trova per tentativi, e chi lo conosce puo' passarlo a chiunque. Serve a tenere fuori i curiosi di passaggio. I dati di ciascuno (timer, spunte e note della guida) restano nel suo browser, e sul sito non c'e' niente di condiviso da proteggere.

## Struttura

| Percorso | Contenuto |
|---|---|
| `index.html` | home: elenco dei servizi |
| `gate.js` | codice di accesso, tema chiaro o scuro e lingua, incluso da ogni pagina |
| `icon.svg` | icona del sito, la stessa per tutte le pagine |
| `tools/set-access-code.mjs` | imposta l'impronta del codice di accesso |
| `tools/make-icons.mjs` | rigenera da `icon.svg` i PNG dei timer installati come applicazione e le icone della versione desktop |
| `timers/` | applicazione web dei timer; in `timers/desktop/` la versione desktop in Python |
| `guide/` | guide in un solo file HTML ciascuna; in `guide/strumenti/` gli script Node che le validano |
| `levels/` | calcolatore dei livelli: dati, calcolo del piano e pagina; test con `node --test tests/*.mjs` |
| `party/` | run di un'istanza: dati delle istanze, calcolo e pagina; test con `node --test tests/*.mjs` |
| `calculator/` | calcolatore di statistiche e danni: motore, correzioni per uaRO e pagina; test con `node --test tests/*.test.mjs` |
| `pet/` | promemoria pet, una sola pagina con il codice dentro |
| `lgp/` | pagina del kit lgp, con lo zip da scaricare e un'anteprima delle icone |

Gli strumenti della guida leggono la cartella `guide/fonti` (copie di script e database di rAthena e cache delle mappe), che non fa parte del repository. La guida funziona anche senza.

### Aggiungere un servizio

1. Una cartella sua, con una pagina che include il codice di accesso nell'`<head>`: `<script src="../gate.js"></script>`.
2. I fogli `caratteri/caratteri.css` e `stile-comune.css`, collegati prima dello stile della pagina, un pulsante Home verso la scelta dei servizi e uno per il tema, che chiama `toggleTheme()`. I due `<meta name="theme-color">`, per il sistema chiaro e per quello scuro, vanno prima di `gate.js`, che li allinea al tema scelto.
3. Un riquadro nella home, in `index.html`.
4. Le scritte in italiano e in inglese (vedi sotto) e un pulsante per la lingua, che chiama `toggleLang()`.

Il tema scelto vale per tutto il sito. `gate.js` lo ricorda e lo applica a ogni pagina con l'attributo `data-tema` (`chiaro` o `scuro`); senza una scelta decide il sistema.

### Lingua

Il sito e' in italiano e in inglese, e la lingua scelta con il suo pulsante vale per tutto il sito. La lingua del browser non conta.

Le due lingue stanno una accanto all'altra, senza un file di traduzioni (il calcolatore ne ha uno solo per le frasi del suo motore):

- una pagina tradotta ha `data-bilingual` su `<html>`. L'italiano e' il testo della pagina, l'inglese sta nell'attributo `data-en` dello stesso elemento, o in `data-en-title`, `data-en-aria-label`, `data-en-placeholder` e `data-en-content` per gli attributi. Li applica `gate.js`
- nel JavaScript una scritta si sceglie con `tr("Chiudi", "Close")`, anche lei di `gate.js`
- la guida fa da se' (deve funzionare anche senza `gate.js`): legge la stessa scelta, applica i suoi `data-en` e prende i testi di fasi e step dal campo `en` dei dati (vedi `guide/CLAUDE.md`)

Cambiare lingua ricarica la pagina.

## Prova in locale

Dalla radice del repository:

```bash
python -m http.server 8765
```

Il sito e' su `http://localhost:8765/`. Serve un server perche' i moduli JavaScript e il service worker dei timer non funzionano aprendo i file dal disco; la guida invece si apre anche con un doppio clic.

## Pubblicazione

Su GitHub, `Settings > Pages > Deploy from a branch`, ramo `main`, cartella `/ (root)`. Il file `.nojekyll` dice a GitHub di servire i file senza elaborarli.

## Licenza

[AGPL-3.0](LICENSE), tranne le immagini in `lgp/` (lo zip del kit e l'anteprima), che non sono coperte dalla AGPL perche' le icone derivano da quelle delle skill di Ragnarok Online, di Gravity. I caratteri in `caratteri/` (Alegreya e Atkinson Hyperlegible Next) hanno la loro licenza, la SIL Open Font License, nei file `OFL-*.txt`.
