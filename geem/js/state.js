/**
 * GEEM - State Management & Storage
 */

import { GitHubStorage } from './github.js';

// Dati iniziali di fabbrica / Demo
export const INITIAL_COMPANY = {
  name: 'GEEM Costruzioni & Restauri S.r.l.',
  shortName: 'GEEM',
  logoUrl: 'assets/logo.png?v=7',
  vatNumber: '09876543210',
  fiscalCode: '09876543210',
  rea: 'MB-1234567',
  address: 'Via delle Industrie 18, Monza (MB)',
  phone: '+39 039 123456',
  email: 'info@geemedilizia.it',
  pec: 'geemcostruzioni@pec.it',
  website: 'www.geemedilizia.it',
  iban: 'IT60X0542811101000000123456',
  bankName: 'Banca Intesa Sanpaolo',
  insurance: 'Polizza R.C. Cantieri e Oneri per la Sicurezza a norma D.Lgs 81/08',
  quoteFooterNote: 'Documento informatico conforme per accettazione d\'ordine'
};

export const INITIAL_CONFIG = {
  company: JSON.parse(JSON.stringify(INITIAL_COMPANY)),
  workerRoles: [
    'Capocantiere',
    'Muratore Specializzato',
    'Muratore Comune',
    'Manovale Edile',
    'Carpentiere',
    'Cartongessista',
    'Elettricista',
    'Idraulico',
    'Operatore Mezzi Pesanti',
    'Imbianchino / Pittore'
  ],
  expenseCategories: [
    'Carburante / Benza',
    'Camion e Furgoni',
    'Materiali Edili (Cantiere)',
    'Noleggio Macchinari & Ponteggi',
    'Discarica e Smaltimento Inerti',
    'Attrezzatura da Lavoro',
    'DPI e Sicurezza',
    'Pasti e Rinfreschi Cantiere',
    'Spese Generali / Ufficio'
  ]
};

export const INITIAL_WORKERS = [
  {
    id: 'w_1',
    name: 'Marco Rossi',
    role: 'Capocantiere',
    phone: '+39 347 1234567',
    hourlyRate: 28.00,
    active: true
  },
  {
    id: 'w_2',
    name: 'Andrea Ferrari',
    role: 'Muratore Specializzato',
    phone: '+39 349 7654321',
    hourlyRate: 23.50,
    active: true
  },
  {
    id: 'w_3',
    name: 'Luca Bianchi',
    role: 'Manovale Edile',
    phone: '+39 333 9988776',
    hourlyRate: 18.00,
    active: true
  }
];

export const INITIAL_CLIENTS = [
  {
    id: 'c_1',
    name: 'Immobiliare Navigli S.r.l.',
    phone: '+39 02 8765432',
    notes: 'Referente Arch. Galli'
  },
  {
    id: 'c_2',
    name: 'Giuseppe De Luca',
    phone: '+39 340 5544332',
    notes: 'Privato - Ristrutturazione appartamento'
  }
];

export const INITIAL_PEOPLE = [
  {
    id: 'p_1',
    name: 'Dott. Roberto Marchesi',
    type: 'commercialista',
    role: 'Commercialista & Fiscale',
    company: 'Studio Marchesi & Associati',
    phone: '+39 02 4567890',
    email: 'marchesi.studio@legalmail.it',
    notes: 'Bilanci ditta, F24 e consulenza tributaria',
    active: true
  },
  {
    id: 'p_2',
    name: 'Ing. Elena Sala',
    type: 'tecnico',
    role: 'Ingegnere Strutturista',
    company: 'Studio Tecnico Sala',
    phone: '+39 338 1122334',
    email: 'elena.sala@ingegneri.it',
    notes: 'Calcoli strutturali e deposito sismico genio civile',
    active: true
  },
  {
    id: 'p_3',
    name: 'Arch. Marco Villa',
    type: 'tecnico',
    role: 'Architetto & Direttore Lavori',
    company: 'Villa Architettura',
    phone: '+39 347 5566778',
    email: 'marco.villa@architetti.it',
    notes: 'Progettazione e pratiche edilizie (CILA, SCIA, Permesso Costruire)',
    active: true
  },
  {
    id: 'p_4',
    name: 'Edil Forniture Brianza S.r.l.',
    type: 'fornitore',
    role: 'Magazzino Edile & Noleggi',
    company: 'Edil Forniture Brianza',
    phone: '+39 039 987654',
    email: 'ordini@edilforniturebrianza.it',
    notes: 'Fornitura inerti, legname, ponteggi e noleggio gru',
    active: true
  },
  {
    id: 'p_5',
    name: 'Termoidraulica Ghezzi',
    type: 'subappaltatore',
    role: 'Impianti Idraulici & Clima',
    company: 'Ghezzi Impianti Snc',
    phone: '+39 345 8899001',
    email: 'info@ghezzi-termoidraulica.it',
    hourlyRate: 35.00,
    notes: 'Certificazioni conformità impianti e linee gas',
    active: true
  },
  {
    id: 'p_6',
    name: 'Geom. Fabio Colombo',
    type: 'sicurezza',
    role: 'RSPP & Coordinatore Sicurezza',
    company: 'Safety Edilizia S.a.s.',
    phone: '+39 339 6677889',
    email: 'sicurezza@colombogeom.it',
    notes: 'Redazione PSC/POS e verifiche periodiche sicurezza in cantiere',
    active: true
  }
];

export const INITIAL_PLACES = [
  {
    id: 'pl_1',
    name: 'Sede Operativa & Deposito Attrezzature',
    type: 'deposito',
    address: 'Via delle Industrie 18, Monza (MB)',
    phone: '+39 039 123456',
    hours: 'Lun-Ven 06:30 - 18:30, Sab 07:00 - 12:00',
    notes: 'Magazzino mezzi pesanti, ponteggi e ricovero attrezzatura ditta',
    active: true
  },
  {
    id: 'pl_2',
    name: 'Ecorecuperi Brianza - Discarica Inerti',
    type: 'discarica',
    address: 'Via per Desio 84, Nova Milanese (MB)',
    phone: '+39 0362 98765',
    hours: 'Lun-Ven 07:00 - 17:00 (scarico solo con formulario FIR)',
    notes: 'Smaltimento macerie, calcestruzzo, cartongesso e scavi puliti',
    active: true
  },
  {
    id: 'pl_3',
    name: 'Edilcommercio S.r.l. - Centro Edile',
    type: 'fornitore',
    address: 'Viale Lombardia 140, Brugherio (MB)',
    phone: '+39 039 887766',
    hours: 'Lun-Ven 07:00 - 18:00, Sab 07:30 - 12:30',
    notes: 'Fornitura malte, isolanti, colle, blocchi e noleggio furgoni ribaltabili',
    active: true
  },
  {
    id: 'pl_4',
    name: 'Studio Tecnico Associato Sala & Villa',
    type: 'studio',
    address: 'Corso Milano 28, Monza (MB)',
    phone: '+39 039 332211',
    hours: 'Lun-Ven 09:00 - 13:00 / 14:30 - 18:30 (su appuntamento)',
    notes: 'Pratiche edilizie, sicurezza cantieri e calcoli strutturali',
    active: true
  }
];

export const INITIAL_SITES = [
  {
    id: 's_1',
    code: 'CANT-2026-01',
    name: 'Ristrutturazione Villa Monza',
    clientId: 'c_1',
    address: 'Via Cavallotti 42, Monza',
    status: 'in_corso',
    startDate: '2026-02-01',
    endDate: '2026-06-30',
    quoteAmount: 45000.00,
    payments: [
      { id: 'p_1', date: '2026-02-05', amount: 15000.00, note: 'Acconto iniziale inizio lavori' },
      { id: 'p_2', date: '2026-03-20', amount: 15000.00, note: '2° SAL fine tramezze e impianti' }
    ],
    notes: 'Demolizione tramezzi e rifacimento massetto'
  },
  {
    id: 's_2',
    code: 'CANT-2026-02',
    name: 'Appartamento Milano Isola',
    clientId: 'c_2',
    address: 'Via Volturno 15, Milano',
    status: 'in_corso',
    startDate: '2026-03-15',
    endDate: '',
    quoteAmount: 18500.00,
    payments: [
      { id: 'p_3', date: '2026-03-18', amount: 6000.00, note: 'Acconto avvio cantiere' }
    ],
    notes: 'Rifacimento bagno e impianti idraulici'
  }
];

export const INITIAL_TIMESHEETS = [
  {
    id: 't_1',
    date: new Date().toISOString().split('T')[0],
    workerId: 'w_1',
    siteId: 's_1',
    hours: 8,
    hourlyRate: 28.00,
    total: 224.00,
    notes: 'Coordinamento getto e tracciamento impianti'
  },
  {
    id: 't_2',
    date: new Date().toISOString().split('T')[0],
    workerId: 'w_2',
    siteId: 's_1',
    hours: 8,
    hourlyRate: 23.50,
    total: 188.00,
    notes: 'Posa rete elettrosaldata e massetto'
  },
  {
    id: 't_3',
    date: new Date().toISOString().split('T')[0],
    workerId: 'w_3',
    siteId: 's_2',
    hours: 6.5,
    hourlyRate: 18.00,
    total: 117.00,
    notes: 'Sgombero macerie e carico furgone'
  }
];

export const INITIAL_EXPENSES = [
  {
    id: 'e_1',
    date: new Date().toISOString().split('T')[0],
    category: 'Carburante / Benza',
    siteId: 's_1',
    amount: 95.00,
    description: 'Gasolio Furgone Daily per trasporto macerie',
    docNumber: 'Scontrino Eni #341',
    notes: 'Carta aziendale'
  },
  {
    id: 'e_2',
    date: new Date().toISOString().split('T')[0],
    category: 'Materiali Edili (Cantiere)',
    siteId: 's_1',
    amount: 340.50,
    description: '15 sacchi cemento 32.5 + sabbia fine',
    docNumber: 'Fattura 88/2026 Bricoman',
    notes: 'Fornitore EdilMarket'
  },
  {
    id: 'e_3',
    date: new Date().toISOString().split('T')[0],
    category: 'Discarica e Smaltimento Inerti',
    siteId: 's_2',
    amount: 120.00,
    description: 'Scarico cassone calcinacci e piastrelle',
    docNumber: 'Formulario Rifiuti n. 1024',
    notes: ''
  }
];

export const INITIAL_QUOTES = [
  {
    id: 'q_1',
    number: 'PREV-2026-001',
    date: '2026-03-01',
    validUntil: '2026-04-15',
    status: 'accepted',
    title: 'Ristrutturazione Completa Bagno Padronale',
    clientId: 'c_2',
    clientName: 'Ing. Elena Conti',
    clientAddress: 'Via Volturno 15, Milano (MI)',
    clientPhone: '+39 347 8899001',
    clientFiscal: 'CNTLNE75C50F205K',
    siteId: 's_2',
    siteAddress: 'Via Volturno 15, Milano',
    sections: [
      {
        id: 'sec_1',
        title: '1. Demolizioni e Smaltimento Inerti',
        items: [
          {
            id: 'it_1',
            desc: 'Demolizione completa rivestimento pareti e pavimento compreso sottofondo fino al solaio, calo calcinacci e trasporto a rifiuto autorizzato',
            um: 'mq',
            qty: 28,
            price: 28.00,
            total: 784.00
          },
          {
            id: 'it_2',
            desc: 'Smontaggio vecchi sanitari (vasca, lavabo, bidet, wc) e vecchie tubazioni',
            um: 'a corpo',
            qty: 1,
            price: 220.00,
            total: 220.00
          }
        ]
      },
      {
        id: 'sec_2',
        title: '2. Nuovi Impianti Idrico-Sanitari & Scarichi',
        items: [
          {
            id: 'it_3',
            desc: 'Fornitura e posa nuovo impianto idraulico in multistrato coibentato (lavabo, bidet, wc, doccia) compresi scarichi insonorizzati Geberit',
            um: 'punto',
            qty: 4,
            price: 260.00,
            total: 1040.00
          },
          {
            id: 'it_4',
            desc: 'Fornitura e installazione cassetta di scarico incasso Geberit Kombifix con placca Sigma cromata',
            um: 'cad',
            qty: 1,
            price: 310.00,
            total: 310.00
          }
        ]
      },
      {
        id: 'sec_3',
        title: '3. Opere Murarie, Impermeabilizzazione & Massetto',
        items: [
          {
            id: 'it_5',
            desc: 'Chiusura tracce a parete, intonaco di sottofondo e rasatura a gesso tirata a staggia',
            um: 'mq',
            qty: 32,
            price: 24.00,
            total: 768.00
          },
          {
            id: 'it_6',
            desc: 'Formazione nuovo massetto alleggerito per quota pavimenti e predisposizione scarico doccia a filo',
            um: 'mq',
            qty: 6.5,
            price: 38.00,
            total: 247.00
          },
          {
            id: 'it_7',
            desc: 'Impermeabilizzazione zona doccia con bicomponente elastico Mapelastic e bandella sigillante agli angoli',
            um: 'mq',
            qty: 10,
            price: 32.00,
            total: 320.00
          }
        ]
      },
      {
        id: 'sec_4',
        title: '4. Posa Rivestimenti, Sanitari & Finiture',
        items: [
          {
            id: 'it_8',
            desc: 'Posa in opera gres porcellanato a pavimento e rivestimento altezza 2.20m, compresa fuga e pulizia acida finale',
            um: 'mq',
            qty: 32,
            price: 36.00,
            total: 1152.00
          },
          {
            id: 'it_9',
            desc: 'Montaggio e collaudo rubinetteria, montaggio sanitari filo muro con accessori e piatto doccia',
            um: 'a corpo',
            qty: 1,
            price: 450.00,
            total: 450.00
          },
          {
            id: 'it_10',
            desc: 'Tinteggiatura soffitto con pittura traspirante idrorepellente antimuffa (2 mani)',
            um: 'mq',
            qty: 6.5,
            price: 18.00,
            total: 117.00
          }
        ]
      }
    ],
    discountPercent: 0,
    vatRate: 10,
    paymentTerms: '30% acconto firma contratto, 40% a completamento impianti e massetto, 30% a collaudo e consegna chiavi',
    estimatedDays: '15 giorni lavorativi',
    notes: 'Prezzi comprensivi di materiali di posa, collanti classe C2TE S1, oneri di trasporto e smaltimento a norma. Piastrelle, rubinetteria e sanitari forniti dalla committenza.',
    createdAt: '2026-03-01T10:00:00.000Z'
  },
  {
    id: 'q_2',
    number: 'PREV-2026-002',
    date: '2026-03-10',
    validUntil: '2026-04-30',
    status: 'sent',
    title: 'Opere Esterne e Rifacimento Intonaci di Facciata Villa',
    clientId: 'c_1',
    clientName: 'Marco Bellini (Immobiliare Brianza)',
    clientAddress: 'Via Manzoni 14, Monza (MB)',
    clientPhone: '+39 335 6789012',
    clientFiscal: 'IT01234567890',
    siteId: 's_1',
    siteAddress: 'Via Cavallotti 42, Monza',
    sections: [
      {
        id: 'sec_21',
        title: '1. Allestimento e Sicurezza di Cantiere',
        items: [
          {
            id: 'it_21',
            desc: 'Noleggio, montaggio e smontaggio ponteggio metallico a telaio prefisso comprensivo di teli antipolvere, parapetti e redazione Pi.M.U.S.',
            um: 'mq',
            qty: 180,
            price: 16.50,
            total: 2970.00
          }
        ]
      },
      {
        id: 'sec_22',
        title: '2. Ripristino Intonaci e Trattamento Antispallinamento',
        items: [
          {
            id: 'it_22',
            desc: 'Idrolavaggio facciate a pressione, spicconatura parti ammalorate o in distacco fino al vivo della muratura',
            um: 'mq',
            qty: 180,
            price: 12.00,
            total: 2160.00
          },
          {
            id: 'it_23',
            desc: 'Passivazione ferri d\'armatura con boiacca cementizia anticorrosiva Mapefer e ricostruzione volumetrica con malta tissotropica Mapegrout',
            um: 'a corpo',
            qty: 1,
            price: 1450.00,
            total: 1450.00
          },
          {
            id: 'it_24',
            desc: 'Rasatura armata con rete in fibra di vetro antifessurazione e doppio strato di rasante minerale fibrato',
            um: 'mq',
            qty: 180,
            price: 26.00,
            total: 4680.00
          }
        ]
      },
      {
        id: 'sec_23',
        title: '3. Finitura ai Silicati / Silossanica',
        items: [
          {
            id: 'it_25',
            desc: 'Applicazione fondo primer uniformante ai silossani e rivestimento a spessore tonachino 1.2mm antialga idrorepellente',
            um: 'mq',
            qty: 180,
            price: 22.00,
            total: 3960.00
          }
        ]
      }
    ],
    discountPercent: 5,
    vatRate: 10,
    paymentTerms: '20% alla conferma ordine, 40% a montaggio ponteggio e rasatura ultimata, 40% a saldo smontaggio ponteggi',
    estimatedDays: '25 giorni lavorativi',
    notes: 'Occupazione suolo pubblico a cura e spese della committenza. Garanzia decennale sui prodotti applicati.',
    createdAt: '2026-03-10T14:30:00.000Z'
  }
];

export const INITIAL_REMINDERS = [
  {
    id: 'rem_1',
    title: 'Richiamare Ing. Elena Sala per conferma getto e calcoli',
    category: 'chiamata', // 'chiamata' | 'materiale' | 'sopralluogo' | 'scadenza' | 'altro'
    priority: 'alta', // 'normale' | 'alta' | 'urgente'
    date: new Date().toISOString().split('T')[0],
    time: '15:00',
    alarmMinutes: 15, // -1 = nessun avviso, 0 = all'ora esatta, 15, 30, 60, 120, 1440
    siteId: 's_1',
    contactRef: 'person_p_2',
    contactName: 'Ing. Elena Sala',
    contactPhone: '+39 338 1122334',
    notes: 'Chiedere firma su variante tramezze e tempistiche collaudo',
    done: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'rem_2',
    title: 'Ritirare 20 sacchi colla C2TE S1 + bandella sigillante',
    category: 'materiale',
    priority: 'urgente',
    date: new Date().toISOString().split('T')[0],
    time: '07:30',
    alarmMinutes: 30,
    siteId: 's_2',
    contactRef: 'person_p_4',
    contactName: 'Edil Forniture Brianza S.r.l.',
    contactPhone: '+39 039 987654',
    notes: 'Passare in magazzino a Brugherio prima di salire in cantiere',
    done: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'rem_3',
    title: 'Sopralluogo preventivo nuovo appartamento centro',
    category: 'sopralluogo',
    priority: 'normale',
    date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    time: '10:30',
    alarmMinutes: 60,
    siteId: '',
    contactRef: 'client_c_2',
    contactName: 'Giuseppe De Luca',
    contactPhone: '+39 340 5544332',
    notes: 'Portare metro laser, blocchetto misure e campione gres',
    done: false,
    createdAt: new Date().toISOString()
  }
];

export function calcQuoteTotals(quote) {
  if (!quote) {
    return {
      subtotal: 0,
      discountPercent: 0,
      discountAmount: 0,
      taxableAmount: 0,
      vatRate: 10,
      vatAmount: 0,
      grandTotal: 0,
      itemsCount: 0
    };
  }

  let subtotal = 0;
  let itemsCount = 0;

  if (Array.isArray(quote.sections)) {
    quote.sections.forEach(sec => {
      if (Array.isArray(sec.items)) {
        sec.items.forEach(it => {
          const qty = Number(it.qty) || 0;
          const price = Number(it.price) || 0;
          const lineTotal = Number(it.total) !== undefined && !isNaN(Number(it.total)) ? Number(it.total) : (qty * price);
          subtotal += lineTotal;
          itemsCount++;
        });
      }
    });
  }

  const discountPercent = Math.max(0, Math.min(100, Number(quote.discountPercent) || 0));
  const discountAmount = (subtotal * discountPercent) / 100;
  const taxableAmount = Math.max(0, subtotal - discountAmount);

  const vatRate = quote.vatRate !== undefined ? Number(quote.vatRate) : 10;
  const vatAmount = (taxableAmount * vatRate) / 100;
  const grandTotal = taxableAmount + vatAmount;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discountPercent,
    discountAmount: Math.round(discountAmount * 100) / 100,
    taxableAmount: Math.round(taxableAmount * 100) / 100,
    vatRate,
    vatAmount: Math.round(vatAmount * 100) / 100,
    grandTotal: Math.round(grandTotal * 100) / 100,
    itemsCount
  };
}

class StateStore {
  constructor() {
    this.mode = 'demo'; // 'demo' o 'github'
    this.githubClient = null;
    this.listeners = new Set();
    this.syncStatus = 'synced'; // 'synced', 'saving', 'error'
    this.syncError = null;
    this.lastSaved = null;

    // Struttura dati in memoria
    this.data = {
      config: JSON.parse(JSON.stringify(INITIAL_CONFIG)),
      workers: JSON.parse(JSON.stringify(INITIAL_WORKERS)),
      clients: JSON.parse(JSON.stringify(INITIAL_CLIENTS)),
      sites: JSON.parse(JSON.stringify(INITIAL_SITES)),
      timesheets: JSON.parse(JSON.stringify(INITIAL_TIMESHEETS)),
      expenses: JSON.parse(JSON.stringify(INITIAL_EXPENSES)),
      people: JSON.parse(JSON.stringify(INITIAL_PEOPLE)),
      places: JSON.parse(JSON.stringify(INITIAL_PLACES)),
      quotes: JSON.parse(JSON.stringify(INITIAL_QUOTES)),
      reminders: JSON.parse(JSON.stringify(INITIAL_REMINDERS))
    };

    this.initFromLocal();
  }

  // Carica credenziali salvate se presenti e ripristina la cache
  initFromLocal() {
    try {
      if (typeof localStorage !== 'undefined') {
        const savedAuth = localStorage.getItem('geem_auth');
        if (savedAuth) {
          const auth = JSON.parse(savedAuth);
          if (auth.owner && auth.repo && auth.token) {
            this.mode = 'github';
            this.githubClient = new GitHubStorage(auth.owner, auth.repo, auth.token);

            // Carica l'ultima copia dei dati salvata localmente per GitHub
            const cachedGitHubData = localStorage.getItem('geem_github_cache');
            if (cachedGitHubData) {
              try {
                const parsed = JSON.parse(cachedGitHubData);
                this.data = { ...this.data, ...parsed };
              } catch (e) {}
            }
          }
        }

        // Se eravamo in demo, recuperiamo l'eventuale cache demo locale
        const savedDemo = localStorage.getItem('geem_demo_db');
        if (savedDemo && this.mode === 'demo') {
          const parsed = JSON.parse(savedDemo);
          this.data = { ...this.data, ...parsed };
        }
      }
    } catch (e) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('Errore lettura localStorage:', e);
      }
    }

    if (!Array.isArray(this.data.people)) {
      this.data.people = JSON.parse(JSON.stringify(INITIAL_PEOPLE));
    }
    if (!Array.isArray(this.data.places)) {
      this.data.places = JSON.parse(JSON.stringify(INITIAL_PLACES));
    }
    if (!Array.isArray(this.data.quotes)) {
      this.data.quotes = JSON.parse(JSON.stringify(INITIAL_QUOTES));
    }
    if (!Array.isArray(this.data.reminders)) {
      this.data.reminders = JSON.parse(JSON.stringify(INITIAL_REMINDERS));
    }
    if (!this.data.config) {
      this.data.config = JSON.parse(JSON.stringify(INITIAL_CONFIG));
    } else if (!this.data.config.company) {
      this.data.config.company = JSON.parse(JSON.stringify(INITIAL_COMPANY));
    } else {
      this.data.config.company = { ...INITIAL_COMPANY, ...this.data.config.company };
    }
  }

  // Sottoscrizione ai cambiamenti
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(changedType = null) {
    this.listeners.forEach(fn => fn(this, changedType));
    // Se siamo in modalità demo, salviamo in localStorage
    if (this.mode === 'demo' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('geem_demo_db', JSON.stringify(this.data));
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('Errore scrittura local storage demo:', e);
        }
      }
    } else if (this.mode === 'github' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('geem_github_cache', JSON.stringify(this.data));
      } catch (e) {}
    }
  }

  setSyncStatus(status, error = null) {
    this.syncStatus = status;
    this.syncError = error;
    if (status === 'synced') {
      this.lastSaved = new Date();
    }
    this.notify('sync');
  }

  // Autenticazione con GitHub
  async loginGitHub(owner, repo, token, rememberMe = true) {
    this.setSyncStatus('saving');
    const client = new GitHubStorage(owner, repo, token);
    const test = await client.testConnection();

    if (!test.success) {
      this.setSyncStatus('error', test.error);
      throw new Error(test.error);
    }

    this.githubClient = client;
    this.mode = 'github';

    if (rememberMe) {
      localStorage.setItem('geem_auth', JSON.stringify({ owner, repo, token }));
    } else {
      sessionStorage.setItem('geem_auth', JSON.stringify({ owner, repo, token }));
    }

    // Carica i dati dal repository
    await this.refreshDataFromGitHub();
    this.setSyncStatus('synced');
    this.notify('all');
    return test;
  }

  // Passa a modalità Demo / Locale
  switchToDemo() {
    this.mode = 'demo';
    this.githubClient = null;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('geem_auth');
      localStorage.removeItem('geem_github_cache');
    }
    if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('geem_auth');

    const savedDemo = typeof localStorage !== 'undefined' ? localStorage.getItem('geem_demo_db') : null;
    if (savedDemo) {
      try {
        this.data = JSON.parse(savedDemo);
      } catch (e) {
        this.resetToDefaults();
      }
    } else {
      this.resetToDefaults();
    }

    this.setSyncStatus('synced');
    this.notify('all');
  }

  // Logout
  logout() {
    this.switchToDemo();
  }

  // Reset ai dati demo standard
  resetToDefaults() {
    this.data = {
      config: JSON.parse(JSON.stringify(INITIAL_CONFIG)),
      workers: JSON.parse(JSON.stringify(INITIAL_WORKERS)),
      clients: JSON.parse(JSON.stringify(INITIAL_CLIENTS)),
      sites: JSON.parse(JSON.stringify(INITIAL_SITES)),
      timesheets: JSON.parse(JSON.stringify(INITIAL_TIMESHEETS)),
      expenses: JSON.parse(JSON.stringify(INITIAL_EXPENSES)),
      people: JSON.parse(JSON.stringify(INITIAL_PEOPLE)),
      places: JSON.parse(JSON.stringify(INITIAL_PLACES)),
      quotes: JSON.parse(JSON.stringify(INITIAL_QUOTES)),
      reminders: JSON.parse(JSON.stringify(INITIAL_REMINDERS))
    };
    if (this.mode === 'demo' && typeof localStorage !== 'undefined') {
      localStorage.setItem('geem_demo_db', JSON.stringify(this.data));
    }
    this.notify('all');
  }

  // Carica i dati completi da GitHub
  async refreshDataFromGitHub() {
    if (!this.githubClient) return;

    this.setSyncStatus('saving');
    try {
      const { data, anyMissing } = await this.githubClient.fetchAll();

      // Se alcuni file non esistono, inizializziamo il DB
      if (anyMissing) {
        const initialToPush = {
          config: data.config || this.data.config,
          workers: data.workers || this.data.workers,
          clients: data.clients || this.data.clients,
          sites: data.sites || this.data.sites,
          timesheets: data.timesheets || this.data.timesheets,
          expenses: data.expenses || this.data.expenses,
          people: data.people || this.data.people || [],
          places: data.places || this.data.places || [],
          quotes: data.quotes || this.data.quotes || [],
          reminders: data.reminders || this.data.reminders || []
        };
        await this.githubClient.initDatabase(initialToPush);
        // Rileggi
        const reload = await this.githubClient.fetchAll();
        this.data = {
          ...reload.data,
          people: reload.data.people || [],
          places: reload.data.places || [],
          quotes: reload.data.quotes || [],
          reminders: reload.data.reminders || []
        };
      } else {
        this.data = {
          ...data,
          people: data.people || [],
          places: data.places || [],
          quotes: data.quotes || [],
          reminders: data.reminders || []
        };
      }

      // Salva copia cache in locale per ricaricamenti istantanei
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem('geem_github_cache', JSON.stringify(this.data));
        } catch (e) {}
      }

      this.setSyncStatus('synced');
      this.notify('all');
    } catch (err) {
      this.setSyncStatus('error', err.message);
      throw err;
    }
  }

  // Salvataggio asincrono su GitHub per una sezione specifica
  async syncKeyToGitHub(key, commitMessage) {
    if (this.mode !== 'github' || !this.githubClient) return;

    this.setSyncStatus('saving');
    try {
      const filePath = `data/${key}.json`;
      await this.githubClient.writeFile(filePath, this.data[key], commitMessage || `Update ${key}`);
      this.setSyncStatus('synced');
    } catch (err) {
      console.error(`Errore nel salvataggio di ${key}:`, err);
      this.setSyncStatus('error', err.message);
    }
  }

  // ===== GESTIONE ORE (TIMESHEETS) =====
  addTimesheet(entry) {
    const newEntry = {
      id: 't_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      date: entry.date || new Date().toISOString().split('T')[0],
      workerId: entry.workerId,
      siteId: entry.siteId,
      hours: parseFloat(entry.hours) || 0,
      hourlyRate: parseFloat(entry.hourlyRate) || 0,
      total: (parseFloat(entry.hours) || 0) * (parseFloat(entry.hourlyRate) || 0),
      notes: (entry.notes || '').trim()
    };

    this.data.timesheets.unshift(newEntry);
    this.notify('timesheets');
    this.syncKeyToGitHub('timesheets', `Aggiunte ore lavoratore: ${newEntry.hours}h`);
    return newEntry;
  }

  updateTimesheet(id, updated) {
    const index = this.data.timesheets.findIndex(t => t.id === id);
    if (index === -1) return false;

    const current = this.data.timesheets[index];
    const hours = parseFloat(updated.hours !== undefined ? updated.hours : current.hours) || 0;
    const hourlyRate = parseFloat(updated.hourlyRate !== undefined ? updated.hourlyRate : current.hourlyRate) || 0;

    this.data.timesheets[index] = {
      ...current,
      ...updated,
      hours,
      hourlyRate,
      total: hours * hourlyRate
    };

    this.notify('timesheets');
    this.syncKeyToGitHub('timesheets', `Modifica ore registrazione ${id}`);
    return true;
  }

  deleteTimesheet(id) {
    this.data.timesheets = this.data.timesheets.filter(t => t.id !== id);
    this.notify('timesheets');
    this.syncKeyToGitHub('timesheets', `Eliminazione registrazione ore ${id}`);
    return true;
  }

  // ===== GESTIONE SPESE (EXPENSES) =====
  addExpense(expense) {
    const newExpense = {
      id: 'e_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      date: expense.date || new Date().toISOString().split('T')[0],
      category: expense.category,
      siteId: expense.siteId || 'generale',
      amount: parseFloat(expense.amount) || 0,
      description: (expense.description || '').trim(),
      docNumber: (expense.docNumber || '').trim(),
      notes: (expense.notes || '').trim()
    };

    this.data.expenses.unshift(newExpense);
    this.notify('expenses');
    this.syncKeyToGitHub('expenses', `Nuova spesa: €${newExpense.amount} (${newExpense.category})`);
    return newExpense;
  }

  updateExpense(id, updated) {
    const index = this.data.expenses.findIndex(e => e.id === id);
    if (index === -1) return false;

    this.data.expenses[index] = {
      ...this.data.expenses[index],
      ...updated,
      amount: parseFloat(updated.amount !== undefined ? updated.amount : this.data.expenses[index].amount) || 0
    };

    this.notify('expenses');
    this.syncKeyToGitHub('expenses', `Modifica spesa ${id}`);
    return true;
  }

  deleteExpense(id) {
    this.data.expenses = this.data.expenses.filter(e => e.id !== id);
    this.notify('expenses');
    this.syncKeyToGitHub('expenses', `Eliminazione spesa ${id}`);
    return true;
  }

  // ===== GESTIONE LAVORATORI =====
  addWorker(worker) {
    const newWorker = {
      id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: (worker.name || '').trim(),
      avatar: worker.avatar || null,
      role: worker.role || 'Manovale Edile',
      company: (worker.company || '').trim(),
      phone: (worker.phone || '').trim(),
      email: (worker.email || '').trim(),
      hourlyRate: parseFloat(worker.hourlyRate) || 20.00,
      notes: (worker.notes || '').trim(),
      active: worker.active !== undefined ? worker.active : true
    };

    this.data.workers.push(newWorker);
    this.notify('workers');
    this.syncKeyToGitHub('workers', `Aggiunto lavoratore: ${newWorker.name}`);
    return newWorker;
  }

  updateWorker(id, updated) {
    const index = this.data.workers.findIndex(w => w.id === id);
    if (index === -1) return false;

    this.data.workers[index] = {
      ...this.data.workers[index],
      ...updated,
      avatar: updated.avatar !== undefined ? updated.avatar : this.data.workers[index].avatar,
      company: updated.company !== undefined ? (updated.company || '').trim() : (this.data.workers[index].company || ''),
      email: updated.email !== undefined ? (updated.email || '').trim() : (this.data.workers[index].email || ''),
      notes: updated.notes !== undefined ? (updated.notes || '').trim() : (this.data.workers[index].notes || ''),
      hourlyRate: parseFloat(updated.hourlyRate !== undefined ? updated.hourlyRate : this.data.workers[index].hourlyRate) || 0
    };

    this.notify('workers');
    this.syncKeyToGitHub('workers', `Modifica anagrafica lavoratore ${id}`);
    return true;
  }

  deleteWorker(id) {
    this.data.workers = this.data.workers.filter(w => w.id !== id);
    this.notify('workers');
    this.syncKeyToGitHub('workers', `Eliminazione lavoratore ${id}`);
    return true;
  }

  // ===== GESTIONE CLIENTI =====
  addClient(client) {
    const newClient = {
      id: 'c_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: (client.name || '').trim(),
      avatar: client.avatar || null,
      company: (client.company || '').trim(),
      phone: (client.phone || '').trim(),
      email: (client.email || '').trim(),
      notes: (client.notes || '').trim()
    };

    this.data.clients.push(newClient);
    this.notify('clients');
    this.syncKeyToGitHub('clients', `Aggiunto cliente: ${newClient.name}`);
    return newClient;
  }

  updateClient(id, updated) {
    const index = this.data.clients.findIndex(c => c.id === id);
    if (index === -1) return false;

    this.data.clients[index] = {
      ...this.data.clients[index],
      ...updated,
      avatar: updated.avatar !== undefined ? updated.avatar : this.data.clients[index].avatar,
      company: updated.company !== undefined ? (updated.company || '').trim() : (this.data.clients[index].company || ''),
      email: updated.email !== undefined ? (updated.email || '').trim() : (this.data.clients[index].email || ''),
      notes: updated.notes !== undefined ? (updated.notes || '').trim() : (this.data.clients[index].notes || '')
    };

    this.notify('clients');
    this.syncKeyToGitHub('clients', `Modifica cliente ${id}`);
    return true;
  }

  deleteClient(id) {
    this.data.clients = this.data.clients.filter(c => c.id !== id);
    this.notify('clients');
    this.syncKeyToGitHub('clients', `Eliminazione cliente ${id}`);
    return true;
  }

  // ===== GESTIONE PERSONE & ANAGRAFICHE COMPLETE =====
  addPerson(person) {
    const newPerson = {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: (person.name || '').trim(),
      avatar: person.avatar || null,
      type: person.type || 'altro', // 'commercialista', 'tecnico', 'fornitore', 'subappaltatore', 'sicurezza', 'collaboratore', 'altro'
      role: (person.role || '').trim(),
      company: (person.company || '').trim(),
      phone: (person.phone || '').trim(),
      email: (person.email || '').trim(),
      hourlyRate: person.hourlyRate ? (parseFloat(person.hourlyRate) || null) : null,
      notes: (person.notes || '').trim(),
      active: person.active !== undefined ? person.active : true,
      createdAt: new Date().toISOString()
    };

    if (!Array.isArray(this.data.people)) {
      this.data.people = [];
    }
    this.data.people.push(newPerson);
    this.notify('people');
    this.syncKeyToGitHub('people', `Aggiunta persona: ${newPerson.name} (${newPerson.type})`);
    return newPerson;
  }

  updatePerson(id, updated) {
    if (!Array.isArray(this.data.people)) this.data.people = [];
    const index = this.data.people.findIndex(p => p.id === id);
    if (index === -1) return false;

    this.data.people[index] = {
      ...this.data.people[index],
      ...updated,
      avatar: updated.avatar !== undefined ? updated.avatar : this.data.people[index].avatar,
      hourlyRate: updated.hourlyRate !== undefined 
        ? (updated.hourlyRate ? parseFloat(updated.hourlyRate) : null) 
        : this.data.people[index].hourlyRate
    };

    this.notify('people');
    this.syncKeyToGitHub('people', `Modifica anagrafica persona ${id}`);
    return true;
  }

  deletePerson(id) {
    if (!Array.isArray(this.data.people)) this.data.people = [];
    this.data.people = this.data.people.filter(p => p.id !== id);
    this.notify('people');
    this.syncKeyToGitHub('people', `Eliminazione persona ${id}`);
    return true;
  }

  // Restituisce l'elenco unificato di TUTTE le persone (lavoratori + clienti + professionisti)
  getAllPeople() {
    const list = [];

    // 1. Lavoratori e Operai
    (this.data.workers || []).forEach(w => {
      list.push({
        id: w.id,
        name: w.name,
        avatar: w.avatar || null,
        type: w.type || 'dipendente',
        typeLabel: w.type === 'subappaltatore' ? 'Subappaltatore / Artigiano' : 'Dipendente / Operaio',
        role: w.role || 'Operaio Edile',
        company: w.company || '',
        phone: w.phone || '',
        email: w.email || '',
        hourlyRate: w.hourlyRate || null,
        notes: w.notes || '',
        active: w.active !== undefined ? w.active : true,
        source: 'worker'
      });
    });

    // 2. Clienti (Committenti)
    (this.data.clients || []).forEach(c => {
      const sitesCount = (this.data.sites || []).filter(s => s.clientId === c.id).length;
      list.push({
        id: c.id,
        name: c.name,
        avatar: c.avatar || null,
        type: 'cliente',
        typeLabel: 'Cliente Committente',
        role: 'Cliente',
        company: c.company || '',
        phone: c.phone || '',
        email: c.email || '',
        hourlyRate: null,
        notes: c.notes || '',
        active: true,
        sitesCount: sitesCount,
        source: 'client'
      });
    });

    // 3. Altri contatti e professionisti della filiera edile
    const typeLabels = {
      commercialista: 'Commercialista & Fisco',
      tecnico: 'Geometra / Architetto / DL',
      fornitore: 'Fornitore Materiali',
      subappaltatore: 'Subappaltatore / Artigiano',
      sicurezza: 'Sicurezza Cantiere / RSPP',
      collaboratore: 'Collaboratore Esterno',
      altro: 'Altro Professionista'
    };

    (this.data.people || []).forEach(p => {
      list.push({
        id: p.id,
        name: p.name,
        avatar: p.avatar || null,
        type: p.type || 'altro',
        typeLabel: typeLabels[p.type] || 'Professionista',
        role: p.role || '',
        company: p.company || '',
        phone: p.phone || '',
        email: p.email || '',
        hourlyRate: p.hourlyRate || null,
        notes: p.notes || '',
        active: p.active !== undefined ? p.active : true,
        source: 'person'
      });
    });

    return list;
  }

  // ===== GESTIONE LUOGHI (DEPOSITI, DISCARICHE & CANTIERI) =====
  addPlace(place) {
    const newPlace = {
      id: 'pl_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: (place.name || '').trim(),
      type: place.type || 'altro', // 'discarica', 'deposito', 'fornitore', 'studio', 'ufficio', 'altro'
      address: (place.address || '').trim(),
      phone: (place.phone || '').trim(),
      hours: (place.hours || '').trim(),
      notes: (place.notes || '').trim(),
      active: place.active !== undefined ? place.active : true,
      createdAt: new Date().toISOString()
    };

    if (!Array.isArray(this.data.places)) {
      this.data.places = [];
    }
    this.data.places.push(newPlace);
    this.notify('places');
    this.syncKeyToGitHub('places', `Aggiunto luogo: ${newPlace.name} (${newPlace.type})`);
    return newPlace;
  }

  updatePlace(id, updated) {
    if (!Array.isArray(this.data.places)) this.data.places = [];
    const index = this.data.places.findIndex(p => p.id === id);
    if (index === -1) return false;

    this.data.places[index] = {
      ...this.data.places[index],
      ...updated,
      name: updated.name !== undefined ? updated.name.trim() : this.data.places[index].name,
      type: updated.type !== undefined ? updated.type : this.data.places[index].type,
      address: updated.address !== undefined ? updated.address.trim() : this.data.places[index].address,
      phone: updated.phone !== undefined ? updated.phone.trim() : this.data.places[index].phone,
      hours: updated.hours !== undefined ? updated.hours.trim() : this.data.places[index].hours,
      notes: updated.notes !== undefined ? updated.notes.trim() : this.data.places[index].notes,
      active: updated.active !== undefined ? updated.active : this.data.places[index].active
    };

    this.notify('places');
    this.syncKeyToGitHub('places', `Modifica luogo ${id}`);
    return true;
  }

  deletePlace(id) {
    if (!Array.isArray(this.data.places)) this.data.places = [];
    this.data.places = this.data.places.filter(p => p.id !== id);
    this.notify('places');
    this.syncKeyToGitHub('places', `Eliminazione luogo ${id}`);
    return true;
  }

  // ===== GESTIONE PREVENTIVI & COMPUTI EDILI =====
  getQuotes() {
    if (!Array.isArray(this.data.quotes)) {
      this.data.quotes = JSON.parse(JSON.stringify(INITIAL_QUOTES));
    }
    return this.data.quotes;
  }

  getQuote(id) {
    return this.getQuotes().find(q => q.id === id) || null;
  }

  getNextQuoteNumber() {
    const quotes = this.getQuotes();
    const currentYear = new Date().getFullYear();
    const prefix = `PREV-${currentYear}-`;
    let maxNum = 0;
    quotes.forEach(q => {
      if (q.number && q.number.startsWith(prefix)) {
        const numPart = parseInt(q.number.replace(prefix, ''), 10);
        if (!isNaN(numPart) && numPart > maxNum) maxNum = numPart;
      }
    });
    return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
  }

  addQuote(quote) {
    if (!Array.isArray(this.data.quotes)) this.data.quotes = [];

    const newQuote = {
      id: quote.id || `q_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      number: quote.number || this.getNextQuoteNumber(),
      date: quote.date || new Date().toISOString().split('T')[0],
      validUntil: quote.validUntil || '',
      status: quote.status || 'draft', // 'draft', 'sent', 'accepted', 'rejected'
      title: (quote.title || 'Nuovo Preventivo Lavori Edili').trim(),
      clientId: quote.clientId || '',
      clientName: (quote.clientName || '').trim(),
      clientAddress: (quote.clientAddress || '').trim(),
      clientPhone: (quote.clientPhone || '').trim(),
      clientFiscal: (quote.clientFiscal || '').trim(),
      siteId: quote.siteId || '',
      siteAddress: (quote.siteAddress || '').trim(),
      sections: Array.isArray(quote.sections) ? quote.sections : [],
      discountPercent: Number(quote.discountPercent) || 0,
      vatRate: quote.vatRate !== undefined ? Number(quote.vatRate) : 10,
      paymentTerms: (quote.paymentTerms || '30% acconto, 40% a SAL intermedio, 30% a saldo fine lavori').trim(),
      estimatedDays: (quote.estimatedDays || '30 giorni lavorativi').trim(),
      notes: (quote.notes || '').trim(),
      createdAt: quote.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.data.quotes.unshift(newQuote);
    this.notify('quotes');
    this.syncKeyToGitHub('quotes', `Creato preventivo: ${newQuote.number} - ${newQuote.title}`);
    return newQuote;
  }

  updateQuote(id, updated) {
    if (!Array.isArray(this.data.quotes)) this.data.quotes = [];
    const index = this.data.quotes.findIndex(q => q.id === id);
    if (index === -1) return false;

    this.data.quotes[index] = {
      ...this.data.quotes[index],
      ...updated,
      updatedAt: new Date().toISOString()
    };

    this.notify('quotes');
    this.syncKeyToGitHub('quotes', `Modifica preventivo ${id}`);
    return true;
  }

  deleteQuote(id) {
    if (!Array.isArray(this.data.quotes)) this.data.quotes = [];
    this.data.quotes = this.data.quotes.filter(q => q.id !== id);
    this.notify('quotes');
    this.syncKeyToGitHub('quotes', `Eliminazione preventivo ${id}`);
    return true;
  }

  // ===== GESTIONE PROMEMORIA & AGENDA CANTIERE =====
  getReminders() {
    if (!Array.isArray(this.data.reminders)) {
      this.data.reminders = JSON.parse(JSON.stringify(INITIAL_REMINDERS));
    }
    return this.data.reminders;
  }

  addReminder(rem) {
    if (!Array.isArray(this.data.reminders)) this.data.reminders = [];
    const newRem = {
      id: 'rem_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      title: (rem.title || '').trim(),
      category: rem.category || 'altro',
      priority: rem.priority || 'normale',
      date: rem.date || new Date().toISOString().split('T')[0],
      time: rem.time || '09:00',
      alarmMinutes: rem.alarmMinutes !== undefined ? parseInt(rem.alarmMinutes, 10) : 15,
      siteId: rem.siteId || '',
      contactRef: rem.contactRef || '',
      contactName: (rem.contactName || '').trim(),
      contactPhone: (rem.contactPhone || '').trim(),
      notes: (rem.notes || '').trim(),
      done: Boolean(rem.done),
      createdAt: new Date().toISOString()
    };
    this.data.reminders.unshift(newRem);
    this.notify('reminders');
    this.syncKeyToGitHub('reminders', `Nuovo promemoria: ${newRem.title}`);
    return newRem;
  }

  updateReminder(id, updated) {
    if (!Array.isArray(this.data.reminders)) this.data.reminders = [];
    const idx = this.data.reminders.findIndex(r => r.id === id);
    if (idx === -1) return false;
    this.data.reminders[idx] = {
      ...this.data.reminders[idx],
      ...updated,
      updatedAt: new Date().toISOString()
    };
    this.notify('reminders');
    this.syncKeyToGitHub('reminders', `Aggiornato promemoria: ${this.data.reminders[idx].title}`);
    return true;
  }

  toggleReminderDone(id) {
    if (!Array.isArray(this.data.reminders)) return false;
    const idx = this.data.reminders.findIndex(r => r.id === id);
    if (idx === -1) return false;
    this.data.reminders[idx].done = !this.data.reminders[idx].done;
    this.data.reminders[idx].updatedAt = new Date().toISOString();
    this.notify('reminders');
    this.syncKeyToGitHub('reminders', `${this.data.reminders[idx].done ? 'Completato' : 'Riaperto'} promemoria: ${this.data.reminders[idx].title}`);
    return this.data.reminders[idx].done;
  }

  deleteReminder(id) {
    if (!Array.isArray(this.data.reminders)) return false;
    this.data.reminders = this.data.reminders.filter(r => r.id !== id);
    this.notify('reminders');
    this.syncKeyToGitHub('reminders', `Eliminato promemoria ${id}`);
    return true;
  }

  // Restituisce l'elenco unificato di TUTTI i luoghi (Cantieri Edili + Depositi/Discariche/Studi)
  getAllPlaces() {
    const list = [];

    // 1. Cantieri Edili (generati automaticamente dai cantieri salvati)
    (this.data.sites || []).forEach(site => {
      const client = (this.data.clients || []).find(c => c.id === site.clientId);
      list.push({
        id: site.id,
        name: site.name,
        code: site.code || '',
        type: 'cantiere',
        typeLabel: 'Cantiere Edile',
        address: site.address || '',
        phone: client ? (client.phone || '') : '',
        clientName: client ? client.name : '',
        hours: 'Orario Lavori: Lun-Ven 07:30 - 17:30',
        notes: site.notes || (client ? `Committente: ${client.name}` : ''),
        status: site.status || 'in_corso',
        startDate: site.startDate || '',
        endDate: site.endDate || '',
        source: 'site',
        active: site.status !== 'completato'
      });
    });

    // 2. Luoghi personalizzati (Discariche, Depositi, Fornitori, Studi, Uffici, Altro)
    const typeLabels = {
      discarica: 'Discarica / Smaltimento Inerti',
      deposito: 'Deposito & Magazzino Mezzi',
      fornitore: 'Fornitore Materiali / Noleggio',
      studio: 'Studio Tecnico & Progettazione',
      ufficio: 'Sede / Ufficio Amministrativo',
      altro: 'Altro Punto di Interesse'
    };

    (this.data.places || []).forEach(p => {
      list.push({
        id: p.id,
        name: p.name,
        code: '',
        type: p.type || 'altro',
        typeLabel: typeLabels[p.type] || 'Altro Luogo',
        address: p.address || '',
        phone: p.phone || '',
        clientName: '',
        hours: p.hours || '',
        notes: p.notes || '',
        status: p.active !== false ? 'attivo' : 'inattivo',
        startDate: '',
        endDate: '',
        source: 'place',
        active: p.active !== false
      });
    });

    return list;
  }

  // ===== GESTIONE CANTIERI =====
  addSite(site) {
    const quoteAmount = parseFloat(site.quoteAmount) || 0;
    const payments = Array.isArray(site.payments) ? site.payments.map(p => ({
      id: p.id || ('p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4)),
      date: p.date || new Date().toISOString().split('T')[0],
      amount: parseFloat(p.amount) || 0,
      note: (p.note || '').trim()
    })) : [];

    const newSite = {
      id: 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      code: (site.code || `CANT-${Date.now().toString().slice(-4)}`).trim(),
      name: (site.name || '').trim(),
      clientId: site.clientId || '',
      address: (site.address || '').trim(),
      status: site.status || 'in_corso',
      startDate: site.startDate || '',
      endDate: site.endDate || '',
      quoteAmount: quoteAmount,
      payments: payments,
      attachments: Array.isArray(site.attachments) ? site.attachments : [],
      notes: (site.notes || '').trim()
    };

    this.data.sites.push(newSite);
    this.notify('sites');
    this.syncKeyToGitHub('sites', `Nuovo cantiere: ${newSite.code} ${newSite.name}`);
    return newSite;
  }

  updateSite(id, updated) {
    const index = this.data.sites.findIndex(s => s.id === id);
    if (index === -1) return false;

    const current = this.data.sites[index];
    const quoteAmount = updated.quoteAmount !== undefined ? (parseFloat(updated.quoteAmount) || 0) : (current.quoteAmount || 0);
    const payments = updated.payments !== undefined ? (Array.isArray(updated.payments) ? updated.payments.map(p => ({
      id: p.id || ('p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4)),
      date: p.date || new Date().toISOString().split('T')[0],
      amount: parseFloat(p.amount) || 0,
      note: (p.note || '').trim()
    })) : []) : (current.payments || []);

    const attachments = updated.attachments !== undefined ? updated.attachments : (current.attachments || []);

    this.data.sites[index] = {
      ...current,
      ...updated,
      quoteAmount,
      payments,
      attachments
    };

    this.notify('sites');
    this.syncKeyToGitHub('sites', `Modifica cantiere ${id}`);
    return true;
  }

  deleteSite(id) {
    this.data.sites = this.data.sites.filter(s => s.id !== id);
    this.notify('sites');
    this.syncKeyToGitHub('sites', `Eliminazione cantiere ${id}`);
    return true;
  }

  // ===== GESTIONE PROFILO AZIENDA & CARTA INTESTATA =====
  getCompany() {
    if (!this.data.config) this.data.config = {};
    if (!this.data.config.company) {
      this.data.config.company = JSON.parse(JSON.stringify(INITIAL_COMPANY));
    }
    return this.data.config.company;
  }

  updateCompany(updated) {
    if (!this.data.config) this.data.config = {};
    const current = this.getCompany();
    this.data.config.company = {
      ...current,
      ...updated
    };
    this.notify('config');
    this.syncKeyToGitHub('config', `Aggiornamento intestazione aziendale: ${this.data.config.company.name}`);
    return this.data.config.company;
  }

  // ===== GESTIONE TIPOLOGIE / CONFIG =====
  addWorkerRole(role) {
    const r = role.trim();
    if (!r || this.data.config.workerRoles.includes(r)) return false;
    this.data.config.workerRoles.push(r);
    this.notify('config');
    this.syncKeyToGitHub('config', `Aggiunta tipologia lavoratore: ${r}`);
    return true;
  }

  deleteWorkerRole(role) {
    this.data.config.workerRoles = this.data.config.workerRoles.filter(r => r !== role);
    this.notify('config');
    this.syncKeyToGitHub('config', `Rimozione tipologia lavoratore: ${role}`);
    return true;
  }

  addExpenseCategory(cat) {
    const c = cat.trim();
    if (!c || this.data.config.expenseCategories.includes(c)) return false;
    this.data.config.expenseCategories.push(c);
    this.notify('config');
    this.syncKeyToGitHub('config', `Aggiunta categoria spesa: ${c}`);
    return true;
  }

  deleteExpenseCategory(cat) {
    this.data.config.expenseCategories = this.data.config.expenseCategories.filter(c => c !== cat);
    this.notify('config');
    this.syncKeyToGitHub('config', `Rimozione categoria spesa: ${cat}`);
    return true;
  }

  // ===== ESPORTAZIONE / IMPORTAZIONE BACKUP =====
  exportFullBackup() {
    return JSON.stringify({
      version: '1.0',
      exportedAt: new Date().toISOString(),
      data: this.data
    }, null, 2);
  }

  async importFullBackup(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed.data) throw new Error('File di backup non valido');

    this.data = parsed.data;
    this.notify('all');

    if (this.mode === 'github' && this.githubClient) {
      await this.githubClient.initDatabase(this.data);
    }
  }

  // Calcoli e aggregazioni statistiche
  getStats() {
    const today = new Date().toISOString().split('T')[0];

    const todayTimesheets = this.data.timesheets.filter(t => t.date === today);
    const todayHours = todayTimesheets.reduce((acc, t) => acc + (t.hours || 0), 0);
    const todayHoursCost = todayTimesheets.reduce((acc, t) => acc + (t.total || 0), 0);

    const todayExpenses = this.data.expenses.filter(e => e.date === today);
    const todayExpensesTotal = todayExpenses.reduce((acc, e) => acc + (e.amount || 0), 0);

    const activeSites = this.data.sites.filter(s => s.status === 'in_corso').length;
    const activeWorkers = this.data.workers.filter(w => w.active).length;

    return {
      today,
      todayHours,
      todayHoursCost,
      todayExpensesTotal,
      activeSites,
      activeWorkers
    };
  }

  // Calcola il costo totale e i pagamenti di un cantiere
  getSiteCost(siteId) {
    const site = this.data.sites.find(s => s.id === siteId);
    const siteTimesheets = this.data.timesheets.filter(t => t.siteId === siteId);
    const hoursTotal = siteTimesheets.reduce((acc, t) => acc + (t.hours || 0), 0);
    const laborCost = siteTimesheets.reduce((acc, t) => acc + (t.total || 0), 0);

    const siteExpenses = this.data.expenses.filter(e => e.siteId === siteId);
    const expensesTotal = siteExpenses.reduce((acc, e) => acc + (e.amount || 0), 0);

    const quoteAmount = (site && parseFloat(site.quoteAmount)) || 0;
    const payments = (site && Array.isArray(site.payments)) ? site.payments : [];
    const attachments = (site && Array.isArray(site.attachments)) ? site.attachments : [];
    const paymentsTotal = payments.reduce((acc, p) => acc + (parseFloat(p.amount) || 0), 0);
    const balanceRemaining = Math.max(0, quoteAmount - paymentsTotal);

    const totalCost = laborCost + expensesTotal;
    // Calcolo Utile & Margine Operativo
    const profit = quoteAmount > 0 ? (quoteAmount - totalCost) : 0;
    const profitMargin = quoteAmount > 0 ? Math.round((profit / quoteAmount) * 100) : null;
    const costBudgetUsage = quoteAmount > 0 ? Math.round((totalCost / quoteAmount) * 100) : null;

    return {
      hoursTotal,
      laborCost,
      expensesTotal,
      totalCost,
      quoteAmount,
      paymentsTotal,
      balanceRemaining,
      profit,
      profitMargin,
      costBudgetUsage,
      paymentsCount: payments.length,
      attachmentsCount: attachments.length
    };
  }

  // Riepilogo Finanziario Aziendale, Cash Flow & Scadenzario Incassi con filtri periodo
  getFinancialSummary(periodKey = 'year') {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0 to 11

    let periodType = 'date'; // 'date' | 'active_sites' | 'all'
    let startDate = '';
    let endDate = '';
    let periodLabel = '';

    const pad = (n) => String(n).padStart(2, '0');
    const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];

    if (periodKey === 'month') {
      startDate = `${currentYear}-${pad(currentMonth + 1)}-01`;
      const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();
      endDate = `${currentYear}-${pad(currentMonth + 1)}-${pad(lastDay)}`;
      periodLabel = `${monthNames[currentMonth]} ${currentYear}`;
    } else if (periodKey === 'last_month') {
      const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      startDate = `${prevYear}-${pad(prevMonth + 1)}-01`;
      const lastDay = new Date(prevYear, prevMonth + 1, 0).getDate();
      endDate = `${prevYear}-${pad(prevMonth + 1)}-${pad(lastDay)}`;
      periodLabel = `${monthNames[prevMonth]} ${prevYear}`;
    } else if (periodKey === 'year') {
      startDate = `${currentYear}-01-01`;
      endDate = `${currentYear}-12-31`;
      periodLabel = `Anno ${currentYear}`;
    } else if (periodKey === 'active') {
      periodType = 'active_sites';
      periodLabel = 'Cantieri In Corso';
    } else {
      // 'all'
      periodType = 'all';
      periodLabel = 'Tutto lo Storico';
    }

    let totalQuotes = 0;
    let totalPaid = 0;
    let totalBalanceDue = 0;
    let totalLaborCost = 0;
    let totalExpenses = 0;
    let totalCosts = 0;
    let totalHours = 0;

    const sitesWithPendingBalance = [];
    const sitesAtRisk = [];

    if (periodType === 'date') {
      // 1. Manodopera nel periodo
      const periodTimesheets = this.data.timesheets.filter(t => t.date && t.date >= startDate && t.date <= endDate);
      totalHours = periodTimesheets.reduce((acc, t) => acc + (t.hours || 0), 0);
      totalLaborCost = periodTimesheets.reduce((acc, t) => acc + (t.total || 0), 0);

      // 2. Spese nel periodo
      const periodExpenses = this.data.expenses.filter(e => e.date && e.date >= startDate && e.date <= endDate);
      totalExpenses = periodExpenses.reduce((acc, e) => acc + (e.amount || 0), 0);
      totalCosts = totalLaborCost + totalExpenses;

      // 3. Incassi e commesse
      this.data.sites.forEach(site => {
        const cost = this.getSiteCost(site.id);
        const payments = Array.isArray(site.payments) ? site.payments : [];

        // Pagamenti ricevuti nel periodo selezionato
        const periodPayments = payments.filter(p => p.date && p.date >= startDate && p.date <= endDate);
        const periodPaid = periodPayments.reduce((acc, p) => acc + (parseFloat(p.amount) || 0), 0);
        totalPaid += periodPaid;

        // Attività cantiere nel periodo
        const hasActivity = (
          (site.startDate && site.startDate >= startDate && site.startDate <= endDate) ||
          periodPayments.length > 0 ||
          periodTimesheets.some(t => t.siteId === site.id) ||
          periodExpenses.some(e => e.siteId === site.id)
        );

        if (hasActivity) {
          totalQuotes += (parseFloat(site.quoteAmount) || 0);
        }

        // Crediti vivi (saldo da incassare)
        if (cost.quoteAmount > 0 && cost.balanceRemaining > 0) {
          totalBalanceDue += cost.balanceRemaining;
          sitesWithPendingBalance.push({
            site,
            cost,
            percentPaid: cost.quoteAmount > 0 ? Math.round((cost.paymentsTotal / cost.quoteAmount) * 100) : 0,
            isCompleted: site.status === 'completato'
          });
        }

        // Alert redditività
        if (cost.quoteAmount > 0 && (cost.profit < 0 || (cost.costBudgetUsage !== null && cost.costBudgetUsage >= 85))) {
          sitesAtRisk.push({ site, cost });
        }
      });
    } else if (periodType === 'active_sites') {
      // Solo commesse aperte
      const activeSitesList = this.data.sites.filter(s => s.status !== 'completato');

      activeSitesList.forEach(site => {
        const cost = this.getSiteCost(site.id);
        totalQuotes += cost.quoteAmount;
        totalPaid += cost.paymentsTotal;
        totalBalanceDue += cost.balanceRemaining;
        totalLaborCost += cost.laborCost;
        totalExpenses += cost.expensesTotal;
        totalCosts += cost.totalCost;
        totalHours += cost.hoursTotal;

        if (cost.quoteAmount > 0 && cost.balanceRemaining > 0) {
          sitesWithPendingBalance.push({
            site,
            cost,
            percentPaid: cost.quoteAmount > 0 ? Math.round((cost.paymentsTotal / cost.quoteAmount) * 100) : 0,
            isCompleted: false
          });
        }

        if (cost.quoteAmount > 0 && (cost.profit < 0 || (cost.costBudgetUsage !== null && cost.costBudgetUsage >= 85))) {
          sitesAtRisk.push({ site, cost });
        }
      });
    } else {
      // 'all' - Tutto lo storico cumulativo
      this.data.sites.forEach(site => {
        const cost = this.getSiteCost(site.id);
        totalQuotes += cost.quoteAmount;
        totalPaid += cost.paymentsTotal;
        totalBalanceDue += cost.balanceRemaining;
        totalLaborCost += cost.laborCost;
        totalExpenses += cost.expensesTotal;
        totalCosts += cost.totalCost;
        totalHours += cost.hoursTotal;

        if (cost.quoteAmount > 0 && cost.balanceRemaining > 0) {
          sitesWithPendingBalance.push({
            site,
            cost,
            percentPaid: cost.quoteAmount > 0 ? Math.round((cost.paymentsTotal / cost.quoteAmount) * 100) : 0,
            isCompleted: site.status === 'completato'
          });
        }

        if (cost.quoteAmount > 0 && (cost.profit < 0 || (cost.costBudgetUsage !== null && cost.costBudgetUsage >= 85))) {
          sitesAtRisk.push({ site, cost });
        }
      });
    }

    // Ordina cantieri con saldo pendente: prima i completati (emergenza sollecito!), poi per saldo decrescente
    sitesWithPendingBalance.sort((a, b) => {
      if (a.isCompleted && !b.isCompleted) return -1;
      if (!a.isCompleted && b.isCompleted) return 1;
      return b.cost.balanceRemaining - a.cost.balanceRemaining;
    });

    const totalProfit = periodType === 'date'
      ? (totalPaid - totalCosts)
      : (totalQuotes > 0 ? (totalQuotes - totalCosts) : 0);

    const avgProfitMargin = periodType === 'date'
      ? (totalPaid > 0 ? Math.round(((totalPaid - totalCosts) / totalPaid) * 100) : null)
      : (totalQuotes > 0 ? Math.round(((totalQuotes - totalCosts) / totalQuotes) * 100) : null);

    const overallPaidPercent = totalQuotes > 0 ? Math.round((totalPaid / totalQuotes) * 100) : 0;

    return {
      periodKey,
      periodType,
      periodLabel,
      startDate,
      endDate,
      totalQuotes,
      totalPaid,
      totalBalanceDue,
      totalLaborCost,
      totalExpenses,
      totalCosts,
      totalHours,
      totalProfit,
      avgProfitMargin,
      overallPaidPercent,
      sitesWithPendingBalance,
      sitesAtRisk,
      pendingCount: sitesWithPendingBalance.length,
      completedWithBalanceCount: sitesWithPendingBalance.filter(s => s.isCompleted).length
    };
  }

  /**
   * Calcola tutte le metriche dettagliate per la pagina Report & Esportazione PDF.
   * Supporta periodi predefiniti, mese specifico, range custom, esclusione cantieri e filtri multipli.
   */
  getReportData(options = {}) {
    const pad = (n) => String(n).padStart(2, '0');
    const monthNames = [
      'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
      'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
    ];
    const shortMonths = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

    const daysInMonth = (year, month1to12) => new Date(year, month1to12, 0).getDate();
    const parseIso = (isoStr) => {
      if (!isoStr || typeof isoStr !== 'string') return null;
      const parts = isoStr.split('-').map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return null;
      return { y: parts[0], m: parts[1], d: parts[2] };
    };
    const toIso = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
    const diffDaysInclusive = (fromStr, toStr) => {
      const a = parseIso(fromStr);
      const b = parseIso(toStr);
      if (!a || !b) return 0;
      const utcA = Date.UTC(a.y, a.m - 1, a.d);
      const utcB = Date.UTC(b.y, b.m - 1, b.d);
      return Math.max(1, Math.round((utcB - utcA) / 86400000) + 1);
    };
    const shiftIsoDays = (isoStr, deltaDays) => {
      const p = parseIso(isoStr);
      if (!p) return '';
      const dt = new Date(Date.UTC(p.y, p.m - 1, p.d + deltaDays));
      return toIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    };

    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth() + 1; // 1..12

    const periodType = options.periodType || 'last_month';
    let startDate = '';
    let endDate = '';
    let periodLabel = '';
    let prevStartDate = '';
    let prevEndDate = '';
    let prevPeriodLabel = '';

    if (periodType === 'current_month') {
      startDate = toIso(curY, curM, 1);
      endDate = toIso(curY, curM, daysInMonth(curY, curM));
      periodLabel = `${monthNames[curM - 1]} ${curY}`;
      const pM = curM === 1 ? 12 : curM - 1;
      const pY = curM === 1 ? curY - 1 : curY;
      prevStartDate = toIso(pY, pM, 1);
      prevEndDate = toIso(pY, pM, daysInMonth(pY, pM));
      prevPeriodLabel = `${monthNames[pM - 1]} ${pY}`;
    } else if (periodType === 'last_month') {
      const targetM = curM === 1 ? 12 : curM - 1;
      const targetY = curM === 1 ? curY - 1 : curY;
      startDate = toIso(targetY, targetM, 1);
      endDate = toIso(targetY, targetM, daysInMonth(targetY, targetM));
      periodLabel = `${monthNames[targetM - 1]} ${targetY}`;
      const pM = targetM === 1 ? 12 : targetM - 1;
      const pY = targetM === 1 ? targetY - 1 : targetY;
      prevStartDate = toIso(pY, pM, 1);
      prevEndDate = toIso(pY, pM, daysInMonth(pY, pM));
      prevPeriodLabel = `${monthNames[pM - 1]} ${pY}`;
    } else if (periodType === 'quarter') {
      // Ultimi 3 mesi completi + corrente oppure ultimi 3 mesi solari fino a fine mese scorso/corrente
      // Calcoliamo ultimi 3 mesi solari terminanti al mese scorso se siamo a inizio mese o inclusivo degli ultimi 3 mesi
      const endM = curM === 1 ? 12 : curM - 1;
      const endY = curM === 1 ? curY - 1 : curY;
      let startM = endM - 2;
      let startY = endY;
      if (startM <= 0) {
        startM += 12;
        startY -= 1;
      }
      startDate = toIso(startY, startM, 1);
      endDate = toIso(endY, endM, daysInMonth(endY, endM));
      periodLabel = `Trimestre ${shortMonths[startM - 1]}–${shortMonths[endM - 1]} ${endY}`;
      let pEndM = startM - 1;
      let pEndY = startY;
      if (pEndM <= 0) {
        pEndM += 12;
        pEndY -= 1;
      }
      let pStartM = pEndM - 2;
      let pStartY = pEndY;
      if (pStartM <= 0) {
        pStartM += 12;
        pStartY -= 1;
      }
      prevStartDate = toIso(pStartY, pStartM, 1);
      prevEndDate = toIso(pEndY, pEndM, daysInMonth(pEndY, pEndM));
      prevPeriodLabel = `${shortMonths[pStartM - 1]}–${shortMonths[pEndM - 1]} ${pEndY}`;
    } else if (periodType === 'year') {
      startDate = `${curY}-01-01`;
      endDate = `${curY}-12-31`;
      periodLabel = `Anno ${curY}`;
      prevStartDate = `${curY - 1}-01-01`;
      prevEndDate = `${curY - 1}-12-31`;
      prevPeriodLabel = `Anno ${curY - 1}`;
    } else if (periodType === 'custom_month') {
      const cm = (options.customMonth || '').match(/^(\d{4})-(\d{2})$/);
      const y = cm ? parseInt(cm[1], 10) : (curM === 1 ? curY - 1 : curY);
      const m = cm ? parseInt(cm[2], 10) : (curM === 1 ? 12 : curM - 1);
      startDate = toIso(y, m, 1);
      endDate = toIso(y, m, daysInMonth(y, m));
      periodLabel = `${monthNames[m - 1]} ${y}`;
      const pM = m === 1 ? 12 : m - 1;
      const pY = m === 1 ? y - 1 : y;
      prevStartDate = toIso(pY, pM, 1);
      prevEndDate = toIso(pY, pM, daysInMonth(pY, pM));
      prevPeriodLabel = `${monthNames[pM - 1]} ${pY}`;
    } else if (periodType === 'custom_range' && options.dateFrom && options.dateTo) {
      startDate = options.dateFrom <= options.dateTo ? options.dateFrom : options.dateTo;
      endDate = options.dateFrom <= options.dateTo ? options.dateTo : options.dateFrom;
      const fmtIt = (s) => {
        const p = parseIso(s);
        return p ? `${pad(p.d)}/${pad(p.m)}/${p.y}` : s;
      };
      periodLabel = `${fmtIt(startDate)} – ${fmtIt(endDate)}`;
      const len = diffDaysInclusive(startDate, endDate);
      prevEndDate = shiftIsoDays(startDate, -1);
      prevStartDate = shiftIsoDays(prevEndDate, -(len - 1));
      prevPeriodLabel = `${fmtIt(prevStartDate)} – ${fmtIt(prevEndDate)}`;
    } else {
      // 'all'
      startDate = '1970-01-01';
      endDate = '2099-12-31';
      periodLabel = 'Tutto lo Storico Aziendale';
      prevStartDate = '';
      prevEndDate = '';
      prevPeriodLabel = '';
    }

    const excludedSet = new Set(Array.isArray(options.excludedSiteIds) ? options.excludedSiteIds : []);
    const siteStatusFilter = options.siteStatus || 'all';
    const clientFilter = options.clientId || 'all';
    const workerFilter = options.workerId || 'all';
    const categoryFilter = options.expenseCategory || 'all';
    const includeUnassigned = options.includeUnassigned !== false;

    const allSites = Array.isArray(this.data.sites) ? this.data.sites : [];
    const workers = Array.isArray(this.data.workers) ? this.data.workers : [];
    const clients = Array.isArray(this.data.clients) ? this.data.clients : [];
    const allTimesheets = Array.isArray(this.data.timesheets) ? this.data.timesheets : [];
    const allExpenses = Array.isArray(this.data.expenses) ? this.data.expenses : [];
    const allQuotes = typeof this.getQuotes === 'function' ? this.getQuotes() : (this.data.quotes || []);

    const includedSites = [];
    const excludedSites = [];

    allSites.forEach(site => {
      const isExplicitlyExcluded = excludedSet.has(site.id);
      const statusMismatch = siteStatusFilter !== 'all' && site.status !== siteStatusFilter;
      const clientMismatch = clientFilter !== 'all' && site.clientId !== clientFilter;
      if (isExplicitlyExcluded || statusMismatch || clientMismatch) {
        excludedSites.push({
          site,
          reason: isExplicitlyExcluded ? 'escluso manualmente' : (statusMismatch ? 'filtro stato' : 'filtro cliente')
        });
      } else {
        includedSites.push(site);
      }
    });

    const includedSiteIds = new Set(includedSites.map(s => s.id));

    const isItemSiteAllowed = (siteId) => {
      if (!siteId) {
        // Le voci senza cantiere si includono solo se non stiamo filtrando per un cliente o stato specifico
        // (oppure se includeUnassigned è true e non ci sono filtri restrittivi di cliente/stato)
        if (!includeUnassigned || excludedSet.has('__unassigned__')) return false;
        if (clientFilter !== 'all' || siteStatusFilter !== 'all') return false;
        return true;
      }
      return includedSiteIds.has(siteId);
    };

    const inRange = (dateStr, s, e) => Boolean(dateStr && s && e && dateStr >= s && dateStr <= e);

    // Filtra movimenti del periodo corrente
    const periodTimesheets = allTimesheets.filter(t =>
      inRange(t.date, startDate, endDate) &&
      isItemSiteAllowed(t.siteId) &&
      (workerFilter === 'all' || t.workerId === workerFilter)
    );

    const periodExpenses = allExpenses.filter(e =>
      inRange(e.date, startDate, endDate) &&
      isItemSiteAllowed(e.siteId) &&
      (categoryFilter === 'all' || e.category === categoryFilter)
    );

    const periodPayments = [];
    includedSites.forEach(site => {
      const payments = Array.isArray(site.payments) ? site.payments : [];
      payments.forEach(p => {
        if (inRange(p.date, startDate, endDate)) {
          periodPayments.push({
            ...p,
            amount: parseFloat(p.amount) || 0,
            siteId: site.id,
            siteCode: site.code,
            siteName: site.name,
            clientId: site.clientId
          });
        }
      });
    });
    periodPayments.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    // Filtra movimenti del periodo precedente per il confronto Delta %
    let prevHours = 0;
    let prevLaborCost = 0;
    let prevExpensesCost = 0;
    let prevPaid = 0;
    if (prevStartDate && prevEndDate) {
      const prevTs = allTimesheets.filter(t =>
        inRange(t.date, prevStartDate, prevEndDate) &&
        isItemSiteAllowed(t.siteId) &&
        (workerFilter === 'all' || t.workerId === workerFilter)
      );
      prevHours = prevTs.reduce((acc, t) => acc + (parseFloat(t.hours) || 0), 0);
      prevLaborCost = prevTs.reduce((acc, t) => acc + (parseFloat(t.total) || 0), 0);

      const prevExp = allExpenses.filter(e =>
        inRange(e.date, prevStartDate, prevEndDate) &&
        isItemSiteAllowed(e.siteId) &&
        (categoryFilter === 'all' || e.category === categoryFilter)
      );
      prevExpensesCost = prevExp.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);

      includedSites.forEach(site => {
        const payments = Array.isArray(site.payments) ? site.payments : [];
        payments.forEach(p => {
          if (inRange(p.date, prevStartDate, prevEndDate)) {
            prevPaid += parseFloat(p.amount) || 0;
          }
        });
      });
    }
    const prevTotalCosts = prevLaborCost + prevExpensesCost;
    const prevNetCashflow = prevPaid - prevTotalCosts;

    // Metriche principali periodo corrente
    const totalHours = periodTimesheets.reduce((acc, t) => acc + (parseFloat(t.hours) || 0), 0);
    const totalLaborCost = periodTimesheets.reduce((acc, t) => acc + (parseFloat(t.total) || 0), 0);
    const totalExpensesCost = periodExpenses.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
    const totalCosts = totalLaborCost + totalExpensesCost;
    const totalPaid = periodPayments.reduce((acc, p) => acc + p.amount, 0);
    const netCashflow = totalPaid - totalCosts;

    const workDaysSet = new Set(periodTimesheets.map(t => t.date).filter(Boolean));
    const activeWorkersSet = new Set(periodTimesheets.map(t => t.workerId).filter(Boolean));
    const uniqueWorkDays = workDaysSet.size;
    const avgHoursPerWorkDay = uniqueWorkDays > 0 ? +(totalHours / uniqueWorkDays).toFixed(1) : 0;
    const avgHourlyRate = totalHours > 0 ? +(totalLaborCost / totalHours).toFixed(2) : 0;
    const laborSharePct = totalCosts > 0 ? Math.round((totalLaborCost / totalCosts) * 100) : 0;
    const expensesSharePct = totalCosts > 0 ? 100 - laborSharePct : 0;
    const cashflowMarginPct = totalPaid > 0 ? Math.round(((totalPaid - totalCosts) / totalPaid) * 100) : null;
    const avgExpenseAmount = periodExpenses.length > 0 ? +(totalExpensesCost / periodExpenses.length).toFixed(2) : 0;
    const avgPaymentAmount = periodPayments.length > 0 ? +(totalPaid / periodPayments.length).toFixed(2) : 0;

    const calcDeltaPct = (curr, prev) => {
      if (!prevStartDate) return null;
      if (prev === 0 && curr === 0) return 0;
      if (prev === 0) return null;
      return Math.round(((curr - prev) / Math.abs(prev)) * 100);
    };

    // Analisi per Cantiere (sui cantieri inclusi)
    let portfolioQuoteTotal = 0;
    let portfolioCumulativePaid = 0;
    let portfolioBalanceDue = 0;
    let portfolioCumulativeCost = 0;
    let activeSitesInPeriodCount = 0;

    const siteRows = includedSites.map(site => {
      const client = clients.find(c => c.id === site.clientId);
      const fullCost = this.getSiteCost(site.id);
      const sTs = periodTimesheets.filter(t => t.siteId === site.id);
      const sExp = periodExpenses.filter(e => e.siteId === site.id);
      const sPay = periodPayments.filter(p => p.siteId === site.id);

      const hours = sTs.reduce((acc, t) => acc + (parseFloat(t.hours) || 0), 0);
      const workDays = new Set(sTs.map(t => t.date).filter(Boolean)).size;
      const laborCost = sTs.reduce((acc, t) => acc + (parseFloat(t.total) || 0), 0);
      const expensesTotal = sExp.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
      const totalPeriodCost = laborCost + expensesTotal;
      const periodPaid = sPay.reduce((acc, p) => acc + p.amount, 0);
      const periodNetFlow = periodPaid - totalPeriodCost;

      const hadActivity = hours > 0 || expensesTotal > 0 || periodPaid > 0;
      if (hadActivity) activeSitesInPeriodCount++;

      portfolioQuoteTotal += fullCost.quoteAmount;
      portfolioCumulativePaid += fullCost.paymentsTotal;
      portfolioBalanceDue += fullCost.balanceRemaining;
      portfolioCumulativeCost += fullCost.totalCost;

      return {
        id: site.id,
        code: site.code || '',
        name: site.name || '',
        address: site.address || '',
        clientId: site.clientId || '',
        clientName: client ? client.name : 'Privato / N/D',
        status: site.status || 'in_corso',
        startDate: site.startDate || '',
        endDate: site.endDate || '',
        hours,
        workDays,
        laborCost,
        expensesTotal,
        expensesCount: sExp.length,
        totalPeriodCost,
        periodPaid,
        periodPaymentsCount: sPay.length,
        periodNetFlow,
        hadActivity,
        shareOfPeriodCostsPct: totalCosts > 0 ? Math.round((totalPeriodCost / totalCosts) * 100) : 0,
        shareOfPeriodHoursPct: totalHours > 0 ? Math.round((hours / totalHours) * 100) : 0,
        quoteAmount: fullCost.quoteAmount,
        cumulativePaid: fullCost.paymentsTotal,
        balanceRemaining: fullCost.balanceRemaining,
        cumulativeCost: fullCost.totalCost,
        cumulativeProfit: fullCost.profit,
        cumulativeMarginPct: fullCost.profitMargin,
        costBudgetUsage: fullCost.costBudgetUsage,
        percentPaid: fullCost.quoteAmount > 0 ? Math.round((fullCost.paymentsTotal / fullCost.quoteAmount) * 100) : 0
      };
    });

    // Eventuale riga per spese/ore non assegnate a nessun cantiere
    const unassignedTs = periodTimesheets.filter(t => !t.siteId);
    const unassignedExp = periodExpenses.filter(e => !e.siteId);
    if (includeUnassigned && (unassignedTs.length > 0 || unassignedExp.length > 0)) {
      const uHours = unassignedTs.reduce((acc, t) => acc + (parseFloat(t.hours) || 0), 0);
      const uLabor = unassignedTs.reduce((acc, t) => acc + (parseFloat(t.total) || 0), 0);
      const uExp = unassignedExp.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
      const uTotalCost = uLabor + uExp;
      siteRows.push({
        id: '__unassigned__',
        code: 'GEN',
        name: 'Spese Generali / Non Assegnate',
        address: '',
        clientId: '',
        clientName: 'Sede / Magazzino',
        status: 'in_corso',
        startDate: '',
        endDate: '',
        hours: uHours,
        workDays: new Set(unassignedTs.map(t => t.date).filter(Boolean)).size,
        laborCost: uLabor,
        expensesTotal: uExp,
        expensesCount: unassignedExp.length,
        totalPeriodCost: uTotalCost,
        periodPaid: 0,
        periodPaymentsCount: 0,
        periodNetFlow: -uTotalCost,
        hadActivity: true,
        shareOfPeriodCostsPct: totalCosts > 0 ? Math.round((uTotalCost / totalCosts) * 100) : 0,
        shareOfPeriodHoursPct: totalHours > 0 ? Math.round((uHours / totalHours) * 100) : 0,
        quoteAmount: 0,
        cumulativePaid: 0,
        balanceRemaining: 0,
        cumulativeCost: uTotalCost,
        cumulativeProfit: 0,
        cumulativeMarginPct: null,
        costBudgetUsage: null,
        percentPaid: 0,
        isUnassigned: true
      });
    }

    // Ordinamento tabella cantieri
    const siteSort = options.siteSort || 'cost_desc';
    siteRows.sort((a, b) => {
      if (siteSort === 'hours_desc') return b.hours - a.hours || b.totalPeriodCost - a.totalPeriodCost;
      if (siteSort === 'paid_desc') return b.periodPaid - a.periodPaid || b.totalPeriodCost - a.totalPeriodCost;
      if (siteSort === 'profit_desc') return b.periodNetFlow - a.periodNetFlow;
      if (siteSort === 'margin_asc') {
        const ma = a.cumulativeMarginPct !== null ? a.cumulativeMarginPct : 9999;
        const mb = b.cumulativeMarginPct !== null ? b.cumulativeMarginPct : 9999;
        return ma - mb;
      }
      if (siteSort === 'name_asc') return (a.name || '').localeCompare(b.name || '');
      return b.totalPeriodCost - a.totalPeriodCost || b.hours - a.hours;
    });

    // Analisi Manodopera per Operaio
    const workerMap = new Map();
    periodTimesheets.forEach(t => {
      const wId = t.workerId || 'unknown';
      if (!workerMap.has(wId)) {
        const w = workers.find(x => x.id === wId);
        workerMap.set(wId, {
          id: wId,
          name: w ? w.name : 'Operaio Rimosso',
          role: w ? w.role : 'N/D',
          hourlyRate: w ? (parseFloat(w.hourlyRate) || 0) : (parseFloat(t.hourlyRate) || 0),
          hours: 0,
          laborCost: 0,
          daysSet: new Set(),
          siteHours: new Map()
        });
      }
      const entry = workerMap.get(wId);
      const h = parseFloat(t.hours) || 0;
      const tot = parseFloat(t.total) || 0;
      entry.hours += h;
      entry.laborCost += tot;
      if (t.date) entry.daysSet.add(t.date);
      const sKey = t.siteId || '__unassigned__';
      entry.siteHours.set(sKey, (entry.siteHours.get(sKey) || 0) + h);
    });

    const workerRows = Array.from(workerMap.values()).map(entry => {
      const workDays = entry.daysSet.size;
      const topSitesList = Array.from(entry.siteHours.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([sId, h]) => {
          if (sId === '__unassigned__') return `Generali (${h}h)`;
          const s = allSites.find(x => x.id === sId);
          return `${s ? (s.code || s.name) : 'Cantiere'} (${h}h)`;
        });
      return {
        id: entry.id,
        name: entry.name,
        role: entry.role,
        hourlyRate: entry.hours > 0 ? +(entry.laborCost / entry.hours).toFixed(2) : entry.hourlyRate,
        hours: +entry.hours.toFixed(2),
        laborCost: +entry.laborCost.toFixed(2),
        workDays,
        avgHoursPerDay: workDays > 0 ? +(entry.hours / workDays).toFixed(1) : 0,
        shareOfHoursPct: totalHours > 0 ? Math.round((entry.hours / totalHours) * 100) : 0,
        sitesCount: entry.siteHours.size,
        topSitesLabel: topSitesList.join(', ')
      };
    }).sort((a, b) => b.hours - a.hours);

    // Analisi Spese per Categoria
    const catMap = new Map();
    periodExpenses.forEach(e => {
      const cat = e.category || 'Altro / Non Categorizzato';
      if (!catMap.has(cat)) {
        catMap.set(cat, { category: cat, count: 0, total: 0, maxItem: null });
      }
      const cEntry = catMap.get(cat);
      const amt = parseFloat(e.amount) || 0;
      cEntry.count += 1;
      cEntry.total += amt;
      if (!cEntry.maxItem || amt > cEntry.maxItem.amount) {
        cEntry.maxItem = { amount: amt, description: e.description || e.docNumber || cat };
      }
    });

    const categoryRows = Array.from(catMap.values()).map(c => ({
      category: c.category,
      count: c.count,
      total: +c.total.toFixed(2),
      avgAmount: c.count > 0 ? +(c.total / c.count).toFixed(2) : 0,
      sharePct: totalExpensesCost > 0 ? Math.round((c.total / totalExpensesCost) * 100) : 0,
      topExpenseNote: c.maxItem ? `${c.maxItem.description}` : ''
    })).sort((a, b) => b.total - a.total);

    // Preventivi emessi/validi nel periodo
    const periodQuotes = allQuotes.filter(q => {
      if (!inRange(q.date, startDate, endDate)) return false;
      if (q.siteId && !isItemSiteAllowed(q.siteId)) return false;
      if (clientFilter !== 'all' && q.clientId && q.clientId !== clientFilter) return false;
      return true;
    }).map(q => {
      const totals = calcQuoteTotals(q);
      return { ...q, computedTotals: totals };
    });

    const quotesIssuedCount = periodQuotes.length;
    const quotesIssuedValue = periodQuotes.reduce((acc, q) => acc + (q.computedTotals.grandTotal || 0), 0);
    const quotesAccepted = periodQuotes.filter(q => q.status === 'accepted');
    const quotesAcceptedCount = quotesAccepted.length;
    const quotesAcceptedValue = quotesAccepted.reduce((acc, q) => acc + (q.computedTotals.grandTotal || 0), 0);

    // Timeline (Settimanale o Mensile a seconda della durata)
    const timeline = [];
    const spanDays = periodType === 'all' ? 366 : diffDaysInclusive(startDate, endDate);
    if (spanDays <= 45) {
      // Bucket settimanali all'interno del periodo (Sett. 1: gg 1-7, Sett. 2: 8-14, ecc., oppure blocchi da 7gg da startDate)
      let cursor = startDate;
      let weekIdx = 1;
      while (cursor <= endDate && weekIdx <= 7) {
        const blockEndCandidate = shiftIsoDays(cursor, 6);
        const blockEnd = blockEndCandidate > endDate ? endDate : blockEndCandidate;
        const pStart = parseIso(cursor);
        const pEnd = parseIso(blockEnd);
        const label = pStart && pEnd
          ? `S${weekIdx} (${pad(pStart.d)}–${pad(pEnd.d)} ${shortMonths[pEnd.m - 1]})`
          : `Sett. ${weekIdx}`;

        const wTs = periodTimesheets.filter(t => t.date >= cursor && t.date <= blockEnd);
        const wExp = periodExpenses.filter(e => e.date >= cursor && e.date <= blockEnd);
        const wPay = periodPayments.filter(p => p.date >= cursor && p.date <= blockEnd);

        const h = wTs.reduce((acc, t) => acc + (parseFloat(t.hours) || 0), 0);
        const lCost = wTs.reduce((acc, t) => acc + (parseFloat(t.total) || 0), 0);
        const eCost = wExp.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
        const paid = wPay.reduce((acc, p) => acc + p.amount, 0);

        timeline.push({
          label,
          start: cursor,
          end: blockEnd,
          hours: +h.toFixed(1),
          laborCost: +lCost.toFixed(2),
          expensesCost: +eCost.toFixed(2),
          totalCost: +(lCost + eCost).toFixed(2),
          paid: +paid.toFixed(2)
        });

        cursor = shiftIsoDays(blockEnd, 1);
        weekIdx++;
      }
    } else {
      // Bucket mensili (per trimestre / anno / storico)
      const bucketMap = new Map();
      const addMonthBucket = (ym) => {
        if (!ym) return null;
        if (!bucketMap.has(ym)) {
          const [yStr, mStr] = ym.split('-');
          const mNum = parseInt(mStr, 10);
          bucketMap.set(ym, {
            ym,
            label: `${shortMonths[(mNum || 1) - 1]} ${yStr ? yStr.slice(2) : ''}`,
            hours: 0,
            laborCost: 0,
            expensesCost: 0,
            totalCost: 0,
            paid: 0
          });
        }
        return bucketMap.get(ym);
      };

      periodTimesheets.forEach(t => {
        const b = addMonthBucket((t.date || '').slice(0, 7));
        if (b) {
          b.hours += parseFloat(t.hours) || 0;
          const lc = parseFloat(t.total) || 0;
          b.laborCost += lc;
          b.totalCost += lc;
        }
      });
      periodExpenses.forEach(e => {
        const b = addMonthBucket((e.date || '').slice(0, 7));
        if (b) {
          const ec = parseFloat(e.amount) || 0;
          b.expensesCost += ec;
          b.totalCost += ec;
        }
      });
      periodPayments.forEach(p => {
        const b = addMonthBucket((p.date || '').slice(0, 7));
        if (b) b.paid += p.amount;
      });

      Array.from(bucketMap.values())
        .sort((a, b) => a.ym.localeCompare(b.ym))
        .forEach(b => {
          b.hours = +b.hours.toFixed(1);
          b.laborCost = +b.laborCost.toFixed(2);
          b.expensesCost = +b.expensesCost.toFixed(2);
          b.totalCost = +b.totalCost.toFixed(2);
          b.paid = +b.paid.toFixed(2);
          timeline.push(b);
        });
    }

    // Allerte e Highlights automatici per presentazione aziendale
    const sitesAtRisk = siteRows
      .filter(s => !s.isUnassigned && s.quoteAmount > 0 && (s.cumulativeProfit < 0 || (s.costBudgetUsage !== null && s.costBudgetUsage >= 85)));
    const sitesWithPendingBalance = siteRows
      .filter(s => !s.isUnassigned && s.quoteAmount > 0 && s.balanceRemaining > 0)
      .sort((a, b) => {
        const aDone = a.status === 'completato';
        const bDone = b.status === 'completato';
        if (aDone !== bDone) return aDone ? -1 : 1;
        return b.balanceRemaining - a.balanceRemaining;
      });

    const insights = [];
    if (siteRows.length > 0 && siteRows[0].totalPeriodCost > 0) {
      const topSite = [...siteRows].sort((a, b) => b.totalPeriodCost - a.totalPeriodCost)[0];
      insights.push(`Cantiere con maggior assorbimento costi nel periodo: ${topSite.code ? topSite.code + ' - ' : ''}${topSite.name} (${topSite.shareOfPeriodCostsPct}% dei costi totali).`);
    }
    if (workerRows.length > 0) {
      const topW = workerRows[0];
      insights.push(`Risorsa con maggiore impiego orario: ${topW.name} (${topW.hours}h su ${topW.workDays} giorni lavorativi, ${topW.shareOfHoursPct}% del monte ore).`);
    }
    if (categoryRows.length > 0) {
      const topCat = categoryRows[0];
      insights.push(`Voce di spesa principale: ${topCat.category} (${topCat.sharePct}% delle spese materiali/servizi, su ${topCat.count} documenti).`);
    }
    if (sitesWithPendingBalance.length > 0) {
      const completedPending = sitesWithPendingBalance.filter(s => s.status === 'completato');
      if (completedPending.length > 0) {
        insights.push(`Attenzione crediti: ${completedPending.length} cantieri completati hanno ancora saldi residui da incassare.`);
      }
    }
    if (sitesAtRisk.length > 0) {
      insights.push(`Controllo marginalità: ${sitesAtRisk.length} cantieri inclusi hanno superato l'85% del budget preventivo.`);
    }

    const detailedExpenses = [...periodExpenses]
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (parseFloat(b.amount) || 0) - (parseFloat(a.amount) || 0))
      .map(e => {
        const s = allSites.find(x => x.id === e.siteId);
        return {
          ...e,
          amount: parseFloat(e.amount) || 0,
          siteLabel: s ? `${s.code} - ${s.name}` : 'Generale / Sede'
        };
      });

    return {
      options: {
        periodType,
        startDate,
        endDate,
        periodLabel,
        prevStartDate,
        prevEndDate,
        prevPeriodLabel,
        excludedSiteIds: Array.from(excludedSet),
        siteStatusFilter,
        clientFilter,
        workerFilter,
        categoryFilter,
        includeUnassigned
      },
      sitesMeta: {
        totalCount: allSites.length,
        includedCount: includedSites.length,
        excludedCount: excludedSites.length,
        includedSites,
        excludedSites,
        activeInPeriodCount: activeSitesInPeriodCount
      },
      summary: {
        totalHours: +totalHours.toFixed(2),
        uniqueWorkDays,
        avgHoursPerWorkDay,
        activeWorkersCount: activeWorkersSet.size,
        avgHourlyRate,
        totalLaborCost: +totalLaborCost.toFixed(2),
        totalExpensesCost: +totalExpensesCost.toFixed(2),
        totalCosts: +totalCosts.toFixed(2),
        laborSharePct,
        expensesSharePct,
        expensesCount: periodExpenses.length,
        avgExpenseAmount,
        totalPaid: +totalPaid.toFixed(2),
        paymentsCount: periodPayments.length,
        avgPaymentAmount,
        netCashflow: +netCashflow.toFixed(2),
        cashflowMarginPct,
        portfolioQuoteTotal: +portfolioQuoteTotal.toFixed(2),
        portfolioCumulativePaid: +portfolioCumulativePaid.toFixed(2),
        portfolioBalanceDue: +portfolioBalanceDue.toFixed(2),
        portfolioCumulativeCost: +portfolioCumulativeCost.toFixed(2),
        portfolioEstimatedProfit: +(portfolioQuoteTotal - portfolioCumulativeCost).toFixed(2),
        portfolioAvgMarginPct: portfolioQuoteTotal > 0 ? Math.round(((portfolioQuoteTotal - portfolioCumulativeCost) / portfolioQuoteTotal) * 100) : null,
        quotesIssuedCount,
        quotesIssuedValue: +quotesIssuedValue.toFixed(2),
        quotesAcceptedCount,
        quotesAcceptedValue: +quotesAcceptedValue.toFixed(2),
        prevTotals: {
          hours: +prevHours.toFixed(2),
          laborCost: +prevLaborCost.toFixed(2),
          expensesCost: +prevExpensesCost.toFixed(2),
          totalCosts: +prevTotalCosts.toFixed(2),
          paid: +prevPaid.toFixed(2),
          netCashflow: +prevNetCashflow.toFixed(2)
        },
        deltas: {
          hoursPct: calcDeltaPct(totalHours, prevHours),
          costsPct: calcDeltaPct(totalCosts, prevTotalCosts),
          paidPct: calcDeltaPct(totalPaid, prevPaid),
          netPct: calcDeltaPct(netCashflow, prevNetCashflow)
        }
      },
      siteRows,
      workerRows,
      categoryRows,
      timeline,
      periodPayments,
      detailedExpenses,
      periodQuotes,
      sitesAtRisk,
      sitesWithPendingBalance,
      insights
    };
  }
}

export const store = new StateStore();
