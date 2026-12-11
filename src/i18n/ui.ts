export const defaultLang = 'en' as const;
export const languages = { en: 'English', es: 'Español', it: 'Italiano' } as const;
export type Lang = keyof typeof languages;

/** Accessible name of each language-switcher link, written in the target language. */
export const switchLabels: Record<Lang, string> = {
  en: 'Switch to English',
  es: 'Cambiar a español',
  it: 'Passa all’italiano',
};

export const ui = {
  en: {
    'skip.content': 'Skip to content',

    'home.page.title': 'Gabriele Scano, QA Engineer',
    'home.page.description':
      'Freelance QA Engineer in Barcelona: from requirements analysis to manual and exploratory testing, through to test automation with Playwright + TypeScript.',

    'nav.projects': 'Projects',
    'nav.demo': 'Live demo',
    'nav.approach': 'Approach',
    'nav.about': 'About',
    'nav.linkedin': 'LinkedIn profile',
    'nav.theme': 'Toggle dark mode',
    'nav.menu': 'Toggle menu',
    'nav.connect': 'Connect',

    'hero.title.line1': "I'm Gabriele,",
    'hero.title.line2': 'QA Engineer.',
    'hero.lead.pre':
      'I clarify requirements, prevent defects early, and create test automation teams can trust. Less about counting bugs, more about ',
    'hero.lead.em': 'why',
    'hero.lead.post': ' they happen.',
    'hero.cta.projects': 'View projects',
    'hero.location': 'Barcelona · Hybrid / Remote',

    'projects.heading': 'Featured projects',
    'projects.subheading': 'Self-contained and runnable - clone, run, inspect end to end.',
    'projects.stat.tests': 'automated tests',
    'projects.stat.ci': '3 CI pipelines green',
    'projects.stat.coverage': 'cross-browser · API · load',
    'projects.back': '← All projects',
    'projects.repo': 'GitHub ↗',

    'work.heading': 'Client websites',
    'work.subheading': 'Freelance projects, from requirements to launch.',
    'work.visit': 'Visit site ↗',

    'approach.heading': 'How I work',
    'approach.shiftleft.title': 'shift-left',
    'approach.shiftleft.body':
      'The cheapest defect to fix is an ambiguous requirement. I turn user stories into clear, testable scenarios before any code is written.',
    'approach.automation.title': 'automation that lasts',
    'approach.automation.body':
      'Maintainable design (Page Object Model, semantic locators, web-first assertions, isolated tests), so suites stay trustworthy as they grow.',
    'approach.ai.title': 'AI, with judgement',
    'approach.ai.body':
      'I use AI to accelerate test design and requirements review, always validated and bounded, never replacing engineering judgement.',
    'approach.exploratory.title': 'exploratory testing',
    'approach.exploratory.body':
      "Automation guards what we already know; exploration finds what we don't. Testing Menú Escolar by hand surfaced a keyboard-focus leak from its modal sheets that no automated check had caught: it's now fixed and covered by a regression test.",

    'about.heading': 'About',
    'about.subheading': 'Background and career path.',
    'about.open': 'Open to QA roles and freelance projects, in Barcelona and remotely.',
    'about.p1':
      "I'm a QA Engineer covering the whole quality cycle: from requirements analysis to manual testing (functional, exploratory, regression), from test automation to bug triage, using AI where it genuinely saves time. I also have experience leading teams in Agile, Scrum and Kanban environments.",
    'about.p2':
      'I came to QA from development: I spent four years as a Frontend Developer. Knowing the code from the inside helps me write maintainable tests and understand how development teams think.',
    'about.p3':
      "Before tech, I spent over a decade in cultural management and customer service: I coordinated theatre productions, was part of the team organising a European architecture prize, and handled international mediation for Airbnb and Booking.com. That's where the skills I use every day come from: understanding requirements, communicating with stakeholders and catching problems early.",
    'about.p4':
      "I hold a BA in Art History & Cultural Heritage (Università degli Studi di Cagliari) and a Master's in Cultural Management (Universitat de Barcelona), and I'm particularly drawn to projects with social impact.",
    'about.linkedin': 'Connect on LinkedIn',
    'about.languages': 'Languages',
    'about.timeline.tech': 'Tech',
    'about.timeline.before': 'Before tech',
    'about.timeline.for': 'For:',
    'about.lang.1': 'Italian (native)',
    'about.lang.2': 'Spanish',
    'about.lang.3': 'Catalan',
    'about.lang.4': 'English',
    'about.timeline.0.period': '2026–present',
    'about.timeline.0':
      'Freelance Consultant - QA, Functional Analysis & Web Development',
    'about.timeline.1':
      'QA Engineer - Basetis · Manual and automated testing, team management',
    'about.timeline.2': 'Frontend Developer - GFT Group · Web development in Agile projects',
    'about.timeline.3':
      'Customer service & international relations - Airbnb, Booking.com, Institut Marquès',
    'about.timeline.4': 'Cultural management - Fundació Mies van der Rohe, Sónar, OFFF, YellowKorner',

    'contact.cta': "Let's talk",
    'contact.email.write': 'Email',
    'contact.email.copy': 'Copy',
    'contact.email.copy.sr': 'email address',
    'contact.email.copied': 'Copied ✓',
    'contact.close': 'Close contact options',
    'footer.built': 'Built with Astro · tested with Playwright',
    'footer.privacy': 'Privacy',
    'footer.cookies': 'Cookie preferences',

    'cookie.text':
      "This site uses Google Analytics to see how it's used. No analytics cookies are set until you accept. Read the",
    'cookie.link': 'privacy policy',
    'cookie.reject': 'Reject',
    'cookie.accept': 'Accept',
    'cookie.aria': 'Cookie consent',

    'demo.eyebrow': 'requirements-analyzer · live',
    'demo.title': 'Analyze a user story',
    'demo.lead':
      'Shift-left, in real time. Paste a story and its acceptance criteria: the deterministic rule engine flags ambiguities, missing edge cases and testability problems, and scores how clear and verifiable the requirement is.',
    'demo.note':
      'Note: the rule engine analyzes English text, so the story, criteria and findings below stay in English.',
    'demo.page.title': 'Live demo · requirements-analyzer',
    'demo.page.description':
      'Paste a user story and acceptance criteria and see ambiguities, missing edge cases and a clarity score in real time, with the same rule engine that powers the CLI running in your browser.',

    'demo.widget.tryExample': 'Try an example',
    'demo.widget.flawed': 'Flawed story',
    'demo.widget.clean': 'Clean story',
    'demo.widget.clear': 'Clear',
    'demo.widget.userStory': 'User story',
    'demo.widget.criteria': 'Acceptance criteria',
    'demo.widget.criteriaHint': '(one per line)',
    'demo.widget.runsInBrowser':
      'Runs entirely in your browser, with the same deterministic rule engine that powers the CLI. No data leaves this page.',
    'demo.widget.clarityScore': 'Clarity score',

    'projectDetail.tryDemo': 'Try the live demo ↗',
    'projectDetail.viewRepo': 'View repository ↗',
    'projectDetail.ciPipeline': 'CI pipeline ↗',
    'projectDetail.liveReport': 'Live test report ↗',
    'projectDetail.perfTrends': 'Performance trends ↗',

    'privacy.page.title': 'Privacy Policy · Gabriele Scano',
    'privacy.page.description': 'How this site uses Google Analytics and cookies, and how to opt out.',
    'privacy.updated': 'Last updated',
    'privacy.title': 'Privacy Policy',
  },
  es: {
    'skip.content': 'Saltar al contenido',

    'home.page.title': 'Gabriele Scano, QA Engineer',
    'home.page.description':
      'QA Engineer freelance en Barcelona: del análisis de requisitos al testing manual y exploratorio, hasta la automatización de tests con Playwright + TypeScript.',

    'nav.projects': 'Proyectos',
    'nav.demo': 'Demo en vivo',
    'nav.approach': 'Enfoque',
    'nav.about': 'Sobre mí',
    'nav.linkedin': 'Perfil de LinkedIn',
    'nav.theme': 'Alternar modo oscuro',
    'nav.menu': 'Alternar menú',
    'nav.connect': 'Contacto',

    'hero.title.line1': 'Soy Gabriele,',
    'hero.title.line2': 'QA Engineer.',
    'hero.lead.pre':
      'Convierto requisitos ambiguos en criterios claros, prevengo errores desde el principio y creo tests automatizados fiables.',
    'hero.lead.em': '',
    'hero.lead.post': '',
    'hero.cta.projects': 'Ver proyectos',
    'hero.location': 'Barcelona · Híbrido / Remoto',

    'projects.heading': 'Proyectos destacados',
    'projects.subheading': 'Autocontenidos y ejecutables: clona, ejecuta e inspecciona de principio a fin.',
    'projects.stat.tests': 'tests automatizados',
    'projects.stat.ci': '3 pipelines de CI en verde',
    'projects.stat.coverage': 'cross-browser · API · carga',
    'projects.back': '← Todos los proyectos',
    'projects.repo': 'GitHub ↗',

    'work.heading': 'Webs para clientes',
    'work.subheading': 'Proyectos freelance, de los requisitos al lanzamiento.',
    'work.visit': 'Ver web ↗',

    'approach.heading': 'Cómo trabajo',
    'approach.shiftleft.title': 'shift-left',
    'approach.shiftleft.body':
      'El defecto más barato de arreglar es un requisito ambiguo. Convierto historias de usuario en escenarios claros y verificables antes de escribir una sola línea de código.',
    'approach.automation.title': 'automatización que perdura',
    'approach.automation.body':
      'Diseño mantenible (Page Object Model, localizadores semánticos, aserciones web-first, tests aislados), para que las suites sigan siendo fiables a medida que crecen.',
    'approach.ai.title': 'IA, con criterio',
    'approach.ai.body':
      'Uso IA para acelerar el diseño de tests y la revisión de requisitos, siempre validada y acotada, sin sustituir nunca el criterio de ingeniería.',
    'approach.exploratory.title': 'testing exploratorio',
    'approach.exploratory.body':
      'La automatización protege lo que ya sabemos; la exploración encuentra lo que no. Probando Menú Escolar a mano detecté una fuga del foco de teclado fuera de sus paneles modales que ningún check automático había visto: ya está corregida y cubierta por un test de regresión.',

    'about.heading': 'Sobre mí',
    'about.subheading': 'Trayectoria profesional.',
    'about.open': 'Disponible para nuevas oportunidades en QA y proyectos freelance, en Barcelona y en remoto.',
    'about.p1':
      'Soy QA Engineer y cubro todo el ciclo de la calidad: del análisis de requisitos al testing manual (funcional, exploratorio, de regresión), de la automatización al triage de bugs, usando IA donde de verdad ahorra tiempo. También tengo experiencia liderando equipos en entornos Agile, Scrum y Kanban.',
    'about.p2':
      'Llegué al QA desde el desarrollo: trabajé cuatro años como Frontend Developer. Conocer el código desde dentro me ayuda a escribir tests mantenibles y a entender cómo piensan los equipos de desarrollo.',
    'about.p3':
      'Antes de la tecnología pasé más de una década en gestión cultural y atención al cliente: coordiné producciones teatrales, formé parte del equipo organizador de un premio europeo de arquitectura y llevé la mediación internacional para Airbnb y Booking.com. De ahí vienen habilidades que uso cada día: entender requisitos, comunicarme con stakeholders y detectar problemas a tiempo.',
    'about.p4':
      'Tengo un grado en Historia del Arte y Patrimonio Cultural (Università degli Studi di Cagliari) y un Máster en Gestión Cultural (Universitat de Barcelona), y me atraen especialmente los proyectos con impacto social.',
    'about.linkedin': 'Conectar en LinkedIn',
    'about.languages': 'Idiomas',
    'about.timeline.tech': 'Tech',
    'about.timeline.before': 'Antes del tech',
    'about.timeline.for': 'Para:',
    'about.lang.1': 'Italiano (nativo)',
    'about.lang.2': 'Español',
    'about.lang.3': 'Catalán',
    'about.lang.4': 'Inglés',
    'about.timeline.0.period': '2026–hoy',
    'about.timeline.0':
      'Consultor freelance - QA, análisis funcional y desarrollo web',
    'about.timeline.1':
      'QA Engineer - Basetis · Testing manual y automatizado, gestión de equipo',
    'about.timeline.2': 'Frontend Developer - GFT Group · Desarrollo web en proyectos Agile',
    'about.timeline.3':
      'Atención al cliente y relaciones internacionales - Airbnb, Booking.com, Institut Marquès',
    'about.timeline.4': 'Gestión cultural - Fundació Mies van der Rohe, Sónar, OFFF, YellowKorner',

    'contact.cta': 'Hablemos',
    'contact.email.write': 'Email',
    'contact.email.copy': 'Copiar',
    'contact.email.copy.sr': 'dirección de email',
    'contact.email.copied': 'Copiada ✓',
    'contact.close': 'Cerrar opciones de contacto',
    'footer.built': 'Hecho con Astro · probado con Playwright',
    'footer.privacy': 'Privacidad',
    'footer.cookies': 'Preferencias de cookies',

    'cookie.text':
      'Este sitio usa Google Analytics para saber cómo se utiliza. No se instalan cookies analíticas hasta que aceptes. Lee la',
    'cookie.link': 'política de privacidad',
    'cookie.reject': 'Rechazar',
    'cookie.accept': 'Aceptar',
    'cookie.aria': 'Consentimiento de cookies',

    'demo.eyebrow': 'requirements-analyzer · en vivo',
    'demo.title': 'Analiza una historia de usuario',
    'demo.lead':
      'Shift-left, en tiempo real. Pega una historia y sus criterios de aceptación: el motor de reglas determinista señala ambigüedades, casos límite faltantes y problemas de verificabilidad, y puntúa cuán clara y comprobable es la historia.',
    'demo.note':
      'Nota: el motor de reglas analiza texto en inglés, así que la historia, los criterios y los resultados se mantienen en inglés.',
    'demo.page.title': 'Demo en vivo · requirements-analyzer',
    'demo.page.description':
      'Pega una historia de usuario y sus criterios de aceptación y ve ambigüedades, casos límite faltantes y una puntuación de claridad en tiempo real: el mismo motor de reglas que usa la CLI, corriendo en tu navegador.',

    'demo.widget.tryExample': 'Prueba un ejemplo',
    'demo.widget.flawed': 'Historia con problemas',
    'demo.widget.clean': 'Historia clara',
    'demo.widget.clear': 'Limpiar',
    'demo.widget.userStory': 'Historia de usuario',
    'demo.widget.criteria': 'Criterios de aceptación',
    'demo.widget.criteriaHint': '(uno por línea)',
    'demo.widget.runsInBrowser':
      'Se ejecuta enteramente en tu navegador, con el mismo motor de reglas determinista que usa la CLI. Ningún dato sale de esta página.',
    'demo.widget.clarityScore': 'Puntuación de claridad',

    'projectDetail.tryDemo': 'Probar la demo en vivo ↗',
    'projectDetail.viewRepo': 'Ver repositorio ↗',
    'projectDetail.ciPipeline': 'Pipeline de CI ↗',
    'projectDetail.liveReport': 'Informe de tests en vivo ↗',
    'projectDetail.perfTrends': 'Tendencias de rendimiento ↗',

    'privacy.page.title': 'Política de privacidad · Gabriele Scano',
    'privacy.page.description': 'Cómo usa este sitio Google Analytics y cookies, y cómo desactivarlas.',
    'privacy.updated': 'Última actualización',
    'privacy.title': 'Política de privacidad',
  },
  it: {
    'skip.content': 'Vai al contenuto',

    'home.page.title': 'Gabriele Scano, QA Engineer',
    'home.page.description':
      'QA Engineer freelance a Barcellona: dall’analisi dei requisiti al testing manuale ed esplorativo, fino all’automazione dei test con Playwright + TypeScript.',

    'nav.projects': 'Progetti',
    'nav.demo': 'Demo live',
    'nav.approach': 'Metodo',
    'nav.about': 'Chi sono',
    'nav.linkedin': 'Profilo LinkedIn',
    'nav.theme': 'Attiva/disattiva modalità scura',
    'nav.menu': 'Apri/chiudi menu',
    'nav.connect': 'Contatti',

    'hero.title.line1': 'Sono Gabriele,',
    'hero.title.line2': 'QA Engineer.',
    'hero.lead.pre':
      'Chiarisco i requisiti, prevengo i difetti fin dall’inizio e creo test automatizzati di cui i team possono fidarsi. Meno conta dei bug, più attenzione al ',
    'hero.lead.em': 'perché',
    'hero.lead.post': ' si verificano.',
    'hero.cta.projects': 'Vedi i progetti',
    'hero.location': 'Barcellona · Ibrido / Remoto',

    'projects.heading': 'Progetti in evidenza',
    'projects.subheading': 'Autonomi ed eseguibili: clona, esegui e analizza dall’inizio alla fine.',
    'projects.stat.tests': 'test automatizzati',
    'projects.stat.ci': '3 pipeline di CI verdi',
    'projects.stat.coverage': 'cross-browser · API · carico',
    'projects.back': '← Tutti i progetti',
    'projects.repo': 'GitHub ↗',

    'work.heading': 'Siti web per clienti',
    'work.subheading': 'Progetti freelance, dai requisiti alla messa online.',
    'work.visit': 'Visita il sito ↗',

    'approach.heading': 'Come lavoro',
    'approach.shiftleft.title': 'shift-left',
    'approach.shiftleft.body':
      'Il difetto più economico da correggere è un requisito ambiguo. Trasformo le user story in scenari chiari e verificabili prima che venga scritta una sola riga di codice.',
    'approach.automation.title': 'automazione che dura',
    'approach.automation.body':
      'Design manutenibile (Page Object Model, locator semantici, asserzioni web-first, test isolati), perché le suite restino affidabili man mano che crescono.',
    'approach.ai.title': 'IA, con giudizio',
    'approach.ai.body':
      'Uso l’IA per accelerare la progettazione dei test e la revisione dei requisiti, sempre validata e circoscritta, senza mai sostituire il giudizio ingegneristico.',
    'approach.exploratory.title': 'testing esplorativo',
    'approach.exploratory.body':
      'L’automazione protegge ciò che già sappiamo; l’esplorazione trova ciò che non sappiamo. Testando Menú Escolar a mano ho individuato una fuga del focus da tastiera fuori dai pannelli modali che nessun controllo automatico aveva rilevato: ora è corretta e coperta da un test di regressione.',

    'about.heading': 'Chi sono',
    'about.subheading': 'Formazione e percorso professionale.',
    'about.open': 'Disponibile per ruoli QA e progetti freelance, a Barcellona e da remoto.',
    'about.p1':
      'Sono un QA Engineer e copro l’intero ciclo della qualità: dall’analisi dei requisiti al testing manuale (funzionale, esplorativo, di regressione), dall’automazione al triage dei bug, usando l’IA dove fa davvero risparmiare tempo. Ho anche esperienza nella guida di team in contesti Agile, Scrum e Kanban.',
    'about.p2':
      'Sono arrivato al QA dallo sviluppo: ho lavorato quattro anni come Frontend Developer. Conoscere il codice dall’interno mi aiuta a scrivere test manutenibili e a capire come ragionano i team di sviluppo.',
    'about.p3':
      'Prima della tecnologia ho trascorso più di dieci anni tra gestione culturale e assistenza clienti: ho coordinato produzioni teatrali, ho fatto parte del team che organizza un premio europeo di architettura e mi sono occupato di mediazione internazionale per Airbnb e Booking.com. Da lì vengono le competenze che uso ogni giorno: capire i requisiti, comunicare con gli stakeholder e individuare i problemi per tempo.',
    'about.p4':
      'Ho una laurea in Storia dell’Arte e Beni Culturali (Università degli Studi di Cagliari) e un Master in Gestione Culturale (Universitat de Barcelona), e mi appassionano in particolare i progetti con impatto sociale.',
    'about.linkedin': 'Collegati su LinkedIn',
    'about.languages': 'Lingue',
    'about.timeline.tech': 'Tech',
    'about.timeline.before': 'Prima del tech',
    'about.timeline.for': 'Per:',
    'about.lang.1': 'Italiano (madrelingua)',
    'about.lang.2': 'Spagnolo',
    'about.lang.3': 'Catalano',
    'about.lang.4': 'Inglese',
    'about.timeline.0.period': '2026–oggi',
    'about.timeline.0':
      'Consulente freelance - QA, analisi funzionale e sviluppo web',
    'about.timeline.1':
      'QA Engineer - Basetis · Testing manuale e automatizzato, gestione del team',
    'about.timeline.2': 'Frontend Developer - GFT Group · Sviluppo web in progetti Agile',
    'about.timeline.3':
      'Assistenza clienti e relazioni internazionali - Airbnb, Booking.com, Institut Marquès',
    'about.timeline.4': 'Gestione culturale - Fundació Mies van der Rohe, Sónar, OFFF, YellowKorner',

    'contact.cta': 'Parliamone',
    'contact.email.write': 'Email',
    'contact.email.copy': 'Copia',
    'contact.email.copy.sr': 'indirizzo email',
    'contact.email.copied': 'Copiato ✓',
    'contact.close': 'Chiudi le opzioni di contatto',
    'footer.built': 'Realizzato con Astro · testato con Playwright',
    'footer.privacy': 'Privacy',
    'footer.cookies': 'Preferenze cookie',

    'cookie.text':
      'Questo sito usa Google Analytics per capire come viene utilizzato. Nessun cookie analitico viene installato finché non accetti. Leggi la',
    'cookie.link': 'privacy policy',
    'cookie.reject': 'Rifiuta',
    'cookie.accept': 'Accetta',
    'cookie.aria': 'Consenso ai cookie',

    'demo.eyebrow': 'requirements-analyzer · live',
    'demo.title': 'Analizza una user story',
    'demo.lead':
      'Shift-left, in tempo reale. Incolla una storia e i suoi criteri di accettazione: il motore di regole deterministico segnala ambiguità, casi limite mancanti e problemi di verificabilità, e assegna un punteggio a quanto il requisito è chiaro e verificabile.',
    'demo.note':
      'Nota: il motore di regole analizza testo in inglese, quindi la storia, i criteri e i risultati qui sotto restano in inglese.',
    'demo.page.title': 'Demo live · requirements-analyzer',
    'demo.page.description':
      'Incolla una user story e i criteri di accettazione e guarda in tempo reale ambiguità, casi limite mancanti e un punteggio di chiarezza: lo stesso motore di regole della CLI, eseguito nel tuo browser.',

    'demo.widget.tryExample': 'Prova un esempio',
    'demo.widget.flawed': 'Storia con problemi',
    'demo.widget.clean': 'Storia chiara',
    'demo.widget.clear': 'Svuota',
    'demo.widget.userStory': 'User story',
    'demo.widget.criteria': 'Criteri di accettazione',
    'demo.widget.criteriaHint': '(uno per riga)',
    'demo.widget.runsInBrowser':
      'Funziona interamente nel tuo browser, con lo stesso motore di regole deterministico della CLI. Nessun dato lascia questa pagina.',
    'demo.widget.clarityScore': 'Punteggio di chiarezza',

    'projectDetail.tryDemo': 'Prova la demo live ↗',
    'projectDetail.viewRepo': 'Vedi il repository ↗',
    'projectDetail.ciPipeline': 'Pipeline di CI ↗',
    'projectDetail.liveReport': 'Report dei test live ↗',
    'projectDetail.perfTrends': 'Andamento delle prestazioni ↗',

    'privacy.page.title': 'Privacy Policy · Gabriele Scano',
    'privacy.page.description': 'Come questo sito usa Google Analytics e i cookie, e come disattivarli.',
    'privacy.updated': 'Ultimo aggiornamento',
    'privacy.title': 'Privacy Policy',
  },
} as const;
