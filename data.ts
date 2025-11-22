
import { Section, QuizQuestion } from './types';

export const appData: Section[] = [
  {
    id: 'business',
    title: 'Estrategia de Negocios',
    subtitle: 'Maestría Empresarial',
    description: 'Arquitectura corporativa, modelos de negocio exponenciales y fosos defensivos.',
    icon: 'briefcase',
    color: 'bg-blue-600',
    subsections: [
      {
        id: '1.1',
        title: 'Fundamentos de Valor y Fosos Económicos (Moats)',
        description: 'Cómo construir negocios que la competencia no pueda tocar.',
        points: [
          {
            title: 'Efectos de Red (Network Effects)',
            content: 'El foso más poderoso. Ocurre cuando el valor de un producto o servicio aumenta para cada usuario a medida que se incorporan más usuarios. Una vez alcanzada la masa crítica, es casi imposible desplazar al líder.',
            recommendation: 'No busques solo clientes, busca usuarios que interactúen entre sí.',
            caseStudy: {
              title: 'WhatsApp vs. Telegram',
              scenario: 'Telegram tiene mejores funciones, pero WhatsApp tiene el efecto de red. Moverse a Telegram es inútil si tus amigos no están ahí.',
              result: 'Barrera de entrada insuperable.',
              metric: 'Ley de Metcalfe: V ∝ n²'
            }
          },
          {
            title: 'Costos de Cambio (Switching Costs)',
            content: 'Estrategia defensiva que hace que sea doloroso, costoso o complejo para un cliente cambiar a la competencia. Puede ser financiero, procedimental o psicológico.',
            table: {
              headers: ['Tipo', 'Ejemplo', 'Dificultad de Salida'],
              rows: [
                ['Datos', 'Salesforce/SAP', 'Extrema (Migración de años)'],
                ['Ecosistema', 'Apple', 'Alta (iMessage, iCloud)'],
                ['Aprendizaje', 'Adobe Photoshop', 'Media (Reaprender interfaz)']
              ]
            }
          },
          {
            title: 'Economías de Escala',
            content: 'Reducción del costo unitario a medida que aumenta la producción. Permite ofrecer precios más bajos que la competencia manteniendo márgenes saludables.',
            recommendation: 'Reinvierte beneficios iniciales en infraestructura para bajar costos a largo plazo.'
          }
        ]
      },
      {
        id: '1.2',
        title: 'Ingeniería de Modelos de Negocio',
        description: 'Estructuras para validar, iterar y escalar empresas.',
        points: [
          {
            title: 'El Modelo SaaS (Software as a Service)',
            content: 'El "Santo Grial" de los modelos de negocio modernos debido a sus ingresos recurrentes (MRR), altos márgenes y escalabilidad infinita.',
            recommendation: 'Enfócate en reducir el Churn (tasa de cancelación) antes de escalar la adquisición.'
          },
          {
            title: 'Marketplaces (Mercados de Dos Lados)',
            content: 'Conectar oferta y demanda (ej. Uber, Airbnb). Difícil de arrancar (problema del huevo y la gallina) pero extremadamente lucrativo.',
            caseStudy: {
              title: 'Airbnb en Nueva York',
              scenario: 'Airbnb hackeó Craigslist para robar tráfico y conseguir sus primeros listados (oferta) antes de tener usuarios (demanda).',
              result: 'Liquidez instantánea en el mercado.',
              metric: 'Growth Hacking'
            }
          }
        ]
      },
      {
        id: '1.3',
        title: 'Sistematización y Delegación',
        description: 'Cómo dejar de ser un autoempleado y convertirse en dueño.',
        points: [
          {
            title: 'La Matriz de Eisenhower para Líderes',
            content: 'Distinguir entre lo Urgente y lo Importante. Los fundadores mediocres apagan fuegos; los grandes construyen sistemas anti-incendios.',
            table: {
              headers: ['Cuadrante', 'Acción', 'Ejemplo'],
              rows: [
                ['Urgente + Importante', 'Hacer Ya', 'Crisis, Fechas límite'],
                ['No Urgente + Importante', 'Planificar', 'Estrategia, Salud, Hiring'],
                ['Urgente + No Importante', 'Delegar', 'Emails, Llamadas irrelevantes'],
                ['No Urgente + No Importante', 'Eliminar', 'Redes Sociales, TV']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing & Persuasión',
    subtitle: 'Ingeniería Social',
    description: 'Psicología del consumidor, copywriting y funnels de conversión.',
    icon: 'megaphone',
    color: 'bg-red-500',
    subsections: [
      {
        id: '2.1',
        title: 'Copywriting y Psicología de Ventas',
        description: 'El arte de vender mediante la palabra escrita.',
        points: [
          {
            title: 'Marco PAS (Problema - Agitación - Solución)',
            content: 'La fórmula más efectiva para escribir anuncios. Identifica el dolor, agita la herida emocional y presenta la cura.',
            caseStudy: {
              title: 'Venta de Seguros',
              scenario: 'P: ¿Te preocupa tu familia si faltas? A: Imagínalos perdiendo la casa y bajando su calidad de vida. S: Nuestro seguro cubre todo por $10/mes.',
              result: 'Conversión por miedo + seguridad.',
              metric: 'CTR +30%'
            }
          },
          {
            title: 'Sesgos Cognitivos en Marketing',
            content: 'Uso ético de fallos en el razonamiento humano.',
            table: {
              headers: ['Sesgo', 'Descripción', 'Aplicación'],
              rows: [
                ['Escasez', 'Valoramos lo que es limitado', 'Solo quedan 3 cupos'],
                ['Anclaje', 'El primer precio determina la percepción', 'Antes $1000, Ahora $97'],
                ['Prueba Social', 'Seguimos a la manada', '15,000 estudiantes activos']
              ]
            }
          }
        ]
      },
      {
        id: '2.2',
        title: 'Arquitectura de Funnels',
        description: 'Sistemas automatizados para convertir desconocidos en clientes.',
        points: [
          {
            title: 'Value Ladder (Escalera de Valor)',
            content: 'No intentes vender el producto caro de inmediato. Comienza con un Lead Magnet (gratis), luego un Tripwire, luego tu Core Offer.',
            recommendation: 'El objetivo del primer producto no es ganar dinero, es adquirir un comprador.'
          }
        ]
      }
    ]
  },
  {
    id: 'finance',
    title: 'Finanzas Personales',
    subtitle: 'Arquitectura Patrimonial',
    description: 'Ingeniería financiera, optimización fiscal y gestión de flujo de efectivo.',
    icon: 'wallet',
    color: 'bg-emerald-500',
    subsections: [
      {
        id: '3.1',
        title: 'Sistema Operativo Financiero',
        description: 'Automatización y estructura del capital.',
        points: [
          {
            title: 'La Regla 50/30/20 vs. Realidad',
            content: 'Para riqueza acelerada, los porcentajes tradicionales no sirven. Debes invertir agresivamente.',
            table: {
              headers: ['Estrategia', 'Ahorro/Inversión', 'Tiempo para Retiro'],
              rows: [
                ['Normal', '10%', '51 años'],
                ['Responsable', '20%', '37 años'],
                ['Agresiva', '50%', '17 años'],
                ['FIRE (Extremo)', '75%', '7 años']
              ]
            }
          }
        ]
      },
      {
        id: '3.2',
        title: 'Ingeniería Fiscal & Legal',
        description: 'Protección de activos y optimización de impuestos.',
        points: [
          {
            title: 'Deuda Buena vs. Deuda Mala',
            content: 'La deuda mala paga pasivos que se deprecian. La deuda buena compra activos que pagan la deuda por sí mismos.',
            caseStudy: {
              title: 'Compra de Auto vs. Departamento',
              scenario: 'Auto: Préstamo al 10%, valor cae 20% al salir. Depto: Préstamo al 5%, inquilino paga hipoteca, valor sube 3% anual.',
              result: 'Auto destruye riqueza. Depto crea riqueza infinita.',
              metric: 'ROI infinito (si no usas tu dinero)'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'investing',
    title: 'Inversiones',
    subtitle: 'Multiplicación de Capital',
    description: 'Estrategias de asignación de activos, bolsa y mercados privados.',
    icon: 'trending-up',
    color: 'bg-green-600',
    subsections: [
      {
        id: '4.1',
        title: 'Filosofía de Inversión Pasiva',
        description: 'Superando al mercado haciendo menos.',
        points: [
          {
            title: 'Gestión Activa vs. Pasiva',
            content: 'La estadística demuestra que intentar ganar al mercado (Stock picking) es casi imposible a largo plazo.',
            table: {
              headers: ['Característica', 'Gestión Activa', 'Gestión Pasiva (ETF)'],
              rows: [
                ['Costo', 'Alto (1-2%)', 'Mínimo (0.03%)'],
                ['Rendimiento', 'Variable (Suele perder)', 'Promedio del mercado (S&P 500)'],
                ['Esfuerzo', 'Alto (Análisis diario)', 'Nulo (Automático)']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'crypto',
    title: 'Blockchain & Web3',
    subtitle: 'La Revolución Digital',
    description: 'Bitcoin, DeFi, Smart Contracts y la descentralización.',
    icon: 'bitcoin',
    color: 'bg-indigo-500',
    subsections: [
      {
        id: '5.1',
        title: 'Fundamentos de Bitcoin',
        description: 'Oro digital y separación dinero-estado.',
        points: [
          {
            title: 'Halving y Escasez',
            content: 'Cada 4 años, la emisión de Bitcoin se reduce a la mitad. Si la demanda se mantiene y la oferta cae, el precio sube.',
            caseStudy: {
              title: 'Ciclos de 2012, 2016, 2020',
              scenario: 'En cada evento de Halving, Bitcoin inició un Bull Run de 12-18 meses posterior al evento.',
              result: 'Patrón cíclico predecible de oferta inelástica.',
              metric: 'Stock-to-Flow Model'
            }
          },
          {
            title: 'Custodia: Hot vs. Cold Wallets',
            content: 'La seguridad de tus activos depende de dónde guardas tus llaves privadas.',
            table: {
              headers: ['Tipo', 'Ejemplo', 'Seguridad', 'Uso Ideal'],
              rows: [
                ['Hot Wallet', 'Metamask', 'Baja (Conectada a internet)', 'Gastos diarios / DeFi'],
                ['Exchange', 'Binance', 'Nula (No son tus llaves)', 'Trading activo'],
                ['Cold Wallet', 'Ledger/Trezor', 'Extrema (Offline)', 'Ahorro a largo plazo']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'realestate',
    title: 'Bienes Raíces',
    subtitle: 'Imperio Inmobiliario',
    description: 'Flujo de caja, apalancamiento y plusvalía.',
    icon: 'building',
    color: 'bg-orange-500',
    subsections: [
      {
        id: '6.1',
        title: 'Estrategias de Entrada',
        description: 'Cómo iniciar en el mundo inmobiliario.',
        points: [
          {
            title: 'House Hacking',
            content: 'Comprar un multifamiliar, vivir en una unidad y rentar las otras.',
            recommendation: 'Busca propiedades que necesiten mejoras cosméticas para forzar plusvalía.'
          }
        ]
      }
    ]
  },
  {
    id: 'mindset',
    title: 'Mentalidad & Estoicismo',
    subtitle: 'Sistema Operativo Mental',
    description: 'Resiliencia, modelos mentales y psicología del éxito.',
    icon: 'brain',
    color: 'bg-purple-600',
    subsections: [
      {
        id: '7.1',
        title: 'Filosofía Operativa',
        description: 'Cómo piensan los líderes de alto rendimiento.',
        points: [
          {
            title: 'Dicotomía del Control',
            content: 'Dividir todo en dos categorías: lo que controlas y lo que no.',
            recommendation: 'Practica la "Visualización Negativa" (Premeditatio Malorum).'
          }
        ]
      }
    ]
  },
  {
    id: 'biohacking',
    title: 'Biohacking & Salud',
    subtitle: 'Optimización Biológica',
    description: 'Sueño, nutrición y suplementación para el rendimiento cognitivo.',
    icon: 'activity',
    color: 'bg-teal-500',
    subsections: [
      {
        id: '8.1',
        title: 'Fundamentos del Sueño',
        description: 'La base de la pirámide del rendimiento.',
        points: [
          {
            title: 'Fases del Sueño',
            content: 'No todas las horas de sueño son iguales. Necesitas REM para la mente y Sueño Profundo para el cuerpo.',
            table: {
              headers: ['Fase', 'Función', 'Cómo optimizar'],
              rows: [
                ['Profundo (NREM3)', 'Reparación física / Hormonas', 'Frío, Oscuridad, No alcohol'],
                ['REM', 'Memoria / Emociones / Creatividad', 'Dormir suficiente tiempo (ocurre al final)'],
                ['Ligero', 'Transición', 'Inevitable']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'tech',
    title: 'Futuro & Tecnología',
    subtitle: 'La Singularidad',
    description: 'Inteligencia Artificial, No-Code y Automatización.',
    icon: 'cpu',
    color: 'bg-pink-600',
    subsections: [
      {
        id: '9.1',
        title: 'Inteligencia Artificial Aplicada',
        description: 'Aumento de capacidades humanas.',
        points: [
          {
            title: 'Ingeniería de Prompts',
            content: 'Saber hablar con la IA es la nueva alfabetización.',
            recommendation: 'Crea tu propia biblioteca de prompts reutilizables.'
          }
        ]
      }
    ]
  }
];

// --- HUGE QUIZ BANK (100+ Questions for Random Selection) ---
export const quizBank: QuizQuestion[] = [
  // --- BUSINESS STRATEGY ---
  {
    id: 1,
    category: "Negocios",
    question: "¿Qué es un 'Network Effect' (Efecto de Red)?",
    options: [
      "Cuando una red de computadoras se cae",
      "Cuando el valor de un servicio aumenta al unirse más usuarios",
      "Una estrategia de marketing multinivel",
      "El efecto de tener muchas oficinas"
    ],
    correctAnswer: 1,
    explanation: "El Efecto de Red ocurre cuando cada usuario adicional hace que el producto sea más valioso para los demás (ej. WhatsApp, Facebook)."
  },
  {
    id: 2,
    category: "Negocios",
    question: "¿Cuál es la métrica clave para valorar una empresa SaaS?",
    options: ["EBITDA", "Inventario Físico", "MRR (Ingreso Recurrente Mensual)", "Número de empleados"],
    correctAnswer: 2,
    explanation: "Las empresas SaaS se valoran por su recurrencia y crecimiento de ingresos (MRR/ARR), no tanto por sus activos físicos."
  },
  {
    id: 3,
    category: "Negocios",
    question: "¿Qué significa CAC en métricas de negocio?",
    options: ["Costo Anual de Crecimiento", "Centro de Atención al Cliente", "Costo de Adquisición de Cliente", "Capital Antes de Compra"],
    correctAnswer: 2,
    explanation: "CAC es el dinero total gastado en marketing/ventas dividido por el número de clientes nuevos obtenidos."
  },
  {
    id: 4,
    category: "Negocios",
    question: "¿Qué es un 'Moat' o Foso Económico?",
    options: ["Una deuda impagable", "Una ventaja competitiva sostenible", "Un tipo de impuesto corporativo", "Un foso literal alrededor de la oficina"],
    correctAnswer: 1,
    explanation: "Popularizado por Warren Buffett, un Moat es una ventaja duradera que protege los beneficios de una empresa de la competencia."
  },
  {
    id: 5,
    category: "Negocios",
    question: "En la matriz de Eisenhower, ¿qué debes hacer con tareas Urgentes pero No Importantes?",
    options: ["Hacerlas ya", "Delegarlas", "Eliminarlas", "Planificarlas"],
    correctAnswer: 1,
    explanation: "Lo urgente pero no importante (ej. emails rutinarios) debe ser delegado para liberar tiempo para lo estratégico."
  },
  {
    id: 6,
    category: "Negocios",
    question: "¿Qué es el 'Churn Rate'?",
    options: ["Tasa de crecimiento", "Tasa de cancelación de clientes", "Tasa de impuestos", "Margen de beneficio"],
    correctAnswer: 1,
    explanation: "El Churn mide el porcentaje de clientes que dejan de pagar tu servicio en un periodo dado. Es el enemigo del SaaS."
  },
  {
    id: 7,
    category: "Negocios",
    question: "¿Qué es un MVP (Producto Mínimo Viable)?",
    options: ["El empleado más valioso", "La versión más cara de un producto", "La versión más simple para validar una idea", "Un protocolo de seguridad"],
    correctAnswer: 2,
    explanation: "Un MVP permite aprender del mercado con el mínimo esfuerzo y recursos antes de construir el producto final."
  },
  {
    id: 8,
    category: "Negocios",
    question: "¿Cuál es la ventaja principal de un modelo de negocio de Marketplace?",
    options: ["No requiere inventario propio", "Es fácil de iniciar", "No necesita marketing", "Tiene pocos competidores"],
    correctAnswer: 0,
    explanation: "Airbnb no posee hoteles y Uber no posee autos. Escalan sin los costos de capital del inventario."
  },
  {
    id: 9,
    category: "Negocios",
    question: "¿Qué son los 'Costos de Cambio' (Switching Costs)?",
    options: ["Lo que cuesta cambiar de CEO", "La dificultad/costo para un cliente de irse a la competencia", "El costo de cambiar moneda extranjera", "El precio de cambiar el logo"],
    correctAnswer: 1,
    explanation: "Altos costos de cambio (como aprender un software complejo o migrar datos) retienen a los clientes."
  },
  {
    id: 10,
    category: "Negocios",
    question: "¿Qué es Product-Led Growth (PLG)?",
    options: ["Crecer contratando vendedores", "El producto mismo es el motor de adquisición", "Pagar anuncios en TV", "Crecer comprando otras empresas"],
    correctAnswer: 1,
    explanation: "En PLG, el usuario prueba el producto (Freemium/Trial) y el valor del producto lo convence de pagar, no un vendedor."
  },

  // --- MARKETING ---
  {
    id: 11,
    category: "Marketing",
    question: "¿Qué significan las siglas PAS en copywriting?",
    options: ["Precio, Atención, Servicio", "Problema, Agitación, Solución", "Producto, Análisis, Sistema", "Plan, Acción, Seguimiento"],
    correctAnswer: 1,
    explanation: "Es una fórmula clásica: Identificar el Problema, Agitar el dolor, y ofrecer tu producto como Solución."
  },
  {
    id: 12,
    category: "Marketing",
    question: "¿Qué es un 'Lead Magnet'?",
    options: ["Un imán físico", "Un producto caro", "Contenido gratuito a cambio de datos de contacto", "Un cliente molesto"],
    correctAnswer: 2,
    explanation: "Es algo de valor (ebook, webinar) que regalas para obtener el email de un cliente potencial."
  },
  {
    id: 13,
    category: "Marketing",
    question: "¿Qué sesgo cognitivo se activa con 'Solo quedan 3 lugares'?",
    options: ["Autoridad", "Reciprocidad", "Escasez", "Anclaje"],
    correctAnswer: 2,
    explanation: "La escasez crea urgencia y miedo a perderse la oportunidad (FOMO)."
  },
  {
    id: 14,
    category: "Marketing",
    question: "¿Qué es el 'Retargeting'?",
    options: ["Cambiar el objetivo de la empresa", "Mostrar anuncios a personas que ya visitaron tu web", "Despedir al equipo de marketing", "Volver a diseñar el logo"],
    correctAnswer: 1,
    explanation: "Permite 'perseguir' a los usuarios que mostraron interés pero no compraron, para recordarles la oferta."
  },
  {
    id: 15,
    category: "Marketing",
    question: "¿Cuál es el objetivo de un 'Tripwire'?",
    options: ["Hacer caer a la competencia", "Convertir un lead en cliente pagando algo barato", "Ganar mucho dinero rápido", "Vender el producto más caro"],
    correctAnswer: 1,
    explanation: "Un Tripwire es una oferta de bajo costo diseñada para cambiar la relación de 'lector' a 'cliente', rompiendo la barrera del pago."
  },
  {
    id: 16,
    category: "Marketing",
    question: "¿Qué es la 'Prueba Social' (Social Proof)?",
    options: ["Un examen de sociología", "Demostrar que otros confían en tu producto", "Hacer fiestas para clientes", "Tener redes sociales activas"],
    correctAnswer: 1,
    explanation: "Testimonios, reseñas y números de usuarios utilizan la psicología de la manada para generar confianza."
  },
  {
    id: 17,
    category: "Marketing",
    question: "En el viaje del héroe aplicado a marcas, ¿quién es el héroe?",
    options: ["Tu marca", "El cliente", "El producto", "El fundador"],
    correctAnswer: 1,
    explanation: "El cliente es el héroe (Luke Skywalker); tu marca es el guía (Yoda) que le da las herramientas."
  },
  {
    id: 18,
    category: "Marketing",
    question: "¿Qué es el CTR (Click Through Rate)?",
    options: ["Costo Total Real", "Porcentaje de personas que hacen clic en un enlace", "Control Técnico de Redes", "Cantidad Total de Referidos"],
    correctAnswer: 1,
    explanation: "Mide la efectividad de un anuncio o email: Clics divididos por impresiones."
  },

  // --- FINANCE ---
  {
    id: 19,
    category: "Finanzas",
    question: "¿Cuál es la diferencia entre Deuda Buena y Mala?",
    options: ["La tasa de interés", "El banco que la emite", "Si compra activos que pagan la deuda o pasivos", "El plazo de pago"],
    correctAnswer: 2,
    explanation: "La deuda buena se paga sola con el flujo del activo (ej. hipoteca de alquiler). La mala la pagas tú (ej. tarjeta de crédito)."
  },
  {
    id: 20,
    category: "Finanzas",
    question: "¿Por qué los ricos usan deuda en lugar de vender activos?",
    options: ["Para no pagar impuestos sobre la venta", "Porque no tienen efectivo", "Para presumir al banco", "Porque les gusta el riesgo"],
    correctAnswer: 0,
    explanation: "Vender genera impuestos sobre la ganancia. Pedir prestado contra el activo es libre de impuestos."
  },
  {
    id: 21,
    category: "Finanzas",
    question: "¿Qué es la inflación?",
    options: ["Aumento generalizado de precios y pérdida de poder adquisitivo", "Cuando ganas más dinero", "Caída de los precios", "Un tipo de inversión"],
    correctAnswer: 0,
    explanation: "Es el impuesto silencioso que hace que tu dinero valga menos cada año si no está invertido."
  },
  {
    id: 22,
    category: "Finanzas",
    question: "¿Qué es un activo según Kiyosaki?",
    options: ["Algo que tienes", "Algo que pone dinero en tu bolsillo", "Tu casa propia", "Tu auto"],
    correctAnswer: 1,
    explanation: "Un activo genera flujo de efectivo. Si saca dinero de tu bolsillo (como tu casa o auto), es un pasivo."
  },
  {
    id: 23,
    category: "Finanzas",
    question: "¿Qué es el Interés Compuesto?",
    options: ["Interés sobre interés", "Un interés muy complicado", "Interés fijo anual", "Interés bancario simple"],
    correctAnswer: 0,
    explanation: "Es el crecimiento exponencial donde las ganancias generan nuevas ganancias."
  },
  {
    id: 24,
    category: "Finanzas",
    question: "¿Qué es una LLC?",
    options: ["Una marca de ropa", "Una estructura legal de responsabilidad limitada", "Un tipo de criptomoneda", "Un impuesto"],
    correctAnswer: 1,
    explanation: "Limited Liability Company: protege el patrimonio personal de los riesgos del negocio."
  },
  {
    id: 25,
    category: "Finanzas",
    question: "¿Qué significa diversificar?",
    options: ["Comprar solo Bitcoin", "No poner todos los huevos en la misma canasta", "Tener muchas deudas", "Cambiar de trabajo seguido"],
    correctAnswer: 1,
    explanation: "Es una estrategia de gestión de riesgos que mezcla una amplia variedad de inversiones."
  },
  
  // --- CRYPTO ---
  {
    id: 26,
    category: "Crypto",
    question: "¿Cuál es el suministro máximo de Bitcoin?",
    options: ["Infinito", "100 Millones", "21 Millones", "Depende del gobierno"],
    correctAnswer: 2,
    explanation: "El código de Bitcoin establece un límite duro de 21 millones, garantizando escasez matemática."
  },
  {
    id: 27,
    category: "Crypto",
    question: "¿Qué es el Halving?",
    options: ["Cuando el precio cae 50%", "Cuando la recompensa de minería se reduce a la mitad", "Dividir un Bitcoin en dos", "Un hackeo a la red"],
    correctAnswer: 1,
    explanation: "Ocurre cada 4 años aprox. Reduce la nueva oferta de Bitcoin, históricamente impulsando el precio."
  },
  {
    id: 28,
    category: "Crypto",
    question: "¿Qué frase define la autocustodia en Crypto?",
    options: ["To the moon", "Not your keys, not your coins", "HODL", "Buy the dip"],
    correctAnswer: 1,
    explanation: "Si no tienes las llaves privadas (ej. está en un exchange), no posees realmente las monedas."
  },
  {
    id: 29,
    category: "Crypto",
    question: "¿Qué es una Cold Wallet?",
    options: ["Una billetera en el congelador", "Almacenamiento desconectado de internet", "Una cuenta en Binance", "Una App móvil"],
    correctAnswer: 1,
    explanation: "Es el método más seguro (Ledger, Trezor) porque las llaves privadas nunca tocan internet."
  },
  {
    id: 30,
    category: "Crypto",
    question: "¿Qué es un Smart Contract?",
    options: ["Un contrato legal en papel", "Código autoejecutable en blockchain", "Un acuerdo verbal inteligente", "Un contrato de arrendamiento"],
    correctAnswer: 1,
    explanation: "Son programas en redes como Ethereum que ejecutan acciones automáticamente cuando se cumplen condiciones."
  },
  {
    id: 31,
    category: "Crypto",
    question: "¿Qué es DeFi?",
    options: ["Deuda Financiera", "Finanzas Descentralizadas", "Departamento de Finanzas", "Definición Fiscal"],
    correctAnswer: 1,
    explanation: "Servicios financieros (préstamos, intercambios) construidos en blockchain sin intermediarios como bancos."
  },
  {
    id: 32,
    category: "Crypto",
    question: "¿Qué riesgo principal tiene el Yield Farming?",
    options: ["Impermanent Loss", "Interés bajo", "Demasiada ganancia", "Inflación del dólar"],
    correctAnswer: 0,
    explanation: "Pérdida impermanente ocurre cuando el precio de los tokens depositados cambia divergente comparado con tenerlos en la wallet."
  },
  {
    id: 33,
    category: "Crypto",
    question: "¿Qué es un NFT?",
    options: ["No Financial Transaction", "Non-Fungible Token", "New Future Tech", "Network File Transfer"],
    correctAnswer: 1,
    explanation: "Un token único e irrepetible que representa propiedad digital (arte, tickets, items de juegos)."
  },
  
  // --- INVESTING ---
  {
    id: 34,
    category: "Inversiones",
    question: "¿Qué es un ETF?",
    options: ["Extra Time Fee", "Exchange Traded Fund", "Electronic Transfer Fund", "Earnings Total Forecast"],
    correctAnswer: 1,
    explanation: "Un fondo que cotiza en bolsa como una acción y generalmente rastrea un índice (ej. S&P 500)."
  },
  {
    id: 35,
    category: "Inversiones",
    question: "¿Qué es el DCA (Dollar Cost Averaging)?",
    options: ["Comprar todo de una vez", "Invertir una cantidad fija regularmente sin importar el precio", "Vender cuando baja", "Esperar al precio más bajo"],
    correctAnswer: 1,
    explanation: "Elimina el factor emocional y el riesgo de intentar adivinar el mercado, promediando el costo de entrada."
  },
  {
    id: 36,
    category: "Inversiones",
    question: "¿Qué mide el S&P 500?",
    options: ["Las 500 empresas más grandes de Europa", "Las 500 empresas más grandes de EE.UU.", "500 startups tecnológicas", "El precio del oro"],
    correctAnswer: 1,
    explanation: "Es el índice de referencia principal del mercado de valores estadounidense."
  },
  {
    id: 37,
    category: "Inversiones",
    question: "¿Qué es un 'Bear Market'?",
    options: ["Mercado en alza", "Mercado lateral", "Mercado con tendencia bajista", "Mercado de osos de peluche"],
    correctAnswer: 2,
    explanation: "Se caracteriza por la caída de precios y pesimismo generalizado. Lo opuesto es un Bull Market."
  },

  // --- REAL ESTATE ---
  {
    id: 38,
    category: "Bienes Raíces",
    question: "¿Qué es 'House Hacking'?",
    options: ["Hackear sistemas de seguridad de casas", "Vivir en una unidad de una propiedad y rentar las otras", "Construir casas con código", "Okupar casas"],
    correctAnswer: 1,
    explanation: "Estrategia para vivir casi gratis usando la renta de los inquilinos para pagar la hipoteca."
  },
  {
    id: 39,
    category: "Bienes Raíces",
    question: "¿Qué significa BRRRR?",
    options: ["Buy, Rehab, Rent, Refinance, Repeat", "Buy, Rent, Run, Return, Repeat", "Borrow, Rest, Rent, Relax, Retire", "Buy, Rehab, Resell, Rich, Retire"],
    correctAnswer: 0,
    explanation: "Estrategia para reciclar capital: Comprar, Reformar, Rentar, Refinanciar (sacar capital) y Repetir."
  },
  {
    id: 40,
    category: "Bienes Raíces",
    question: "¿Qué es un REIT (FIBRA)?",
    options: ["Un impuesto inmobiliario", "Una empresa inmobiliaria que cotiza en bolsa", "Un tipo de ladrillo", "Un contrato de alquiler"],
    correctAnswer: 1,
    explanation: "Permite invertir en bienes raíces comprando acciones, sin gestionar propiedades físicas."
  },

  // --- MINDSET & BIOHACKING ---
  {
    id: 41,
    category: "Mindset",
    question: "¿Qué enseña la 'Dicotomía del Control' estoica?",
    options: ["Que debes controlar a todos", "Que no controles nada", "Enfocarse solo en lo que depende de ti", "Controlar el clima"],
    correctAnswer: 2,
    explanation: "La paz mental viene de ignorar lo externo (opiniones, mercado) y dominar lo interno (reacciones, esfuerzo)."
  },
  {
    id: 42,
    category: "Biohacking",
    question: "¿Por qué es importante ver luz solar al despertar?",
    options: ["Para broncearse", "Para regular el Ritmo Circadiano (Cortisol/Melatonina)", "Para ver mejor", "Para calentar el cuerpo"],
    correctAnswer: 1,
    explanation: "La luz solar señaliza al cerebro que es de día, optimizando la energía diurna y el sueño nocturno."
  },
  {
    id: 43,
    category: "Mindset",
    question: "¿Qué es el 'Deep Work'?",
    options: ["Trabajar en un sótano", "Trabajo distraído", "Trabajo enfocado cognitivamente exigente sin distracciones", "Trabajo manual pesado"],
    correctAnswer: 2,
    explanation: "Concepto de Cal Newport: La capacidad de enfoque profundo es el superpoder económico del siglo XXI."
  },
  {
    id: 44,
    category: "Biohacking",
    question: "¿Qué fase del sueño es crucial para la recuperación física?",
    options: ["Sueño Ligero", "REM", "Sueño Profundo (NREM3)", "Estar despierto"],
    correctAnswer: 2,
    explanation: "En el sueño profundo se libera hormona de crecimiento y se reparan tejidos."
  },
  
  // --- TECH ---
  {
    id: 45,
    category: "Tech",
    question: "¿Qué es 'No-Code'?",
    options: ["Programar sin pantalla", "Crear software usando interfaces visuales sin escribir código", "Una filosofía anti-tecnología", "Un virus"],
    correctAnswer: 1,
    explanation: "Herramientas como Bubble o Webflow democratizan la creación de apps sin necesitar conocimientos de ingeniería."
  },
  {
    id: 46,
    category: "Tech",
    question: "¿Qué es la 'Ingeniería de Prompts'?",
    options: ["Reparar computadoras rápido", "Diseñar instrucciones efectivas para IAs (LLMs)", "Ingeniería civil veloz", "Crear notificaciones"],
    correctAnswer: 1,
    explanation: "Es la habilidad de comunicar contexto y restricciones a una IA para obtener el resultado deseado."
  },
  {
    id: 47,
    category: "Tech",
    question: "¿Qué es un Agente Autónomo en IA?",
    options: ["Un robot físico", "Una IA que puede ejecutar tareas y usar herramientas sola", "Un chatbot simple", "Un asistente humano"],
    correctAnswer: 1,
    explanation: "A diferencia de ChatGPT (chat), un agente (como AutoGPT) puede navegar web, crear archivos y encadenar pasos."
  },
  // --- FILLER/EXTRA QUESTIONS TO REACH CRITICAL MASS (Variations & New Concepts) ---
  { id: 48, category: "Negocios", question: "¿Qué es el LTV (Lifetime Value)?", options: ["Valor de un televisor", "Beneficio neto promedio que genera un cliente en toda su relación", "Largo Tiempo de Vida", "Valor de Liquidación"], correctAnswer: 1, explanation: "Es crucial saber cuánto dinero te dejará un cliente para saber cuánto puedes gastar en adquirirlo (CAC)." },
  { id: 49, category: "Negocios", question: "¿Qué es B2B?", options: ["Back to Basics", "Business to Business", "Business to Blockchain", "Buy to Break"], correctAnswer: 1, explanation: "Modelos de negocio donde una empresa vende a otra empresa." },
  { id: 50, category: "Crypto", question: "¿Quién creó Bitcoin?", options: ["Elon Musk", "Vitalik Buterin", "Satoshi Nakamoto", "Bill Gates"], correctAnswer: 2, explanation: "Es el pseudónimo del creador (o grupo) anónimo." },
  { id: 51, category: "Crypto", question: "¿Qué es un Whitepaper?", options: ["Un papel en blanco", "Un documento técnico que explica un proyecto cripto", "Un contrato de rendición", "Un cheque sin fondos"], correctAnswer: 1, explanation: "Es la tesis fundacional de cualquier proyecto blockchain serio." },
  { id: 52, category: "Finanzas", question: "¿Qué es la liquidez?", options: ["Dinero mojado", "La facilidad de convertir un activo en efectivo", "Tener muchas deudas", "El agua de la oficina"], correctAnswer: 1, explanation: "El efectivo es lo más líquido. Una casa es poco líquida (tarda en venderse)." },
  { id: 53, category: "Finanzas", question: "¿Qué es un 'Bull Market'?", options: ["Mercado bajista", "Mercado de toros", "Mercado con tendencia alcista", "Mercado aburrido"], correctAnswer: 2, explanation: "Simboliza optimismo y precios subiendo." },
  { id: 54, category: "Mindset", question: "¿Qué es la Ley de Parkinson?", options: ["Una enfermedad", "El trabajo se expande hasta llenar el tiempo disponible", "Todo lo que puede salir mal saldrá mal", "La ley del mínimo esfuerzo"], correctAnswer: 1, explanation: "Si te das 2 semanas para algo que toma 2 horas, tardarás 2 semanas." },
  { id: 55, category: "Mindset", question: "¿Qué es el Principio de Pareto?", options: ["La regla 80/20", "La regla 50/50", "Todo es igual", "Ganar siempre"], correctAnswer: 0, explanation: "El 80% de los resultados vienen del 20% de las causas." },
  { id: 56, category: "Biohacking", question: "¿Qué es el Ayuno Intermitente?", options: ["No comer nunca", "Comer solo verduras", "Restringir la ventana de alimentación", "Comer cada 2 horas"], correctAnswer: 2, explanation: "Mejora la flexibilidad metabólica y la autofagia." },
  { id: 57, category: "Biohacking", question: "¿Qué luz se debe evitar antes de dormir?", options: ["Luz roja", "Luz de vela", "Luz azul (pantallas)", "Luz de luna"], correctAnswer: 2, explanation: "La luz azul suprime la melatonina, la hormona del sueño." },
  { id: 58, category: "Inversiones", question: "¿Qué es la Capitalización de Mercado (Market Cap)?", options: ["El capital del dueño", "Precio de la acción x Número de acciones", "La capital de un país", "El dinero en el banco"], correctAnswer: 1, explanation: "Mide el tamaño total de una empresa o criptomoneda." },
  { id: 59, category: "Inversiones", question: "¿Qué es un Dividendo?", options: ["Una división matemática", "Parte de los beneficios repartida a los accionistas", "Una deuda", "Un gasto"], correctAnswer: 1, explanation: "Es renta pasiva derivada de poseer acciones." },
  { id: 60, category: "Marketing", question: "¿Qué es SEO?", options: ["Search Engine Optimization", "Solo En Oficina", "Super Executive Officer", "System Error Output"], correctAnswer: 0, explanation: "Optimizar contenido para aparecer gratis en Google." },
  { id: 61, category: "Marketing", question: "¿Qué es un 'Avatar' o 'Buyer Persona'?", options: ["Una película azul", "Una representación ficticia del cliente ideal", "Un robot", "Un logo"], correctAnswer: 1, explanation: "Ayuda a enfocar el mensaje de marketing a una persona específica." },
  { id: 62, category: "Negocios", question: "¿Qué es Bootstrapping?", options: ["Usar botas", "Financiar el negocio con recursos propios sin inversores", "Robar dinero", "Pedir un préstamo al banco"], correctAnswer: 1, explanation: "Crecer orgánicamente reinvirtiendo las ventas." },
  { id: 63, category: "Negocios", question: "¿Qué es un 'Unicornio' en negocios?", options: ["Un animal mítico", "Una startup valorada en más de $1 billón", "Una empresa que fracasa", "Un empleado ideal"], correctAnswer: 1, explanation: "Término para startups tecnológicas de crecimiento explosivo." },
  { id: 64, category: "Tech", question: "¿Qué es la Ley de Moore?", options: ["Todo sube de precio", "La potencia de los chips se duplica cada 2 años aprox", "La tecnología falla", "Internet es lento"], correctAnswer: 1, explanation: "Explica el crecimiento exponencial de la computación." },
  { id: 65, category: "Crypto", question: "¿Qué es un Fork?", options: ["Un tenedor", "Una bifurcación o actualización de la red blockchain", "Una comida", "Un error"], correctAnswer: 1, explanation: "Puede resultar en dos monedas diferentes (ej. Bitcoin y Bitcoin Cash)." },
  { id: 66, category: "Inversiones", question: "¿Qué es el FOMO?", options: ["Fear Of Missing Out", "Fear Of Moving On", "Fun On Monday", "Free Money"], correctAnswer: 0, explanation: "El miedo a perderse una oportunidad, causa de muchas malas inversiones." },
  { id: 67, category: "Inversiones", question: "¿Qué es el FUD?", options: ["Fear, Uncertainty, Doubt", "Fun, Unity, Dreams", "Fast, Up, Down", "Free Unreal Data"], correctAnswer: 0, explanation: "Estrategia para sembrar miedo y bajar precios." },
  { id: 68, category: "Real Estate", question: "¿Qué es el Cash Flow?", options: ["Flujo de dinero en efectivo", "Dinero rápido", "Pérdida mensual", "Pago de hipoteca"], correctAnswer: 0, explanation: "Ingresos menos Gastos. Lo que te queda en el bolsillo cada mes." },
  { id: 69, category: "Real Estate", question: "¿Qué es Plusvalía?", options: ["Un impuesto", "El aumento de valor de un activo con el tiempo", "El alquiler", "El gasto de mantenimiento"], correctAnswer: 1, explanation: "Ganancia de capital por apreciación del mercado." },
  { id: 70, category: "Finanzas", question: "¿Qué es el Costo de Oportunidad?", options: ["Lo que cuesta una oportunidad", "El valor de la mejor opción no elegida", "El precio de entrada", "Una oferta"], correctAnswer: 1, explanation: "Si gastas $100 en zapatos, pierdes la oportunidad de invertirlos." }
];
