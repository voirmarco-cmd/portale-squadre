# Portale Squadre — manuale operativo NCC

Ultima revisione: **22 dicembre 2026**. Questo documento è il punto di partenza di ogni nuova chat sul progetto. Le regole correnti prevalgono su quelle storiche; verificare sempre codice, fonti e deployment reali. Aggiornare le sezioni interessate quando cambiano le direttive, senza duplicarle. La cronologia in fondo registra le decisioni, non introduce regole alternative.

## 1. Riferimenti e fonti correnti

- Portale: https://portale-squadre.vercel.app/
- GitHub: `voirmarco-cmd/portale-squadre`, ramo `main`; frontend e snapshot in `index.html`, campionati in `CHAMPIONSHIP_SNAPSHOT`, coppe nello snapshot storico.
- Vercel: progetto `prj_31NH20PF8sMGHcE2wbcaRLIbK7pZ`, team `team_ALwMKgHfn6yro7OYi3FHAsrU`.
- Google Sheets PROGRAMMA GENERALE: `1TWJusS5IMNX3hROGlTZYY-rZs8TuwaEG3F_ZZ9TiIGw`, tab PROGRAMMA GENERALE.

Comunicati attivi 2026/27 (ID Google Sheets verificati il 02/12; leggere metadata e tab effettive prima dell'uso):

| Competizione | ID |
|---|---|
| C5 Serie A | 1LvC116SSPeYu5voHMDW8U1_phv-9zcMqg3I2dBYydrY |
| C5 Serie B | 1KN_xBxi_vExUpuPtaCl1nGl3MqSQa1yu2ofyTh2M0Uo |
| C5 Serie C | 1a7TGEH3J34IXTbNAPn5bb8OPSrLjWZVvvLZ7Pvr8yHM |
| C5 Serie D | 1tJ_uyzA4iZ_GWHohrR50wK4kWDfDI7sg7TAVaa6XSHA |
| C5 Eccellenza | 13NYbwDQ5tqbYzuAmIJqgdM8RmR5jGgzkwk3DjwDBEHc |
| C5 Promozione | 1sLpojowtOPrc0_D776kBmrCEzQt7sd9hXVTFsv2Aes0 |
| C7 Serie A | 1-7Hgd1HNT-gmLKrx5Rz7yoYzlZoQj6mDHhScyY-2umY |
| C7 Serie B | 1nZ3PrX3T5kmvCi76xlRD_4jkeBpIWTY_Wgm103lYM7E |
| Gabbione | 1YJ-LRyLDdfp67ge4P8WC2bL98y0SeDcdRlG4EP8t7ro |

Fonti storiche delle coppe, non usare per importare i campionati: C5 `1FNQnDEj0NRenPEv8bL_-fNzSleGZbtNte6xHQX5s3_s`; C7 `1pSaACm5lWIBm8F_M_UCXPdwy0F6Zs-5kEC-_8m6SyXw`; Gabbione `1GVN_jwGaBSNjyxd0X1d46zMGplcDuAaDNcskL7LNGuM`.

## 2. Comando PUBBLICA PORTALE (anche PUBBLICA PORTALE SQUADRE)

1. Leggere README, stato GitHub/SHA, snapshot precedente, istruzioni specifiche dell'utente e tutti i comunicati attivi. Una simulazione o un controllo non autorizza la pubblicazione.
2. Leggere risultati, calendario, classifiche, marcatori e disciplinare di ogni categoria. PROGRAMMA GENERALE prevale per date, orari e campi; comunicati per risultati e sanzioni. Segnalare conflitti, non modificare i fogli interni senza esplicita richiesta.
3. Costruire uno snapshot completo, applicando le sezioni 3–6. Rispettare eventuali limitazioni esplicite a giorno o competizione; preservare dati storici e tabellini non interessati.
4. Verificare identità delle squadre, gare, punteggi, classifiche, forma, marcatori, sanzioni e banner. Una fonte essenziale non leggibile è un blocco, non un elenco vuoto. Non inventare dati.
5. Impostare `meta.publishedAt` e `meta.publishedTime` con data, ora e minuto reali Europe/Rome. Formato UI: Aggiornato: 2 dicembre 2026 · 22:10 (solo esempio). Non cambiare il timestamp per interventi tecnici, grafici o documentali.
6. Commit minimale su main, senza sovrascrivere cambiamenti concorrenti; verificare eventuali commit automatici successivi, audit e Vercel READY sulla revisione finale. Controllare il portale pubblico. Riportare esito e anomalie reali; non dichiarare pubblicato un commit non verificato.

Il sito pubblico mostra solo lo snapshot ufficiale: mai lettura live dei fogli. GitHub Actions non è un sincronizzatore autonomo Google Sheets → Vercel. Non promettere pubblicazione in background.

## 3. Risultati, classifiche e calendari

- Risultati settimanali: settimana italiana lunedì–domenica, aggiornare con le gare effettive della settimana corrente, preservando lo storico. Il cambio settimana non cancella le gare precedenti dal calendario.
- RINV = rinviata; REC = recupero ancora da giocare; JOLLY = rinvio tramite jolly. Nessuno è un risultato numerico né una gara giocata. Il riposo non è una partita.
- TAV: registrare il risultato a tavolino documentato; nome squadra con asterisco indica penalizzazione di 1 punto alla squadra responsabile. Non inventare punteggi o responsabilità. Nel portale mostrare il punteggio a tavolino con lo stesso carattere, dimensioni, colori e formato dei risultati ordinari, senza etichetta TAV né marcatori/popover; mantenere internamente resultType=tavolino per classifiche e statistiche.
- Uniformare le formule di classifica tra competizioni, verificando PG, V/N/P, reti, differenza, punti, penalizzazioni e ordinamento; forma V/N/P coerente con risultati e ordine cronologico. Non cambiare arbitrariamente criteri di spareggio o formule dei fogli.
- DISC: +1 per ammonizione, +3 per giornata di squalifica da espulsione; valore cumulativo manualmente modificabile nel foglio. Non farlo diminuire quando si azzerano gli ammoniti settimanali o si scontano squalifiche. Non azzerare DISC solo perché un elenco disciplinare è vuoto.
- Fasce classifiche: `LEAGUE_ZONE_RULES`, colori per posizione, non squadra. Gabbione: 1–8 verde, 9–15 celeste (soglie richieste; non dedurre da esse il numero di squadre).
- Normalizzare alias senza confondere società diverse. JAMBOREE C5 è diventata EVO ONE CLUB (13/11); JAMBOREE LIVORNO del Gabbione è distinta. PLESSO → PLESSO FC; ESTUDIANTES ACQUAVIVA → EST. ACQUAVIVA e CARROZZERIA LABRONICA → CARR. LABRONICA in classifica Gabbione; gestire anche TERM. PERUGINO / TERMOIDRAULICA PERUGINO.
- Ritiro/sostituzioni: seguire i comunicati correnti; non ripristinare gare eliminate né statistiche annullate. Conservare lo storico valido. C7 formato andata/ritorno/andata; Gabbione: 15 squadre, composizione e formula confermate dall'utente il 02/12/2026. Prima fase di sola andata: 15 giornate, 14 partite e un riposo per squadra. Al termine della prima fase, le prime 8 classificate comporranno la Serie A del Gabbione e le restanti 7 (posizioni 9–15) la Serie B, come indicato nell'app. Formula, calendari ed eventuale riporto dei punti della seconda fase saranno definiti dall'utente a tempo debito. Non anticipare la seconda fase né generare un ritorno della prima fase.

## 4. Marcatori — obbligatorio per ogni pubblicazione

Leggere tab MARCATORI, risultati e snapshot precedente. Attribuire sempre i marcatori alle singole partite, senza chiedere conferma quando il calcolo è univoco.

- Usare dati espliciti di gara se disponibili; altrimenti calcolare differenze cumulative per competizione, squadra e giocatore, inclusi nuovi nominativi. Una sola nuova gara per squadra, incrementi non negativi e somma uguale ai gol permettono l'attribuzione automatica. Mai usare il cumulativo corrente come tabellino.
- Associare per competizione + data + squadra solo se univoco. Se più partite sono compatibili, oppure ci sono correzioni negative o omonimie/doppioni, verificare; non inventare l'abbinamento.
- Schema `fixture.matchScorers = {home:[{name,goals}],away:[{name,goals}]}`. Zero reti: []; dettaglio assente/non verificato: null; non sostituire null con []. Conservare i dettagli già verificati, salvo correzioni documentate.
- Se somma > risultato, fermare e segnalare. Se inferiore, pubblicare le reti note con dettaglio incompleto; autogol soltanto se confermato, senza attribuirlo a un marcatore della squadra beneficiaria. Il popover deve esistere anche quando mancano dati. Recuperare automaticamente tabellini mancanti nelle pubblicazioni successive, attribuendo le correzioni alla partita originaria.
- Script `scripts/derive-match-scorers.mjs`, opzione `--previous-ref=<revisione>`; workflow `.github/workflows/derive-match-scorers.yml` su modifiche index.html main; audit `check-match-scorers.yml` dopo modifiche e giornaliero. Verificare esecuzione e deployment del commit finale, non presumere che il workflow sia riuscito.

## 5. Disciplinare — regola aggiornata 02/12/2026

Ricostruire `disciplinary.diffidati` e `disciplinary.squalificati` da tutti i comunicati attivi ad ogni pubblicazione. Leggere le sezioni intere (fino al titolo successivo), non solo le prime righe.

- Diffidati: sezione TESSERATI DIFFIDATI, non AMMONITI. Squalificati: TESSERATI ESPULSI DAL CAMPO, TESSERATI NON ESPULSI DAL CAMPO, TESSERATI SQUALIFICATI A TEMPO. Estrarre identità, società, sanzione originaria, decorrenza e gare indicate; normalizzare alias.
- Espulsi: dalla prima gara effettiva successiva all'espulsione; non espulsi: dalla decorrenza prescritta (uscita comunicato, eventuale settimana successiva per terza ammonizione). Non contare la gara che genera la sanzione.
- Residuo = sanzione originaria meno gare valide effettivamente disputate nella stessa competizione dopo la decorrenza, minimo zero. Ordinare cronologicamente, recuperi inclusi quando giocati; deduplicare gare. RINV, JOLLY, REC non giocati e riposi non scalano. Per TAV o decorrenze dubbie segnalare senza presumere lo sconto.
- Ricalcolare da zero ogni volta: mai sottrarre nuovamente gare già conteggiate. Ricalcolare dinamicamente le prossime gare da saltare, indipendentemente dagli avversari originariamente elencati. Il comunicato può mantenere immutata la sanzione originaria.
- Rimuovere dalla lista attiva chi ha residuo zero; preservare storico e DISC. Squalifiche a tempo: scadenza e ambito indicati, separati dal conteggio gare. Verificare ogni riga sorgente, distinguendo attivi, scontati e ambigui.
- Test di riferimento 02/12: PERUGINO CLAUDIO, C7 A, 4 giornate dalla 1ª; Celeste 25/11 rinviata, Pinolino 02/12 giocata 5–6: residuo 3. Successive gare allora note: Fanale 07/12, NFZ 17/12, recupero Celeste 07/01 se ordine invariato. È una procedura obbligatoria di pubblicazione, non prova di un automatismo implementato nel codice.

## 6. Jolly e variazioni

- Un jolly per stagione per campionato, entro le 13:00 Europe/Rome del giorno della gara, costo €30; mai per le partite di recupero (anche se tutte le altre condizioni sono rispettate), non nelle ultime 5 giornate, non se già giocato, né se già subito dall'avversario.
- Prossima partita: JOLLY GIOCABILE con istruzioni/costo e logo; JOLLY NON GIOCABILE con logo di divieto e solo il motivo pertinente (per i recuperi priorità assoluta al motivo «Partita di recupero»; per le gare ordinarie priorità già giocato con data JG, già subito dall'avversario con data JS, fuori tempo massimo; rispettare anche limite ultime giornate).
- Risultati generali: JOLLY; vista squadra: JG per chi lo gioca, JS per chi lo subisce. Non registrare come giocata.
- MODIFICATO/MODIFICATA per 48 ore anche nella prossima partita: per gare già programmate se cambia data/orario, non per nuove gare. Conservare timestamp di modifiche ancora valide; RECUPERO indipendente. Workflow `.github/workflows/mark-modified.yml`, confronto competizione/turno/girone/squadre; controllare eventuali errori di struttura e permessi contents: write.
- Banner temporanei: home e home delle squadre interessate, anche multisport; rimuovere quando richiesto o superato. Non far sparire comunicazioni ancora valide senza verifica. Dal 18/12/2026 il banner generale e di tutte le squadre ricorda il divieto di giocare il jolly nelle partite di recupero.

## 7. UX e statistiche

Portale centrato sulla squadra: ricerca, competizioni attive/archiviate, prossima gara, calendario, classifica, marcatori, forma, disciplinare, risultati settimanali, preferiti, modalità notte e PWA. Con una sola competizione attiva non serve selettore. Per Campionato mostrare Classifica (non Girone), niente tabellone; coppe archiviate consultabili con risultati e finali preservati. Preferito in localStorage `portal-favorite-team`.

Statistiche pubbliche dei campionati: nel codice corrente esistono `openStatistics` e `renderStatistics`, da home e vista squadra. Solo gare disputate sul campo: escludere rinvii, jolly, riposi e tavolino. Ogni recupero conta come gara distinta nella data e ora in cui si gioca. Nella gara originale salvare `playedOn` con `date`, `time`, `field`, `programOrder` e `originalStatus`, mantenere `jollyBy` se presente e rimuovere la copia di programmazione del recupero concluso. Usare `playedFixture` per risultati settimanali e statistiche individuali e di squadra, incluse le serie correnti e storiche. Per la forma V/N/P del portale ordinare gli esiti ufficiali per data effettiva, dal più recente, fino a cinque. Conservare data e giornata originarie nel calendario e nei risultati per giornata. Primati individuali provvisori se tabellini incompleti; non inventare reti.

Preservare dati elementari e storico anche per competizioni archiviate: gara con identità stabile, competizione/edizione/sport, data, turno, orario/campo, squadre, risultato; marcatura con data, squadra, giocatore, reti, matchId o null e stato matched/unmatched/ambiguous. Non confondere schema logico desiderato con archivio separato già implementato.

### Condivisione grafica della prossima partita (02/12/2026)

- Nel box Prossima partita dei campionati, unico pulsante compatto Condividi. Cattura della box HTML effettiva con html2canvas 1.4.1 (asset locale copiato in public dal build), preservando layout, colori, tema e informazioni visibili; esclude il pulsante stesso, i popover aperti e l'intero riquadro Jolly (giocabile/non giocabile, condizioni e logo), solo nella copia destinata al PNG; il riquadro rimane invariato sul portale. PNG ad alta risoluzione preparato automaticamente prima del clic, invalidato al cambio squadra/competizione/tema, variazione Jolly o larghezza della box. Un solo clic sul pulsante con icona universale a tre nodi apre direttamente la condivisione nativa file + testo con link aggiornato. Nessuna anteprima, nessun download/copia/testo alternativo; il pulsante resta disabilitato durante la preparazione e nascosto se la condivisione file non è supportata. Il destinatario può ignorare la didascalia; la foto è statica.
- Link pubblico `/?partita=<chiave>` apre una scheda dedicata direttamente, senza selezionare la squadra. Chiave logica `competitionId~round~teamKey(home)~teamKey(away)`, indipendente da data, ora, campo e risultato. Recupero e riga RINV/JOLLY della stessa gara condividono la chiave; risolvere verso il recupero corrente, non la riga originaria. In caso ambiguo/non trovato, mostrare indisponibilità senza scegliere una gara a caso.
- Nelle pubblicazioni future preservare le identità logiche delle gare già condivise. Se si cambia turno, squadra (rinomina non gestita dagli alias), categoria o orientamento di un incontro che rimane lo stesso, conservare le chiavi precedenti nell'array `fixture.shareAliases` anche sulle righe di recupero pertinenti. Non trasferire un link a un incontro diverso per una sostituzione reale. Conservare le gare archiviate; non promettere la disponibilità di una gara cancellata. Non dipendere da programOrder, data o ora.
- Scheda con stato, data/ora/campo aggiornati, recupero, punteggio e marcatori se conclusa; non inventare orari precedenti. Il messaggio WhatsApp già inviato non cambia, il link sì. Service worker senza cache dei risultati, Vercel con revalidazione. Analytics `Match Shared` resta storico della precedente condivisione testuale; `Shared Match Opened` apertura scheda. PostHog allowlist estesa a `Match Share Image Clicked`, `Generated`, `ShareOpened`, `Shared`, `Cancelled`, `Failed`, `Downloaded` (tutti con prefisso Match Share Image) e `Match Share Link Copied`. Registrare competizione/sport/squadra/gara, metodo e motivo tecnico; non destinatari. Generated viene contato solo al clic con PNG pronto (non alla preparazione automatica); Shared indica risoluzione API di sistema, non invio effettivo né app scelta. Downloaded e Link Copied restano eventi storici, non più emessi.
- Affidabilità PNG (04/12/2026): massimo due tentativi per preparazione, secondo automatico dopo 350 ms e con scala ridotta (800 px obiettivo, scala 1–2; primo 1200 px, scala 2–4). Nessuna modifica al PNG di primo tentativo, al clic diretto nativo o alla grafica live. Attesa font limitata a 3 s, conversione PNG a 10 s, bitmap liberata dopo ogni tentativo, generazioni obsolete scartate. Dopo due fallimenti il pulsante resta nascosto; nessun fallback testuale. Diagnostica PostHog: `Match Share Image Preparation Started`, `Preparation Attempt`, `Preparation Attempt Failed`, `Preparation Succeeded`, `Preparation Superseded`, `Retry`, `Retry Recovered` (prefisso Match Share Image); proprietà attempt, step, reason, scale, oltre a squadra/competizione/gara. Solo categorie tecniche controllate, mai messaggi grezzi o stack. Failed stage generate indica fallimento definitivo dopo due tentativi, distinto da stage share. Generated conserva il significato storico (clic con file pronto), non è il denominatore della generazione automatica. Analytics complete: preparazioni avviate, riuscite, superate, errori definitivi, tentativi, recuperi; tasso fallimento definitivo = Failed generate / (Preparation Succeeded + Failed generate), escludere superate e non concluse, solo dal nuovo rilascio; tasso recupero = Retry Recovered / retry conclusi, non mescolare serie storiche. Conteggi per preparazione, non utenti.
- Test statico iniziale: 1.152 righe campionati, nessuna chiave ambigua, 29 recuperi risolti; simulazione variazione e risultato su recupero riuscita. Non equivale a test browser/mobile.

## 8. Analytics

Il codice letto il 02/12 carica `/posthog-init.js` e inoltra `analyticsEvent` sia a `window.va` (Vercel Web Analytics) sia a `portalPosthogCapture` se disponibili; Team Shared/Favorite Added/Favorite Removed chiamano anche /api/share-click. Verificare raccolta effettiva dal provider, non assumere che gli eventi siano arrivati.

- Comandi Analytics / Analytics complete: dati reali del giorno Europe/Rome, oppure periodo richiesto. Report leggibile in italiano: aperture, visitatori, eventi, navigazione/competizioni, preferiti aggiunti e rimossi per squadra, condivisioni e accessi alle statistiche quando disponibili. Niente JSON grezzo.
- Navigazione diretta tra squadre (03/12/2026): `Team Link Clicked` registrato nel gestore dei link dei nomi squadra, una volta per clic accettato (non ricerca, ripristino cronologia o doppio clic bloccato). Proprietà `team` e `to_team` = destinazione, `from_team` = squadra di provenienza quando selezionata, `competition` e `sport` del link, `from_competition` della vista squadra quando presente, `source` = next_match, team_calendar, team_standings, weekly_results, competition_calendar, competition_results, statistics, scorers, competition_standings, overall_standings. In Analytics complete includere conteggio, utenti distinti e ripartizioni per destinazione, provenienza e sezione; riportare zero solo dopo query valida; nessuna ricostruzione retroattiva. L'evento misura l'avvio della navigazione interna, non nuove schede aperte con modificatori o il completamento della visualizzazione. Conservare anche Team Selected.
- Eventi e aperture non sono persone; aggiunte meno rimozioni non sono numero certificato di preferiti attivi. Indicare copertura temporale, lacune e limiti di deduplicazione.
- Vecchia raccolta Blob del 09/10 disattivata il 10/10 per limiti richieste. Non riattivare senza autorizzazione, non interrogare abitualmente /api/analytics-stats; conservare storico, non inventare dati retroattivi. Verificare configurazione attuale prima di interventi; non cambiare UX per analytics.

## 9. Programmazione e modifica dei comunicati (solo su richiesta)

- Vincoli: no due gare stessa società nello stesso giorno, no giorni consecutivi; arbitri 4/ora (max 5), evitare venerdì, rispettare preferenze e incompatibilità. Evitare riposi coincidenti C5/Gabbione per LEGHORN 1915 e FABIO & FRIENDS.
- Calendari: minimizzare cambi alle giornate già programmate, verificare A/R speculari e riposi corretti; preservare risultati, formule, categorie estranee. RIPOSA non in grassetto, solo nome squadra.
- PROGRAMMA GENERALE: blocchi settimanali da 117 righe. Modello CLUB AMERICA – RED DEVILS riga 589: casa X:AC unite e ospite AE:AJ unite, Lexend 16, centrato e in basso; categoria AD non unita Lexend 12; intestazione AE Lexend 16 grassetto, centrata/in basso. Due righe vuote tra categorie. Non modificare la griglia operativa a sinistra. Verificare unioni reali, numero gare, nomi, settimane.
- Prime quattro settimane C5 (9,16,23,30/11): righe iniziali 586,703,820,937. Offset originari Promozione w+38 intestazione, w+39…45 gare; Eccellenza w+48, w+49…54. Sono riferimenti storici: verificare struttura corrente prima di riusarli.
- Trasferire dal PG al comunicato in ordine cronologico crescente per giornata, a parità di orario campo crescente; rispettare bordi separatori dei giorni; formato HH:mm, preferibilmente numerico TIME hh:mm. Non cambiare risultati o formule.

## 10. Cronologia delle direttive (ordine crescente)

| Data | Decisione / riferimento operativo |
|---|---|
| 02/10/2026 | Snapshot ufficiale separato dai fogli; progetto Vercel stabile. |
| 09/10 | Continuità tra chat, archivio eventi Blob (storico). |
| 10/10 | Analytics Vercel senza scrittura Blob; lettura integrale disciplinare ad ogni pubblicazione. |
| 14/10 | Coppa C5: compensazione girone N, solo per classifica generale a fase conclusa (vedi nota storica). |
| 06/11 | Sei campionati C5, coppe archiviate, fasce classifica, audit marcatori. |
| 12/11 | DISC cumulativo manuale; C7 Serie A/B senza Coppa di Lega, Gabbione A/R (composizione iniziale, superata). |
| 13/11 | Derivazione obbligatoria marcatori, Jolly, risultati settimanali, rinvii e alias EVO ONE CLUB. |
| 17–25/11 | Banner temporanei, estesi alle squadre coinvolte; gestione TAV e aggiornamento dei rinvii. |
| 27/11–01/12 | Correzioni marcatori/statistiche riferite alla gara effettiva; uniformare formule classifica. |
| 02/12 | Squalifiche residue calcolate sulle gare effettive, tutti i campionati; revisione README e riferimenti attivi; confermate 15 squadre nel Gabbione, sola andata e futura divisione: prime 8 in Serie A, ultime 7 in Serie B; formula della seconda fase da definire. |
| 02/12 (successivo) | Condivisione WhatsApp con link stabile alla gara e scheda aggiornata. |
| 02/12 (successivo) | Condivisione PNG della box effettiva, link nel testo, tracking PostHog e fallback. |
| 02/12 (successivo) | Condivisione diretta al primo clic, icona universale, rimozione anteprima e fallback. |
| 02/12 (successivo) | Esclusione del riquadro Jolly dalla foto condivisa, senza modifiche alla box live. |
| 03/12/2026 | Tracciamento PostHog dei clic sui nomi squadra e navigazione diretta; incluso in Analytics complete. |
| 04/12/2026 | Diagnostica e secondo tentativo automatico per PNG; conteggi preparazioni, tentativi e recuperi. |

| 18/12/2026 | Divieto assoluto di jolly nelle gare di recupero, con motivo prioritario e banner nella home generale e delle squadre. |

Nota storica Coppa C5 (14/10): girone N a 5 squadre, altri A–M a 4. Solo a fase gironi conclusa, determinare quinta reale con criteri ufficiali e sottrarre alle prime quattro, esclusivamente nella classifica generale, lo scontro contro la quinta (PG, V/N/P, punti, gol, differenza). Escludere quinta dalla graduatoria a 3 gare salvo regola specifica. Non alterare classifica girone, calendario, risultati o storico. Non applicare ai campionati.

## 11. Manutenzione del manuale

Prima di ogni intervento leggere questo file e i file pertinenti. A fine intervento aggiornare le regole cambiate qui, sostituendo quelle superate, e aggiungere una riga datata alla cronologia quando utile. Distinguere direttive, implementazione verificata e anomalie aperte. Non inserire risultati giornalieri, conteggi variabili o informazioni segrete nel README. Una modifica esclusivamente documentale non è una pubblicazione ufficiale.
