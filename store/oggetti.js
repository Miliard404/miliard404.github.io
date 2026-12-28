/* OGGETTI IN VENDITA: il primo della lista compare per primo.
   id:      OBBLIGATORIO, unico, massimo 38 caratteri. Attiva da solo le statistiche dell'oggetto
            (Vista / Telegram / Video) e il suo link diretto. Non cambiarlo dopo: il conteggio ripartirebbe da zero.
   tipo:    "sealed" | "singole" | "gradate" | "lotti" | "accessori"
   lingua:  "it" = italiano, "jp" = giapponese, "cn" = cinese (mostra la bandierina)
   stato:   condizione, es. "Near Mint", "Played" (facoltativo)
   sfondo:  "scuro" per foto scattate su fondo scuro (facoltativo)
   prezzo:  numero in euro (es. 120 oppure 33.90, con il punto), oppure null = "Prezzo in chat"
   venduto: true mostra l'etichetta "Venduto" e toglie il pulsante
   foto:    file nella cartella store/
   video:   link a un video di apertura (facoltativo)
   parole:  termini in più per la ricerca (non si vedono) */
const TELEGRAM = "miliard404";
const OGGETTI = [
  {
    id: "upc-charizard",
    tipo: "sealed",
    titolo: "Ultra Premium Collection Charizard",
    set: "Spada e Scudo",
    lingua: "it",
    prezzo: 389.90,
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
    prezzo: 84.90,
    venduto: false,
    foto: ["store/zoroark-hisui-1.webp"],
    descrizione: "Collezione Premium dedicata a Zoroark di Hisui.",
    contenuto: ["2 carte promo: Zoroark di Hisui V e V ASTRO", "Carta gigante Zoroark di Hisui V ASTRO", "Buste di espansione Spada e Scudo", "Spilla di Zoroark di Hisui", "Segnalino V ASTRO"],
    parole: "hisuian zoroark vstar premium collection box sigillato pokemon origine perduta"
  },
  {
    id: "151-collezione-raccoglitore",
    tipo: "sealed",
    titolo: "151 Collezione con Raccoglitore",
    set: "Scarlatto e Violetto 151",
    lingua: "it",
    prezzo: 109.90,
    venduto: false,
    foto: ["store/151-raccoglitore-1.webp"],
    descrizione: "Collezione con raccoglitore dell'espansione Scarlatto e Violetto 151.",
    contenuto: ["1 raccoglitore 151 con Mew", "4 buste di espansione Scarlatto e Violetto 151"],
    parole: "binder collection album mew box sigillato pokemon scarlet violet"
  },
  {
    id: "151-collezione-poster",
    tipo: "sealed",
    titolo: "151 Collezione con Poster",
    set: "Scarlatto e Violetto 151",
    lingua: "it",
    prezzo: 44.90,
    venduto: false,
    foto: ["store/151-poster-1.webp"],
    descrizione: "Collezione con poster dell'espansione Scarlatto e Violetto 151.",
    contenuto: ["3 carte promo: Bulbasaur, Charmander e Squirtle", "1 poster", "3 buste di espansione Scarlatto e Violetto 151"],
    parole: "poster collection starter kanto box sigillato pokemon scarlet violet"
  },
  {
    id: "etb-destino-di-paldea",
    tipo: "sealed",
    titolo: "Set Allenatore Fuoriclasse Destino di Paldea",
    set: "Scarlatto e Violetto",
    lingua: "it",
    prezzo: 159.90,
    venduto: false,
    foto: ["store/etb-destino-paldea-1.webp"],
    descrizione: "ETB di Destino di Paldea con Mimikyu.",
    contenuto: ["9 buste di espansione Destino di Paldea", "1 carta promo", "65 bustine protettive", "Accessori di gioco"],
    parole: "etb elite trainer box paldean fates mimikyu box sigillato pokemon scarlet violet"
  },
  {
    id: "mini-tin-151-meowth-hitmonchan",
    tipo: "sealed",
    titolo: "Mini Tin 151 Meowth e Hitmonchan",
    set: "Scarlatto e Violetto 151",
    lingua: "it",
    prezzo: 33.90,
    venduto: false,
    foto: ["store/mini-tin-151-meowth.webp"],
    descrizione: "Mini Tin dell'espansione Scarlatto e Violetto 151 con Meowth e Hitmonchan.",
    contenuto: ["2 buste di espansione Scarlatto e Violetto 151", "1 moneta", "1 carta illustrata della tin"],
    parole: "minitin latta scatola sigillato pokemon scarlet violet "
  },
  {
    id: "mini-tin-151-scyther-weezing",
    tipo: "sealed",
    titolo: "Mini Tin 151 Scyther e Weezing",
    set: "Scarlatto e Violetto 151",
    lingua: "it",
    prezzo: 33.90,
    venduto: false,
    foto: ["store/mini-tin-151-scyther.webp"],
    descrizione: "Mini Tin dell'espansione Scarlatto e Violetto 151 con Scyther e Weezing.",
    contenuto: ["2 buste di espansione Scarlatto e Violetto 151", "1 moneta", "1 carta illustrata della tin"],
    parole: "minitin latta scatola sigillato pokemon scarlet violet "
  },
  {
    id: "tech-sticker-sylveon",
    tipo: "sealed",
    titolo: "Evoluzioni Prismatiche Tech Sticker Sylveon",
    set: "Scarlatto e Violetto",
    lingua: "it",
    prezzo: 25.90,
    venduto: false,
    foto: ["store/tech-sticker-sylveon-1.webp"],
    descrizione: "Tech Sticker Collection di Evoluzioni Prismatiche con Sylveon.",
    contenuto: ["3 buste di espansione Evoluzioni Prismatiche", "1 carta promo Sylveon", "1 foglio di adesivi"],
    parole: "prismatic evolutions tech sticker collection blister eevee eeveelution vaporeon jolteon adesivi sigillato pokemon"
  },
  {
    id: "ascesa-eroica-confezione-buste",
    tipo: "sealed",
    titolo: "Ascesa Eroica Confezione di Buste",
    set: "Megaevoluzione",
    lingua: "it",
    prezzo: 44.90,
    venduto: false,
    foto: ["store/ascesa-eroica-bundle-1.webp"],
    descrizione: "Confezione di buste dell'espansione Megaevoluzione Ascesa Eroica.",
    contenuto: ["6 buste di espansione Ascesa Eroica"],
    parole: "ascended heroes booster bundle box dragonite charizard lucario sigillato pokemon mega"
  },
  {
    id: "gem-pack-vol-7",
    tipo: "sealed",
    titolo: "Box Gem Pack Vol. 7 Psyduck",
    set: "CBB7C",
    lingua: "cn",
    prezzo: 29.90,
    venduto: false,
    foto: ["store/gem-pack-vol-7-1.webp"],
    descrizione: "Box Pokémon Gem Pack Vol. 7 in cinese semplificato, con Psyduck.",
    contenuto: ["18 buste da 4 carte, tutte olografiche"],
    parole: "chinese cina gem 7 booster box display misty sigillato pokemon"
  },
  {
    id: "spilla-eevee-con-busta",
    tipo: "sealed",
    titolo: "Spilla Eevee ed evoluzioni con busta",
    set: "Scarlatto e Violetto",
    lingua: "cn",
    sfondo: "scuro",
    prezzo: 8.90,
    venduto: false,
    foto: ["store/spilla-eevee-1.webp"],
    video: "https://www.instagram.com/share/GNGsoxpzn",
    descrizione: "Confezione cinese con una spilla e una busta di carte. La spilla è casuale: può essere diversa da quelle sulla scatola.",
    contenuto: ["1 spilla casuale tra 72 normali e 9 segrete", "1 busta di carte Pokémon in cinese"],
    parole: "spille pin badge eeveelution sylveon umbreon vaporeon leafeon pacchetto bustina chinese cina sigillato pokemon evoluzioni prismatiche"
  },
  {
    id: "goku-black-sdvp-040",
    tipo: "singole",
    titolo: "Goku Black SDVP-040 CP",
    set: "Dragon Ball Super Divers",
    lingua: "jp",
    prezzo: 8.90,
    venduto: false,
    foto: ["store/goku-black-sdvp-040-1.webp"],
    descrizione: "Carta promo di Goku Black da Dragon Ball Super Divers, numero SDVP-040 CP.",
    contenuto: [],
    parole: "dragonball dbz black goku rose promo bandai carta giappone japan"
  },
  {
    id: "moltres-fossil-12-62",
    tipo: "singole",
    titolo: "Moltres Holo Fossil 12/62",
    set: "Fossil",
    lingua: "it",
    stato: "Played",
    sfondo: "scuro",
    prezzo: 19.90,
    venduto: false,
    foto: ["store/moltres-fossil-1.webp", "store/moltres-fossil-2.webp", "store/moltres-fossil-3.webp"],
    descrizione: "Moltres olografico vintage del set Fossil. Presenta pieghe visibili e segni di usura su bordi e angoli: guarda le foto.",
    contenuto: [],
    parole: "carta pokemon vintage wizards wotc olografica olo fuoco uccello leggendario"
  },
  {
    id: "lotto-1",
    tipo: "lotti",
    titolo: "Lotto 1: 27 carte con Mega Scrafty ex e Roserade di Camilla",
    set: "",
    lingua: "it",
    prezzo: 21.90,
    venduto: false,
    foto: ["store/lotto-1.webp"],
    descrizione: "Lotto di 27 carte, si vende intero. Ricevi le carte in foto.",
    contenuto: ["14 full art e illustrazioni: Peldisabbia ex, Cobalion ex, Avventura di Armonio, Eiscue ex, Mega Scrafty ex, Beedrill ex, Komor, Torre di Interferenza, Roserade di Camilla, Numel, Toxtricity, Zamazenta, Gumshoos, Electivire ex", "13 Pokémon ex: Mega Meganium, Electivire, Stunfisk, Mega Zygarde, Mega Clefable, Mega Skarmory, Gourgeist, Cobalion, Mega Lucario, Kyurem Nero, Mewtwo del Team Rocket, Archaludon, Lapras"],
    parole: "lotto carte pokemon full art illustrazione rara"
  },
  {
    id: "lotto-2",
    tipo: "lotti",
    titolo: "Lotto 2: 25 carte con Mega Zygarde ex ed Exeggutor di Alola ex",
    set: "",
    lingua: "it",
    prezzo: 21.90,
    venduto: false,
    foto: ["store/lotto-2.webp"],
    descrizione: "Lotto di 25 carte, si vende intero. Ricevi le carte in foto.",
    contenuto: ["12 full art e illustrazioni: Watchog, Mega Zygarde ex, Cramorant, Milas del Team Rocket, Exeggutor di Alola ex, Spewpa, Cobalion ex, Carbink, Froakie, Hydrapple, Gourgeist ex, Mismagius ex", "13 Pokémon ex: Cobalion, Mismagius, Mega Manectric, Terapagos, Mega Skarmory, Salazzle, Mega Lopunny, Nidoking del Team Rocket, Arboliva, Slaking, Mega Dragalge, Mandibuzz, Rotom"],
    parole: "lotto carte pokemon full art illustrazione rara"
  }
];
