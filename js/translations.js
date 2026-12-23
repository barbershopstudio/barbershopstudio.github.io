const es = {
  meta: {
    jsonLdDescription:
      'Sistema de gestión para barberías: agenda de citas, registro de servicios con cliente y método de pago, reportes por barbero y control de tu equipo. Regístrate en línea y paga por SINPE Móvil.',
  },
  actions: {
    whatsappMessage:
      'Hola, me interesa conocer más sobre Barbershop Studio App para mi barbería.',
    contactEmail: {
      subject: 'Consulta sobre Barbershop Studio App',
      body: `Hola,

Me interesa conocer más sobre el sistema Barbershop Studio App para mi barbería.

Tengo algunas preguntas antes de registrarme. ¿Me pueden contactar?

Gracias.`,
    },
  },
  nav: {
    label: 'Principal',
    agenda: 'Agenda',
    reports: 'Reportes',
    pricing: 'Precios',
    guide: 'Guía',
    signin: 'Iniciar sesión',
    moreAgenda: 'Más sobre la agenda para barberías',
    moreReports: 'Más sobre los reportes para barberías',
    morePricing: 'Ver qué incluye cada plan',
  },
  hero: {
    logoAlt:
      'Barbershop Studio App - Sistema de gestión profesional para barberías',
    title: 'Software para administrar tu barbería en Costa Rica',
    description:
      'Un sistema para barberías con agenda de citas sin choques de horario, registro de cada servicio en efectivo o SINPE, y reportes por barbero. Desde ₡17,000 al mes, sin tarjeta de crédito.',
    cta: 'Comenzar Ahora',
    ctaSecondary: 'Ver Cómo Funciona',
  },
  stats: {
    ariaLabel: 'Estadísticas de eficiencia',
    hours: {
      value: '1',
      label: 'Sola plataforma para citas, servicios y reportes',
    },
    visibility: {
      value: '100%',
      label: 'Visibilidad operativa en tiempo real',
    },
    errors: {
      value: '0',
      label: 'Papeles, confusión y errores manuales',
    },
  },
  features: {
    heading: 'Todo lo que incluye el sistema para tu barbería',
    subheading:
      'Software diseñado específicamente para simplificar la gestión diaria de tu barbería',
    serviceManagement: {
      badge: 'Gestión de Servicios en Vivo',
      title: 'Registro de servicios, efectivo y SINPE',
      description:
        '¿Pierdes tiempo anotando servicios en papel o tratando de recordar quién atendió a cada cliente y cómo pagó? Con nuestro sistema de gestión para barberías, registra cada servicio en segundos con el nombre del cliente y el método de pago (efectivo, SINPE o PayPal). Cada servicio queda documentado con hora, barbero, precio, cliente y forma de pago, eliminando confusiones y cuadrando la caja al final del día.',
      bullets: [
        'Registra servicios de barbería en tiempo real desde cualquier dispositivo',
        'Cada servicio queda a nombre del barbero que lo registra',
        'Guarda el nombre del cliente y el método de pago en cada servicio',
        'Visualiza el progreso del día y servicios completados al instante',
      ],
      imageAlt:
        'Lista de servicios del día en la barbería mostrando hora, servicio, nombre del cliente, precio y método de pago (efectivo y SINPE) por cada registro',
    },
    reports: {
      badge: 'Reportes Operativos Inteligentes',
      title: 'Reportes de ingresos por barbero',
      description:
        'Olvídate de las hojas de cálculo y los cálculos manuales. Accede a reportes detallados y analytics que te muestran exactamente cuánto ha generado cada barbero, qué servicios son los más solicitados y en qué horarios tu negocio es más productivo. Identifica oportunidades de mejora, reconoce a tu equipo más eficiente y optimiza tus recursos para maximizar ganancias. Todo actualizado en tiempo real, sin esfuerzo adicional.',
      bullets: [
        'Consulta ingresos diarios, semanales y mensuales por barbero',
        'Identifica servicios más rentables y horarios pico de actividad',
        'Gráficos visuales que simplifican el análisis de tu negocio',
      ],
      imageAlt:
        'Dashboard de reportes y analytics para barberías mostrando ingresos diarios, distribución de ganancias, servicios por tipo y rendimiento por hora con gráficos interactivos',
    },
    team: {
      badge: 'Acceso Seguro para Todo el Equipo',
      title: 'Tu Equipo Conectado y Coordinado',
      description:
        'Dale a cada miembro de tu equipo acceso personalizado según su rol en la gestión de personal. Los barberos pueden registrar sus propios servicios y consultar su rendimiento, mientras tú como administrador mantienes el control total sobre la información sensible del negocio. Sistema de autenticación seguro con códigos de verificación por correo electrónico que garantiza que solo personas autorizadas accedan a tu información. Sin contraseñas complicadas, solo simplicidad y seguridad.',
      bullets: [
        'Roles diferenciados: Administrador y Barbero con permisos específicos',
        'Autenticación segura con códigos de verificación por email',
        'Cada barbero ve su propio rendimiento y servicios realizados',
      ],
      imageAlt:
        'Sistema de autenticación seguro para barbería con verificación por código de 6 dígitos enviado por correo electrónico',
    },
  },
  appointments: {
    heading: 'Agenda de Citas Sin Choques de Horario',
    subheading:
      'Reserva citas por barbero y por local, con bloques de 30 minutos y control de disponibilidad',
    badge: 'Agenda Integrada',
    title: 'Agenda de citas para barberías, sin dobles reservas',
    description:
      'Agenda citas para cualquier barbero en bloques de 30 minutos y deja que el sistema bloquee los conflictos de horario antes de que ocurran. El administrador ve un resumen del día con el total de citas por barbero y puede entrar al detalle de cada uno. Los barberos gestionan su propia agenda cuando les das permiso; el resto solo consulta.',
    bullets: [
      'Bloques de 30 minutos con detección automática de conflictos de horario',
      'Permiso de agendamiento por barbero: el administrador siempre puede, cada barbero según lo habilites',
      'Resumen diario por barbero con acceso al detalle de cada cita',
      'Cada cita guarda cliente, servicio, hora de inicio y fin, y local',
    ],
    imageAlt:
      'Pantalla de citas de la barbería mostrando las citas del día de un barbero, cada una con nombre del cliente, rango de hora, duración y servicio',
  },
  benefits: {
    heading: 'Beneficios que Transforman Tu Día a Día',
    cards: [
      {
        title: 'Ahorra Horas de Trabajo Administrativo',
        description:
          'Elimina el papeleo, las anotaciones manuales y los cálculos de fin de día. Lo que antes te tomaba horas en gestión administrativa, ahora lo haces en minutos. Dedica ese tiempo a atender más clientes o simplemente a descansar.',
      },
      {
        title: 'Gestión Inteligente de Personal',
        description:
          'Asigna roles y controla los accesos de cada barbero. Gestiona múltiples ubicaciones desde un solo lugar y mantén a tu equipo organizado y motivado con métricas claras de rendimiento.',
      },
      {
        title: 'Operaciones Más Rápidas y Eficientes',
        description:
          'Registra servicios en segundos, consulta información al instante y coordina a tu equipo sin complicaciones. La velocidad de operación se traduce en más clientes atendidos y mayores ingresos para tu barbería.',
      },
      {
        title: 'Decisiones Estratégicas Informadas',
        description:
          'Accede a métricas de rendimiento en tiempo real, identifica tendencias y optimiza precios y servicios. Conoce exactamente qué funciona en tu negocio y qué necesita mejorar para crecer de forma sostenible.',
      },
    ],
  },
  how: {
    heading: 'Cómo Empezar',
    subheading: 'De registro a barbería en operación, sin tarjeta de crédito',
    cta: 'Registrar Mi Barbería',
    steps: [
      {
        title: 'Regístrate',
        description:
          'Crea la cuenta de tu barbería, agrega tus datos y elige el plan Básico o Profesional.',
      },
      {
        title: 'Paga por SINPE Móvil',
        description:
          'Transfiere el monto del plan al número que te indicamos y escribe el código de referencia en el detalle de la transferencia.',
      },
      {
        title: 'Sube tu comprobante',
        description:
          'Adjunta la imagen del comprobante de SINPE desde la misma pantalla. Nada de tarjetas ni formularios largos.',
      },
      {
        title: 'Empieza a usar el sistema',
        description:
          'Revisamos el comprobante y activamos tu cuenta en pocas horas. Te avisamos por correo cuando esté lista.',
      },
    ],
  },
  customization: {
    badge: 'Tu Marca en la App',
    heading: 'Tu Barbería, No un Software Genérico',
    description:
      'El nombre y el logo de tu barbería aparecen en la barra de navegación en cuanto tu equipo inicia sesión. Tu equipo entra a «tu» plataforma, no a una herramienta cualquiera.',
    items: [
      {
        title: 'Logo de Tu Barbería',
        description: 'Súbelo desde la app y aparece en la barra de navegación',
      },
      {
        title: 'Nombre de Tu Negocio',
        description:
          'El nombre de tu barbería reemplaza al del sistema dentro de la app',
      },
    ],
    whiteLabel: {
      title: 'Tu Identidad en Cada Pantalla',
      description:
        'No es un software genérico con el nombre de otra empresa. Es la plataforma de gestión de tu barbería, con tu nombre y tu logo, para tu equipo.',
      bullets: [
        'El logo de tu barbería en la barra de navegación',
        'El nombre de tu negocio en toda la aplicación',
        'Incluido en ambos planes, sin costo adicional',
      ],
      logoPlaceholderTitle: 'Tu Logo Aquí',
      logoPlaceholderDescription:
        'Así se ve tu marca en la barra de navegación de la app',
    },
  },
  pricing: {
    heading: 'Precios Simples y Transparentes',
    subheading: 'Elige el plan que se ajusta al tamaño de tu barbería',
    cta: 'Comenzar',
    period: '/mes',
    basico: {
      name: 'Básico',
      description: 'Para una barbería con un solo local',
      features: [
        '1 ubicación',
        'Hasta 3 usuarios',
        'Registro de servicios y reportes por barbero',
        'Agenda de citas',
      ],
    },
    profesional: {
      name: 'Profesional',
      description: 'Para barberías en crecimiento con varios locales',
      badge: 'Más Popular',
      features: [
        'Ubicaciones ilimitadas',
        'Usuarios ilimitados',
        'Registro de servicios y reportes por barbero',
        'Agenda de citas',
      ],
    },
    note: 'Pago manual vía SINPE Móvil — sin tarjeta de crédito',
  },
  faq: {
    heading: 'Preguntas Frecuentes',
    subheading: 'Lo que suelen preguntar las barberías antes de registrarse',
    items: [
      {
        q: '¿Cómo pago la suscripción?',
        a: 'El pago es manual por SINPE Móvil. Al registrarte te damos un número y un código de referencia; haces la transferencia, subes el comprobante y listo. No se necesita tarjeta de crédito.',
      },
      {
        q: '¿Cuánto tarda en activarse mi cuenta?',
        a: 'Revisamos el comprobante de SINPE y activamos la cuenta en pocas horas. Te avisamos por correo cuando esté lista. Si algo falta en el comprobante, te escribimos con el motivo para que lo vuelvas a subir.',
      },
      {
        q: '¿Qué incluye cada plan?',
        a: 'El plan Básico cubre 1 ubicación y hasta 3 usuarios. El plan Profesional permite ubicaciones y usuarios ilimitados. Ambos incluyen el registro de servicios, la agenda de citas y los reportes por barbero.',
      },
      {
        q: '¿Quién puede agendar citas?',
        a: 'El administrador siempre puede agendar. Cada barbero puede gestionar su propia agenda solo si le activas el permiso; los demás únicamente consultan las citas del día.',
      },
      {
        q: '¿Qué pasa cuando termina el período pagado?',
        a: 'La cuenta pasa a «renovación pendiente» y el acceso queda en pausa hasta que renueves. Tienes 3 días de gracia, y puedes renovar desde la misma app: haces el SINPE y subes el comprobante.',
      },
      {
        q: '¿Puedo poner la marca de mi barbería?',
        a: 'Sí. El nombre y el logo de tu barbería aparecen dentro de la app, en ambos planes y sin costo adicional. Los cambias tú desde la sección «Mi barbería».',
      },
    ],
  },
  contact: {
    heading: '¿Tienes Preguntas Antes de Registrarte?',
    description:
      'Escríbenos por WhatsApp o correo y te ayudamos a elegir el plan y a poner tu barbería en marcha',
    whatsapp: {
      title: 'WhatsApp',
      description: 'Chatea con nosotros directamente',
    },
    email: { title: 'Email', description: 'Envíanos un mensaje detallado' },
    calendly: {
      title: 'Agenda una Reunión',
      description: 'Reserva una cita de 30 minutos',
    },
    responseTime: {
      prefix: 'Tiempo de respuesta:',
      rest: 'Menos de 3 horas en WhatsApp • 24 horas por email',
    },
  },
  footer: {
    developedByPrefix: 'Desarrollo por:',
    copyright:
      '© 2026 Barbershop Studio App. Sistema de gestión para barberías. Todos los derechos reservados.',
  },
};

const en = {
  meta: {
    jsonLdDescription:
      'Barbershop management system: appointment booking, service logging with client and payment method, per-barber reports, and team control. Sign up online and pay via SINPE Móvil.',
  },
  actions: {
    whatsappMessage:
      "Hi, I'd like to learn more about Barbershop Studio App for my barbershop.",
    contactEmail: {
      subject: 'Inquiry about Barbershop Studio App',
      body: `Hi,

I'm interested in learning more about the Barbershop Studio App system for my barbershop.

I have a few questions before signing up. Could you get in touch?

Thank you.`,
    },
  },
  nav: {
    label: 'Main',
    agenda: 'Calendar',
    reports: 'Reports',
    pricing: 'Pricing',
    guide: 'Guide',
    signin: 'Sign in',
    moreAgenda: 'More about the calendar (in Spanish)',
    moreReports: 'More about the reports (in Spanish)',
    morePricing: 'See what each plan includes (in Spanish)',
  },
  hero: {
    logoAlt:
      'Barbershop Studio App - Professional management system for barbershops',
    title: 'Barbershop management software in Costa Rica',
    description:
      'A barbershop system with a clash-free appointment calendar, a record of every service in cash or SINPE, and per-barber reports. From ₡17,000 a month, no credit card needed.',
    cta: 'Get Started',
    ctaSecondary: 'See How It Works',
  },
  stats: {
    ariaLabel: 'Efficiency statistics',
    hours: {
      value: '1',
      label: 'Platform for appointments, services, and reports',
    },
    visibility: {
      value: '100%',
      label: 'Real-time operational visibility',
    },
    errors: {
      value: '0',
      label: 'Paperwork, confusion, and manual errors',
    },
  },
  features: {
    heading: 'Everything the system includes for your barbershop',
    subheading:
      "Software designed specifically to simplify your barbershop's daily management",
    serviceManagement: {
      badge: 'Live Service Management',
      title: 'Service log, cash and SINPE',
      description:
        "Wasting time jotting down services on paper or trying to remember who served each client and how they paid? With our barbershop management system, log every service in seconds with the client's name and payment method (cash, SINPE, or PayPal). Every service is logged with time, barber, price, client, and payment method, eliminating confusion and balancing the till at the end of the day.",
      bullets: [
        'Log barbershop services in real time from any device',
        'Every service is recorded under the barber who logs it',
        "Save the client's name and payment method on every service",
        "See the day's progress and completed services instantly",
      ],
      imageAlt:
        "Barbershop's daily service list showing time, service, client name, price, and payment method (cash and SINPE) for each record",
    },
    reports: {
      badge: 'Smart Operational Reports',
      title: 'Income reports per barber',
      description:
        'Forget spreadsheets and manual calculations. Access detailed reports and analytics showing exactly how much each barber has earned, which services are most requested, and when your business is busiest. Spot opportunities for improvement, recognize your most efficient team members, and optimize resources to maximize profit. All updated in real time, with zero extra effort.',
      bullets: [
        'Check daily, weekly, and monthly income per barber',
        'Identify your most profitable services and peak hours',
        'Visual charts that make analyzing your business simple',
      ],
      imageAlt:
        'Barbershop reports and analytics dashboard showing daily income, revenue breakdown, services by type, and hourly performance with interactive charts',
    },
    team: {
      badge: 'Secure Access for the Whole Team',
      title: 'Your Team, Connected and Coordinated',
      description:
        'Give each team member personalized access based on their role. Barbers can log their own services and check their performance, while you as the admin keep full control over sensitive business information. A secure authentication system with email verification codes ensures only authorized people can access your data. No complicated passwords — just simplicity and security.',
      bullets: [
        'Distinct roles: Admin and Barber with specific permissions',
        'Secure authentication with email verification codes',
        'Each barber sees their own performance and completed services',
      ],
      imageAlt:
        'Secure barbershop authentication system with a 6-digit verification code sent by email',
    },
  },
  appointments: {
    heading: 'Appointment Booking With No Schedule Clashes',
    subheading:
      'Book appointments per barber and per location, in 30-minute blocks, with availability checks',
    badge: 'Built-in Scheduling',
    title: 'Appointment calendar for barbershops, no double bookings',
    description:
      'Book appointments for any barber in 30-minute blocks and let the system block schedule conflicts before they happen. The admin sees a daily summary with the appointment count per barber and can drill into each one. Barbers manage their own calendar when you grant them permission; everyone else just views it.',
    bullets: [
      '30-minute blocks with automatic schedule-conflict detection',
      'Per-barber scheduling permission: the admin always can, each barber only if you enable it',
      'Daily per-barber summary with drill-down into every appointment',
      'Each appointment stores client, service, start and end time, and location',
    ],
    imageAlt:
      "Barbershop appointments screen showing one barber's appointments for the day, each with client name, time range, duration, and service",
  },
  benefits: {
    heading: 'Benefits That Transform Your Day-to-Day',
    cards: [
      {
        title: 'Save Hours of Administrative Work',
        description:
          'Eliminate paperwork, manual notes, and end-of-day calculations. What used to take hours of admin work now takes minutes. Spend that time serving more clients — or just take a break.',
      },
      {
        title: 'Smart Staff Management',
        description:
          'Assign roles and control access for each barber. Manage multiple locations from one place and keep your team organized and motivated with clear performance metrics.',
      },
      {
        title: 'Faster, More Efficient Operations',
        description:
          'Log services in seconds, check information instantly, and coordinate your team without hassle. Faster operations mean more clients served and more revenue for your barbershop.',
      },
      {
        title: 'Informed Strategic Decisions',
        description:
          'Access real-time performance metrics, spot trends, and optimize pricing and services. Know exactly what works in your business and what needs improvement to grow sustainably.',
      },
    ],
  },
  how: {
    heading: 'How to Get Started',
    subheading: 'From sign-up to a running barbershop, no credit card required',
    cta: 'Register My Barbershop',
    steps: [
      {
        title: 'Register your barbershop',
        description:
          "Create your barbershop's account, add your details, and pick the Basic or Professional plan.",
      },
      {
        title: 'Pay via SINPE Móvil',
        description:
          "Transfer the plan amount to the number we give you and write the reference code in the transfer's detail field.",
      },
      {
        title: 'Upload your receipt',
        description:
          'Attach the image of your SINPE receipt from the same screen. No cards, no long forms.',
      },
      {
        title: 'Start using the system',
        description:
          'We review the receipt and activate your account within a few hours. We email you when it is ready.',
      },
    ],
  },
  customization: {
    badge: 'Your Brand in the App',
    heading: 'Your Barbershop, Not Generic Software',
    description:
      "Your barbershop's name and logo appear in the navigation bar as soon as your team signs in. Your team logs into 'your' platform, not just another tool.",
    items: [
      {
        title: "Your Barbershop's Logo",
        description:
          'Upload it from the app and it appears in the navigation bar',
      },
      {
        title: 'Your Business Name',
        description:
          "Your barbershop's name replaces the system's inside the app",
      },
    ],
    whiteLabel: {
      title: 'Your Identity on Every Screen',
      description:
        "It's not generic software with another company's name on it. It's your barbershop's management platform, with your name and your logo, for your team.",
      bullets: [
        "Your barbershop's logo in the navigation bar",
        'Your business name across the whole app',
        'Included in both plans, at no extra cost',
      ],
      logoPlaceholderTitle: 'Your Logo Here',
      logoPlaceholderDescription:
        "This is how your brand looks in the app's navigation bar",
    },
  },
  pricing: {
    heading: 'Simple, Transparent Pricing',
    subheading: 'Choose the plan that fits the size of your barbershop',
    cta: 'Get Started',
    period: '/mo',
    basico: {
      name: 'Basic',
      description: 'For a barbershop with a single location',
      features: [
        '1 location',
        'Up to 3 users',
        'Service logging & per-barber reports',
        'Appointment scheduling',
      ],
    },
    profesional: {
      name: 'Professional',
      description: 'For growing barbershops with multiple locations',
      badge: 'Most Popular',
      features: [
        'Unlimited locations',
        'Unlimited users',
        'Service logging & per-barber reports',
        'Appointment scheduling',
      ],
    },
    note: 'Manual payment via SINPE Móvil — no credit card needed',
  },
  faq: {
    heading: 'Frequently Asked Questions',
    subheading: 'What barbershops usually ask before signing up',
    items: [
      {
        q: 'How do I pay for my subscription?',
        a: 'Payment is manual via SINPE Móvil. When you sign up we give you a phone number and a reference code; you make the transfer, upload the receipt, and you are done. No credit card required.',
      },
      {
        q: 'How long does it take to activate my account?',
        a: 'We review the SINPE receipt and activate the account within a few hours. We email you when it is ready. If something is missing from the receipt, we write back with the reason so you can upload it again.',
      },
      {
        q: 'What does each plan include?',
        a: 'The Basic plan covers 1 location and up to 3 users. The Professional plan allows unlimited locations and users. Both include service logging, appointment scheduling, and per-barber reports.',
      },
      {
        q: 'Who can book appointments?',
        a: 'The admin can always book. Each barber can manage their own calendar only if you enable the permission; everyone else only views the day’s appointments.',
      },
      {
        q: 'What happens when the paid period ends?',
        a: 'The account moves to "renewal pending" and access is paused until you renew. You get 3 days of grace, and you can renew inside the app: make the SINPE transfer and upload the receipt.',
      },
      {
        q: "Can I use my barbershop's branding?",
        a: "Yes. Your barbershop's name and logo appear inside the app, on both plans and at no extra cost. You change them yourself under “Mi barbería”.",
      },
    ],
  },
  contact: {
    heading: 'Questions Before You Sign Up?',
    description:
      'Message us on WhatsApp or email and we will help you pick a plan and get your barbershop up and running',
    whatsapp: { title: 'WhatsApp', description: 'Chat with us directly' },
    email: { title: 'Email', description: 'Send us a detailed message' },
    calendly: {
      title: 'Schedule a Meeting',
      description: 'Book a 30-minute appointment',
    },
    responseTime: {
      prefix: 'Response time:',
      rest: 'Under 3 hours on WhatsApp • 24 hours by email',
    },
  },
  footer: {
    developedByPrefix: 'Developed by:',
    copyright:
      '© 2026 Barbershop Studio App. Barbershop management system. All rights reserved.',
  },
};

export const translations = { es, en };
