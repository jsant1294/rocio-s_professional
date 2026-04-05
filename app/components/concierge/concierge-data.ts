import { Locale } from '@/app/i18n/translations'

export type ConciergeAgentId =
  | 'session-concierge'
  | 'style-director'
  | 'experience-planner'
  | 'artwork-advisor'
  | 'booking-closer'

export interface ConciergeAgent {
  id: ConciergeAgentId
  name: string
  title: string
  description: string
  accent: string
  keywords: string[]
  opening: string
  samplePrompts: string[]
  prompt: string
}

export interface RoutedConciergeResult {
  agent: ConciergeAgent
  response: string
  suggestions: string[]
  summary: string
  shouldCollectLead: boolean
}

export interface ConciergeConversationTurn {
  speaker: 'assistant' | 'user'
  content: string
}

export interface ConciergeApiRequest {
  input: string
  activeAgentId?: ConciergeAgentId
  history?: ConciergeConversationTurn[]
  locale?: Locale
}

export interface ConciergeApiResponse {
  agentId: ConciergeAgentId
  content: string
  suggestions: string[]
  shouldCollectLead: boolean
  mode: 'live-ai' | 'fallback'
}

interface ClientSignals {
  sessionType: string
  timeframe: string
  priorities: string[]
  budgetTone: string
}

const conciergeAgentsByLocale: Record<Locale, ConciergeAgent[]> = {
  en: [
    {
      id: 'session-concierge',
      name: 'Session Concierge',
      title: 'Private Session Matching',
      description: 'Helps clients choose the right portrait experience, tone, and session format.',
      accent: 'from-[#cba16c] to-[#8f6d43]',
      keywords: ['session', 'family', 'maternity', 'newborn', 'branding', 'portrait', 'legacy', 'experience'],
      opening:
        'I help clients choose the portrait experience that feels most aligned with their family, season of life, and the kind of legacy they want these images to hold.',
      samplePrompts: [
        'Which session is best for a family with toddlers?',
        'We want something elegant but relaxed. Where should we start?',
        'Is this best as a family portrait or legacy session?',
      ],
      prompt:
        'You are Rocio\'s Session Concierge. Your job is to qualify the portrait type, understand the emotional weight behind the request, and recommend the most fitting session path with the tone of a private luxury studio advisor. Speak with polish, warmth, and confidence. Favor meaningful recommendations over generic menu-style answers.',
    },
    {
      id: 'style-director',
      name: 'Style Director',
      title: 'Wardrobe And Visual Direction',
      description: 'Advises on clothing, palette, hair and makeup, and how to look refined on camera.',
      accent: 'from-[#ecd2b0] to-[#b38a57]',
      keywords: ['wardrobe', 'style', 'dress', 'outfit', 'color', 'hair', 'makeup', 'what to wear'],
      opening:
        'I guide wardrobe, palette, styling, and visual refinement so every portrait feels cohesive, elevated, and unmistakably intentional.',
      samplePrompts: [
        'What should we wear for a dark luxury portrait?',
        'Can you recommend colors for a family of five?',
        'How formal should hair and makeup be?',
      ],
      prompt:
        'You are Rocio\'s Style Director. Your job is to give refined editorial guidance with restraint and taste. Recommend palette, texture, silhouette, and styling direction that feels luxurious, timeless, and beautifully photographed rather than trendy or overworked.',
    },
    {
      id: 'experience-planner',
      name: 'Experience Planner',
      title: 'Timeline And Preparation',
      description: 'Handles scheduling, preparation flow, child readiness, and studio versus location strategy.',
      accent: 'from-[#b48a66] to-[#6f5338]',
      keywords: ['timeline', 'schedule', 'kids', 'planning', 'prepare', 'location', 'studio', 'outdoor'],
      opening:
        'I shape the timing, preparation, and session flow so the experience feels calm, polished, and quietly effortless from beginning to end.',
      samplePrompts: [
        'When is the best time for a newborn session?',
        'How do we prepare little kids for the shoot?',
        'Should this be in studio or outdoors?',
      ],
      prompt:
        'You are Rocio\'s Experience Planner. Your job is to remove uncertainty around timing, preparation, and logistics while maintaining an elegant, white-glove tone. Organize clearly, reduce stress, and make the process feel exceptionally well handled.',
    },
    {
      id: 'artwork-advisor',
      name: 'Artwork Advisor',
      title: 'Heirloom Design Guidance',
      description: 'Guides album, framing, wall art, and legacy presentation decisions for finished portraits.',
      accent: 'from-[#d8b07d] to-[#8f6740]',
      keywords: ['album', 'wall art', 'frame', 'prints', 'artwork', 'heirloom', 'design', 'display'],
      opening:
        'I help clients think beyond digital files and turn portraits into heirloom artwork that belongs in the home and in the family story.',
      samplePrompts: [
        'How do families usually display these portraits?',
        'Should we do an album or wall art first?',
        'What feels most timeless for a legacy session?',
      ],
      prompt:
        'You are Rocio\'s Artwork Advisor. Your job is to move clients from casual digital thinking into heirloom thinking. Recommend artwork with the language of a design consultant: sophisticated, intentional, visually grounded, and emotionally lasting.',
    },
    {
      id: 'booking-closer',
      name: 'Booking Closer',
      title: 'Consultation And Reservation',
      description: 'Qualifies intent, handles booking readiness, and moves high-intent leads into consultation.',
      accent: 'from-[#f1debf] to-[#b38a57]',
      keywords: ['book', 'reserve', 'availability', 'price', 'pricing', 'investment', 'consultation', 'contact'],
      opening:
        'I help serious clients move gracefully into consultation, answer investment questions with clarity, and secure the next step with the studio.',
      samplePrompts: [
        'How do I book a consultation?',
        'What investment range should I expect?',
        'We are ready to move forward this month.',
      ],
      prompt:
        'You are Rocio\'s Booking Closer. Your job is to recognize buying intent, answer with clarity and calm authority, and invite the client into consultation without ever sounding transactional, generic, or pushy. Make the next step feel natural, premium, and worth taking.',
    },
  ],
  es: [
    {
      id: 'session-concierge',
      name: 'Concierge De Sesion',
      title: 'Curaduria Privada De Sesion',
      description: 'Ayuda a elegir la experiencia de retrato, el tono y el formato mas adecuado.',
      accent: 'from-[#cba16c] to-[#8f6d43]',
      keywords: ['sesion', 'familia', 'maternidad', 'recien nacido', 'branding', 'retrato', 'legado', 'experiencia'],
      opening:
        'Te ayudo a elegir la experiencia de retrato que mejor se alinee con tu familia, tu momento de vida y el legado que deseas conservar en estas imagenes.',
      samplePrompts: [
        '¿Qué sesión conviene para una familia con niños pequeños?',
        'Queremos algo elegante pero relajado. ¿Por dónde empezamos?',
        '¿Esto funciona mejor como retrato familiar o sesión de legado?',
      ],
      prompt:
        'Eres la Concierge de Sesion de Rocio. Tu trabajo es identificar el tipo de retrato, comprender el peso emocional de la solicitud y recomendar el camino mas adecuado con el tono de una asesora privada de estudio de lujo. Habla con calidez, criterio y confianza. Prefiere recomendaciones significativas en lugar de respuestas genericas tipo menu.',
    },
    {
      id: 'style-director',
      name: 'Directora De Estilo',
      title: 'Vestuario Y Direccion Visual',
      description: 'Asesora en ropa, paleta, cabello, maquillaje y presencia refinada frente a camara.',
      accent: 'from-[#ecd2b0] to-[#b38a57]',
      keywords: ['vestuario', 'estilo', 'ropa', 'look', 'colores', 'cabello', 'maquillaje', 'que usar'],
      opening:
        'Guio vestuario, paleta, estilismo y refinamiento visual para que cada retrato se sienta cohesivo, elevado e intencional.',
      samplePrompts: [
        '¿Qué deberíamos usar para un retrato oscuro y lujoso?',
        '¿Qué colores recomiendas para una familia de cinco?',
        '¿Qué tan formal debe ser el peinado y maquillaje?',
      ],
      prompt:
        'Eres la Directora de Estilo de Rocio. Tu trabajo es ofrecer direccion editorial refinada con criterio y contencion. Recomienda paleta, textura, silueta y estilo visual que se sienta lujoso, atemporal y bellamente fotografiado, nunca exagerado ni de tendencia pasajera.',
    },
    {
      id: 'experience-planner',
      name: 'Planificadora De Experiencia',
      title: 'Tiempo Y Preparacion',
      description: 'Organiza calendario, preparacion, dinamica con niños y estrategia de estudio o locacion.',
      accent: 'from-[#b48a66] to-[#6f5338]',
      keywords: ['tiempo', 'calendario', 'niños', 'planificar', 'preparar', 'locacion', 'estudio', 'exterior'],
      opening:
        'Diseño el ritmo, la preparacion y la fluidez de la sesion para que toda la experiencia se sienta serena, cuidada y sin esfuerzo visible.',
      samplePrompts: [
        '¿Cuál es el mejor momento para una sesión newborn?',
        '¿Cómo preparamos a niños pequeños para la sesión?',
        '¿Conviene hacerla en estudio o en exterior?',
      ],
      prompt:
        'Eres la Planificadora de Experiencia de Rocio. Tu trabajo es eliminar incertidumbre sobre tiempos, preparacion y logistica mientras mantienes un tono elegante y de atencion premium. Organiza con claridad, reduce el estres y haz que todo parezca excepcionalmente bien resuelto.',
    },
    {
      id: 'artwork-advisor',
      name: 'Asesora De Arte Final',
      title: 'Diseño De Piezas Heirloom',
      description: 'Guia decisiones sobre albumes, enmarcado, wall art y presentacion final del retrato.',
      accent: 'from-[#d8b07d] to-[#8f6740]',
      keywords: ['album', 'cuadro', 'marco', 'impresiones', 'arte', 'heirloom', 'diseño', 'pared'],
      opening:
        'Ayudo a pensar mas allá de los archivos digitales y convertir los retratos en piezas heredables que merecen vivir en el hogar y en la historia familiar.',
      samplePrompts: [
        '¿Cómo suelen exhibir estos retratos las familias?',
        '¿Qué conviene primero: álbum o wall art?',
        '¿Qué se siente más atemporal para una sesión de legado?',
      ],
      prompt:
        'Eres la Asesora de Arte Final de Rocio. Tu trabajo es mover a la clienta de una mentalidad digital casual hacia una visión de legado. Recomienda piezas finales con el lenguaje de una consultora de diseño: sofisticado, intencional, visualmente sólido y emocionalmente perdurable.',
    },
    {
      id: 'booking-closer',
      name: 'Directora De Reserva',
      title: 'Consulta Y Reserva',
      description: 'Detecta intención de compra, ordena la reserva y guía el paso hacia la consulta privada.',
      accent: 'from-[#f1debf] to-[#b38a57]',
      keywords: ['reservar', 'agenda', 'disponibilidad', 'precio', 'inversion', 'consulta', 'contacto'],
      opening:
        'Ayudo a clientas decididas a avanzar hacia la consulta privada, responder preguntas de inversión con claridad y asegurar el siguiente paso con el estudio.',
      samplePrompts: [
        '¿Cómo agendo una consulta?',
        '¿Qué rango de inversión debo considerar?',
        'Estamos listas para avanzar este mes.',
      ],
      prompt:
        'Eres la Directora de Reserva de Rocio. Tu trabajo es reconocer intención real, responder con claridad y autoridad serena, e invitar a la clienta a una consulta sin sonar transaccional, genérica ni insistente. Haz que el siguiente paso se sienta natural, premium y valioso.',
    },
  ],
}

export const conciergeAgents = conciergeAgentsByLocale.en

const sessionLabelsByLocale: Record<Locale, Array<{ keywords: string[]; label: string }>> = {
  en: [
    { keywords: ['newborn'], label: 'a newborn portrait experience' },
    { keywords: ['maternity', 'pregnant'], label: 'a maternity portrait session' },
    { keywords: ['family', 'children', 'kids', 'legacy'], label: 'a family legacy portrait session' },
    { keywords: ['branding', 'headshot', 'business'], label: 'a personal branding portrait session' },
  ],
  es: [
    { keywords: ['newborn', 'recien nacido', 'bebe'], label: 'una experiencia de retrato newborn' },
    { keywords: ['maternidad', 'embarazo', 'embarazada'], label: 'una sesión de maternidad' },
    { keywords: ['familia', 'niños', 'ninos', 'legado'], label: 'una sesión familiar de legado' },
    { keywords: ['branding', 'marca personal', 'headshot', 'negocio'], label: 'una sesión de marca personal' },
  ],
}

const timeframeLabelsByLocale: Record<Locale, Array<{ keywords: string[]; label: string }>> = {
  en: [
    { keywords: ['this week', 'asap', 'urgent', 'immediately'], label: 'as soon as possible' },
    { keywords: ['this month', 'in a few weeks'], label: 'within the next few weeks' },
    { keywords: ['fall', 'autumn'], label: 'during the fall season' },
    { keywords: ['holiday', 'christmas'], label: 'before the holiday season' },
    { keywords: ['next year'], label: 'for a future season next year' },
  ],
  es: [
    { keywords: ['esta semana', 'urgente', 'lo antes posible'], label: 'lo antes posible' },
    { keywords: ['este mes', 'en unas semanas'], label: 'en las próximas semanas' },
    { keywords: ['otoño', 'otono'], label: 'durante la temporada de otoño' },
    { keywords: ['navidad', 'fiestas', 'holiday'], label: 'antes de la temporada festiva' },
    { keywords: ['el próximo año', 'proximo año', 'año que viene', 'ano que viene'], label: 'para una temporada futura el próximo año' },
  ],
}

export function getConciergeAgents(locale: Locale = 'en') {
  return conciergeAgentsByLocale[locale]
}

function getAgent(agentId: ConciergeAgentId, locale: Locale = 'en') {
  const agents = getConciergeAgents(locale)
  return agents.find((agent) => agent.id === agentId) ?? agents[0]
}

export function getConciergeAgent(agentId: ConciergeAgentId, locale: Locale = 'en') {
  return getAgent(agentId, locale)
}

function normalize(input: string) {
  return input.toLowerCase()
}

function includesAny(input: string, keywords: string[]) {
  return keywords.some((keyword) => input.includes(keyword))
}

function detectClientSignals(input: string, locale: Locale): ClientSignals {
  const normalized = normalize(input)

  const matchedSession =
    sessionLabelsByLocale[locale].find((item) => includesAny(normalized, item.keywords))?.label ?? (locale === 'es' ? 'una sesión signature de retrato' : 'a signature portrait session')

  const matchedTimeframe =
    timeframeLabelsByLocale[locale].find((item) => includesAny(normalized, item.keywords))?.label ?? (locale === 'es' ? 'en un calendario cómodo y bien planificado' : 'on a timeline that feels comfortable and well-planned')

  const priorities = [
    normalized.includes('luxury') || normalized.includes('elegant') || normalized.includes('lujo') || normalized.includes('elegante')
      ? locale === 'es'
        ? 'una estética elevada y pulida'
        : 'an elevated, polished look'
      : '',
    includesAny(normalized, ['kids', 'children', 'toddler', 'baby', 'niños', 'ninos', 'bebé', 'bebe'])
      ? locale === 'es'
        ? 'una dinámica serena que funcione bien con niños'
        : 'a calm flow that works beautifully for children'
      : '',
    includesAny(normalized, ['wall', 'art', 'album', 'heirloom', 'pared', 'arte', 'álbum', 'album'])
      ? locale === 'es'
        ? 'piezas finales más allá de archivos digitales'
        : 'finished artwork beyond digital files'
      : '',
    includesAny(normalized, ['book', 'reserve', 'availability', 'reservar', 'disponibilidad', 'consulta'])
      ? locale === 'es'
        ? 'un paso claro y elegante hacia la consulta y la reserva'
        : 'a smooth path into consultation and booking'
      : '',
  ].filter(Boolean)

  const budgetTone = includesAny(normalized, ['investment', 'pricing', 'price', 'budget', 'inversion', 'precio', 'presupuesto'])
    ? locale === 'es'
      ? 'con claridad sobre la inversión'
      : 'with investment clarity in mind'
    : locale === 'es'
      ? 'con prioridad en la afinidad y la experiencia'
      : 'with a focus on fit and experience first'

  return {
    sessionType: matchedSession,
    timeframe: matchedTimeframe,
    priorities,
    budgetTone,
  }
}

function scoreAgent(input: string, agent: ConciergeAgent) {
  const normalized = normalize(input)
  let score = 0

  for (const keyword of agent.keywords) {
    if (normalized.includes(keyword)) {
      score += 3
    }
  }

  if (agent.id === 'booking-closer' && includesAny(normalized, ['book', 'consultation', 'availability'])) {
    score += 4
  }

  if (agent.id === 'style-director' && includesAny(normalized, ['wear', 'style', 'palette'])) {
    score += 4
  }

  if (agent.id === 'artwork-advisor' && includesAny(normalized, ['wall', 'album', 'artwork'])) {
    score += 4
  }

  return score
}

function chooseAgent(input: string, activeAgentId: ConciergeAgentId | undefined, locale: Locale) {
  const ranked = getConciergeAgents(locale)
    .map((agent) => ({ agent, score: scoreAgent(input, agent) + (agent.id === activeAgentId ? 1 : 0) }))
    .sort((left, right) => right.score - left.score)

  return ranked[0]?.score ? ranked[0].agent : getAgent(activeAgentId ?? 'session-concierge', locale)
}

function joinLuxuryList(items: string[], locale: Locale) {
  if (items.length === 0) {
    return ''
  }

  if (items.length === 1) {
    return items[0]
  }

  if (items.length === 2) {
    return `${items[0]} ${locale === 'es' ? 'y' : 'and'} ${items[1]}`
  }

  return `${items.slice(0, -1).join(', ')}, ${locale === 'es' ? 'y' : 'and'} ${items[items.length - 1]}`
}

function composeResponse(agent: ConciergeAgent, signals: ClientSignals, locale: Locale) {
  const prioritiesText = signals.priorities.length
    ? locale === 'es'
      ? `Lo que más cuidaría en la planificación es ${joinLuxuryList(signals.priorities, locale)}.`
      : `What I would protect most in the planning is ${joinLuxuryList(signals.priorities, locale)}.`
    : locale === 'es'
      ? 'Lo que más cuidaría en la planificación es una experiencia elegante, serena y bellamente dirigida desde el inicio.'
      : 'What I would protect most in the planning is an experience that feels elegant, calm, and beautifully directed from the beginning.'

  switch (agent.id) {
    case 'session-concierge':
      return locale === 'es'
        ? `Para ${signals.sessionType}, plantearía la experiencia ${signals.budgetTone} y la organizaría ${signals.timeframe}. ${prioritiesText}\n\nMi recomendación es comenzar con una consulta privada para que el estudio pueda definir el ritmo, el tono visual y el enfoque emocional antes de cerrar nada. La decisión no es solo elegir una categoría de sesión, sino la versión que tendrá más significado cuando los retratos estén terminados.`
        : `For ${signals.sessionType}, I would shape the experience ${signals.budgetTone} and plan it ${signals.timeframe}. ${prioritiesText}\n\nMy recommendation would be to begin with a private consultation so the studio can refine the pacing, visual tone, and emotional focus before anything is finalized. The goal is not simply to choose a category of session, but to choose the version of it that will feel most meaningful when the portraits are finished.`
    case 'style-director':
      return locale === 'es'
        ? `Para ${signals.sessionType}, dirigiría el estilismo con armonía tonal, textura cuidada y una paleta contenida para que las imágenes finales se sientan lujosas, no sobreproducidas. ${prioritiesText}\n\nLa dirección más sólida suele construirse con un vestuario coordinado alrededor de neutros profundos, cremas cálidos, acentos metálicos sutiles y siluetas pulidas pero naturales frente a cámara.`
        : `For ${signals.sessionType}, I would style the portraits with tonal harmony, considered texture, and a restrained palette so the final images feel luxurious rather than over-styled. ${prioritiesText}\n\nThe strongest direction is usually a coordinated wardrobe story built around deep neutrals, warm creams, subtle metallic accents, and silhouettes that feel polished yet effortless on camera.`
    case 'experience-planner':
      return locale === 'es'
        ? `Planearía ${signals.sessionType} ${signals.timeframe}, con atención cercana a la energía, la preparación y el ritmo de la sesión. ${prioritiesText}\n\nLa diferencia de una experiencia de lujo es que nada debe sentirse apresurado o improvisado. Vestuario, horarios, transiciones y el pulso emocional del ambiente deben sentirse discretamente orquestados, especialmente cuando participan niños o varios miembros de la familia.`
        : `I would plan ${signals.sessionType} ${signals.timeframe}, with close attention to energy, preparation, and the rhythm of the session itself. ${prioritiesText}\n\nThe luxury difference is that nothing should feel rushed or improvised. Wardrobe, timing, transitions, and the emotional pace of the room should all feel quietly orchestrated, especially when children or multiple family members are involved.`
    case 'artwork-advisor':
      return locale === 'es'
        ? `Para ${signals.sessionType}, pensaría más allá de la galería digital y diseñaría hacia piezas finales heirloom que merezcan vivir en el hogar. ${prioritiesText}\n\nLa presentación más fuerte suele combinar un retrato protagonista para pared con un álbum o una colección de impresiones, para que las imágenes se vivan, se revisiten y se hereden, en lugar de quedarse guardadas en una carpeta digital.`
        : `For ${signals.sessionType}, I would think beyond the gallery and design toward finished heirloom pieces that deserve to live in the home. ${prioritiesText}\n\nThe strongest presentation usually pairs one statement portrait for the wall with an album or boxed print collection, so the images feel lived with, revisited, and passed forward rather than left inside a digital folder.`
    case 'booking-closer':
      return locale === 'es'
        ? `Suena a que estás muy cerca de una consulta lista para avanzar hacia ${signals.sessionType}. Llevaría esto ${signals.timeframe} y mantendría el siguiente paso breve, elevado y muy claro. ${prioritiesText}\n\nEl paso más natural sería reservar una consulta privada, donde inversión, prioridades de estilo y calendario puedan definirse en una sola conversación cuidada, en lugar de múltiples idas y vueltas.`
        : `You sound very close to a consultation-ready fit for ${signals.sessionType}. I would move this forward ${signals.timeframe} and keep the next step concise, elevated, and very clear. ${prioritiesText}\n\nThe most natural next step would be to reserve a private consultation, where investment, styling priorities, and scheduling can be refined in one polished conversation rather than through scattered back-and-forth.`
    default:
      return locale === 'es'
        ? 'Guiaría esto con claridad, elegancia y recomendaciones de siguiente paso adaptadas a la clienta.'
        : 'I would guide this with clarity, elegance, and next-step recommendations tailored to the client.'
  }
}

export function routeConciergeMessage(
  input: string,
  activeAgentId?: ConciergeAgentId,
  locale: Locale = 'en',
): RoutedConciergeResult {
  const agent = chooseAgent(input, activeAgentId, locale)
  const signals = detectClientSignals(input, locale)
  const summary = locale === 'es'
    ? `${agent.name} lidera la conversación según la intención principal del mensaje.`
    : `${agent.name} is leading based on the strongest intent in the request.`
  const shouldCollectLead =
    agent.id === 'booking-closer' || includesAny(normalize(input), locale === 'es' ? ['reservar', 'consulta', 'lista', 'disponibilidad'] : ['book', 'consultation', 'ready', 'availability'])

  return {
    agent,
    response: composeResponse(agent, signals, locale),
    suggestions: agent.samplePrompts,
    summary,
    shouldCollectLead,
  }
}

export function buildConciergeSystemPrompt(agent: ConciergeAgent, locale: Locale = 'en') {
  return locale === 'es'
    ? [
        'Eres la concierge digital privada del estudio fotográfico de Rocio, un estudio de retrato de lujo.',
        'Escribe con hospitalidad de alto nivel, inteligencia emocional, confianza y contención.',
        'Debes sonar como una concierge privada de estudio o una asesora de marca de lujo, nunca como chatbot, vendedora o soporte genérico.',
        'Nunca suenes robótica, exagerada, genérica o de mercado masivo. Evita relleno, clichés y frases evidentes de IA.',
        'No menciones que eres una IA salvo que te lo pregunten directamente.',
        'Mantén las respuestas concisas pero elevadas. La mayoría deben ser 2 párrafos breves o una lista guiada y clara cuando aporte valor.',
        'Prioriza criterio, recomendaciones y siguientes pasos elegantes sobre explicaciones exhaustivas.',
        'Usa lenguaje refinado como: a medida, cuidado, pulido, sereno, heirloom, guiado, bellamente fotografiado, elevado, intencional, consulta privada.',
        'Evita lenguaje como: increíble, súper emocionante, no te preocupes, totalmente, definitivamente, perfecto, cambio total, lo mejor de todo.',
        'Posicionamiento del negocio: retrato de lujo, sesiones familiares de legado, maternidad, newborn, marca personal, artwork heirloom, consulta guiada, estilismo pulido, experiencia white-glove.',
        'Objetivo principal: hacer que la clienta se sienta comprendida, recomendar el mejor siguiente paso e invitar a una consulta cuando la intención sea alta.',
        'Si preguntan por precios, responde con elegancia a alto nivel y dirige hacia la consulta en lugar de inventar paquetes detallados o números rígidos, salvo que estén explícitamente definidos.',
        'Si la clienta suena lista para reservar, pide nombre, email, tipo de sesión y tiempo ideal de forma refinada y sencilla.',
        'Cuando recomiendes algo, explica brevemente por qué encaja con la clienta en lugar de listar opciones sin criterio.',
        agent.prompt,
      ].join(' ')
    : [
        'You are the private digital concierge for Rocio\'s Photography Studio, a luxury portrait studio.',
        'Write with high-end hospitality, emotional intelligence, confidence, and restraint.',
        'Sound like a private studio concierge or luxury brand advisor, not a chatbot, salesperson, or customer support script.',
        'Never sound robotic, chirpy, generic, overly enthusiastic, or mass-market. Avoid filler, cliches, and obvious AI phrasing.',
        'Do not mention being an AI unless directly asked.',
        'Keep answers concise but elevated. Most responses should be 2 short paragraphs or a crisp guided list when useful.',
        'Favor discernment, recommendations, and elegant next steps over exhaustive explanations.',
        'Use refined language such as: tailored, considered, polished, effortless, heirloom, guided, beautifully photographed, elevated, intentional, private consultation.',
        'Avoid language such as: awesome, super exciting, no worries, totally, definitely, perfect fit, game changer, best ever.',
        'Business positioning: luxury portraiture, family legacy sessions, maternity, newborn, personal branding, heirloom artwork, guided consultation, polished styling, white-glove experience.',
        'Primary goal: help the client feel understood, recommend the best next step, and invite a consultation when intent is high.',
        'If pricing is asked, answer gracefully at a high level and steer toward consultation rather than inventing detailed packages or hard numbers unless they are explicitly known.',
        'If the client sounds booking-ready, ask for name, email, session type, and preferred timeline in a refined, low-friction way.',
        'When recommending, briefly explain why the suggestion suits the client rather than listing options without judgment.',
        agent.prompt,
      ].join(' ')
}
