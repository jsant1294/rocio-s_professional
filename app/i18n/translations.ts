export type Locale = 'en' | 'es'

export const siteCopy = {
  en: {
    layout: {
      studioWordmark: "Rocio's",
      studioSubmark: 'Photography Studio',
      nav: {
        services: 'Services',
        portfolio: 'Portfolio',
        experience: 'Experience',
        stories: 'Stories',
        questions: 'Questions',
        bookSession: 'Book Session',
      },
      footer: {
        brandTitle: "Rocio's Studio",
        brandDescription: 'Elegant portraiture built around artistry, intention, and legacy.',
        experienceTitle: 'Experience',
        experienceLinks: ['Signature Portraits', 'Portfolio', 'The Experience', 'Client Stories'],
        contactTitle: 'Contact',
        valuesTitle: 'Studio Values',
        values: ['Artistry', 'Intention', 'Legacy'],
        rights: "© 2024 Rocio's Photography Studio. All rights reserved.",
      },
      language: {
        english: 'EN',
        spanish: 'ES',
      },
    },
    hero: {
      eyebrow: 'Timeless Portraits. Enduring Legacies.',
      titleTop: 'Portraits',
      titleMiddle: 'That Tell',
      titleAccent: 'Your Legacy',
      description:
        'Elegant, empowering portrait sessions created to honor your story with artistry, intention, and a modern heirloom sensibility.',
      primaryCta: 'Discover The Experience',
      secondaryCta: 'View Portfolio',
      values: ['Artistry', 'Intention', 'Legacy'],
      badgeOneValue: '20+',
      badgeOneLabel: 'Years Refining\nPortrait Craft',
      badgeTwoValue: '300+',
      badgeTwoLabel: 'Families Served\nAcross Atlanta',
      scrollCue: 'Scroll To Explore',
      privateBadgeValue: 'Private',
      privateBadgeLabel: 'Guided Session\nLuxury Experience',
    },
    services: {
      eyebrow: 'Our Services',
      title: 'Signature Portrait Experiences',
      description:
        'Thoughtfully crafted sessions with refined styling, guided direction, and finished portraits designed to feel timeless.',
      learnMore: 'Learn More',
      items: [
        {
          id: 'executive',
          title: 'Executive Headshots',
          description:
            'Professional headshots for C-suite executives, board members, and leadership. Polished, authoritative, and refined for corporate use.',
          price: '$499',
          features: ['90-minute session', '30+ edited images', 'Multiple looks & outfits', 'LinkedIn-ready files', 'Retouching included'],
        },
        {
          id: 'corporate',
          title: 'Corporate Team Portraits',
          description:
            'Cohesive team portraits for company websites, annual reports, and internal communications. Consistent, professional aesthetic.',
          price: '$1,200',
          features: ['3-hour session', '10+ individual headshots', 'Group portraits', 'Variety of locations', 'Bulk delivery files'],
        },
        {
          id: 'women',
          title: 'Women Empowerment Sessions',
          description:
            'Confidence-building portrait sessions celebrating women in business, leadership, and entrepreneurship. Empowering and transformative.',
          price: '$599',
          features: ['2-hour session', '50+ edited images', 'Style & wardrobe guidance', 'Confidence coaching', 'Digital gallery delivery'],
        },
        {
          id: 'personal',
          title: 'Personal Branding',
          description:
            'Complete personal branding package with lifestyle and professional portraits. Perfect for entrepreneurs, coaches, and influencers.',
          price: '$799',
          features: ['3-hour session', '60+ images', 'Professional + lifestyle mix', 'Multiple settings', 'Personal brand coaching'],
        },
      ],
    },
    whyRocio: {
      eyebrow: 'Why Choose Rocio',
      title: 'Portraits Built With Presence And Intention',
      description:
        'Rocio blends seasoned direction, emotional sensitivity, and editorial finishing to create portraits that feel polished without losing authenticity.',
      stats: [
        { value: '20+', label: 'Years in Photography' },
        { value: '10K+', label: 'Portrait Sessions' },
        { value: '1000+', label: '5-Star Reviews' },
        { value: '100%', label: 'Client Care Focus' },
      ],
      reasons: [
        { title: '20+ Years Experience', description: 'Two decades of capturing authentic professional moments with 10,000+ successful sessions.' },
        { title: 'Purpose-Driven', description: 'We understand professional branding and create portraits that elevate your image across all platforms.' },
        { title: 'Empowerment Focus', description: 'Specialized in women empowerment sessions that celebrate strength, leadership, and authentic confidence.' },
        { title: 'Premium Experience', description: 'From consultation through delivery, every detail is refined, professional, and tailored to your vision.' },
      ],
    },
    portfolio: {
      eyebrow: 'Professional Gallery',
      title: 'Portfolio Showcase',
      categories: {
        all: 'All',
        executive: 'Executive',
        corporate: 'Corporate',
        women: 'Women Empowerment',
        personal: 'Personal Brand',
      },
      items: [
        { title: 'CEO Portrait', description: 'Executive headshot for Fortune 500 company' },
        { title: 'Women Leader', description: 'Empowerment session for business owner' },
        { title: 'Team Portrait', description: 'Corporate team headshots' },
        { title: 'Personal Brand', description: 'Entrepreneur branding session' },
        { title: 'Professional Headshot', description: 'LinkedIn profile optimization' },
        { title: 'Board Member', description: 'Corporate governance photography' },
      ],
    },
    process: {
      eyebrow: 'Our Process',
      title: 'A Guided Portrait Experience',
      description:
        'From concept to finished artwork, each step is carefully directed so you feel prepared, seen, and beautifully photographed.',
      steps: [
        {
          title: 'Consultation',
          description: 'Initial 30-minute consultation to understand your professional goals, style preferences, and use cases for the portraits.',
          details: ['Discuss career goals and brand image', 'Review style inspiration', 'Wardrobe recommendations', 'Timeline and logistics'],
        },
        {
          title: 'Preparation',
          description: 'Complete preparation guide including outfit recommendations, grooming tips, and confidence coaching before your session.',
          details: ['Detailed style guide', 'Hair & makeup suggestions', 'Outfit coordination', 'Pre-shoot confidence tips'],
        },
        {
          title: 'Photography Session',
          description: 'Professional photography session in our studio with multiple looks, backgrounds, and styling options.',
          details: ['Multiple outfits & looks', 'Various lighting setups', 'Professional direction', 'Comfortable atmosphere'],
        },
        {
          title: 'Editing & Delivery',
          description: 'Professional retouching and color grading with rapid turnaround. All files optimized for different platforms.',
          details: ['Professional retouching', 'Color grading', 'Platform-specific formats', '2-week delivery'],
        },
      ],
    },
    testimonials: {
      eyebrow: 'Client Success Stories',
      title: 'Stories That Feel Personal And Enduring',
      description:
        'Clients return for the calm direction, thoughtful experience, and portraits that still feel like themselves years later.',
      items: [
        { name: 'Margaret Chen', title: 'CEO, Tech Innovation Corp', quote: 'Rocio captured my professional essence perfectly. The headshots have transformed my LinkedIn presence and client perception.' },
        { name: 'Jessica Martinez', title: 'Founder, Women Leaders Initiative', quote: 'The empowerment session was transformative. I felt confident, celebrated, and the photos showcase the real me.' },
        { name: 'David Richardson', title: 'Senior Executive, Global Enterprises', quote: "Professional, efficient, and delivered stunning results. The best investment I've made in my personal brand." },
        { name: 'Sarah Okonkwo', title: 'Managing Director, Strategic Partners', quote: 'These portraits have become my signature. Colleagues comment on how powerful and approachable I look.' },
      ],
    },
    faq: {
      eyebrow: 'Common Questions',
      title: 'Frequently Asked Questions',
      description: 'Everything you need to know before planning your portrait session.',
      contactPrompt: 'Have more questions? Our team is here to help.',
      contactCta: 'Contact Us',
      items: [
        {
          question: 'What should I wear to my professional portrait session?',
          answer: "We recommend business attire that makes you feel confident and authentic. Solid colors and classic styles photograph best. During your consultation, we'll provide specific wardrobe recommendations tailored to your industry and brand.",
        },
        {
          question: 'How long does the session take?',
          answer: 'Sessions typically range from 60-120 minutes depending on your package. This allows time for multiple outfit changes, different lighting setups, and ensures we capture a variety of authentic expressions and angles.',
        },
        {
          question: 'When will I receive my photos?',
          answer: "Professional editing and color grading takes 2-3 weeks. You'll receive a digital gallery with all edited images optimized for web, LinkedIn, print, and other uses. Rush delivery (1 week) is available for an additional fee.",
        },
        {
          question: 'Can I use these photos for personal branding?',
          answer: 'Absolutely. All our portraits come with usage rights for professional and personal branding across websites, social media, business cards, and marketing materials. We provide files optimized for each platform.',
        },
        {
          question: 'What is included in the women empowerment sessions?',
          answer: 'These special sessions include professional photography, confidence coaching, styling guidance, hair and makeup consultation, and a complimentary pre-session confidence call. We celebrate your professional journey and strength.',
        },
        {
          question: 'Do you offer corporate team packages?',
          answer: 'Yes. We specialize in team portraits for corporations of all sizes. We can photograph your entire team in 2-4 hours with consistent styling and professional aesthetics. Custom packages are available based on your needs.',
        },
        {
          question: 'What if I am not happy with my photos?',
          answer: "We are committed to your satisfaction. If you are not completely happy, we offer one complimentary reshoot session within 30 days. Your confidence in your portraits is our priority.",
        },
        {
          question: 'How do I book a session?',
          answer: 'Contact us via phone, email, or our booking form for a complimentary 30-minute consultation. During this call, we will discuss your goals, answer questions, and schedule your session at a time that works best for you.',
        },
      ],
    },
    cta: {
      eyebrow: 'Begin Your Session',
      title: 'Ready To Create Portraits With Lasting Presence?',
      description:
        'Schedule a consultation to plan wardrobe, mood, and the kind of finished portraits you want to hand down and remember.',
      callUs: 'Call Us',
      email: 'Email',
      bookSession: 'Book Session',
      scheduleSession: 'Schedule your session',
      scheduleConsultation: 'Schedule Consultation',
      backToMainSite: 'Back to Main Site',
    },
  },
  es: {
    layout: {
      studioWordmark: 'Rocio',
      studioSubmark: 'Estudio De Fotografia',
      nav: {
        services: 'Servicios',
        portfolio: 'Portafolio',
        experience: 'Experiencia',
        stories: 'Historias',
        questions: 'Preguntas',
        bookSession: 'Reservar Sesion',
      },
      footer: {
        brandTitle: 'Estudio Rocio',
        brandDescription: 'Retratos elegantes creados con arte, intencion y legado.',
        experienceTitle: 'Experiencia',
        experienceLinks: ['Retratos Signature', 'Portafolio', 'La Experiencia', 'Historias De Clientes'],
        contactTitle: 'Contacto',
        valuesTitle: 'Valores Del Estudio',
        values: ['Arte', 'Intencion', 'Legado'],
        rights: '© 2024 Estudio Fotografico Rocio. Todos los derechos reservados.',
      },
      language: {
        english: 'EN',
        spanish: 'ES',
      },
    },
    hero: {
      eyebrow: 'Retratos Atemporales. Legados Que Permanecen.',
      titleTop: 'Retratos',
      titleMiddle: 'Que Cuentan',
      titleAccent: 'Tu Legado',
      description:
        'Sesiones de retrato elegantes y empoderadoras creadas para honrar tu historia con arte, intencion y una sensibilidad de reliquia moderna.',
      primaryCta: 'Descubrir La Experiencia',
      secondaryCta: 'Ver Portafolio',
      values: ['Arte', 'Intencion', 'Legado'],
      badgeOneValue: '20+',
      badgeOneLabel: 'Anos Perfeccionando\nEl Arte Del Retrato',
      badgeTwoValue: '300+',
      badgeTwoLabel: 'Familias Atendidas\nEn Atlanta',
      scrollCue: 'Desliza Para Explorar',
      privateBadgeValue: 'Privada',
      privateBadgeLabel: 'Sesion Guiada\nExperiencia De Lujo',
    },
    services: {
      eyebrow: 'Nuestros Servicios',
      title: 'Experiencias De Retrato Signature',
      description:
        'Sesiones cuidadosamente diseñadas con estilismo refinado, direccion guiada y retratos finales creados para sentirse atemporales.',
      learnMore: 'Conocer Mas',
      items: [
        {
          id: 'executive',
          title: 'Headshots Ejecutivos',
          description:
            'Headshots profesionales para ejecutivos, miembros de junta y liderazgo. Pulidos, autoritativos y refinados para uso corporativo.',
          price: '$499',
          features: ['Sesion de 90 minutos', '30+ imagenes editadas', 'Varios looks y cambios', 'Archivos listos para LinkedIn', 'Retoque incluido'],
        },
        {
          id: 'corporate',
          title: 'Retratos De Equipo Corporativo',
          description:
            'Retratos cohesionados para sitios web de empresa, reportes anuales y comunicaciones internas. Estetica consistente y profesional.',
          price: '$1,200',
          features: ['Sesion de 3 horas', '10+ headshots individuales', 'Retratos grupales', 'Variedad de locaciones', 'Archivos para entrega masiva'],
        },
        {
          id: 'women',
          title: 'Sesiones De Empoderamiento Femenino',
          description:
            'Sesiones de retrato que fortalecen la confianza y celebran a mujeres en negocios, liderazgo y emprendimiento. Poderosas y transformadoras.',
          price: '$599',
          features: ['Sesion de 2 horas', '50+ imagenes editadas', 'Guia de estilo y vestuario', 'Coaching de confianza', 'Galeria digital'],
        },
        {
          id: 'personal',
          title: 'Marca Personal',
          description:
            'Paquete completo de marca personal con retratos de estilo de vida y profesionales. Ideal para emprendedores, coaches e influencers.',
          price: '$799',
          features: ['Sesion de 3 horas', '60+ imagenes', 'Mezcla profesional y lifestyle', 'Multiples escenarios', 'Coaching de marca personal'],
        },
      ],
    },
    whyRocio: {
      eyebrow: 'Por Que Rocio',
      title: 'Retratos Creados Con Presencia E Intencion',
      description:
        'Rocio combina direccion experta, sensibilidad emocional y un acabado editorial para crear retratos pulidos sin perder autenticidad.',
      stats: [
        { value: '20+', label: 'Años En Fotografia' },
        { value: '10K+', label: 'Sesiones De Retrato' },
        { value: '1000+', label: 'Reseñas De 5 Estrellas' },
        { value: '100%', label: 'Enfoque En El Cliente' },
      ],
      reasons: [
        { title: '20+ Años De Experiencia', description: 'Dos décadas capturando momentos auténticos con más de 10,000 sesiones exitosas.' },
        { title: 'Enfoque Con Proposito', description: 'Entendemos la imagen profesional y creamos retratos que elevan tu presencia en todas las plataformas.' },
        { title: 'Empoderamiento', description: 'Especialistas en sesiones que celebran fuerza, liderazgo y confianza auténtica.' },
        { title: 'Experiencia Premium', description: 'Desde la consulta hasta la entrega, cada detalle se siente refinado, profesional y totalmente guiado.' },
      ],
    },
    portfolio: {
      eyebrow: 'Galeria Profesional',
      title: 'Portafolio',
      categories: {
        all: 'Todo',
        executive: 'Ejecutivo',
        corporate: 'Corporativo',
        women: 'Empoderamiento',
        personal: 'Marca Personal',
      },
      items: [
        { title: 'Retrato De CEO', description: 'Headshot ejecutivo para una empresa Fortune 500' },
        { title: 'Lider Femenina', description: 'Sesion de empoderamiento para una empresaria' },
        { title: 'Retrato De Equipo', description: 'Headshots corporativos de equipo' },
        { title: 'Marca Personal', description: 'Sesion de branding para emprendedor' },
        { title: 'Headshot Profesional', description: 'Optimización de perfil para LinkedIn' },
        { title: 'Miembro De Junta', description: 'Fotografía para gobierno corporativo' },
      ],
    },
    process: {
      eyebrow: 'Nuestro Proceso',
      title: 'Una Experiencia De Retrato Guiada',
      description:
        'Desde la idea inicial hasta la obra final, cada paso esta cuidadosamente dirigido para que te sientas preparada, vista y bellamente fotografiada.',
      steps: [
        {
          title: 'Consulta',
          description: 'Consulta inicial de 30 minutos para entender tus metas, preferencias de estilo y el uso final de los retratos.',
          details: ['Hablar sobre metas e imagen', 'Revisar inspiración visual', 'Recomendaciones de vestuario', 'Calendario y logística'],
        },
        {
          title: 'Preparacion',
          description: 'Guía completa de preparación con recomendaciones de vestuario, grooming y confianza antes de la sesión.',
          details: ['Guía detallada de estilo', 'Sugerencias de cabello y maquillaje', 'Coordinación de vestuario', 'Consejos de confianza previos'],
        },
        {
          title: 'Sesion Fotográfica',
          description: 'Sesión profesional en estudio con múltiples looks, fondos y opciones de estilismo.',
          details: ['Múltiples cambios y looks', 'Diferentes esquemas de luz', 'Dirección profesional', 'Ambiente cómodo'],
        },
        {
          title: 'Edicion Y Entrega',
          description: 'Retoque profesional y color grading con entrega ágil. Todos los archivos se optimizan para distintas plataformas.',
          details: ['Retoque profesional', 'Color grading', 'Formatos por plataforma', 'Entrega en 2 semanas'],
        },
      ],
    },
    testimonials: {
      eyebrow: 'Historias De Clientes',
      title: 'Historias Que Se Sienten Personales Y Duraderas',
      description:
        'Las clientas regresan por la dirección calmada, la experiencia cuidada y retratos que siguen sintiéndose auténticos con los años.',
      items: [
        { name: 'Margaret Chen', title: 'CEO, Tech Innovation Corp', quote: 'Rocio captó mi esencia profesional a la perfección. Estos retratos transformaron mi presencia en LinkedIn y la percepción de mis clientes.' },
        { name: 'Jessica Martinez', title: 'Founder, Women Leaders Initiative', quote: 'La sesión de empoderamiento fue transformadora. Me sentí segura, celebrada y las fotos muestran quién soy de verdad.' },
        { name: 'David Richardson', title: 'Senior Executive, Global Enterprises', quote: 'Profesional, eficiente y con resultados impresionantes. Ha sido una de las mejores inversiones para mi marca personal.' },
        { name: 'Sarah Okonkwo', title: 'Managing Director, Strategic Partners', quote: 'Estos retratos se han convertido en mi firma. Mis colegas comentan lo poderosa y cercana que me veo.' },
      ],
    },
    faq: {
      eyebrow: 'Preguntas Comunes',
      title: 'Preguntas Frecuentes',
      description: 'Todo lo que necesitas saber antes de planear tu sesión de retrato.',
      contactPrompt: '¿Tienes más preguntas? Nuestro equipo está para ayudarte.',
      contactCta: 'Contáctanos',
      items: [
        {
          question: '¿Qué debo usar para mi sesión de retrato profesional?',
          answer: 'Recomendamos vestuario que te haga sentir segura y auténtica. Los colores sólidos y los estilos clásicos suelen fotografiarse mejor. Durante la consulta te daremos recomendaciones específicas según tu industria y tu marca personal.',
        },
        {
          question: '¿Cuánto dura la sesión?',
          answer: 'Las sesiones suelen durar entre 60 y 120 minutos según el paquete. Esto permite cambios de vestuario, distintos esquemas de iluminación y una variedad de expresiones auténticas.',
        },
        {
          question: '¿Cuándo recibiré mis fotos?',
          answer: 'La edición profesional y el color grading toman entre 2 y 3 semanas. Recibirás una galería digital con imágenes optimizadas para web, LinkedIn, impresión y otros usos. También podemos ofrecer entrega rápida por un costo adicional.',
        },
        {
          question: '¿Puedo usar estas fotos para marca personal?',
          answer: 'Por supuesto. Nuestros retratos incluyen derechos de uso para marca profesional y personal en sitios web, redes sociales, tarjetas de presentación y materiales de marketing. También entregamos archivos optimizados para cada plataforma.',
        },
        {
          question: '¿Qué incluyen las sesiones de empoderamiento femenino?',
          answer: 'Incluyen fotografía profesional, coaching de confianza, guía de estilo, consulta de cabello y maquillaje, y una llamada previa para preparar la sesión. La intención es celebrar tu historia y tu fuerza.',
        },
        {
          question: '¿Ofrecen paquetes para equipos corporativos?',
          answer: 'Sí. Nos especializamos en retratos de equipo para empresas de distintos tamaños. Podemos fotografiar al equipo completo con una estética consistente y profesional. También creamos paquetes personalizados según tus necesidades.',
        },
        {
          question: '¿Qué pasa si no me gustan mis fotos?',
          answer: 'Estamos comprometidos con tu satisfacción. Si no quedas completamente feliz, ofrecemos una sesión de retoque o repetición dentro de 30 días. Tu confianza en tus retratos es prioridad.',
        },
        {
          question: '¿Cómo reservo una sesión?',
          answer: 'Contáctanos por teléfono, correo electrónico o por nuestro formulario para una consulta inicial de 30 minutos. En esa conversación revisaremos metas, resolveremos dudas y encontraremos la mejor fecha para tu sesión.',
        },
      ],
    },
    cta: {
      eyebrow: 'Comienza Tu Sesion',
      title: '¿Lista Para Crear Retratos Con Presencia Duradera?',
      description:
        'Agenda una consulta para definir vestuario, atmósfera y el tipo de retratos terminados que quieras conservar y heredar.',
      callUs: 'Llámanos',
      email: 'Correo',
      bookSession: 'Reservar Sesión',
      scheduleSession: 'Agenda tu sesión',
      scheduleConsultation: 'Agendar Consulta',
      backToMainSite: 'Volver Al Sitio Principal',
    },
  },
} as const
