/* =============================================================
   CONTENUTI DEL SITO CAVE LAB
   Questo è il "pannello di controllo": testi, numeri, eventi e
   link si modificano qui, senza toccare i componenti React.
   ============================================================= */

export const SOCIAL = {
  instagramUrl: "https://www.instagram.com/cave__lab/",
  instagramHandle: "@cave__lab",
  email: "cave.lab2024@gmail.com",
  /* Numero in formato internazionale senza spazi per il link wa.me */
  whatsapp: "393515886518",
  whatsappLabel: "+39 351 588 6518",
  luogo: "Cave (RM), Italia",
};

/* Post Instagram (anteprima locale in public/instagram/ + link).
   Il sito non li mostra più: le foto degli eventi passati vivono in
   ARCHIVIO. L'elenco resta come registro dei post già visti dalla
   sincronizzazione settimanale. Didascalie senza trattino lungo (—). */
export const INSTAGRAM_POSTS = [
  { img: "/instagram/Dee3p8eDPHf.jpg", url: "https://www.instagram.com/p/Dee3p8eDPHf/", caption: "In Vino Veritas: grazie a chi ha riempito Piazza Garibaldi" },
  { img: "/instagram/DePXbUqDJLd.jpg", url: "https://www.instagram.com/p/DePXbUqDJLd/", caption: "Le tre cantine di In Vino Veritas: Tre D, Casale San Paolo e Neri" },
  { img: "/instagram/DeMwHSxDANx.jpg", url: "https://www.instagram.com/p/DeMwHSxDANx/", caption: "In Vino Veritas: programma, ticket e cucina della serata" },
  { img: "/instagram/DeKYd40gJ0p.jpg", url: "https://www.instagram.com/reel/DeKYd40gJ0p/", caption: "Un calice per ogni angolo del paese vecchio" },
  { img: "/instagram/DeFPNPFkWmg.jpg", url: "https://www.instagram.com/p/DeFPNPFkWmg/", caption: "Monte Cavo fatto: boschi, sculture e vista sui laghi" },
  { img: "/instagram/Dd4XJeljYG_.jpg", url: "https://www.instagram.com/reel/Dd4XJeljYG_/", caption: "In Vino Veritas: sabato 10 ottobre in Piazza Garibaldi" },
  { img: "/instagram/DdzNcOREjqX.jpg", url: "https://www.instagram.com/p/DdzNcOREjqX/", caption: "Monte Gennaro fatto, e Pe' Fratte presenta il suo logo" },
  { img: "/instagram/DdwzqXQM4Rf.jpg", url: "https://www.instagram.com/reel/DdwzqXQM4Rf/", caption: "In Vino Veritas: segnate ottobre" },
  { img: "/instagram/DdhBXGHDFrz.jpg", url: "https://www.instagram.com/p/DdhBXGHDFrz/", caption: "Pe' Fratte è partito: prima uscita sul Monte Scalambra" },
  { img: "/instagram/DdUKLtYsHcL.jpg", url: "https://www.instagram.com/p/DdUKLtYsHcL/", caption: "Nasce Pe' Fratte, la community trekking di Cave Lab" },
  { img: "/instagram/DdRw1desnlM.jpg", url: "https://www.instagram.com/reel/DdRw1desnlM/", caption: "È nata la Community Trekking di Cave Lab" },
  { img: "/instagram/DbTKDdysHtX.jpg", url: "https://www.instagram.com/reel/DbTKDdysHtX/", caption: "Cinema sotto le stelle: serata con Mediterraneo di Salvatores" },
  { img: "/instagram/DZPr16lsm_I.jpg", url: "https://www.instagram.com/reel/DZPr16lsm_I/", caption: "Le interviste Cave League, versione meme" },
  { img: "/instagram/DasYAvRsac8.jpg", url: "https://www.instagram.com/p/DasYAvRsac8/", caption: "Cinema sotto le stelle: quattro martedì, quattro film" },
  { img: "/instagram/DZp_P1usxZd.jpg", url: "https://www.instagram.com/reel/DZp_P1usxZd/", caption: "Semplicemente, grazie" },
  { img: "/instagram/DZkMk9HMpwb.jpg", url: "https://www.instagram.com/p/DZkMk9HMpwb/", caption: "Super Bowl Night, Final Day" },
  { img: "/instagram/DZh3-sRMFDS.jpg", url: "https://www.instagram.com/reel/DZh3-sRMFDS/", caption: "Le interviste della Cave League" },
  { img: "/instagram/DZho0TcMUPC.jpg", url: "https://www.instagram.com/p/DZho0TcMUPC/", caption: "2026 is the new 2016" },
  { img: "/instagram/DZfFks9ssDF.jpg", url: "https://www.instagram.com/p/DZfFks9ssDF/", caption: "Cave Lab es otra cosa: latin night" },
  { img: "/instagram/DZcU00GsBKc.jpg", url: "https://www.instagram.com/reel/DZcU00GsBKc/", caption: "Quiz e premi tra il pubblico" },
];

export const NAV_LINKS = [
  { href: "#chi-siamo", label: "Chi siamo" },
  { href: "#attivita", label: "Attività" },
  { href: "#eventi", label: "Eventi" },
  { href: "#territorio", label: "Territorio" },
  { href: "#cave-league", label: "Cave League" },
  { href: "/pe-fratte/", label: "Pe' Fratte" },
];

/* Hero "Prossimi esperimenti": mostra gli EVENTI con `evidenza` ancora
   in arrivo (al massimo due, il più vicino per primo; quello con
   `grande: true` prende la colonna larga). Quando non ce ne sono più,
   torna da solo la hero classica qui sotto. */
export const HERO_EVENTI = {
  kicker: "Elemento 00 · Reazioni in arrivo",
  titolo: "Prossimi esperimenti",
  max: 2,
};

export const HERO = {
  tag: "Cave (RM)",
  tagline: "associazione giovani",
  lead: "Cave Lab è il laboratorio a cielo aperto dei giovani di Cave: eventi, cultura, ambiente e tanta voglia di far succedere le cose. Prendi la provetta, si parte.",
  formula: ["Comunità", "Territorio", "Idee"],
  formulaResult: "Cave Lab",
};

export const VALORI = ["Comunità", "Creatività", "Curiosità", "Sostenibilità"];

/* Foto del borgo di Cave usata nella sezione Territorio.
   Fonte: Wikimedia Commons, licenza CC BY-SA 3.0 — l'attribuzione
   all'autore è obbligatoria e viene mostrata sotto l'immagine. */
export const TERRITORIO_FOTO = {
  src: "/cave/panorama.jpg",
  alt: "Il centro storico di Cave arroccato sul crinale, con i Monti Prenestini sullo sfondo",
  credito: "rgiannotti1",
  creditoUrl: "https://commons.wikimedia.org/wiki/File:Cave(rm)_-_panoramio.jpg",
  licenza: "CC BY-SA 3.0",
  licenzaUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
};

/* Tavola periodica delle attività */
export const ELEMENTI = [
  { symbol: "Cu", name: "Cultura", color: "#7C3AED", desc: "Momenti che fanno pensare, confrontare e scoprire qualcosa di nuovo, insieme." },
  { symbol: "Am", name: "Ambiente", color: "#22A55E", desc: "Cura del territorio e attenzione a un futuro più sostenibile per il paese." },
  { symbol: "Ev", name: "Eventi", color: "#FFC53D", dark: true, desc: "Occasioni che riportano vita e movimento nelle piazze del paese." },
  { symbol: "So", name: "Sociale", color: "#FF5C8A", desc: "Iniziative di solidarietà e vicinanza a chi ne ha più bisogno." },
  { symbol: "Te", name: "Territorio", color: "#2CC7C7", desc: "Riscoperta e valorizzazione delle bellezze e degli angoli nascosti di Cave." },
  { symbol: "Cr", name: "Creatività", color: "#8C6BFF", desc: "Progetti ed espressioni creative che nascono a cielo aperto." },
];

/* Community WhatsApp: un canale principale (il "nucleo") e gruppi
   tematici ("gruppi funzionali"). Si entra dal link della community,
   poi dentro WhatsApp ognuno sceglie i gruppi che gli interessano. */
export const COMMUNITY = {
  inviteUrl: "https://chat.whatsapp.com/DpbHhXpPIwR5AaKzbUE7BN",
  membri: "più di 250",
  nucleo: {
    title: "Community Cave Lab",
    desc: "Il canale principale: comunicazioni importanti, aggiornamenti generali e le date di tutti i nostri eventi.",
  },
  gruppi: [
    {
      symbol: "Pf",
      name: "Pe' Fratte",
      tema: "Trekking",
      color: "#3ECF9A",
      desc: "Sentieri, natura e camminate all'aperto. Uno spazio di tutti: fai domande, condividi foto e proponi nuovi percorsi per le prossime uscite.",
      /* Pagina dedicata del gruppo (facoltativa) */
      pagina: "/pe-fratte/",
      /* Tessera con l'identità visiva di Pe' Fratte invece di quella
         della tavola periodica (vedi GruppoPeFratte.jsx) */
      stile: "pe-fratte",
      paginaCta: "Scopri Pe' Fratte",
    },
  ],
  /* Gruppi annunciati ma non ancora attivi: segnaposto onesto,
     niente nomi inventati finché non esistono davvero. */
  prossimamente: "Nuovi gruppi tematici per altre attività sono in arrivo.",
};

/* Pagina /pe-fratte/: la comunità trekking di Cave Lab, con la sua
   identità visiva (design system Pe' Fratte). Le uscite NON stanno
   qui: sono le voci di EVENTI con gruppo "Pf". */
export const PE_FRATTE = {
  tagline: "Un'idea Cave Lab",
  titolo: "Se cammina",
  intro: "Pe' Fratte è la comunità trekking di Cave Lab: camminate di gruppo, senza fretta, sui monti del Lazio e dintorni.",
  /* Ritrovo comune per chi parte da Cave (l'orario cambia a ogni uscita) */
  ritrovo: {
    luogo: "Parcheggio delle scuole medie, Cave",
    maps: "https://maps.app.goo.gl/WqX4xPUDS5wZcbtE8",
  },
  /* Scala usata negli annunci del gruppo. `tono` sceglie il colore. */
  difficolta: {
    facile: { label: "Facile", nota: "Adatta a tutti", tono: "facile" },
    intermedia: { label: "Intermedia", nota: "Serve un minimo di allenamento", tono: "intermedia" },
    impegnativa: { label: "Impegnativa", nota: "Per chi cammina spesso", tono: "impegnativa" },
  },
  regole: [
    { titolo: "Si entra dal gruppo", testo: "Ogni uscita viene annunciata nel gruppo WhatsApp Pe' Fratte, con ritrovo, orari e posizione della partenza. Per esserci basta scriverlo lì." },
    { titolo: "Due punti d'incontro", testo: "Per ogni uscita c'è un ritrovo a Cave, per chi parte con il gruppo, e l'inizio del sentiero, per chi arriva direttamente: scegli quello che ti è più comodo." },
    { titolo: "Ognuno è responsabile", testo: "Ciascun partecipante è responsabile della propria sicurezza, della valutazione del proprio stato fisico e del proprio equipaggiamento." },
  ],
  /* Galleria: foto e video delle uscite, raggruppati per uscita (`uscita`
     è l'`iso` della voce in EVENTI). File in public/pe-fratte/galleria/:
     - foto: `src` è il .jpg, accanto serve il .webp con lo stesso nome;
       `w`/`h` sono le dimensioni reali (evitano salti di layout)
     - video: brevi, senza audio (partono da soli in loop quando sono
       visibili), con `poster`; `largo: true` lo mette a tutta larghezza
     Solo materiale vero delle uscite. Con la lista vuota la sezione non compare. */
  galleria: [
    { uscita: "2026-11-14", tipo: "video", largo: true, src: "/pe-fratte/galleria/lupone-drone.mp4", poster: "/pe-fratte/galleria/lupone-drone-poster.jpg", w: 848, h: 478, alt: "Il drone riprende dall'alto il gruppo che saluta sul crinale pietroso del Monte Lupone, poi sale sopra la faggeta e le nuvole" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-vetta-gruppo.jpg", w: 1200, h: 900, alt: "Foto di gruppo accanto alla croce di vetta del Monte Lupone, avvolta nella nebbia" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-cavalli.jpg", w: 1200, h: 900, alt: "Un cavallo bianco e un puledro nero sul pianoro verde, sotto le colline d'autunno e un cielo di nuvole" },
    { uscita: "2026-11-14", tipo: "video", src: "/pe-fratte/galleria/lupone-pianoro.mp4", poster: "/pe-fratte/galleria/lupone-pianoro-poster.jpg", w: 848, h: 478, alt: "Il drone vola basso sul pianoro mentre il sole del mattino accende le colline" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-salto.jpg", w: 900, h: 1200, alt: "Due escursionisti saltano sul prato del pianoro, con le nuvole alle spalle" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-faggeta.jpg", w: 900, h: 1200, alt: "Un escursionista cammina da solo nella faggeta gialla, sul sentiero coperto di foglie" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-fungo.jpg", w: 900, h: 1200, alt: "Un fungo dal cappello sottile spunta tra le foglie arancioni della faggeta" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-tronco-gruppo.jpg", w: 1200, h: 900, alt: "Il gruppo in posa su un grande tronco caduto nella faggeta, chi seduto e chi con le braccia al cielo" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-muretto.jpg", w: 900, h: 1200, alt: "Tre escursionisti si affacciano da un muretto a secco, con la nebbia dietro" },
    { uscita: "2026-11-14", tipo: "video", src: "/pe-fratte/galleria/lupone-cavalli-clip.mp4", poster: "/pe-fratte/galleria/lupone-cavalli-clip-poster.jpg", w: 848, h: 478, alt: "Il cavallo bianco e il puledro nero davanti alla videocamera, sul pianoro al sole" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-acrobazie.jpg", w: 900, h: 1200, alt: "Due escursionisti fanno acrobazie su un tronco coperto di muschio, tra i faggi gialli" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-nebbia.jpg", w: 1200, h: 900, alt: "Il gruppo sale tra le rocce verso la vetta, dentro la nebbia" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-cappuccio.jpg", w: 675, h: 1200, alt: "Selfie nel freddo: lei col cappuccio e il pollice alzato, lui con la lingua di fuori" },
    { uscita: "2026-11-14", tipo: "video", src: "/pe-fratte/galleria/lupone-quaderno.mp4", poster: "/pe-fratte/galleria/lupone-quaderno-poster.jpg", w: 848, h: 478, alt: "In vetta si cammina verso le nuvole, poi il quaderno di vetta con la scritta Pe' Fratte e la data 14/11/26" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-tronco-saluto.jpg", w: 1200, h: 900, alt: "Due escursionisti salutano seduti su un tronco nella faggeta" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-fila.jpg", w: 1200, h: 900, alt: "Il gruppo in fila su un tronco caduto nel bosco, tra le foglie gialle" },
    { uscita: "2026-11-14", tipo: "foto", src: "/pe-fratte/galleria/lupone-selfie-faggeta.jpg", w: 1200, h: 900, alt: "Selfie con il gruppo che sorride nella faggeta d'autunno" },
    { uscita: "2026-11-08", tipo: "video", largo: true, src: "/pe-fratte/galleria/crepacuore-drone.mp4", poster: "/pe-fratte/galleria/crepacuore-drone-poster.jpg", w: 848, h: 478, alt: "Il drone riprende dall'alto il gruppo con lo striscione Pe' Fratte sulla cresta del Monte Crepacuore, poi si allontana verso le nuvole" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-vetta-gruppo.jpg", w: 900, h: 1200, alt: "Foto di gruppo in vetta al Monte Crepacuore accanto alla croce con le bandierine, con lo striscione Pe' Fratte e i cani" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-valle.jpg", w: 1200, h: 904, alt: "Le nuvole scendono sulla valle coperta di faggete arancioni e rosse d'autunno" },
    { uscita: "2026-11-08", tipo: "video", src: "/pe-fratte/galleria/crepacuore-fila.mp4", poster: "/pe-fratte/galleria/crepacuore-fila-poster.jpg", w: 540, h: 960, alt: "Il gruppo in fila sul sentiero di cresta tra le rocce, con le nuvole che salgono dalla valle" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-partenza.jpg", w: 1200, h: 900, alt: "Il gruppo parte da Campocatino accanto agli impianti di risalita, con le prime chiazze di neve" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-croce.jpg", w: 900, h: 1200, alt: "Due escursionisti si arrampicano sulla croce di vetta, uno appeso a testa in giù, sotto il cielo blu" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-neve.jpg", w: 903, h: 1200, alt: "La prima neve sul crinale, sotto un cielo pieno di nuvole a pecorelle" },
    { uscita: "2026-11-08", tipo: "video", src: "/pe-fratte/galleria/crepacuore-cresta-nuvole.mp4", poster: "/pe-fratte/galleria/crepacuore-cresta-nuvole-poster.jpg", w: 848, h: 478, alt: "Il drone sorvola la cresta erbosa mentre le nuvole la avvolgono da un lato" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-rocce.jpg", w: 900, h: 1200, alt: "Due escursioniste superano un passaggio tra le rocce aiutandosi con le mani" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-moka.jpg", w: 1200, h: 1180, alt: "La moka del caffè appoggiata tra le pietre in vetta, con le montagne e le nuvole sullo sfondo" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-cresta.jpg", w: 1200, h: 903, alt: "Gli escursionisti scendono lungo la cresta verso le montagne coperte di nuvole" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-cane.jpg", w: 855, h: 1200, alt: "Un cane lupo con il guinzaglio in posa su una roccia, con le nuvole alle spalle" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-striscione.jpg", w: 1200, h: 900, alt: "Un gruppo di escursionisti sorride con lo striscione Pe' Fratte davanti alla croce di vetta" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-nuvole.jpg", w: 904, h: 1200, alt: "Una nuvola scavalca la cresta rocciosa e scende sull'altro versante" },
    { uscita: "2026-11-08", tipo: "video", src: "/pe-fratte/galleria/crepacuore-muso.mp4", poster: "/pe-fratte/galleria/crepacuore-muso-poster.jpg", w: 640, h: 480, alt: "Il cane lupo avvicina il muso alla videocamera sul prato" },
    { uscita: "2026-11-08", tipo: "foto", src: "/pe-fratte/galleria/crepacuore-brindisi.jpg", w: 1200, h: 900, alt: "Il gruppo brinda al tavolo di un bar, sorridendo verso la fotocamera" },
    { uscita: "2026-10-18", tipo: "video", largo: true, src: "/pe-fratte/galleria/autore-crinale.mp4", poster: "/pe-fratte/galleria/autore-crinale-poster.jpg", w: 848, h: 478, alt: "Un'escursionista con la giacca rossa e il cane camminano sul crinale tra i faggi d'autunno, con le valli dei Monti Simbruini sullo sfondo" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-vetta-gruppo.jpg", w: 1200, h: 900, alt: "Foto di gruppo in vetta al Monte Autore sotto la croce, con lo striscione Pe' Fratte e i cani" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-laghetto.jpg", w: 900, h: 1200, alt: "Il laghetto nel bosco con la faggeta autunnale che si specchia nell'acqua" },
    { uscita: "2026-10-18", tipo: "video", src: "/pe-fratte/galleria/autore-bosco.mp4", poster: "/pe-fratte/galleria/autore-bosco-poster.jpg", w: 832, h: 464, alt: "Un momento di gioco nella faggeta: un escursionista salta tra gli alberi, con il cane in primo piano" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-striscione.jpg", w: 1200, h: 900, alt: "Un escursionista regge lo striscione Pe' Fratte sul crinale, con le montagne e i boschi d'autunno alle spalle" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-faggeta.jpg", w: 900, h: 1200, alt: "La strada sterrata che entra nella faggeta, tra alberi arancioni e cielo limpido" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-tra-i-faggi.jpg", w: 900, h: 1200, alt: "Il gruppo in posa nella faggeta, tra foglie secche e tronchi, con i cani" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-partenza.jpg", w: 1200, h: 900, alt: "Il gruppo parte a piedi dal piazzale di Campo dell'Osso sotto il cielo azzurro" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-verso-la-cima.jpg", w: 1200, h: 900, alt: "Gli escursionisti salgono il prato verso la cima, sotto i rami dorati di un faggio" },
    { uscita: "2026-10-18", tipo: "video", src: "/pe-fratte/galleria/autore-valle.mp4", poster: "/pe-fratte/galleria/autore-valle-poster.jpg", w: 540, h: 960, alt: "Panoramica verticale sulle valli dei Monti Simbruini vista dalla cima" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-panorama.jpg", w: 1200, h: 900, alt: "Le valli e le creste dei Simbruini viste dall'alto, sotto le nuvole" },
    { uscita: "2026-10-18", tipo: "video", src: "/pe-fratte/galleria/autore-vetta.mp4", poster: "/pe-fratte/galleria/autore-vetta-poster.jpg", w: 848, h: 478, alt: "Il gruppo con lo striscione Pe' Fratte sotto la croce di vetta" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-pranzo.jpg", w: 1200, h: 900, alt: "Pranzo al sacco seduti sulle rocce, con i boschi d'autunno e le colline davanti" },
    { uscita: "2026-10-18", tipo: "foto", src: "/pe-fratte/galleria/autore-compagni.jpg", w: 900, h: 1200, alt: "Un escursionista sorride abbracciato a un cane, sotto gli alberi d'autunno" },
    { uscita: "2026-10-03", tipo: "video", largo: true, src: "/pe-fratte/galleria/cavo-drone.mp4", poster: "/pe-fratte/galleria/cavo-drone-poster.jpg", w: 848, h: 478, alt: "Il drone si alza dal gruppo con lo striscione Pe' Fratte, sorvola la cima del Monte Cavo e scopre i laghi sotto" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-vetta-striscione.jpg", w: 1200, h: 904, alt: "Foto di gruppo in cima al Monte Cavo con lo striscione Pe' Fratte e la pianura sullo sfondo" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-lago.jpg", w: 1200, h: 900, alt: "Il lago vulcanico visto dall'alto tra i boschi dei Castelli Romani" },
    { uscita: "2026-10-03", tipo: "video", src: "/pe-fratte/galleria/cavo-bosco-cane.mp4", poster: "/pe-fratte/galleria/cavo-bosco-cane-poster.jpg", w: 540, h: 960, alt: "Il gruppo sale in fila nel bosco, con un cane tra gli escursionisti" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-scultura-gruppo.jpg", w: 900, h: 1200, alt: "Un gruppo di escursionisti davanti a una grande scultura di legno lungo il sentiero" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-testa-pietra.jpg", w: 1200, h: 900, alt: "Escursionisti attorno a un grande masso scolpito a forma di testa nel bosco" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-bosco-fila.jpg", w: 904, h: 1200, alt: "Il gruppo con gli zaini in spalla, visto di spalle, sul sentiero nel bosco" },
    { uscita: "2026-10-03", tipo: "video", src: "/pe-fratte/galleria/cavo-belvedere-lago.mp4", poster: "/pe-fratte/galleria/cavo-belvedere-lago-poster.jpg", w: 540, h: 960, alt: "Escursionisti al belvedere con il lago sotto la collina" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-volto-legno.jpg", w: 900, h: 1200, alt: "Il volto della scultura di legno, fatta di rami intrecciati, tra gli alberi" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-selfie-vetta.jpg", w: 1200, h: 900, alt: "Selfie di gruppo sorridente in cima, con tutti gli altri alle spalle" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-lupo.jpg", w: 900, h: 1200, alt: "La sagoma di un lupo in metallo lungo il sentiero nel bosco" },
    { uscita: "2026-10-03", tipo: "video", src: "/pe-fratte/galleria/cavo-riscaldamento.mp4", poster: "/pe-fratte/galleria/cavo-riscaldamento-poster.jpg", w: 960, h: 720, alt: "Il gruppo fa riscaldamento nel piazzale prima della partenza" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-cane-lupo.jpg", w: 1200, h: 900, alt: "Un escursionista seduto accanto a un cane lupo, vicino a una piccola cappella azzurra" },
    { uscita: "2026-10-03", tipo: "foto", src: "/pe-fratte/galleria/cavo-belvedere.jpg", w: 1200, h: 904, alt: "Il gruppo affacciato alla ringhiera del belvedere, con i laghi all'orizzonte" },
    { uscita: "2026-09-26", tipo: "foto", largo: true, src: "/pe-fratte/galleria/gennaro-gruppo-bosco.jpg", w: 1200, h: 904, alt: "Foto di gruppo seduti su un tronco nella faggeta del Monte Gennaro" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-vetta-gruppo.jpg", w: 904, h: 1200, alt: "Il gruppo sul basamento di pietra in vetta al Monte Gennaro" },
    { uscita: "2026-09-26", tipo: "video", src: "/pe-fratte/galleria/gennaro-bosco-fila.mp4", poster: "/pe-fratte/galleria/gennaro-bosco-fila-poster.jpg", w: 540, h: 960, alt: "Il gruppo in fila tra i faggi lungo il sentiero" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-tronchi.jpg", w: 1200, h: 904, alt: "Escursionisti in piedi sui tronchi caduti nel bosco" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-croce-bandiera.jpg", w: 904, h: 1200, alt: "La croce di vetta con la bandiera italiana e i monti sullo sfondo" },
    { uscita: "2026-09-26", tipo: "video", src: "/pe-fratte/galleria/gennaro-cavallo-carezze.mp4", poster: "/pe-fratte/galleria/gennaro-cavallo-carezze-poster.jpg", w: 960, h: 720, alt: "Una ragazza accarezza un cavallo al pascolo sotto gli alberi" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-selfie-gruppo.jpg", w: 900, h: 1200, alt: "Selfie di gruppo sorridente lungo la salita" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-cavallo.jpg", w: 1200, h: 900, alt: "Un escursionista accanto a un cavallo al pascolo" },
    { uscita: "2026-09-26", tipo: "video", src: "/pe-fratte/galleria/gennaro-pianoro.mp4", poster: "/pe-fratte/galleria/gennaro-pianoro-poster.jpg", w: 540, h: 960, alt: "Il gruppo attraversa il pianoro erboso sotto il cielo blu" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-vacche-pianoro.jpg", w: 1200, h: 904, alt: "Vacche maremmane al pascolo nel pianoro" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-pausa-panorama.jpg", w: 1200, h: 675, alt: "Pausa sulle rocce con la vista sulla valle e sui monti" },
    { uscita: "2026-09-26", tipo: "foto", src: "/pe-fratte/galleria/gennaro-bosco-cammino.jpg", w: 1200, h: 900, alt: "Il gruppo cammina nella faggeta con gli zaini in spalla" },
    { uscita: "2026-09-26", tipo: "video", src: "/pe-fratte/galleria/gennaro-vetta-saluti.mp4", poster: "/pe-fratte/galleria/gennaro-vetta-saluti-poster.jpg", w: 848, h: 480, alt: "Il gruppo saluta dalla vetta del Monte Gennaro" },
    { uscita: "2026-09-19", tipo: "video", largo: true, src: "/pe-fratte/galleria/scalambra-drone.mp4", poster: "/pe-fratte/galleria/scalambra-drone-poster.jpg", w: 848, h: 478, alt: "Il gruppo in vetta al Monte Scalambra ripreso dal drone, con la valle sotto" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-gruppo-panchina.jpg", w: 1200, h: 904, alt: "Foto di gruppo sulla panchina gigante in cima al Monte Scalambra" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-bosco-gruppo.jpg", w: 900, h: 1200, alt: "Il gruppo cammina nel bosco di faggi, visto di spalle" },
    { uscita: "2026-09-19", tipo: "video", src: "/pe-fratte/galleria/scalambra-bosco-salita.mp4", poster: "/pe-fratte/galleria/scalambra-bosco-salita-poster.jpg", w: 464, h: 832, alt: "Salita nel bosco lungo il sentiero" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-sentiero-valle.jpg", w: 904, h: 1200, alt: "Tre escursionisti sul sentiero, con la valle alle spalle" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-crinale.jpg", w: 904, h: 1200, alt: "Il gruppo risale il crinale verso la cima" },
    { uscita: "2026-09-19", tipo: "video", src: "/pe-fratte/galleria/scalambra-mucche.mp4", poster: "/pe-fratte/galleria/scalambra-mucche-poster.jpg", w: 540, h: 960, alt: "Mucche al pascolo lungo la strada verso la cima" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-rocce.jpg", w: 904, h: 1200, alt: "Escursionisti tra le rocce sopra il paese" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-salita-cane.jpg", w: 904, h: 1200, alt: "Salita sulla scalinata verso la vetta, con un cane in primo piano" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-scalinata-vetta.jpg", w: 904, h: 1200, alt: "Gli ultimi gradini verso la statua in cima" },
    { uscita: "2026-09-19", tipo: "video", src: "/pe-fratte/galleria/scalambra-vetta-gruppo.mp4", poster: "/pe-fratte/galleria/scalambra-vetta-gruppo-poster.jpg", w: 960, h: 540, alt: "Il gruppo saluta dalla vetta" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-sasso-1420.jpg", w: 904, h: 1200, alt: "Il sasso dipinto con la scritta Monte Scalambra 1420 metri" },
    { uscita: "2026-09-19", tipo: "foto", src: "/pe-fratte/galleria/scalambra-panorama.jpg", w: 1200, h: 904, alt: "Panorama dalla cima sulla valle e sui monti" },
  ],
};

/* Quaderno degli esperimenti: eventi e progetti.
   `iso` è la data (di fine, per eventi su più giorni) in formato
   AAAA-MM-GG: dopo quel giorno l'evento passa da solo tra i conclusi.
   `gruppo` (facoltativo) è il simbolo di un gruppo in COMMUNITY. */
export const EVENTI = [
  /* Le uscite di Pe' Fratte (gruppo "Pf") hanno in più la scheda
     `percorso`, letta dalla pagina /pe-fratte/. Campi tutti facoltativi:
     quelli assenti non vengono mostrati (mai inventare dati di un
     sentiero). `difficolta` è una chiave di PE_FRATTE.difficolta.
     `partecipazione` (es. "Gratuita" o una quota) vale per la singola
     uscita: le condizioni possono cambiare da un'uscita all'altra.
     `dal` (facoltativo) serve quando il giorno non è ancora deciso: `dal`
     è il sabato e `iso` la domenica del weekend, e il conto alla rovescia
     arriva al weekend invece di fingere un giorno preciso. Deciso il
     giorno, si aggiornano `iso` e `date` e si toglie `dal`. */
  {
    iso: "2026-09-19", date: "Sabato 19 settembre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Scalambra",
    desc: "La prima uscita della community trekking: 6,3 km e 270 m di dislivello da Serrone, adatta a tutti.",
    percorso: {
      zona: "Serrone",
      difficolta: "facile",
      partecipazione: "Gratuita",
      km: "6,3",
      dislivello: "270",
      durata: "2–3 h",
      ritrovoOra: "08:30",
      partenzaOra: "09:30",
      partenzaMaps: "https://maps.app.goo.gl/AcmZktbCA8rkhuaH9",
      programma: "Saliamo insieme verso la cima, pranzo al sacco panoramico tutti insieme e poi rientro con calma.",
      portare: ["Scarpe da trekking o trail", "Pranzo al sacco", "Giacca antipioggia", "Scorta d'acqua"],
    },
  },
  {
    iso: "2026-09-26", date: "Sabato 26 settembre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Gennaro",
    desc: "Seconda uscita: 9,4 km e 410 m di dislivello da Palombara. Ritrovo a Cave alle 08:15, partecipazione gratuita.",
    percorso: {
      zona: "Palombara Sabina",
      difficolta: "intermedia",
      partecipazione: "Gratuita",
      km: "9,4",
      dislivello: "410",
      durata: "3–4 h",
      ritrovoOra: "08:15",
      partenzaOra: "09:30",
      partenzaMaps: "https://maps.app.goo.gl/yvbj2twsXchqBSdbA",
      programma: "Saliamo insieme verso la cima, pranzo al sacco panoramico tutti insieme e poi rientro con calma. Per chi vuole, al ritorno ricarica di zuccheri da “Le Dolci Tentazioni” a Palombara.",
      portare: ["Scarpe da trekking o trail", "Pranzo al sacco", "Scorta d'acqua"],
    },
  },
  {
    iso: "2026-10-10", date: "Sabato 10 ottobre",
    title: "In Vino Veritas",
    desc: "Una degustazione alla scoperta delle cantine vitivinicole del territorio, con cibo e intrattenimento. Piazza Giuseppe Garibaldi, dalle 18.30.",
    /* In primo piano nella hero finché l'evento è in arrivo (vedi HERO_EVENTI) */
    evidenza: {
      stile: "in-vino-veritas",
      grande: true,
      ora: "dalle 18.30",
      luogo: "Piazza Giuseppe Garibaldi",
      lead: "Una degustazione alla scoperta delle cantine vitivinicole del territorio, con cibo e intrattenimento.",
      titoloImg: "/eventi/in-vino-veritas/titolo",
      video: "/eventi/in-vino-veritas/brindisi.mp4",
      poster: "/eventi/in-vino-veritas/brindisi-poster",
      videoAlt: "Due ragazze raggiungono un tavolo apparecchiato nella piazza di Cave e brindano con il vino rosso",
    },
  },
  {
    iso: "2026-10-03", date: "Sabato 3 ottobre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Cavo",
    desc: "Terza uscita: 9,5 km e 310 m di dislivello a Rocca di Papa, con pranzo al sacco vista sui laghi di Albano e Nemi. Ritrovo a Cave alle 08:15, partecipazione gratuita.",
    percorso: {
      zona: "Rocca di Papa",
      difficolta: "intermedia",
      partecipazione: "Gratuita",
      km: "9,5",
      dislivello: "310",
      durata: "3–3:30 h",
      ritrovoOra: "08:15",
      partenzaOra: "09:30",
      partenzaMaps: "https://maps.app.goo.gl/66ecrLDauJQbF4KP7",
      programma: "Saliamo insieme verso la cima, pranzo al sacco con vista panoramica sui laghi di Albano e Nemi e poi rientro con calma. Lungo il percorso ci fermiamo a vedere le installazioni del “Museo Diffuso del Bosco”, visitabile gratuitamente fino al 25 ottobre.",
      portare: ["Scarpe da trekking o trail", "Pranzo al sacco", "Scorta d'acqua"],
    },
    evidenza: { stile: "pe-fratte", numeroUscita: 3 },
  },
  {
    iso: "2026-10-18", date: "Domenica 18 ottobre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Autore",
    desc: "Quarta uscita: anello di 10,3 km e 400 m di dislivello da Campo dell'Osso fino ai 1.854 m della vetta, nei Monti Simbruini. Ritrovo a Cave alle 08:00, partecipazione gratuita.",
    percorso: {
      zona: "Campo dell'Osso, Subiaco",
      difficolta: "intermedia",
      partecipazione: "Gratuita",
      km: "10,3",
      dislivello: "400",
      durata: "3:30 h",
      ritrovoOra: "08:00",
      partenzaOra: "09:30",
      /* Coordinate del parcheggio di partenza, dal tracciato Komoot */
      partenzaMaps: "https://www.google.com/maps/search/?api=1&query=41.947612,13.166776",
      programma: "Anello da Campo dell'Osso: saliamo insieme tra le faggete dei Monti Simbruini, passiamo dall'acero monumentale e arriviamo in vetta al Monte Autore, a 1.854 m, la cima più alta raggiunta finora da Pe' Fratte. Pranzo al sacco tutti insieme e poi rientro con calma al parcheggio.",
      portare: ["Scarpe da trekking o trail", "Pranzo al sacco", "Giacca antivento e uno strato caldo", "Scorta d'acqua"],
    },
    evidenza: { stile: "pe-fratte", numeroUscita: 4 },
  },
  /* Le tre mete di novembre, scelte con il sondaggio (vedi
     src/pe-fratte/sondaggio.config.js). Dati del carosello pubblicato il
     22 ottobre; finché il giorno non è deciso nel gruppo l'uscita resta sul
     weekend (`dal`) senza ritrovo né orari. Il Crepacuore è fatto: giorno,
     ritrovo e partenza sono quelli della storia dell'uscita. */
  {
    iso: "2026-11-08", date: "Domenica 8 novembre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Crepacuore",
    desc: "Quinta uscita, scelta da voi nel sondaggio: 10,9 km e 460 m di dislivello da Campocatino fino alla croce di vetta, sui Monti Ernici. Ritrovo a Cave alle 07:45, partecipazione gratuita.",
    percorso: {
      zona: "Campocatino, Guarcino",
      difficolta: "intermedia",
      partecipazione: "Gratuita",
      km: "10,9",
      dislivello: "460",
      durata: "3:35 h",
      ritrovoOra: "07:45",
      partenzaOra: "09:30",
      programma: "Partenza da Campocatino e su per i Monti Ernici, tra la prima neve e le nuvole che salgono dalla valle, fino alla croce di vetta del Monte Crepacuore. Pranzo al sacco in cima, la moka per il caffè e poi rientro con calma.",
      portare: ["Scarpe da trekking o trail", "Pranzo al sacco", "Giacca antivento e uno strato caldo", "Scorta d'acqua"],
    },
    evidenza: { stile: "pe-fratte", numeroUscita: 5 },
  },
  /* Annunciata sul Monte Semprevisa; per il maltempo si è fatto il piano B
     sul Monte Lupone. `invece` tiene la meta annunciata: nella pagina e
     nella tessera compare barrata, come nel reel. Dati dal percorso Komoot
     "Da Campo di Segni a Monte Lupone - giro ad anello". */
  {
    iso: "2026-11-14", date: "Sabato 14 novembre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Lupone",
    invece: "Monte Semprevisa",
    desc: "Sesta uscita: doveva essere il Monte Semprevisa, ma il meteo ha cambiato idea e noi con lui. Piano B: l'anello da Campo di Segni fino in vetta al Monte Lupone, 9,7 km e 520 m di dislivello sui Monti Lepini.",
    percorso: {
      zona: "Campo di Segni, Monti Lepini",
      difficolta: "intermedia",
      km: "9,7",
      dislivello: "520",
    },
    evidenza: { stile: "pe-fratte", numeroUscita: 6 },
  },
  /* Spostato dal 21–22 al 28–29 novembre (annunciato nel reel del Lupone);
     deciso il giorno: domenica 29 */
  {
    iso: "2026-11-29", date: "Domenica 29 novembre", gruppo: "Pf",
    title: "Pe' Fratte: Monte Redentore",
    desc: "Settima uscita, scelta da voi nel sondaggio: l'anello corto, 9,4 km e 490 m di dislivello vicino a Formia. Ritrovo e orari arrivano nel gruppo.",
    percorso: {
      zona: "Fossa Massaraccio, Formia",
      difficolta: "intermedia",
      km: "9,4",
      dislivello: "490",
      durata: "3:14 h",
    },
    evidenza: { stile: "pe-fratte", numeroUscita: 7 },
  },
  /* Speciale Natale, come la storia IG "Pranzo di Natale" del 22 novembre:
     stile "pe-fratte-natale" (verde abete, neve, slitta, calendario rosso;
     vedi CartaNatale in Hero.jsx). Meta, ritrovo, orari e quota del pranzo
     non sono ancora usciti, quindi niente `percorso`: si legge solo la
     descrizione. Quando escono, i dati vanno in `percorso`; la meta si può
     aggiungere nella descrizione e in `percorso.zona`. */
  {
    iso: "2026-12-05", date: "Sabato 5 dicembre", gruppo: "Pf",
    title: "Pe' Fratte: Trekking + pranzo",
    natale: true,
    desc: "Ottava uscita, speciale Natale: un trekking leggero, poi concludiamo l'anno a tavola, tutti insieme. Meta, ritrovo, orari e costo del pranzo arrivano a breve nel gruppo.",
    evidenza: {
      stile: "pe-fratte-natale",
      numeroUscita: 8,
      titolo: ["Trekking", "+ pranzo"],
      foto: "/pe-fratte/natale/vetta-gruppo",
      fotoAlt: "Il gruppo Pe' Fratte in vetta al Monte Crepacuore con lo striscione, i cani e la croce sullo sfondo",
    },
  },
  { iso: "2026-08-18", date: "Martedì 18 agosto", title: "Cinema sotto le stelle: Il sorpasso", desc: "Ultima serata della rassegna, giardino di Liberty Photo, ore 21:15. Ingresso gratuito." },
  { iso: "2026-08-11", date: "Martedì 11 agosto", title: "Cinema sotto le stelle: Un sacco bello", desc: "Proiezione all'aperto nel giardino di Liberty Photo, Piazza Guglielmo Marconi 8, ore 21:15. Ingresso gratuito." },
  { iso: "2026-07-28", date: "Martedì 28 luglio", title: "Cinema sotto le stelle: Mediterraneo", desc: "Il capolavoro Premio Oscar di Gabriele Salvatores, nel giardino di Liberty Photo, ore 21:15. Ingresso gratuito." },
  { iso: "2026-07-14", date: "Martedì 14 luglio", title: "Cinema sotto le stelle: L'incredibile storia dell'Isola delle Rose", desc: "Proiezione all'aperto nel giardino di Liberty Photo, Piazza Guglielmo Marconi 8, ore 21:15. Ingresso gratuito." },
  { iso: "2026-06-14", date: "5–14 giugno", title: "Cave League 2026", desc: "Il torneo tra i rioni di Cave si è chiuso con la Super Bowl Night finale e le premiazioni all'Anfiteatro del Calcio." },
];

export const CAVE_LEAGUE = {
  kicker: "Elemento 06 · L'esperimento più esplosivo",
  edition: "Edizione 2026 · 5–14 giugno · Anfiteatro del Calcio",
  /* Riassunto dell'evento (dati reali dal torneo 2026) */
  /* I numeri vivono nelle statistiche qui sotto: il recap racconta,
     non ripete. */
  recap:
    "Dieci giorni all'Anfiteatro, le squadre schierate una contro l'altra e una piazza che non ha mai smesso di tifare: la Cave League ha acceso l'estate di Cave.",

  /* Podio finale 2026 */
  podium: {
    title: "L'albo d'oro 2026",
    places: [
      {
        rank: 1,
        medal: "Campione",
        team: "REAL MADRINK",
        color: "#CCFF00",
        detail: "Finale vinta 5–2 su La Pizzicata",
      },
      {
        rank: 2,
        medal: "Finalista",
        team: "LA PIZZICATA",
        color: "#4169E1",
        detail: "Sconfitta in finale il 14 giugno",
      },
      {
        rank: 3,
        medal: "Terzo posto",
        team: "ATLETICO GIGLIETTO",
        color: "#98FF98",
        detail: "Finalina vinta 13–9 su Ocho Ar Mocho",
      },
    ],
    topScorer: { name: "Francesco di Santo", team: "Ocho Ar Mocho", goals: 28 },
  },

  stats: [
    { value: 12, suffix: "", label: "Squadre" },
    { value: 158, suffix: "", label: "Giocatori" },
    { value: 32, suffix: "", label: "Partite" },
    { value: 508, suffix: "", label: "Gol segnati" },
  ],

  /* Link al sito dedicato (l'app montata su /league/) */
  siteUrl: "/league/",
  siteCta: "Entra nella Cave League",
  siteNote: "Il podio finale e i marcatori del torneo, in un'unica pagina dedicata.",

  /* Foto della finalissima (dal Drive dell'associazione, cartella
     CaveLeague 2K26 › DAY 10 › Finalissima). Sono in public/league-foto/. */
  photos: [
    { src: "/league-foto/finale-1.jpg", caption: "La finalissima" },
    { src: "/league-foto/finale-5.jpg", caption: "In campo" },
    { src: "/league-foto/finale-9.jpg", caption: "Il pubblico" },
    { src: "/league-foto/finale-13.jpg", caption: "L'Anfiteatro" },
    { src: "/league-foto/finale-17.jpg", caption: "La sfida" },
    { src: "/league-foto/finale-21.jpg", caption: "Cuore e grinta" },
    { src: "/league-foto/finale-25.jpg", caption: "Momenti di gioco" },
    { src: "/league-foto/finale-29.jpg", caption: "Sotto i riflettori" },
    { src: "/league-foto/finale-33.jpg", caption: "La tensione" },
    { src: "/league-foto/finale-37.jpg", caption: "L'ultimo atto" },
    { src: "/league-foto/finale-41.jpg", caption: "La festa" },
    { src: "/league-foto/finale-45.jpg", caption: "Fuochi sul campo" },
    { src: "/league-foto/finale-48.jpg", caption: "I campioni" },
    { src: "/league-foto/finale-50.jpg", caption: "Notte da ricordare" },
  ],
};

/* ARCHIVIO: gli esperimenti conclusi, con le foto vere di ciascuno.
   Compare nella sezione Eventi, sotto "In arrivo": un menu per
   esperimento e, per ognuno, il racconto, le date passate e le foto.
   - `prefisso`: le voci di EVENTI il cui titolo inizia così finiscono
     qui quando sono passate (nella lista si legge la parte dopo i due
     punti). Una voce compare solo se ha almeno una data conclusa; le
     voci si ordinano da sole, la più recente per prima.
   - `simbolo` e `copertina` disegnano la tessera del menu (copertina
     4:3, 640×480); `unita` dà il conteggio sulla tessera ("7 uscite")
     quando le date sono più d'una.
   - `foto`: file in public/archivio/<id>/ (.jpg + .webp accanto),
     `w`/`h` reali. Le prime 6 sono visibili, le altre con "Vedi tutte".
   - `video`: clip breve senza audio, parte da sola quando è visibile.
   Solo materiale vero dell'evento: niente foto di repertorio. */
const fotoPf = (src) => {
  const f = PE_FRATTE.galleria.find((m) => m.src === src);
  return { src: f.src, w: f.w, h: f.h, alt: f.alt };
};

export const ARCHIVIO = [
  {
    id: "pe-fratte",
    simbolo: "Pf",
    copertina: "/archivio/pe-fratte/copertina.jpg",
    unita: "uscite",
    nome: "Pe' Fratte",
    prefisso: "Pe' Fratte",
    periodo: "Da settembre 2026",
    racconto: "La comunità trekking di Cave Lab: camminate di gruppo, senza fretta, sui monti del Lazio e dintorni. Una foto per uscita, le altre sono nella pagina di Pe' Fratte.",
    foto: [
      fotoPf("/pe-fratte/galleria/lupone-vetta-gruppo.jpg"),
      fotoPf("/pe-fratte/galleria/crepacuore-vetta-gruppo.jpg"),
      fotoPf("/pe-fratte/galleria/autore-vetta-gruppo.jpg"),
      fotoPf("/pe-fratte/galleria/cavo-vetta-striscione.jpg"),
      fotoPf("/pe-fratte/galleria/gennaro-gruppo-bosco.jpg"),
      fotoPf("/pe-fratte/galleria/scalambra-gruppo-panchina.jpg"),
    ],
    link: { href: "/pe-fratte/#galleria", label: "Tutte le foto delle uscite" },
  },
  {
    id: "in-vino-veritas",
    simbolo: "Iv",
    copertina: "/archivio/in-vino-veritas/copertina.jpg",
    nome: "In Vino Veritas",
    prefisso: "In Vino Veritas",
    periodo: "Sabato 10 ottobre 2026",
    racconto: "Una sera di degustazione in Piazza Giuseppe Garibaldi con tre cantine del territorio, Tre D, Casale San Paolo e Azienda Agricola Neri, la cucina e un DJ set in piazza.",
    foto: [
      { src: "/archivio/in-vino-veritas/ivv-01.jpg", w: 1400, h: 936, alt: "Piazza Garibaldi piena di gente la sera, tra i gazebo e le facciate del paese vecchio" },
      { src: "/archivio/in-vino-veritas/ivv-02.jpg", w: 1400, h: 936, alt: "Un tavolo di amici sotto il gazebo alza i calici, sulla tovaglia a quadri rossi" },
      { src: "/archivio/in-vino-veritas/ivv-03.jpg", w: 936, h: 1400, alt: "Le bottiglie delle cantine in fila sul banco con la tovaglia a quadri" },
      { src: "/archivio/in-vino-veritas/ivv-04.jpg", w: 936, h: 1400, alt: "In cucina si saltano le padelle sul fuoco, dietro la porta di un locale del centro" },
      { src: "/archivio/in-vino-veritas/ivv-05.jpg", w: 1400, h: 936, alt: "Due ragazze si abbracciano e fanno una smorfia con il calice in mano" },
      { src: "/archivio/in-vino-veritas/ivv-06.jpg", w: 1400, h: 936, alt: "Il DJ alla consolle davanti a un vecchio portone di legno" },
      { src: "/archivio/in-vino-veritas/ivv-07.jpg", w: 1400, h: 936, alt: "Le panche sotto i gazebo bianchi, sul selciato della piazza" },
      { src: "/archivio/in-vino-veritas/ivv-08.jpg", w: 1050, h: 1400, alt: "Un piatto con paccheri al sugo, spaghetti e polpette, appoggiato su un tavolo di legno" },
      { src: "/archivio/in-vino-veritas/ivv-09.jpg", w: 1400, h: 935, alt: "Un calice di rosso davanti al grembiule rosso di In Vino Veritas" },
      { src: "/archivio/in-vino-veritas/ivv-10.jpg", w: 1400, h: 936, alt: "Un ragazzo con il grembiule della serata saluta con la mano alzata e il calice nell'altra" },
      { src: "/archivio/in-vino-veritas/ivv-11.jpg", w: 936, h: 1400, alt: "Il cartello dipinto a mano della Cantina Tre D, con i tralci di vite" },
      { src: "/archivio/in-vino-veritas/ivv-12.jpg", w: 1400, h: 936, alt: "Selfie di quattro ragazzi sorridenti in piazza" },
    ],
  },
  {
    id: "cinema",
    simbolo: "Ci",
    copertina: "/archivio/cinema/copertina.jpg",
    unita: "serate",
    nome: "Cinema sotto le stelle",
    prefisso: "Cinema sotto le stelle",
    periodo: "Luglio e agosto 2026",
    racconto: "Quattro martedì d'estate, quattro film italiani all'aperto nel giardino di Liberty Photo. Ingresso gratuito.",
    video: { src: "/archivio/cinema/proiezione.mp4", poster: "/archivio/cinema/proiezione-poster.jpg", w: 720, h: 1280, alt: "Il pubblico seduto nel giardino davanti allo schermo, durante una proiezione serale" },
    foto: [
      { src: "/archivio/cinema/locandina-isola-delle-rose.jpg", w: 720, h: 1280, alt: "Locandina della serata del 14 luglio: L'incredibile storia dell'Isola delle Rose" },
      { src: "/archivio/cinema/locandina-mediterraneo.jpg", w: 720, h: 1280, alt: "Locandina della serata del 28 luglio: Mediterraneo" },
      { src: "/archivio/cinema/locandina-un-sacco-bello.jpg", w: 720, h: 1280, alt: "Locandina della serata dell'11 agosto: Un sacco bello" },
      { src: "/archivio/cinema/locandina-il-sorpasso.jpg", w: 720, h: 1280, alt: "Locandina della serata del 18 agosto: Il sorpasso" },
    ],
  },
  {
    id: "cave-league",
    simbolo: "Cl",
    copertina: "/archivio/cave-league/copertina.jpg",
    nome: "Cave League",
    prefisso: "Cave League",
    periodo: "5–14 giugno 2026",
    racconto: "Dieci giorni all'Anfiteatro del Calcio: il torneo tra i rioni di Cave, chiuso dalla Super Bowl Night e dalle premiazioni.",
    foto: [
      { src: "/archivio/cave-league/cl-01.jpg", w: 1400, h: 934, alt: "I campioni festeggiano a centrocampo con il trofeo, tra le fontane di scintille e i coriandoli" },
      { src: "/archivio/cave-league/cl-02.jpg", w: 1050, h: 1400, alt: "Gli spalti pieni al tramonto, sotto i pini, con il campo illuminato sullo sfondo" },
      { src: "/archivio/cave-league/cl-03.jpg", w: 931, h: 1400, alt: "Un giocatore in maglia gialla calcia il pallone sotto i riflettori" },
      { src: "/archivio/cave-league/cl-04.jpg", w: 1400, h: 933, alt: "Giocatori in maglia azzurra sul campo, con le gradinate piene di pubblico alle spalle" },
      { src: "/archivio/cave-league/cl-05.jpg", w: 1050, h: 1400, alt: "Il pubblico in piedi sugli spalti di notte, davanti al campo illuminato" },
      { src: "/archivio/cave-league/cl-06.jpg", w: 931, h: 1400, alt: "Un giocatore con la maglia rossa numero 6 sul campo al tramonto, con le montagne sullo sfondo" },
      { src: "/archivio/cave-league/cl-07.jpg", w: 933, h: 1400, alt: "Un giocatore in maglia azzurra colpisce il pallone al volo, con il pubblico sulle gradinate" },
      { src: "/archivio/cave-league/cl-08.jpg", w: 1050, h: 1400, alt: "Una partita nel tardo pomeriggio, con i pini sopra il campo e le ombre lunghe sull'erba" },
      { src: "/archivio/cave-league/cl-09.jpg", w: 1000, h: 666, alt: "La squadra vincitrice sdraiata e in posa sul campo, sotto i riflettori" },
      { src: "/archivio/cave-league/cl-10.jpg", w: 933, h: 1400, alt: "Un giocatore con la maglia numero 8 controlla il pallone davanti alla porta, con i ragazzi seduti sugli spalti" },
      { src: "/archivio/cave-league/cl-11.jpg", w: 1400, h: 931, alt: "Il pubblico seduto sulle gradinate di pietra dell'Anfiteatro" },
      { src: "/archivio/cave-league/cl-12.jpg", w: 933, h: 1400, alt: "Un'azione di gioco tra un giocatore in arancione e uno in azzurro, davanti agli spalti" },
    ],
    link: { href: "/league/", label: "Entra nella Cave League" },
  },
];
