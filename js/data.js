/* ============================================================================
   BUKUMBA LUXURY CLUB — UNICA FONTE DATI DEL SITO
   ----------------------------------------------------------------------------
   Modifica QUI (e solo qui) testi, sale, eventi, orari, contatti e social.
   Non serve toccare l'HTML o il CSS. Dopo una modifica, salva e ricarica.

   >>> CAMPI DA VERIFICARE PRIMA DELLA PUBBLICAZIONE (segnati con VERIFICARE) <<<
   - business.telefono / business.whatsapp  -> inserire i numeri REALI
   - business.indirizzo.via                 -> inserire la via e il civico reali
   - business.indirizzo.mapsEmbed / mapsLink-> incollare il link reale di Google Maps
   - business.social.*                      -> confermare gli handle reali
   - business.orariUfficio                  -> confermare gli orari dell'ufficio eventi
   ========================================================================== */

window.BUKUMBA = {

  /* ---------- ANAGRAFICA ATTIVITÀ ---------- */
  business: {
    nome: "Bukumba Luxury Club",
    gruppo: "Gruppo Crispino",
    claim: "Luxury Club & Location per Grandi Feste",
    citta: "Sant'Antimo",
    provincia: "NA",

    // VERIFICARE: via e civico reali (al momento è un segnaposto)
    indirizzo: {
      via: "Via da inserire, 00",            // VERIFICARE
      cap: "80029",
      citta: "Sant'Antimo",
      provincia: "NA",
      // VERIFICARE: sostituire con l'embed reale della scheda Google del locale.
      // Finché non c'è la via esatta, la mappa è centrata su Sant'Antimo.
      mapsEmbed: "https://www.google.com/maps?q=Bukumba%20Luxury%20Club%20Sant'Antimo%20NA&output=embed",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Bukumba+Luxury+Club+Sant'Antimo+NA",
      // Coordinate indicative di Sant'Antimo (per lo schema SEO). VERIFICARE con quelle esatte.
      lat: 40.9500,
      lng: 14.2330
    },

    // VERIFICARE: numeri reali. I link "Chiama/WhatsApp" funzioneranno solo dopo l'inserimento.
    telefono: "+39 000 000 0000",            // VERIFICARE  (es. "+39 081 123 4567")
    whatsapp: "390000000000",                // VERIFICARE  (solo cifre con prefisso, es. "393331234567")

    email: "info@bukumbaluxuryclub.it",      // VERIFICARE

    social: {
      instagram: "https://www.instagram.com/bukumbaluxuryclub/", // VERIFICARE
      facebook:  "https://www.facebook.com/bukumbaluxuryclub",   // VERIFICARE
      tiktok:    ""                                              // opzionale
    },

    // Dominio finale del sito (serve allo schema SEO e all'anteprima social).
    url: "https://bukumbaluxuryclub.it",     // VERIFICARE

    // Orari dell'UFFICIO EVENTI (per l'indicatore "ufficio aperto / su appuntamento").
    // Non sono gli orari delle feste, che si svolgono di sera/notte su prenotazione.
    // Formato 24h "HH:MM". Giorno chiuso = array vuoto []. VERIFICARE.
    orariUfficio: {
      lun: ["10:00", "20:00"],
      mar: ["10:00", "20:00"],
      mer: ["10:00", "20:00"],
      gio: ["10:00", "20:00"],
      ven: ["10:00", "20:00"],
      sab: ["10:00", "20:00"],
      dom: []  // su appuntamento
    }
  },

  /* ---------- HERO ---------- */
  hero: {
    occhiello: "Sant'Antimo · Gruppo Crispino",
    titolo: "La festa diventa spettacolo.",
    sottotitolo: "Club e location di lusso per le grandi feste private: piscina illuminata, sale scenografiche ed effetti speciali per un ingresso da protagonista.",
    ctaPrimaria: "Richiedi una consulenza",   // scrolla al form
    ctaSecondaria: "Scrivici su WhatsApp"
  },

  /* ---------- CHI SIAMO ---------- */
  about: {
    titolo: "Il club dove ogni festa diventa un evento",
    paragrafi: [
      "Bukumba Luxury Club è la location del Gruppo Crispino dedicata alle grandi feste private a Sant'Antimo. Piscina illuminata, sale interne scenografiche e giochi di luce trasformano ogni serata in uno spettacolo.",
      "Diciottesimi ad alto impatto, lauree, ricevimenti serali e party privati: ogni evento è costruito su misura, con ingressi trionfali, show, DJ set e allestimenti curati nel dettaglio. Tu arrivi, noi pensiamo a far esplodere la serata."
    ],
    numeri: [
      { valore: "2", etichetta: "Sale scenografiche" },
      { valore: "1", etichetta: "Piscina illuminata" },
      { valore: "∞", etichetta: "Feste indimenticabili" }
    ]
  },

  /* ---------- LE SALE / GLI SPAZI ---------- */
  // Aggiungi o togli una sala copiando un blocco { ... }. L'immagine è un file in /assets.
  sale: [
    {
      id: "bukumba",
      nome: "Sala Bukumba",
      tag: "Grande sala · Dancefloor",
      descrizione: "La sala madre del club: superfici lucide, sfere specchiate e giochi di luce per un dancefloor spettacolare. Pensata per ingressi trionfali ed effetti speciali.",
      img: "assets/hall-glam.webp",
      alt: "Sala Bukumba illuminata con sfere specchiate e dancefloor lucido"
    },
    {
      id: "faro",
      nome: "Sala Faro",
      tag: "Sala elegante · Ricevimenti",
      descrizione: "Soffitti drappeggiati, grandi lampadari di cristallo e tavoli imperiali: l'ambiente perfetto per ricevimenti e cene di gala dal tono raffinato.",
      img: "assets/hall-drape.webp",
      alt: "Sala Faro con lampadario di cristallo e tavoli allestiti"
    },
    {
      id: "piscina",
      nome: "Piscina & Giardino",
      tag: "Spazio esterno · Pool party",
      descrizione: "Piscina illuminata incorniciata dal verde e dalle luci: lo scenario ideale per aperitivi, pool party e ingressi d'effetto sotto le stelle.",
      img: "assets/pool.webp",
      alt: "Piscina illuminata di sera con luci e alberi"
    }
  ],

  /* ---------- 18ESIMO DA PROTAGONISTA ---------- */
  diciottesimo: {
    occhiello: "Il tuo 18esimo",
    titolo: "Un 18esimo da protagonista",
    sottotitolo: "Il tuo ingresso è lo show. Noi costruiamo la serata attorno a te.",
    elementi: [
      { icona: "entrata", titolo: "Ingressi trionfali", testo: "Fumi, luci e musica: entri in scena come una star, davanti a tutti i tuoi ospiti." },
      { icona: "show",    titolo: "Show & effetti speciali", testo: "Coreografie, effetti scenici e sorprese a tempo di musica per i momenti clou della festa." },
      { icona: "dj",      titolo: "DJ set & ospiti", testo: "DJ set dal vivo, animazione e possibilità di ospiti musicali per tenere alta la pista tutta la notte." },
      { icona: "allestimento", titolo: "Allestimenti su misura", testo: "Tema, colori e scenografie personalizzati: ogni dettaglio pensato attorno al festeggiato." }
    ]
  },

  /* ---------- TIPOLOGIE DI EVENTO ---------- */
  eventi: [
    { titolo: "Diciottesimi", testo: "Feste ad alto impatto scenografico, ingressi da star e pista fino a tarda notte." },
    { titolo: "Feste di laurea", testo: "Il traguardo si festeggia in grande, tra brindisi, musica e allestimenti a tema." },
    { titolo: "Ricevimenti serali", testo: "Cene di gala e ricevimenti eleganti nelle sale interne scenografiche." },
    { titolo: "Party privati", testo: "Compleanni, anniversari e serate esclusive con DJ set e animazione." }
  ],

  /* ---------- GALLERY ---------- */
  // Feste realizzate. Ogni voce è un file in /assets.
  gallery: [
    { img: "assets/pool.webp",       alt: "Piscina illuminata di sera" },
    { img: "assets/hall-pink.webp",  alt: "Sala con luci rosa e sfere specchiate" },
    { img: "assets/garden.webp",     alt: "Lounge in giardino con lampadari sospesi" },
    { img: "assets/hall-glam.webp",  alt: "Sala con dancefloor lucido e palco" },
    { img: "assets/hall-drape.webp", alt: "Sala elegante con lampadario di cristallo" },
    { img: "assets/g4.webp",         alt: "Allestimento scenografico della festa" },
    { img: "assets/g6.webp",         alt: "Dettaglio luci e allestimento del club" }
  ],

  /* ---------- FORM CONSULENZA ---------- */
  // I tipi di evento proposti nel menu a tendina del form.
  tipiEvento: ["Diciottesimo", "Festa di laurea", "Ricevimento", "Party privato", "Altro"]
};
