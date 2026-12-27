# Changelog

## [1.8.0] - 2026-12-27

Nuova versione dell'applicazione per Windows, la prima dalla 1.6.0 e anche l'ultima. D'ora in poi correzioni e funzioni nuove arrivano solo nella versione web.

- Un'ora che cade oltre 2 ore nel futuro viene letta come quella di ieri, nel web e nell'applicazione per Windows. Prima il limite era 12 ore, e una quest da un giorno finita alle 19:30 e segnata la mattina dopo suonava con un giorno di ritardo

Solo nell'applicazione per Windows:

- Colori scuri del sito, con il pulsante Aggiungi giallo e lo sfondo colorato per le righe aperte e scadute
- Toccare la riga di un timer in attesa non spegne più il suo allarme, come nel web dalla 1.7.1
- `Min` e `Max` accettano al massimo un anno. Prima un numero enorme fermava i conti alla rovescia e impediva all'applicazione di riaprirsi
- Se il file dei dati ha caratteri rovinati, l'applicazione si apre con la copia di sicurezza
- Avviandola una seconda volta torna davanti la finestra già aperta. Con due finestre i timer aggiunti in una potevano sparire
- Le colonne `Spawn` e `Spawn max` sono giuste anche nella notte del cambio dell'ora

## [1.7.1] - 2026-12-27

- Toccare la riga di un timer ancora in attesa non spegne più il suo allarme. Prima bastava un clic per non sentirlo all'apertura, e la riga non lo mostrava. Un tocco mentre suona lo ferma ancora
- Un timer toccato con una versione precedente può restare muto finché non lo fai ripartire
- Nell'applicazione per Windows la correzione arriva con il prossimo eseguibile

## [1.7.0] - 2026-11-29

- Aspetto nuovo, lo stesso di tutto il sito, con i colori blu-lavanda e il pulsante Aggiungi giallo. Le righe non alternano più il fondo, e quella selezionata ha un bordo. Solo nella versione web

## [1.6.4] - 2026-11-28

- Spiegazioni della pagina più semplici, nelle due lingue, e "l'MVP" al posto di "il MVP". Solo nella versione web

## [1.6.3] - 2026-11-24

- I caratteri arrivano dal sito invece che da Google Fonts, e il testo usa Atkinson Hyperlegible Next, la versione nuova dello stesso carattere. L'ingranaggio del menu è un disegno, uguale su ogni sistema
- La freccia fra Time e Spawn diventa una piccola punta disegnata, e la nota sul backup dice Menu > Backup dei dati. Solo nella versione web

## [1.6.2] - 2026-10-25

- Il sito conta in forma anonima, senza cookie, le visite e alcune azioni (timer creati, avvisi attivati, app installata, backup e ripristino), per sapere quanto si usa. Solo nella versione web

## [1.6.1] - 2026-10-23

- MVP si scrive tutto in maiuscolo. La categoria predefinita è `MVP`, e i timer, lo storico e i preset salvati con `MvP` diventano `MVP` all'apertura. Il colore della riga non cambia. Vale per la versione web e per l'applicazione Windows

## [1.6.0] - 2026-10-23

Nuova versione dell'applicazione per Windows, la prima dalla 1.0.0: ora fa quello che fa la versione web, in italiano o in inglese.

- In italiano, con il pulsante `EN` in alto per passare all'inglese e `IT` per tornare. Chi non ha scelto vede l'italiano; la scelta resta nel file dei dati
- Colonna `Bip`, come nel web, con quante volte suona l'allarme di ogni timer, da cambiare con un doppio clic sulla cella. Prende il posto di `Repeat alert`, che valeva per tutti i timer. I timer già salvati suonano una volta, finché non si scrive un numero più alto
- L'ora si può scrivere con i secondi, `23:50:30`. Modificando la cella `Ora` il campo mostra i secondi, e se non lo cambi il timer resta dov'era. Prima cliccare la cella e uscirne riportava i secondi a zero e faceva risuonare l'allarme
- Sotto il form tre righe spiegano cosa scrivere in `Ora`, `Min` e `Max` e cosa fa `Bip`
- In alto l'orologio con i secondi
- `Backup dei dati` e `Ripristina da backup`, come nel web e con lo stesso file, spostano i timer fra le due applicazioni senza copiare file a mano
- La finestra si chiama `RO Timers`, come l'app installata dal web, e ha l'icona del sito
- La versione web conserva la lingua scelta nell'applicazione desktop quando un backup passa di lì; per il resto non cambia

## [1.5.3] - 2026-10-23

Il pulsante della lingua esce dal menu ⚙ e sta in alto, subito prima dell'ingranaggio, con la bandiera della lingua in cui si passa. L'applicazione desktop pubblicata non cambia.

- In italiano mostra la bandiera inglese e `EN`, in inglese quella italiana e `IT`; sul telefono solo la bandiera
- Sul telefono, quando ci sono insieme `Avvisi` e `Installa`, l'orologio scende sotto i pulsanti invece di sovrapporsi a `Home`

## [1.5.2] - 2026-10-22

L'applicazione installata sul telefono o sul computer si chiama `RO Timers`, in entrambe le lingue. L'applicazione desktop pubblicata non cambia.

- Il nome compare a chi installa da ora; chi l'ha già installata lo vede quando il browser rilegge il manifest, sul computer dopo una conferma

## [1.5.1] - 2026-10-18

Torna l'ingranaggio, che ora apre il menu uguale in tutte le pagine del sito. L'applicazione desktop pubblicata non cambia.

- In alto a destra l'ingranaggio al posto della scritta `Altro`, con il menu e le voci della 1.5.0

## [1.5.0] - 2026-10-18

In alto a destra l'ingranaggio diventa il menu `Altro`, uguale in tutte le pagine del sito. L'applicazione desktop pubblicata non cambia.

- Nel menu `Altro`: `Impostazioni`, `Togli gli scaduti`, `Backup dei dati`, `Ripristina da backup`, `English` e `Cambia tema chiaro/scuro`
- `Esporta i dati` e `Importa i dati` si chiamano `Backup dei dati` e `Ripristina da backup`, come nelle altre pagine; il file è lo stesso di prima
- Nelle impostazioni restano volume, schermo acceso e notifiche

## [1.4.0] - 2026-10-04

Nella versione web l'ora di un timer si può scrivere con i secondi. L'applicazione desktop pubblicata non cambia.

- Il campo `Ora` accetta anche i secondi, `23:50:30` oltre a `23:50`, sia in un timer nuovo sia in modifica
- In modifica il campo mostra l'ora completa di secondi. Se non la tocchi, il timer resta dov'era. Prima salvare una modifica al solo nome poteva spostare la partenza all'inizio del minuto e far risuonare l'allarme
- Sotto i campi una riga spiega che in `Ora` va scritto quando è morto il MvP o hai finito la quest

## [1.3.0] - 2026-10-04

La versione web è anche in inglese. L'applicazione desktop non cambia.

- Nelle impostazioni il pulsante `English` porta tutte le scritte in inglese, e `Italiano` le riporta in italiano. La scelta vale per tutto il sito: home, schermata del codice e timer
- Senza una scelta il sito resta in italiano, e la lingua del browser non conta
- In inglese le colonne si chiamano `Sound`, `Beeps`, `Name`, `Map`, `Category`, `Time`, `Spawn`, `Max. Spawn` e `Left`
- Il nome dell'applicazione installata sul telefono resta `Timer di respawn` in entrambe le lingue
- La guida Nuovo Mondo resta solo in italiano, e in inglese la sua scheda nella home lo dice

## [1.2.2] - 2026-10-04

Sul telefono il colore della barra del browser segue il tema scelto a mano. L'applicazione desktop non cambia.

- Con `Cambia tema chiaro/scuro` la barra del browser prende il colore del tema scelto; prima restava su quello del sistema. Vale per tutto il sito

## [1.2.1] - 2026-10-04

L'intestazione della versione web si allinea alla tabella, come nella guida. L'applicazione desktop non cambia.

- Su uno schermo largo il pulsante Home e i pulsanti di destra stanno sopra i bordi della tabella, invece di finire ai due estremi della finestra
- Accanto a Home c'è il nome della pagina, `Timer di respawn`, come nella guida; sul telefono non c'è posto e resta nascosto
- Nella home le due schede si chiamano `Timer di respawn` e `Timer di respawn per Windows`, ognuna con la sua versione. Quella da scaricare è la 1.0.0, più vecchia della versione web
- Nelle impostazioni il collegamento all'applicazione per Windows ha lo stesso nome e la stessa versione

## [1.2.0] - 2026-10-04

Nella versione web ogni timer decide quante volte suona il suo allarme. L'applicazione desktop non cambia.

- Nuova colonna `Bip`, accanto a `Suono`, con un numero da 1 a 99 che dice quante volte suona l'allarme di quel timer, una ogni 15 secondi finché la riga non viene toccata. Il campo vuoto vale 1
- L'allarme non si ripete più da solo sei volte. I timer già salvati suonano una volta, finché non si scrive un numero più alto
- Il numero di bip viaggia nel file dati (campo `beeps`). L'applicazione desktop lo conserva ma non lo usa, e lì le ripetizioni restano quelle di `Repeat alert`
- La tabella a colonne compare da 880 px di larghezza, non più da 760: sotto, le righe uscivano dallo schermo a destra
- Fra 880 e 970 px il pulsante `Aggiungi` non finisce più fuori dallo schermo
- La pagina chiede ai motori di ricerca di non essere indicizzata, come il resto del sito

## [1.1.4] - 2026-10-03

Il repository cambia nome, da `ragnarok` a `ro`, e con lui l'indirizzo del sito.

- Nuovo indirizzo della versione web: `albgri.github.io/ro/timers/`. Quello della 1.1.1 non funziona più; i timer salvati nel browser restano validi
- Il collegamento per scaricare l'applicazione per Windows punta al repository con il nome nuovo

## [1.1.3] - 2026-10-03

La versione web diventa omogenea con la guida, nella lingua e nell'aspetto. L'applicazione desktop resta in inglese.

- Interfaccia web in italiano, come il resto del sito: scritte, messaggi, istruzioni di installazione, nomi delle città dei fusi orari. I termini del gioco, come `Spawn` e `MvP`, restano in inglese
- Con il mouse i pulsanti hanno la misura di quelli della guida; restano più alti sui dispositivi a tocco
- Il pulsante del tema ha la stessa scritta in tutto il sito, `Cambia tema chiaro/scuro`
- Nella colonna `Suono` una casella di spunta vera, come quelle della guida, al posto dei caratteri ☑ e ☐: prende il colore della riga
- Icona nuova, la stessa per tutto il sito, al posto dell'orologio con i colori di prima
- Nelle impostazioni, collegamento per scaricare l'applicazione per Windows
- Il pulsante Home è una scritta, come nella guida, al posto dell'icona
- Messaggio a comparsa con i colori invertiti, come quello della guida
- Nelle impostazioni il testo di aiuto non è più attaccato all'ultimo pulsante, e la casella di spunta ha il colore del sito
- A larghezza desktop il pulsante Add non copre più l'ultima riga della lista
- Sotto i 350 px di larghezza l'orologio scende su una seconda riga dell'intestazione

## [1.1.2] - 2026-10-03

La versione web prende lo stile del resto del sito. L'applicazione desktop non cambia.

- Colori e caratteri della guida Nuovo Mondo, in tema chiaro o scuro secondo il sistema. Prima c'era solo il tema scuro
- Le righe con la finestra aperta o scaduta hanno anche il fondo colorato, ambra o rosso, oltre al testo
- Nel tema chiaro il colore di categoria della riga è scurito per restare leggibile
- Il tema si può scegliere a mano con `Light / dark theme` nelle impostazioni, e la scelta vale per tutto il sito
- Pulsante Home nell'intestazione, per tornare alla scelta del servizio
- Corretto il riquadro del messaggio a comparsa, che restava a schermo anche dopo la scadenza
- Sui telefoni stretti le righe non escono più dallo schermo. Se lo spazio non basta si accorcia il nome della mappa

## [1.1.1] - 2026-10-03

I timer entrano nel sito unificato `albgri.github.io/ragnarok/`, accanto alle guide. Le funzioni restano le stesse.

- Nuovo indirizzo della versione web: `albgri.github.io/ragnarok/timers/`. I timer salvati nel browser al vecchio indirizzo restano validi
- Il codice di accesso è uno solo per tutto il sito, e chi lo ha già inserito non deve ripeterlo
- Il service worker cancella solo le cache dei timer e non quelle di altri servizi dello stesso sito
- La home del sito prende il posto della pagina di presentazione
- Licenza: da MIT a GPL-3.0

## [1.1.0] - 2026-09-10

Versione web installabile, servita da GitHub Pages, accanto all'applicazione desktop che resta invariata.

### Versione web

- Applicazione in HTML, CSS e JavaScript senza framework, che si apre nel browser e si installa sulla schermata iniziale
- Layout unico, con schede sul telefono e colonne della tabella oltre i 760px
- Stesso formato dati dell'applicazione desktop, con `Export data` e `Import data` per spostare i timer
- Timer conservati nel browser, senza account e senza invio di dati
- Allarmi con suono, notifica di sistema e titolo della scheda lampeggiante
- Funziona offline e continua a mostrare i timer senza rete
- Pulsante di installazione che riconosce il sistema e spiega come procedere dove il browser non offre l'installazione automatica
- Codice di accesso facoltativo, di cui nel sorgente resta la sola impronta SHA-256
- Pagina di presentazione con collegamento all'ultima release, ricavato dall'API di GitHub

### Fuso orario

- Orologio nell'intestazione con il fuso in uso, per accorgersi subito se non corrisponde al proprio
- Fuso selezionabile fra le città proposte, perché alcuni browser e VPN dichiarano UTC, e un orario digitato finirebbe spostato di ore senza altri segnali
- La scelta resta sul dispositivo e non viaggia con i dati esportati

### Note tecniche

- `docs/app/core.js` è il gemello di `timers_core.py`, con i propri test eseguibili da `node --test`
- Nessuna dipendenza aggiunta. Node serve solo per i test e per impostare il codice di accesso

## [1.0.0] - 2026-09-06

Prima versione pubblica, nata da uno script personale riorganizzato in progetto.

### Funzionalità

- Interfaccia in inglese; commenti, docstring e documentazione restano in italiano
- Finestre di respawn con durata minima e massima, mostrate come orari nelle colonne Spawn e Max. Spawn
- Stato comunicato dal colore della riga e dal contatore Left: colore della categoria in attesa, giallo dentro la finestra, rosso quando è passata
- Timer a durata fissa lasciando vuoto il campo Max
- Colonna Sound con casella attiva di default, e un clic disattiva l'allarme del singolo timer
- MvP come categoria predefinita, con migrazione automatica delle categorie precedenti
- Ordinamento automatico, con prima le finestre aperte, poi quelle in attesa, infine quelle chiuse
- Allarme sonoro ripetuto con lampeggio della barra delle applicazioni; selezionare la riga ferma la ripetizione
- Preset appresi dai timer creati. Riscrivendo un nome già usato si compilano mappa, categoria e durate
- Storico con completamento automatico su nome, mappa e categoria
- Modifica inline con doppio clic su nome, mappa, categoria, orario e durate
- Archiviazione solo su richiesta con Clear expired, e nessun timer sparisce dalla lista da solo
- Left smette di contare oltre le 24 ore dalla scadenza e mostra un trattino
- Annullamento delle rimozioni e delle archiviazioni con Ctrl+Z
- Scorciatoie da tastiera: Invio, Canc, Ctrl+D, Ctrl+R, Ctrl+Z
- Volume, opzione "sempre in primo piano" e dimensioni della finestra ricordate fra le sessioni

### Affidabilità

- Salvataggio atomico con copia di sicurezza e recupero automatico se il file dati risulta illeggibile
- Il countdown viene sempre riprogrammato, anche in caso di errore, quindi non può fermarsi in silenzio
- Un orario che risulterebbe oltre 12 ore nel futuro viene interpretato come "ieri", per le uccisioni a cavallo della mezzanotte
- Date con offset esplicito, così i countdown restano corretti attraverso il cambio dell'ora legale
- Nessun allarme arretrato all'avvio per le finestre aperte mentre l'applicazione era chiusa
- La posizione salvata viene ignorata se cade fuori dal desktop disponibile, per non riaprire la finestra invisibile dopo aver scollegato un monitor
- Input non validi segnalati nella barra di stato invece di essere ignorati
- Lettura del formato dati precedente, con migrazione automatica

### Note tecniche

- Nessuna dipendenza di runtime oltre alla libreria standard
- Logica separata dall'interfaccia in `timers_core.py`, coperta da test pytest
- Eseguibile Windows autonomo, senza Python installato sulla macchina
