/* OGGETTI IN VENDITA: il primo della lista compare per primo.
   tipo:    "sealed" | "singole" | "gradate" | "lotti"
   lingua:  "it" mostra la bandierina italiana
   prezzo:  numero in euro (es. 120), oppure null = "Prezzo in chat"
   venduto: true mostra l'etichetta "Venduto" e toglie il pulsante
   foto:    file nella cartella store/
   parole:  termini in più per la ricerca (non si vedono) */
const TELEGRAM = "miliard404";
const OGGETTI = [
  {
    id: "upc-charizard",
    tipo: "sealed",
    titolo: "Ultra Premium Collection Charizard",
    set: "Spada e Scudo",
    lingua: "it",
    prezzo: 390,
    venduto: false,
    foto: ["store/upc-charizard-1.webp", "store/upc-charizard-2.webp"],
    descrizione: "La UPC di Charizard dell'era Spada e Scudo.",
    contenuto: ["16 buste Spada e Scudo", "3 carte promo: Charizard V, VMAX e V ASTRO", "Tappetino e bustine protettive Charizard", "Dadi segnadanni, monete e segnalino V ASTRO", "Guida Spada e Scudo"],
    parole: "upc ultra premium collection sword shield box sigillato pokemon vstar"
  },
  {
    id: "zoroark-hisui-v-astro",
    tipo: "sealed",
    titolo: "Collezione Premium Zoroark di Hisui V ASTRO",
    set: "Spada e Scudo",
    lingua: "it",
    prezzo: 85,
    venduto: false,
    foto: ["store/zoroark-hisui-1.webp"],
    descrizione: "Collezione Premium dedicata a Zoroark di Hisui.",
    contenuto: ["2 carte promo: Zoroark di Hisui V e V ASTRO", "Carta gigante Zoroark di Hisui V ASTRO", "Buste di espansione Spada e Scudo", "Spilla di Zoroark di Hisui", "Segnalino V ASTRO"],
    parole: "hisuian zoroark vstar premium collection box sigillato pokemon origine perduta"
  }
];
