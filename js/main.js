// Portafolio — idioma, noticias y explorador de prototipos.
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- Íconos de línea (se reemplazan por foto si hay "img") ---------- */
  var ICON = {
    sensor: '<svg viewBox="0 0 64 64"><rect x="14" y="20" width="36" height="26" rx="3"/><path d="M22 20v-8M32 20v-8M42 20v-8M22 46v8M42 46v8"/><path d="M20 34h6l3-6 4 12 3-6h8"/></svg>',
    drone: '<svg viewBox="0 0 64 64"><circle cx="14" cy="14" r="8"/><circle cx="50" cy="14" r="8"/><circle cx="14" cy="50" r="8"/><circle cx="50" cy="50" r="8"/><path d="M20 20l8 8M44 20l-8 8M20 44l8-8M44 44l-8-8"/><rect x="26" y="26" width="12" height="12" rx="2"/></svg>',
    printer: '<svg viewBox="0 0 64 64"><path d="M10 54V10h44v44"/><path d="M6 54h52"/><path d="M10 22h44"/><rect x="28" y="20" width="8" height="7"/><path d="M32 27v6"/><path d="M20 54v-10h24v10"/></svg>',
    spectro: '<svg viewBox="0 0 64 64"><path d="M8 44 30 20l4 4-22 24z"/><path d="M34 22l22-8M34 24l22 0M34 26l22 8M34 28l20 16"/></svg>',
    camera: '<svg viewBox="0 0 64 64"><rect x="8" y="30" width="48" height="22" rx="2"/><path d="M8 38h48M20 30v22M32 30v22M44 30v22"/><rect x="24" y="8" width="16" height="12" rx="2"/><circle cx="32" cy="14" r="3"/><path d="M32 20v8"/></svg>',
    agent: '<svg viewBox="0 0 64 64"><rect x="10" y="12" width="44" height="30" rx="6"/><path d="M22 42l-4 10 12-10"/><circle cx="24" cy="27" r="3"/><circle cx="40" cy="27" r="3"/></svg>'
  };

  /* ---------- Datos de prototipos: edita aquí ----------
     img: ruta a una foto (p. ej. "img/prototipos/cheese.jpg"); si falta, se usa el ícono. */
  var PROTOS = [
    {
      id: 'cheese', icon: 'sensor', year: '2024–26', tags: ['hw', 'sw'], img: '',
      name: { es: 'Cheese Tester', en: 'Cheese Tester' },
      short: { es: 'Multisensor dieléctrico para maduración de queso', en: 'Dielectric multisensor for cheese ripening' },
      org: { es: 'Universidad Nacional de Frontera · Investigación', en: 'Universidad Nacional de Frontera · Research' },
      badges: ['Hardware', 'Software'], award: { es: 'Publicado en MDPI Processes', en: 'Published in MDPI Processes' },
      desc: { es: 'Equipo portátil que mide la respuesta dieléctrica del queso tipo suizo para predecir su tiempo de maduración sin destruir la muestra.',
              en: 'Portable instrument that measures the dielectric response of Swiss-type cheese to predict ripening time non-destructively.' },
      layers: {
        es: [['Sensor', 'Red Pitaya + módulo LCR: firmware, comunicación y pruebas'], ['Software', 'Interfaz de usuario, transmisión y base de datos, interfaz web'], ['Mecánica', 'Encapsulado en CAD e integración con Raspberry Pi']],
        en: [['Sensor', 'Red Pitaya + LCR module: firmware, comms and tests'], ['Software', 'User interface, data transmission, database and web UI'], ['Mechanics', 'CAD enclosure and Raspberry Pi integration']]
      },
      stack: 'Red Pitaya · LCR · Raspberry Pi · Python · CAD',
      link: 'https://doi.org/10.3390/pr14061022'
    },
    {
      id: 'algarrobo', icon: 'drone', year: '2024–26', tags: ['sw', 'ai'], img: '',
      name: { es: 'AlgarroboNet', en: 'AlgarroboNet' },
      short: { es: 'IA + drones multiespectrales para árboles semilleros', en: 'AI + multispectral drones for seed trees' },
      org: { es: 'UNF · Transferencia a SERFOR', en: 'UNF · Transfer to SERFOR' },
      badges: ['Software', 'IA / AI'], award: { es: 'Software registrado en INDECOPI', en: 'INDECOPI-registered software' },
      desc: { es: 'Software que combina teledetección con drones multiespectrales y redes convolucionales para identificar árboles plus de algarrobo en bosques secos.',
              en: 'Software combining multispectral drone imagery and convolutional networks to identify plus carob trees in dry forests.' },
      layers: {
        es: [['Datos', 'Bandas espectrales e índices vegetativos desde drones'], ['Modelo', 'Redes convolucionales y combinacionales (deep learning)'], ['Código', 'Migración MATLAB → Python y validación de resultados']],
        en: [['Data', 'Spectral bands and vegetation indices from drones'], ['Model', 'Convolutional and combinational networks (deep learning)'], ['Code', 'MATLAB → Python migration and result validation']]
      },
      stack: 'Python · MATLAB · Deep learning · Multispectral imaging',
      link: ''
    },
    {
      id: 'printer', icon: 'printer', year: '2025', tags: ['hw'], img: '',
      name: { es: 'Impresora 3D de 1 m³', en: '1 m³ 3D printer' },
      short: { es: 'Impresora de gran formato, Kivor Technology', en: 'Large-format printer, Kivor Technology' },
      org: { es: 'Kivor Technology · Cofundador', en: 'Kivor Technology · Co-founder' },
      badges: ['Hardware'], award: null,
      desc: { es: 'Diseño y ensamble de una impresora 3D de gran formato con un volumen de impresión de 1 m³ para piezas y prototipos de gran tamaño.',
              en: 'Design and assembly of a large-format 3D printer with a 1 m³ build volume for large parts and prototypes.' },
      layers: {
        es: [['Mecánica', 'Estructura y ejes de gran formato'], ['Electrónica', 'Ensamble e integración de la electrónica de control'], ['Uso', 'Piezas grandes y prototipos para clientes']],
        en: [['Mechanics', 'Large-format frame and axes'], ['Electronics', 'Control electronics assembly and integration'], ['Use', 'Large parts and prototypes for clients']]
      },
      stack: 'Mechanical design · Electronics · 3D printing',
      link: ''
    },
    {
      id: 'spectro', icon: 'spectro', year: '2025', tags: ['hw'], img: '',
      name: { es: 'Analizador de polvos', en: 'Powder analyzer' },
      short: { es: 'Dispositivo con espectrómetro para sustancias en polvo', en: 'Spectrometer-based device for powders' },
      org: { es: 'UNF · iCAN 2025, Toronto', en: 'UNF · iCAN 2025, Toronto' },
      badges: ['Hardware'], award: { es: 'Medalla de Plata iCAN 2025', en: 'Silver Medal iCAN 2025' },
      desc: { es: 'Dispositivo para el análisis de sustancias en polvo mediante espectrómetro, premiado internacionalmente en representación de la Universidad Nacional de Frontera.',
              en: 'Device for analyzing powdered substances with a spectrometer, awarded internationally representing Universidad Nacional de Frontera.' },
      layers: {
        es: [['Óptica', 'Medición espectral de la muestra'], ['Prototipo', 'Diseño CAD e impresión 3D del cuerpo'], ['Datos', 'Procesamiento y análisis en Python']],
        en: [['Optics', 'Spectral measurement of the sample'], ['Prototype', 'CAD design and 3D-printed body'], ['Data', 'Processing and analysis in Python']]
      },
      stack: 'Spectrometry · CAD · 3D printing · Python',
      link: ''
    },
    {
      id: 'crates', icon: 'camera', year: '2023', tags: ['hw', 'ai'], img: '',
      name: { es: 'Inspección de cajas plásticas', en: 'Plastic crate inspection' },
      short: { es: 'Visión artificial en Raspberry Pi · tesis', en: 'Computer vision on Raspberry Pi · thesis' },
      org: { es: 'UPC · Proyecto de tesis', en: 'UPC · Thesis project' },
      badges: ['Hardware', 'IA / AI'], award: { es: 'IEEE CONIITI 2023', en: 'IEEE CONIITI 2023' },
      desc: { es: 'Sistema automático que detecta residuos y roturas en cajas plásticas para botellas de vidrio, con una red neuronal embebida.',
              en: 'Automatic system that detects debris and breakage in plastic crates for glass bottles using an embedded neural network.' },
      layers: {
        es: [['Visión', 'Red neuronal en TensorFlow, 93.84 % de precisión'], ['Embebido', 'Despliegue en Raspberry Pi'], ['Mecánica', 'Diseño de la estación de inspección']],
        en: [['Vision', 'TensorFlow neural network, 93.84 % accuracy'], ['Embedded', 'Deployed on Raspberry Pi'], ['Mechanics', 'Inspection station design']]
      },
      stack: 'Python · TensorFlow · OpenCV · Raspberry Pi',
      link: 'https://doi.org/10.1109/CONIITI61170.2023.10324142'
    },
    {
      id: 'agents', icon: 'agent', year: '2024–', tags: ['sw', 'ai'], img: '',
      name: { es: 'Agentes de IA', en: 'AI agents' },
      short: { es: 'Amazon Bedrock + AWS, KaizenLab', en: 'Amazon Bedrock + AWS, KaizenLab' },
      org: { es: 'KaizenLab · Ingeniero de Software e IA', en: 'KaizenLab · Software & AI Engineer' },
      badges: ['Software', 'IA / AI'], award: null,
      desc: { es: 'Agentes conversacionales que automatizan procesos de negocio: reservas, solicitudes y registro de incidentes con notificación a supervisores.',
              en: 'Conversational agents that automate business processes: bookings, requests and incident reporting with supervisor notifications.' },
      layers: {
        es: [['Agente', 'Amazon Bedrock Agents y orquestación con LangGraph'], ['Integración', 'APIs REST y servicios de AWS'], ['Interfaz', 'Paneles web con el estado en tiempo real']],
        en: [['Agent', 'Amazon Bedrock Agents and LangGraph orchestration'], ['Integration', 'REST APIs and AWS services'], ['Interface', 'Web dashboards with real-time status']]
      },
      stack: 'AWS · Amazon Bedrock · LangGraph · Python · JavaScript',
      link: ''
    }
  ];

  var grid = document.getElementById('proto-grid');
  var detail = document.getElementById('proto-detail');
  var current = PROTOS[0].id;
  var lang = localStorage.getItem('lang') || (navigator.language || 'es').slice(0, 2);
  if (lang !== 'en') lang = 'es';

  function media(p) {
    return p.img ? '<img src="' + p.img + '" alt="' + p.name[lang] + '">' : ICON[p.icon];
  }

  function renderGrid() {
    grid.innerHTML = PROTOS.map(function (p) {
      return '<button type="button" class="proto-card" role="tab" data-id="' + p.id + '" data-tags="' + p.tags.join(' ') +
        '" aria-selected="' + (p.id === current) + '">' +
        '<div class="proto-thumb">' + media(p) + '<span class="proto-year">' + p.year + '</span></div>' +
        '<div class="proto-body"><b>' + p.name[lang] + '</b><small>' + p.short[lang] + '</small></div></button>';
    }).join('');
    applyFilter();
  }

  function renderDetail() {
    var p = PROTOS.filter(function (x) { return x.id === current; })[0];
    var badges = p.badges.map(function (b) { return '<span class="badge">' + b + '</span>'; }).join('') +
      (p.award ? '<span class="badge gold">★ ' + p.award[lang] + '</span>' : '');
    var layers = p.layers[lang].map(function (l) { return '<li><span>' + l[0] + '</span><span>' + l[1] + '</span></li>'; }).join('');
    var link = p.link ? ' · <a href="' + p.link + '">' + (lang === 'es' ? 'Ver publicación ↗' : 'View paper ↗') + '</a>' : '';
    detail.innerHTML = '<div class="ph">' + media(p) + '</div><div>' +
      '<h4>' + p.name[lang] + '</h4><p class="org">' + p.org[lang] + ' · ' + p.year + link + '</p>' +
      '<div class="badges">' + badges + '</div><p>' + p.desc[lang] + '</p>' +
      '<ul class="layers">' + layers + '</ul><p class="stack">' + p.stack + '</p></div>';
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.proto-card');
    if (!card) return;
    current = card.dataset.id;
    grid.querySelectorAll('.proto-card').forEach(function (c) { c.setAttribute('aria-selected', c.dataset.id === current); });
    renderDetail();
  });

  /* filtros */
  var filter = 'all';
  function applyFilter() {
    grid.querySelectorAll('.proto-card').forEach(function (c) {
      c.classList.toggle('dim', filter !== 'all' && c.dataset.tags.split(' ').indexOf(filter) < 0);
    });
  }
  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.dataset.f;
      document.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === chip); });
      applyFilter();
    });
  });

  /* noticias: mostrar 5 */
  var items = document.querySelectorAll('#news-list li');
  var moreBtn = document.getElementById('news-more');
  var open = false;
  function renderNews() {
    items.forEach(function (li, i) { li.classList.toggle('hidden', !open && i >= 5); });
    moreBtn.textContent = moreBtn.dataset[lang + (open ? 'Less' : '')];
    moreBtn.hidden = items.length <= 5;
  }
  moreBtn.addEventListener('click', function () { open = !open; renderNews(); });

  /* idioma */
  var langBtn = document.getElementById('lang');
  function setLang(l) {
    lang = l;
    root.dataset.lang = l;
    root.lang = l;
    langBtn.textContent = l === 'es' ? 'EN' : 'ES';
    localStorage.setItem('lang', l);
    renderGrid(); renderDetail(); renderNews();
  }
  langBtn.addEventListener('click', function () { setLang(lang === 'es' ? 'en' : 'es'); });

  setLang(lang);
})();
