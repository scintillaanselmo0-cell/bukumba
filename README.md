# Bukumba Luxury Club — sito web

Sito statico (HTML + CSS + JavaScript vanilla, nessun backend) per **Bukumba Luxury Club**, Gruppo Crispino — Sant'Antimo (NA). Pronto per GitHub Pages.

---

## ⚠️ PRIMA DI PUBBLICARE — 5 campi da inserire

Apri **`js/data.js`** e compila i campi segnati con `VERIFICARE` (sono tutti nel blocco `business`):

1. **`telefono`** → il numero reale (es. `"+39 081 123 4567"`)
2. **`whatsapp`** → solo cifre con prefisso, senza `+` né spazi (es. `"393331234567"`)
3. **`indirizzo.via`** → via e civico reali
4. **`indirizzo.mapsEmbed`** e **`indirizzo.mapsLink`** → i link reali dalla scheda Google del locale
5. **`social.instagram` / `social.facebook`** → gli handle reali

Finché telefono e WhatsApp sono segnaposto, i pulsanti "Chiama" e "Scrivici su WhatsApp" **non funzioneranno**: è voluto, per non inviare a un numero sbagliato.

Gli stessi dati (telefono, indirizzo, URL, social) compaiono anche nel blocco **dati strutturati SEO** dentro `index.html` (lo `<script type="application/ld+json">` nel `<head>`): aggiorna anche quelli per il posizionamento su Google.

---

## Come modificare i contenuti

**Tutto il contenuto del sito vive in un solo file: `js/data.js`.**
Non serve toccare HTML o CSS.

- **Prezzi, orari, testi, sale, eventi** → modifica il valore nella riga corrispondente di `data.js`, salva, ricarica la pagina.
- **Aggiungere una sala / un evento / una foto** → copia un blocco `{ ... }` esistente dentro l'array (`sale`, `eventi`, `gallery`) e cambia i valori.
- **Orari ufficio** → `business.orariUfficio`: `["10:00","20:00"]` per un giorno aperto, `[]` per "su appuntamento". L'indicatore "aperto ora / chiuso" si aggiorna da solo.

### Cambiare o aggiungere foto
Metti il file in `assets/` (meglio `.webp` per velocità) e scrivi il nome nel campo `img` dentro `data.js`. Dimensione consigliata: lato lungo ~1200px.

---

## Pubblicare su GitHub Pages

1. Crea un repository (es. `bukumba`) e carica **tutti** i file di questa cartella (mantieni le sottocartelle `assets/`, `css/`, `js/`).
2. Repository → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `root` → Save.
3. Dopo 1–2 minuti il sito è online su `https://<utente>.github.io/bukumba/`.
4. **Dominio personalizzato** (`bukumbaluxuryclub.it`): in *Settings → Pages → Custom domain*, poi aggiorna gli URL assoluti (`https://bukumbaluxuryclub.it/...`) dentro `index.html` (meta OG, canonical, JSON-LD) e `sitemap.xml` / `robots.txt`.

Il file `.nojekyll` è già incluso per servire correttamente i file.

---

## Struttura dei file

```
index.html          Pagina unica (hero, sale, 18esimo, eventi, gallery, consulenza, contatti)
css/style.css       Stile (mobile-first, tema luxury nero/oro)
js/data.js          >>> UNICA FONTE DATI: modifica qui <<<
js/main.js          Logica: render sezioni, form, "aperto ora", link WhatsApp
assets/             Logo, foto (webp), video hero (mp4), icone, immagine social
robots.txt
sitemap.xml
.nojekyll
```

---

## Come funziona la prenotazione (senza backend)
Il form "Richiedi una consulenza" valida i campi e, all'invio, **apre WhatsApp** sul numero del locale con il messaggio già compilato (nome, tipo evento, invitati, data). Il cliente deve solo premere invio. Nessun server, nessun costo: tutto arriva sulla chat del locale.

---
Sito a cura di **SCINTILLA.DIGITAL.WEB**
