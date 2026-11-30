# Changelog - party

Le versioni della pagina `party/`.

## [1.32] - 2026-11-30

- "Aggiungi giocatore" funziona di nuovo: dalla 1.15 il giocatore nuovo compariva solo ricaricando la pagina
- Un giocatore senza personaggi si scrive nell'elenco con il solo nome e gioca gli Account Gilda. Prima l'elenco lo segnava come errore

## [1.31] - 2026-11-29

- Aspetto nuovo, lo stesso di tutto il sito, con i colori blu-lavanda. I pulsanti che tolgono giocatori e account hanno la scritta rossa

## [1.30] - 2026-11-28

- «Per la run N» usa il singolare quando l'account e' uno solo ("Lo ha un solo account", "ne conta 1")

## [1.29] - 2026-11-28

- Spiegazioni della pagina piu' semplici, nelle due lingue

## [1.28] - 2026-11-24

- I caratteri arrivano dal sito invece che da Google Fonts, e il testo usa Atkinson Hyperlegible Next, la versione nuova dello stesso carattere. L'ingranaggio del menu e' un disegno, uguale su ogni sistema
- Il pulsante che toglie un giocatore o un Account Gilda ha una croce disegnata

## [1.27] - 2026-10-25

- Il sito conta in forma anonima, senza cookie, le visite e alcune azioni (run ed elenco esportati, backup e ripristino), per sapere quanto si usa

## [1.26] - 2026-10-24

- Sopra le run c'e' `‹ Combinazione 1 di 1 ›`. Spesso piu' combinazioni danno lo stesso risultato (stesse run, stesse entrate, stesse regole), e `›` ne cerca un'altra, per esempio con altri giocatori in un'altra run. Con `‹` si torna a quelle gia' viste; la 1 e' quella della pagina. `Esporta le run` esporta quella mostrata. Se i dati cambiano, o si ricarica la pagina, si riparte dalla 1

## [1.25] - 2026-10-24

- Nella Horror Toy Factory la run preferita e' quella con l'HP Tanker e un secondo High Priest. Il Champion fa il tank solo se senza di lui si perde una run o qualcuno non gioca; prima era la run preferita. Fra una run col Champion e una con lo Sniper Incubus resta meglio quella col Champion

## [1.24] - 2026-10-24

- `Incolla l'elenco della gilda` si chiama `Modifica l'elenco`, perche' il campo si apre con l'elenco della pagina

## [1.23] - 2026-10-24

- `Incolla l'elenco della gilda` si apre con l'elenco della pagina. Si corregge, si cancella chi non c'e' piu' e si scrivono i nuovi in fondo. Il pulsante `Applica` (prima `Aggiungi alla pagina`) sostituisce la tabella con il testo, comprese assenza e run, che prima si potevano mettere ma non togliere. Sotto il testo la pagina dice chi e' nuovo, modificato e da togliere, e chiede conferma prima di togliere qualcuno. Un nome scritto due volte va corretto
- Nell'elenco l'Account Gilda non disponibile si scrive `Account Gilda nome (non disponibile): classi` (`unavailable` in inglese), anche in `Esporta l'elenco`

## [1.22] - 2026-10-24

- Nuova sezione `Personaggi da creare`, in fondo alla pagina, che dice quali personaggi creare, e a chi, per fare piu' run (`Per la run N`, un passo per ogni run in piu') e poi per far giocare piu' persone. Propone meno personaggi possibile, HP Tanker e Sniper Incubus solo dove servono, quando si puo' negli account che ci sono gia' (per esempio un Creator nell'account del Priest, che nell'Endless Cellar non serve), e divide gli account nuovi fra i giocatori. Ogni passo si aggiunge ai precedenti; gli Account Gilda restano come sono
- In `Classi da proporre` ci sono pulsanti come quelli delle run, e un clic spegne una classe da non suggerire, per esempio una difficile da fare. Se servono proprio quelle, o se servono piu' giocatori, la pagina lo dice. Le classi spuntate restano nel browser e nel backup
- Ripristinando un backup si aggiorna anche la scelta dell'istanza

## [1.21] - 2026-10-23

- Nella run Sniper Incubus il posto dello Sniper si chiama `Sniper Incubus`, perche' li' serve proprio lui. Nelle run complete uno Sniper Incubus occupa il posto `Sniper`, come uno Sniper qualsiasi

## [1.20] - 2026-10-23

- Nella Horror Toy Factory c'e' una run nuova da 4 senza Professor, con 2 High Priest (almeno un HP Tanker), Clown o Bard e uno Sniper Incubus, la nuova classe dello Sniper che regge la run da solo. Si scrive nella casella dell'account, `Sniper Incubus` (anche `Incubus`), e vale anche per un Account Gilda. Puo' essere una run qualsiasi della serata, e con poche persone anche tutte
- Una run completa, con il Professor, vale piu' di una run Sniper Incubus quando non costa run o entrate. Le run con Sniper Incubus si riconoscono dalla scritta `con Sniper Incubus`
- `Per la run N` spiega cosa manca anche per la run Sniper Incubus, se qualcuno ha uno Sniper Incubus

## [1.19] - 2026-10-23

- L'elenco esportato scrive chi non e' presente, come `Nome (assente)` o, con le run, `Nome (assente, run 1-2)`; in inglese `absent`. Incollato, quei giocatori restano senza la spunta Presente invece di tornare tutti presenti. Un giocatore gia' nella tabella diventa assente se l'elenco lo dice, ma non torna presente da solo

## [1.18] - 2026-10-23

- HP Tanker non e' piu' una spunta del giocatore ma una classe del personaggio, che si scrive nella casella dell'account (`HP Tanker/Clown`, anche `Tanker HP`). Cosi' un giocatore puo' avere un High Priest che tanka e uno che non tanka. Anche un Account Gilda con un HP Tanker tanka, chiunque lo giochi. La colonna HP Tanker della tabella non c'e' piu'
- Le spunte gia' messe diventano HP Tanker in tutti gli High Priest di quel giocatore. Va tolto Tanker da quelli che non tankano. Lo stesso vale per `Nome (HP Tanker)` negli elenchi esportati prima
- Incollando l'elenco della gilda, un account che nella tabella ha un HP Tanker lo tiene, se nell'elenco ha un High Priest
- Clown, Bard, Gypsy e Dancer sono classi separate, e nelle caselle e nelle run si vede quella scritta. Bragi vale come Clown e SP Song come Gypsy. I posti si chiamano `Clown o Bard` e `Gypsy o Dancer`. Un Bard salvato prima come Clown resta Clown e va corretto a mano

## [1.17] - 2026-10-23

- Nella tabella dei giocatori le colonne del nome, di Presente e di HP Tanker sono piu' strette, e lo spazio va agli account
- Ogni colonna di account e' larga in proporzione al testo piu' lungo che contiene, cosi' le colonne quasi vuote (account 4, 5, 6) lasciano spazio alla prima, di solito la piu' piena
- Il testo intero di un account si legge passandoci sopra con il mouse

## [1.16] - 2026-10-23

- Le caselle vuote degli account sono vuote, senza la scritta `Account N`, che c'e' gia' nell'intestazione. Sul telefono, dove l'intestazione non c'e', la scritta resta

## [1.15] - 2026-10-23

- La colonna `Run` non dice piu' quante run fa un giocatore ma in quali c'e', per chi arriva tardi o va via prima. Ci sono tre pulsanti 1 2 3, tutti accesi, e un clic spegne la run in cui manca. Le run fatte sono sempre le prime della serata, e il calcolo mette ognuno solo nelle sue
- Nell'elenco della gilda si scrive `Nome (run 1-2)`, `(run 3)`, `(run 1+3)` o `(run 1, 3)`, anche con la spunta, come `Nome (HP Tanker, run 2-3)`. Il vecchio `(2 run)` vale come le prime due, e cosi' i dati salvati con la 1.13 e la 1.14

## [1.14] - 2026-10-23

- Nelle run, accanto alla classe di chi tanka (il Champion o l'HP Tanker), l'etichetta `Tanker`, come quella degli Account Gilda; nel txt delle run `, Tanker`

## [1.13] - 2026-10-23

- Nella Horror Toy Factory in ogni run qualcuno tanka. Puo' essere un HP Tanker, nuova colonna per i giocatori che la reggono da High Priest. Dei due High Priest della run almeno uno e' di un giocatore con la spunta, con uno qualsiasi dei suoi account (l'equipaggiamento si passa); un Account Gilda non conta come HP Tanker. Oppure un Champion con Steel Body, chiunque lo giochi, con un High Priest di supporto e un secondo High Priest o un Priest, perche' il Champion non puo' usare Safety Wall. A parita' di run ed entrate si preferisce il Champion. Ogni run dice chi tanka, e `Per la run N` spiega cosa manca per l'uno e per l'altro. Nell'elenco della gilda si scrive `Nome (HP Tanker)`, in inglese Tanker HP
- Nuova colonna `Run`: quante run puo' fare al massimo un giocatore, 3 se non si cambia. Chi ne fa meno per scelta non e' fra quelli che "non giocano tutte le run". Nell'elenco della gilda si scrive `Nome (2 run)`, anche insieme alla spunta, come `Nome (HP Tanker, 2 run)`
- Soul Linker riconosciuto (anche `SL`). Con il link il Clown usa la canzone degli SP, quindi in una run senza Gypsy/Dancer prende il suo posto fra i liberi
- Nell'elenco della gilda e nelle caselle `Snip` vale come Sniper, e le classi separate solo da spazi si leggono una per una (`Snip Prof Bragi` sono Sniper, Professor e Clown/Bard)

## [1.12] - 2026-10-23

- I jolly si chiamano Account Gilda, come Guild Account nella versione inglese. Nell'elenco della gilda la riga e' `Account Gilda nome: classi`; `Jolly nome: classi` vale ancora, quindi gli elenchi esportati prima si rileggono. Dati salvati e backup restano validi

## [1.11] - 2026-10-23

- Nel menu ⚙, "Ricomincia da zero" toglie tutti i giocatori e i jolly, come nel calcolatore e nei livelli (chiede conferma). Istanza e soprannomi imparati restano, perche' l'elenco esportato non li ha

## [1.10] - 2026-10-23

- `Per la run N` dice quanti personaggi servono e quali account potrebbero coprirli, con il numero della loro casella, per esempio "Per 3 run servono 6 High Priest e 3 Professor, 9 personaggi su account diversi. Gli account che hanno almeno uno dei due sono 8: Alberto (1, 2), ... Ogni account entra con un solo personaggio."
- Se un giocatore ha piu' account di quante sono le run, la riga ricorda che ne contano al piu' uno per run

## [1.9] - 2026-10-23

- Quando le run sono meno di tre, `Per la run N` dice cosa manca anche se ogni posto basta da solo ma non insieme agli altri, perche' gli stessi account servono per piu' posti, per esempio "High Priest e Professor insieme: per 3 run ne servono 9, ci sono 8 account che li coprono"

## [1.8] - 2026-10-23

- Il pulsante della lingua esce dal menu ⚙ e sta in alto, subito prima dell'ingranaggio, con la bandiera della lingua in cui si passa (`EN` in italiano, `IT` in inglese; sul telefono solo la bandiera)
- `Pally` vale come Paladin, come `Pala` e `Devo`

## [1.7] - 2026-10-23

- La pagina e' anche in inglese: con `English` nel menu ⚙ si passa all'inglese, e la scelta vale per tutto il sito. I jolly in inglese si chiamano Guild Account, l'id macchina Hardware ID
- L'elenco della gilda e le caselle degli account capiscono le parole delle due lingue, qualunque sia quella della pagina: `Jolly` o `Guild Account`, `e` o `and`, `Altro` o `Other`. L'elenco esportato usa le parole della lingua della pagina
- Sul telefono l'etichetta del jolly accanto alla classe va a capo invece di allargare la pagina, e il menu Istanza si restringe

## [1.6] - 2026-10-22

- Giocatori e jolly stanno in una tabella compatta, una riga a testa, con in ogni casella le classi di un account come le scrivete su Discord, per esempio HP/Devo/Clown/Sniper. Uscendo dalla casella la pagina le riscrive come le ha capite; le parole che non conosce restano in rosso
- Sotto la tabella le parole da riconoscere, con il nome di chi le ha scritte. Scelta la classe, la pagina se la ricorda e corregge tutte le caselle
- L'elenco incollato riempie la tabella, e i pulsanti di export non dicono più "(txt)"

## [1.5] - 2026-10-22

- Nuova istanza, l'Endless Cellar, con party minimo di 10 (Champion, 2 High Priest, 2 Sniper, Gypsy/Dancer, Clown/Bard, Professor, Paladin, Creator) e fino a 2 posti in più solo per Sniper o High Wizard, al massimo un High Wizard per run
- Con Incolla l'elenco della gilda si inseriscono account e classi come li scrivono i giocatori su Discord, anche il messaggio copiato con l'ora (un nome, poi "1) HP/Devo/Clown/Sniper", "2) Prete"...). La pagina conosce i soprannomi più usati, corregge gli errori di battitura, chiede la classe delle parole che non conosce e se la ricorda. Prima di aggiungere mostra cosa ha capito; chi è già nella pagina viene aggiornato
- L'elenco di tutti i giocatori e jolly si esporta in un file di testo nello stesso formato, e le run calcolate in un file di testo da girare alla gilda
- Il calcolo è molto più veloce con tanti giocatori, e a parità di tutto il resto usa davvero meno jolly possibile. Prima in qualche caso ne usava uno di troppo
- Se un giocatore non gioca tutte le run perché i suoi altri personaggi non hanno posto, la pagina lo dice
- Tolto il nome dei personaggi, perche' basta la classe. Nelle run la terza colonna è la classe

## [1.4] - 2026-10-21

- I testi occupano tutta la larghezza della pagina e vanno a capo solo dove finisce lo spazio, invece che a metà pagina

## [1.3] - 2026-10-19

- Il party minimo è fisso, di 5: 2 High Priest, 1 Sniper, 1 Clown/Bard, 1 Professor. Tolti i campi per cambiarlo
- La Gypsy/Dancer non è più obbligatoria, e se c'è una per run entra per prima fra i posti liberi, prima degli Sniper

## [1.2] - 2026-10-18

- Sotto l'istanza, un campo per ogni posto obbligatorio, per esempio 0 Gypsy/Dancer se il Professor passa gli SP, o 3 High Priest. Composizione standard la rimette com'era
- Un posto tolto dalla composizione standard resta il primo fra i liberi. Senza Gypsy/Dancer obbligatoria, una per run entra prima del secondo Sniper
- La composizione scelta resta salvata ed entra nel backup

## [1.1] - 2026-10-18

- Nei posti liberi, a parità di entrate, prima gli Sniper, poi gli High Priest, poi i Priest, poi tutti gli altri. Priest è una classe nuova nell'elenco
- Il menu in alto a destra si apre con l'ingranaggio, come in tutte le pagine del sito

## [1.0] - 2026-10-18

Prima versione.

- Scegli l'istanza e la pagina trova le run migliori. Per ora c'è la Horror Toy Factory, fino a tre run con 2 High Priest, 1 Sniper, 1 Clown/Bard, 1 Gypsy/Dancer e 1 Professor, e al massimo 12 persone
- Nella classe di un personaggio ci sono solo quelle che contano per l'istanza, e Altro per tutte le altre
- Giocatori con i loro account, e in ogni account uno o più personaggi. L'account entra una volta sola, con il personaggio che serve
- Jolly della gilda, giocati da chi ne ha bisogno per completare le run o per giocarle tutte e tre
- Per scegliere le run migliori conta prima il numero di run, poi far entrare tutti il più possibile, poi più Sniper, poi run equilibrate
- Chi non gioca tutte le run e perché, e cosa manca per la run successiva
- Presenti e jolly disponibili si spuntano; i dati restano nel browser, e dal menu Altro si fa un backup in un file e lo si ripristina
