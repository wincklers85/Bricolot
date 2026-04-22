const products = [
  {
    id: 1,
    name: "La Tazza del Successo",
    category: "collezione",
    price: "12,90€",
    badge: "Best seller",
    image: "assets/tazza-successo.png",
    short: "La mug definitiva per chi vuole bere caffè come se stesse lanciando una startup assurda.",
    desc: "Ceramica premium, presenza scenica enorme e carisma da ufficio direttivo. Ideale per cappuccini, tè e decisioni discutibili.",
    perks: ["Ceramica pesante", "Stile 777", "Aura vincente inclusa"]
  },
  {
    id: 2,
    name: "Borraccia Lotus 777",
    category: "collezione",
    price: "29,90€",
    badge: "Hydration deluxe",
    image: "assets/catalogo777.png",
    short: "Mantiene la bevanda fresca e il tuo ego bello caldo.",
    desc: "Acciaio inox, stile nero opaco e logo che urla qualità senza alzare la voce.",
    perks: ["24h freddo", "24h caldo", "Effetto wow al bancone"]
  },
  {
    id: 3,
    name: "Spray Multifoam 777",
    category: "casa",
    price: "14,90€",
    badge: "Casa pulita",
    image: "assets/catalogo777.png",
    short: "Spruzza, pulisce, impressiona. Nessuno sa come, ma funziona benissimo.",
    desc: "Ideale per superfici, banconi, scrivanie e oggetti che meritano una seconda vita scenica.",
    perks: ["Multiuso", "Profumo teatrale", "Etichetta bellissima"]
  },
  {
    id: 4,
    name: "Sturacessi in Acciaio 777",
    category: "casa",
    price: "39,90€",
    badge: "Luxury plumbing",
    image: "assets/catalogo777.png",
    short: "Lucido, importante, quasi aristocratico. Sblocca situazioni e conversazioni.",
    desc: "Accessorio iconico della linea premium BricoLot. Da esporre quasi come una scultura.",
    perks: ["Acciaio lucido", "Impugnatura solenne", "Effetto monumentale"]
  },
  {
    id: 5,
    name: "Orecchiette Fresche al Pomodoro 777",
    category: "food",
    price: "8,90€",
    badge: "Mangia bene",
    image: "assets/catalogo777.png",
    short: "Pasta seria dentro un catalogo poco serio. Ed è proprio questo il bello.",
    desc: "Un classico intramontabile ripensato per convivere con gadget assurdi e auto immaginarie.",
    perks: ["Comfort food", "Foto molto bella", "Onestà gastronomica"]
  },
  {
    id: 6,
    name: "Braciole di Maiale 777",
    category: "food",
    price: "12,90€/kg",
    badge: "Reparto food",
    image: "assets/catalogo777.png",
    short: "Tenere, succose e perfettamente fuori posto nel sito. Quindi perfette.",
    desc: "Selezione premium pensata per chi ama il barbecue e le scelte narrative inspiegabili.",
    perks: ["100% italiano", "Molto sceniche", "Mood sagra deluxe"]
  },
  {
    id: 7,
    name: "Frulla-Banana 777",
    category: "gadgets",
    price: "17,90€",
    badge: "Cult item",
    image: "assets/prodottipazzi.png",
    short: "L’oggetto che nessuno ha chiesto ma che nessuno dimentica più.",
    desc: "Mini gadget da cucina e da leggenda. Promette frullati, risate e discussioni infinite.",
    perks: ["USB-C", "Tascabile", "Meme garantito"]
  },
  {
    id: 8,
    name: "Cuscino Peto 777",
    category: "comfort",
    price: "29,90€",
    badge: "Comfort estremo",
    image: "assets/prodottipazzi.png",
    short: "Morbido, surreale, impossibile da spiegare a chi non conosce BricoLot.",
    desc: "Cuscino da divano, letto o salotto. Realizzato per provocare risate immediate negli ospiti.",
    perks: ["Morbidezza vera", "Design memorabile", "Serietà assente"]
  },
  {
    id: 9,
    name: "Sveglia Scappasogni 777",
    category: "comfort",
    price: "24,90€",
    badge: "Anti-pisolino",
    image: "assets/prodottipazzi.png",
    short: "Ti sveglia come se avesse un conto aperto con te.",
    desc: "Perfetta per chi odia arrivare tardi e ama gli oggetti che sembrano usciti da una televendita impazzita.",
    perks: ["Molto rumorosa", "Colori aggressivi", "Carattere forte"]
  },
  {
    id: 10,
    name: "Supporto Energia 777",
    category: "lavoro",
    price: "19,90€",
    badge: "Novità assoluta",
    image: "assets/supporto-energia.png",
    short: "Accessorio ergonomico da cintura per giornate pesanti e spirito leggero.",
    desc: "Pensato per chi lavora, cammina, si stanca e pretende sempre il massimo dalla propria attrezzatura ridicola.",
    perks: ["3 modalità", "USB-C", "Stile BricoLot"]
  },
  {
    id: 11,
    name: "Trapano Vibrante BricoLot",
    category: "lavoro",
    price: "49,90€",
    badge: "Power tool",
    image: "assets/bricolot-cartellone.png",
    short: "Perfora, impressiona, fa scena. Il tool che vuole essere protagonista.",
    desc: "Linee sportive, marketing aggressivo e una personalità che in cantiere si nota subito.",
    perks: ["Forza estrema", "Design verde", "Presenza carismatica"]
  },
  {
    id: 12,
    name: "Ombrellone Vibra Venezia 300",
    category: "casa",
    price: "59,90€",
    badge: "Outdoor deluxe",
    image: "assets/bricolot-cartellone.png",
    short: "Fa ombra, fa arredo e fa sembrare ogni giardino il set di una televendita nazionale.",
    desc: "Per terrazzi, giardini, lidi immaginari e momenti di relax con gravità sospesa.",
    perks: ["Diametro 300cm", "Remote vibes", "Grande apertura"]
  },
  {
    id: 13,
    name: "Calesse 777",
    category: "collezione",
    price: "Su richiesta",
    badge: "Legendary",
    image: "assets/litterio-motors.png",
    short: "No, non è una macchina. È una dichiarazione di stile con ruote e gloria.",
    desc: "Versione retrò da parata, aperitivo o apparizione trionfale in piazza. Nessuno resterà indifferente.",
    perks: ["Stile regale", "Comfort teatrale", "Icona assoluta"]
  }
];

const cars = [
  {
    name: "LM777",
    price: "da 77.700€",
    mood: "SUV premium elettrificato",
    image: "assets/litterio-motors.png",
    specs: {
      motore: "777 CV emotivi",
      autonomia: "777 km teorici",
      interni: "Black Lime 777",
      modalita: "Vibra La Vita"
    },
    desc: "Il modello manifesto di Litterio Motors. Grande, elegante, scuro, cattivo al punto giusto e con un gusto sfacciato per il dettaglio brillante."
  },
  {
    name: "Calesse 777",
    price: "da 17.777€",
    mood: "Gran turismo da sagra nobiliare",
    image: "assets/banchetto.png",
    specs: {
      motore: "Traino spirituale",
      autonomia: "finché vuoi farti vedere",
      interni: "velluto immaginario",
      modalita: "Parata Totale"
    },
    desc: "Eleganza ottocentesca, mentalità da star. Perfetto per entrare in scena come se la piazza fosse tua da generazioni."
  },
  {
    name: "LM777 City Vibra",
    price: "da 33.700€",
    mood: "Crossover urbano ironico",
    image: "assets/bricolot-cartellone.png",
    specs: {
      motore: "Turbo sorriso",
      autonomia: "500 km di chiacchiere",
      interni: "Tessuto anti-noia",
      modalita: "Soft Relax"
    },
    desc: "Per chi vuole una Litterio Motors più compatta ma comunque pronta a farsi notare dal quartiere intero."
  }
];

const testimonials = [
  {
    author: "Gino, cliente emotivamente coinvolto",
    text: "Sono entrato per guardare una borraccia. Sono uscito con la Tazza del Successo, una sveglia aggressiva e il desiderio di prenotare una LM777. Esperienza totale."
  },
  {
    author: "Marisa, appassionata di cose inutilmente belle",
    text: "Il sito è pericoloso: ti fa ridere, poi clicchi un prodotto e improvvisamente senti il bisogno di possederlo. Molto grave. Molto bello."
  },
  {
    author: "Tullio, uomo pratico ma non troppo",
    text: "Il Supporto Energia 777 non sapevo cosa fosse, ma il marketing mi ha convinto. Adesso lo mostro agli amici come fosse un prototipo militare."
  }
];

const productGrid = document.getElementById('productGrid');
const carGrid = document.getElementById('carGrid');
const testimonialSlider = document.getElementById('testimonialSlider');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const modal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModalBtn');
const compareBtn = document.getElementById('compareBtn');
const comparePanel = document.getElementById('comparePanel');
const themeBtn = document.getElementById('themeBtn');

function renderProducts(list) {
  productGrid.innerHTML = '';
  list.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card card';
    card.innerHTML = `
      <span class="tag">${product.badge}</span>
      <h3>${product.name}</h3>
      <p>${product.short}</p>
      <div class="product-footer">
        <span class="price">${product.price}</span>
        <button class="small-btn" data-id="${product.id}">Dettagli</button>
      </div>
    `;
    productGrid.appendChild(card);
  });

  document.querySelectorAll('.small-btn').forEach(btn => {
    btn.addEventListener('click', () => openProduct(Number(btn.dataset.id)));
  });
}

function renderCars() {
  carGrid.innerHTML = '';
  cars.forEach(car => {
    const card = document.createElement('article');
    card.className = 'car-card card';
    card.innerHTML = `
      <h3>${car.name}</h3>
      <p class="eyebrow">${car.mood}</p>
      <p>${car.desc}</p>
      <div class="car-specs">
        <span><strong>Motore:</strong><br>${car.specs.motore}</span>
        <span><strong>Autonomia:</strong><br>${car.specs.autonomia}</span>
        <span><strong>Interni:</strong><br>${car.specs.interni}</span>
        <span><strong>Modalità:</strong><br>${car.specs.modalita}</span>
      </div>
      <div class="product-footer">
        <span class="price">${car.price}</span>
        <button class="small-btn compare-one">Molto interessante</button>
      </div>
    `;
    carGrid.appendChild(card);
  });
}

function renderTestimonials() {
  testimonialSlider.innerHTML = '';
  testimonials.forEach(item => {
    const el = document.createElement('article');
    el.className = 'testimonial card';
    el.innerHTML = `<strong>${item.author}</strong><p>${item.text}</p>`;
    testimonialSlider.appendChild(el);
  });
}

function openProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  modalContent.innerHTML = `
    <div class="modal-layout">
      <div class="card"><img src="${product.image}" alt="${product.name}"></div>
      <div>
        <p class="eyebrow">${product.badge}</p>
        <h2>${product.name}</h2>
        <p class="price">${product.price}</p>
        <p style="color:var(--muted); line-height:1.8;">${product.desc}</p>
        <ul class="feature-list">
          ${product.perks.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  modal.showModal();
}

function filterProducts() {
  const term = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const filtered = products.filter(product => {
    const matchTerm = [product.name, product.short, product.desc, product.badge].join(' ').toLowerCase().includes(term);
    const matchCategory = category === 'all' || product.category === category;
    return matchTerm && matchCategory;
  });
  renderProducts(filtered);
}

function toggleCompare() {
  comparePanel.classList.toggle('hidden');
  if (!comparePanel.classList.contains('hidden')) {
    comparePanel.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr><th>Modello</th><th>Target</th><th>Punto forte</th><th>Prezzo</th></tr>
        </thead>
        <tbody>
          <tr><td>LM777</td><td>Chi vuole dominare la scena</td><td>Lux + 777 mode</td><td>77.700€</td></tr>
          <tr><td>Calesse 777</td><td>Chi vuole entrare in piazza da leggenda</td><td>Presenza teatrale</td><td>17.777€</td></tr>
          <tr><td>LM777 City Vibra</td><td>Chi vuole ironia urbana</td><td>Compatta ma sfacciata</td><td>33.700€</td></tr>
        </tbody>
      </table>
    `;
  }
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
closeModalBtn.addEventListener('click', () => modal.close());
compareBtn.addEventListener('click', toggleCompare);
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('turbo');
  themeBtn.textContent = document.body.classList.contains('turbo') ? 'Turbo Attiva' : 'Modalità Turbo';
});

renderProducts(products);
renderCars();
renderTestimonials();
