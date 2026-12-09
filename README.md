# erreticonsulting.com – sito di R.T. Consulting

Sito statico (HTML, CSS e JavaScript, nessun framework e nessuna build) pubblicato su Netlify dal ramo `main`.

## Struttura

```
index.html                     Home
servizi/index.html             Panoramica servizi
servizi/<area>/index.html      sistemi-di-gestione, sicurezza-sul-lavoro, alimentare, prodotto-finanza-gestione
dicono-di-noi/  contatti/  odv/  privacy/  cookie/  grazie/  404.html
css/site.css   js/site.js      Un solo foglio di stile e un solo script (richiamati con ?v=hash)
fonts/                         Fraunces e Public Sans ospitati in locale (licenza SIL OFL)
img/                           Logo vettoriale (rosa dei venti), foto sede, immagine di anteprima social
netlify.toml                   Redirect dai vecchi indirizzi Wix, intestazioni di sicurezza, cache
sitemap.xml  robots.txt  llms.txt
```

Quando si modifica `css/site.css` o `js/site.js`, aggiornare il parametro `?v=` in tutte le pagine.

## Moduli (Netlify Forms)

- `quotazione` (home e contatti): nome, azienda, email, telefono, servizio, messaggio, privacy, più i campi nascosti `lingua`, `pagina` e `bussola` (consiglio dato dalla Bussola dei servizi). Honeypot `bot-field`.
- `segnalazione-odv` (pagina ODV): stessi campi del modulo del sito precedente.

Dopo il primo deploy: Netlify → Forms → attivare il rilevamento dei moduli e impostare le notifiche email verso l'indirizzo dello studio.

## Video

La sezione video non è pubblicata finché manca un link all'intervista Story Time. Lo script supporta già la finestra con caricamento al clic: un pulsante con `data-video="https://www.youtube-nocookie.com/embed/ID"` (oppure Vimeo con `?dnt=1`, oppure un `.mp4` locale) e il blocco `#video-modal`.

## Statistiche e cookie

Nessun cookie e nessuno script di tracciamento. Statistiche con Netlify Analytics (dai log del server, componente a pagamento da attivare nel pannello Netlify). Per questo non c'è banner cookie.

## Crediti e verifiche aperte

- La foto della sede è un fotogramma di Google Street View ripreso dal sito precedente: va sostituita con una foto propria.
- Testi legali (privacy e cookie) ripresi dal sito precedente e aggiornati: da far verificare a un consulente.
- Servizio F-gas: descrizione da fornire (segnaposto nella pagina Sicurezza sul lavoro).
