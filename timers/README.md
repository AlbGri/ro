# Timer di respawn

Timer per le finestre di respawn di MVP e quest di Ragnarok Online. Registri l'ora dell'uccisione e la finestra di respawn del mostro, e la riga cambia colore quando la finestra si apre.

Le applicazioni sono due, con lo stesso formato dei dati:

- la [versione web](#versione-web), su `ro.albgri.com/timers/`, in italiano o in inglese e installabile su telefono e computer
- l'[applicazione desktop](#applicazione-desktop) per Windows, in tkinter e senza dipendenze esterne, in italiano o in inglese, con un allarme sonoro e il lampeggio nella barra delle applicazioni che avvisano anche con il browser chiuso. L'eseguibile si scarica dalle [release](https://github.com/AlbGri/ro/releases)

Commenti, docstring e documentazione sono in italiano.

## Finestre di respawn

I nomi delle colonne sono quelli in italiano, uguali nelle due applicazioni.

Ogni timer ha una durata minima e una massima, che diventano due orari: `Spawn` e `Spawn max`. Uccidendo un MVP alle 13:12 con respawn dichiarato di 180-190 minuti si inserisce `13:12`, `180` e `190`, e la tabella mostra `Spawn 16:12` e `Spawn max 16:22`.

| Fase | Colore riga | `Manca` |
|---|---|---|
| Prima di `Spawn` | colore della categoria | quanto manca a `Spawn` |
| Fra `Spawn` e `Spawn max` | giallo, può già essere apparso | quanto manca a `Spawn max` |
| Dopo `Spawn max` | rosso | da quanto è passato, poi `-` |

Se lasci vuoto il campo `Max` il timer diventa un countdown classico a durata fissa. La colonna `Spawn max` mostra `-` e la riga diventa rossa alla scadenza.

La lista si riordina da sola, con prima le finestre aperte in ordine di chiusura, poi quelle ancora in attesa in ordine di apertura, infine quelle passate.

## Versione web

I file in questa cartella sono l'applicazione web, in HTML, CSS e JavaScript, senza framework né passaggi di build. GitHub Pages li serve così come sono all'indirizzo `ro.albgri.com/timers/`. È una PWA, installabile sulla schermata iniziale e utilizzabile offline. Il vecchio indirizzo `albgri.github.io/ro/timers/` funziona ancora, ma i timer salvati lì restano lì, e per spostarli si usano `Backup dei dati` e `Ripristina da backup`.

I dati stanno in `localStorage`, quindi restano nel browser che li ha scritti. Non c'è sincronizzazione fra dispositivi e cancellare i dati del sito cancella i timer. Il formato è però identico a quello dell'applicazione desktop, e i comandi `Backup dei dati` e `Ripristina da backup` del menu ⚙ in alto a destra spostano i timer da una all'altra.

Il layout è unico. Su telefono ogni timer è una scheda, e da 880px in su le stesse celle diventano le colonne della tabella.

Le scritte sono in italiano; il pulsante `EN` in alto, accanto all'⚙, le porta in inglese, e la scelta vale per tutto il sito. In italiano le colonne si chiamano `Suono`, `Bip`, `Nome`, `Mappa`, `Categoria`, `Ora`, `Spawn`, `Spawn max` e `Manca`; in inglese `Sound`, `Beeps`, `Name`, `Map`, `Category`, `Time`, `Spawn`, `Max. Spawn` e `Left`, come nell'applicazione desktop. I termini del gioco, come `Spawn` e `MVP`, restano in inglese.

La colonna `Bip` dice quante volte suona l'allarme di quel timer, una ogni 15 secondi finché la riga non viene toccata. Si scrive un numero da 1 a 99, e il campo vuoto vale 1. Il numero viaggia nel file dati (campo `beeps` del timer) e vale anche nell'applicazione desktop.

Differenze rispetto al desktop, tutte volute:

| Desktop | Web |
|---|---|
| doppio clic su una cella per modificarla | un form unico, dal doppio clic o dal menu `⋮` |
| conferma prima di rimuovere | rimozione immediata con `Annulla` nel messaggio |
| `Ctrl+D`, `Ctrl+R` | `d`, `r`, più `n` per un timer nuovo. Nel browser quelle combinazioni sono già occupate |
| colore di categoria per ordine di apparizione | colore derivato dal nome, uguale su ogni dispositivo |
| allarme sonoro e lampeggio della barra | suono, notifica di sistema e titolo della scheda lampeggiante |
| fuso orario di Windows | fuso scelto toccando l'orologio, perché alcuni browser lo dichiarano sbagliato |
| lingua salvata nel file dati | lingua del sito, uguale per tutte le pagine |

### Fuso orario

L'intestazione mostra un orologio con il fuso in uso, perché Firefox con la protezione anti tracciamento, Tor e alcune VPN dichiarano UTC invece del fuso reale, e in quel caso ogni orario digitato viene collocato con ore di scarto. Il sintomo non è evidente, perché anche la rilettura usa il fuso sbagliato e le colonne `Ora` e `Spawn` restano coerenti fra loro. Lo rivela solo il contatore `Manca`.

Toccando l'orologio si sceglie la propria città. La scelta è salvata su quel dispositivo e non viaggia con i dati esportati, perché descrive dove ci si trova e non i timer. Cambiare fuso non sposta i timer già creati, e quelli inseriti con il fuso sbagliato vanno corretti a mano.

Il pulsante `Installa` in alto compare solo quando l'applicazione non è già installata: dove il browser lo permette apre l'installazione automatica, altrove mostra le istruzioni del sistema riconosciuto, perché Safari non emette `beforeinstallprompt` e la voce resta nascosta nel menu di condivisione.

Limiti del browser, da conoscere prima di affidarcisi:

- **gli allarmi suonano solo con la pagina aperta**, perché una PWA chiusa non può svegliarsi da sola senza un server che invii notifiche push
- il suono parte solo dopo la prima interazione con la pagina, da cui il pulsante `Attiva avvisi`
- su iPhone le notifiche funzionano solo se l'applicazione è stata installata sulla schermata iniziale

### Codice di accesso e pubblicazione

Il codice di accesso è quello del sito, uguale per tutti i servizi, e la pubblicazione riguarda il repository intero. Li descrive il [README alla radice](../README.md).

## Applicazione desktop

L'interfaccia è in italiano; il pulsante `EN` in alto a destra la porta in inglese, e `IT` la riporta in italiano. La scelta resta nel file dati. Accanto c'è l'orologio con i secondi, nel fuso orario di Windows.

### Colonne

| Colonna | Contenuto |
|---|---|
| `Suono` | casella di spunta, attiva di default. Un clic la inverte: deselezionata, quel timer non emette allarmi |
| `Bip` | quante volte suona l'allarme, una ogni 15 secondi finché non selezioni la riga. Da 1 a 99, vuoto vale 1 |
| `Nome`, `Mappa`, `Categoria` | dati del timer. La categoria determina il colore della riga |
| `Ora` | ora dell'uccisione |
| `Spawn` | `Ora` più la durata minima |
| `Spawn max` | `Ora` più la durata massima, `-` per i timer a durata fissa |
| `Manca` | contatore verso la soglia corrente, negativo quando è passata, `-` oltre le 24 ore dalla scadenza |

### Setup

```bash
conda create -n ragnarok-timers python=3.12 -y
conda activate ragnarok-timers
cd timers/desktop
python ragnarok_timers.py
```

L'applicazione usa solo la libreria standard: per eseguirla non serve installare nulla. Le dipendenze in `requirements-dev.txt` servono solo per i test e per la build dell'eseguibile.

### Utilizzo

Compila il form e premi `Aggiungi` o `Invio`:

- **Nome, Mappa, Categoria**: campi con storico e completamento automatico. La categoria determina il colore della riga e per impostazione predefinita è `MVP`.
- **Ora**: ora dell'uccisione, `HH:MM` o `HH:MM:SS`. Se la lasci vuota parte da adesso. Un'ora che cade oltre 2 ore nel futuro viene letta come quella di ieri, così una quest finita alle 19:30 e segnata la mattina dopo parte dalla sera prima. Modificando la cella `Ora` il campo mostra anche i secondi; se non lo cambi, il timer resta dov'era.
- **Min / Max**: durata della finestra in minuti. Accetta `190`, `90,5`, `1h30`, `3:10`, fino a un anno. Lasciando `Max` vuoto il timer è a durata fissa.

Scrivendo un nome già usato, mappa, categoria e durate vengono compilate con i valori dell'ultima volta. I preset si imparano dai timer che crei. Non c'è una tabella di respawn precaricata, perché i tempi variano da server a server.

#### Comandi

| Comando | Effetto |
|---|---|
| Clic sulla casella `Suono` | attiva o disattiva l'allarme di quel timer |
| Doppio clic su una cella | modifica bip, nome, mappa, categoria, orario o durate |
| `+1 (duplica da adesso)` / `Ctrl+D` | ricrea il timer selezionato a partire da adesso |
| `Riparti da adesso` / `Ctrl+R` | fa ripartire il timer selezionato da adesso |
| `Rimuovi` / `Canc` | elimina i timer selezionati, con conferma |
| `Annulla` / `Ctrl+Z` | ripristina l'ultimo gruppo rimosso o archiviato |
| `Togli gli scaduti` | archivia i timer con la finestra chiusa da almeno un'ora |
| `Backup dei dati` | salva una copia dei dati in un file, lo stesso del backup della versione web |
| `Ripristina da backup` | sostituisce i timer con quelli di un backup, del desktop o del web, con conferma |

Selezionare una riga vale come "l'ho visto" e ferma la ripetizione dell'allarme senza spegnerlo per le volte successive; togliere la spunta a `Suono` lo disattiva stabilmente per quel timer.

I timer restano nella lista finché non li togli tu. `Togli gli scaduti` sposta nella sezione `archive` del file dati quelli con la finestra chiusa da almeno un'ora, e anche quello si annulla con `Ctrl+Z`.

### Dati e impostazioni

`ragnarok_timers.json`, accanto allo script o all'eseguibile, contiene timer, storico dei nomi, preset, archivio, volume, lingua, posizione della finestra e opzione "sempre in primo piano".

`Ripristina da backup` prende dal file timer, storico, preset, archivio e volume; posizione della finestra, primo piano e lingua restano quelli del computer. Il backup del desktop si chiama `ragnarok_timers_backup.json`, per non sostituire per sbaglio il file dati se lo salvi accanto all'exe.

Il salvataggio è atomico e mantiene una copia `.bak`. Se il file principale risulta illeggibile, all'avvio i dati vengono recuperati dal backup. Gli errori finiscono in `ragnarok_timers.log`.

L'applicazione si apre una volta sola per file dati. Avviandola di nuovo torna davanti la finestra già aperta. Due copie in cartelle diverse hanno dati diversi e possono stare aperte insieme.

## Struttura

I percorsi partono da questa cartella, `timers/`.

| File | Descrizione |
|---|---|
| `desktop/ragnarok_timers.py` | interfaccia tkinter: finestra, tabella, editing inline, entry point |
| `desktop/timers_core.py` | modello dati, persistenza, audio, parsing. Nessun import di tkinter |
| `desktop/tests/test_core.py` | test pytest della logica non grafica |
| `desktop/icon.png`, `desktop/icon.ico` | icona della finestra e dell'exe, rigenerate da `../tools/make-icons.mjs` |
| `index.html`, `style.css` | pagina e stile dell'applicazione web |
| `core.js` | gemello JavaScript di `timers_core.py`. Non tocca il DOM |
| `app.js` | interfaccia web: lista, form, comandi, allarmi |
| `storage.js` | persistenza su `localStorage`, esportazione e importazione |
| `alerts.js` | suono, notifiche, titolo lampeggiante, wake lock |
| `sw.js` | service worker: uso offline e installazione |
| `tests_web/core.test.mjs` | test della logica web |
| `desktop/ragnarok_timers.json` | dati e impostazioni (generato automaticamente) |

## Test

```bash
conda activate ragnarok-timers
cd timers/desktop
pip install -r requirements-dev.txt
pytest
```

La logica della versione web ha i suoi test, che girano con il solo Node installato:

```bash
cd timers
node --test tests_web/*.mjs
```

Per provare le pagine serve un server locale, perché i moduli JavaScript e il service worker non funzionano aprendo il file dal disco. Va avviato dalla radice del repository, perché la pagina carica `gate.js` da lì:

```bash
python -m http.server 8765
```

L'applicazione è su `http://localhost:8765/timers/`. Service worker e installazione richiedono `localhost` oppure HTTPS. Dall'indirizzo di rete locale in HTTP semplice la pagina si apre ma non si installa.

## Build eseguibile

```bash
cd timers/desktop
pyinstaller RagnarokTimers.spec --noconfirm
```

L'eseguibile viene creato in `dist/RagnarokTimers/`. Il file dati viene scritto nella cartella dell'exe al primo salvataggio, cioè appena aggiungi un timer o chiudi la finestra. La cartella si può quindi spostare o copiare mantenendo i timer.

La build va lanciata da un environment conda con tkinter. Lo spec copia dalla cartella `Library/bin` dell'environment le DLL native che PyInstaller non rileva da solo (Tcl/Tk e libffi); se non le trova si ferma con un errore invece di produrre un eseguibile che non parte.

Distribuzione:

```powershell
Compress-Archive -Path "dist\RagnarokTimers\*" -DestinationPath "RagnarokTimers-v1.8.0-windows.zip"
```

Lo zip si pubblica come release del repository, con il tag `timers-v` seguito dalla versione. L'eseguibile pubblicato si scarica dalle [release](https://github.com/AlbGri/ro/releases); la home del sito e le impostazioni dei timer hanno un collegamento diretto allo zip, da aggiornare a ogni nuova release.

## Compatibilità

Sviluppato e testato su Windows 11. Su Linux l'allarme sonoro richiede `aplay` (pacchetto `alsa-utils`) e il lampeggio della barra delle applicazioni non è disponibile.
