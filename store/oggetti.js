/* OGGETTI IN VENDITA: il primo della lista compare per primo.
   tipo:    "sealed" | "singole" | "gradate"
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
    prezzo: null,
    venduto: false,
    foto: ["store/upc-charizard-1.webp", "store/upc-charizard-2.webp"],
    descrizione: "La UPC di Charizard dell'era Spada e Scudo.",
    contenuto: ["16 buste Spada e Scudo", "3 carte promo: Charizard V, VMAX e VSTAR", "Tappetino e bustine protettive Charizard", "Dadi segnadanni, monete e segnalino VSTAR", "Guida Spada e Scudo"],
    parole: "upc ultra premium collection sword shield box sigillato pokemon"
  }
];
