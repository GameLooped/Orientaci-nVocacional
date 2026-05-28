export interface DecisionNode {
  id: string;
  // If it's a question node
  pregunta?: string;
  // If it's a question node, these must exist
  si?: DecisionNode;
  no?: DecisionNode;
  
  // If it's a career / leaf node
  carrera?: string;
  subtitulo?: string;
  descripcion?: string;
  icono?: string; // Name of Lucide icon
  perfilAfinidad?: {
    habilidades: string[];
    valores: string[];
    campoLaboral: string[];
  };
}

export interface QuestionHistory {
  nodeId: string;
  nodePregunta: string;
  respuesta: 'SI' | 'NO';
  caminoA: string; // Detail of what this choice represents
}

export const arbolVocacional: DecisionNode = {
  id: "root",
  pregunta: "¿Te motivan más las ciencias exactas, la lógica computacional y la creación tecnológica, o prefieres conectarte con las personas, la expresión humana y el desarrollo social?",
  si: {
    id: "tech_vs_nat",
    pregunta: "¿Te apasiona sumergirte en el código de mundos virtuales, automatización y datos lógicos, o prefieres trabajar en el diseño de estructuras físicas, ingeniería material y ciencias naturales?",
    si: {
      id: "bytes_vs_ai",
      pregunta: "¿Te llama más la atención crear el código operativo detrás de aplicaciones y redes seguras, o prefieres entrenar algoritmos matemáticos y analizar enormes bases de datos para educar Inteligencias Artificiales?",
      si: {
        id: "software_vs_cyber",
        pregunta: "¿Prefieres programar funcionalidades interactivas que construyan páginas web y aplicaciones que millones usan a diario, o prefieres diseñar estrategias defensivas y criptografía para proteger sistemas contra piratas informáticos?",
        si: {
          id: "software_dev",
          carrera: "Desarrollo de Software & FullStack",
          subtitulo: "Creadores de la infraestructura digital interactiva",
          descripcion: "Te apasiona la ingeniería de software, lógica pura y la creación de soluciones interactivas. Como Desarrollador de Software, serás responsable de materializar ideas en código, construir webs robustas, aplicaciones robustas y guiar e innovar la arquitectura digital del mañana.",
          icono: "Code",
          perfilAfinidad: {
            habilidades: ["Pensamiento lógico-matemático", "Desarrollo web y de bases de datos", "Resolución de problemas complejos"],
            valores: ["Innovación continua", "Eficiencia técnica", "Colaboración interfuncional"],
            campoLaboral: ["Compañías de tecnología globales (Big Tech)", "Líder técnico en Startups de software", "Consultor independiente de desarrollo web y mobile"]
          }
        },
        no: {
          id: "cybersecurity",
          carrera: "Especialización en Ciberseguridad",
          subtitulo: "Guardianes de la integridad de la red global",
          descripcion: "Tu instinto protector y mente analítica te llevan a la defensa cibernética. Serás el estratega encargado de testear penetraciones de red, diseñar blindaje de bases de datos críticas, auditar fallos del sistema y neutralizar amenazas informáticas antes de que sucedan.",
          icono: "ShieldAlert",
          perfilAfinidad: {
            habilidades: ["Auditorías de penetración (Pen-testing)", "Criptografía y encriptación de datos", "Monitoreo preventivo de tráfico de red"],
            valores: ["Integridad y ética profesional", "Precisión y agudeza analítica", "Resiliencia bajo presión"],
            campoLaboral: ["Oficinas gubernamentales de defensa digital", "Bancos e instituciones financieras de alta seguridad", "Consultorías de riesgo digital corporativo"]
          }
        }
      },
      no: {
        id: "data_vs_ux",
        pregunta: "¿Te gustaría pasar tus tardes resolviendo problemas espinosos al interpretar datos masivos con estadísticas de poder, o prefieres enfocarte en estudiar la empatía y diseñar interfaces intuitivas que los usuarios amen usar?",
        si: {
          id: "data_science",
          carrera: "Ciencia de Datos e Inteligencia Artificial",
          subtitulo: "Arquitectos de modelos predictivos y analytics",
          descripcion: "Te fascina extraer la verdad oculta de millones de registros para automatizar decisiones inteligentes. Utilizando machine learning e ingeniería de Big Data, enseñarás a las máquinas a predecir comportamientos, optimizar procesos productivos y liderar el futuro del Deep Learning.",
          icono: "Brain",
          perfilAfinidad: {
            habilidades: ["Programación en Python/R", "Cálculo multivariable y estadística pesada", "Visualización científica de datos"],
            valores: ["Rigurosidad científica", "Veracidad empírica", "Curiosidad intelectual profunda"],
            campoLaboral: ["Científico de Machine Learning en corporaciones de IA", "Director de Analítica Predictiva para e-Commerce", "Investigador universitario en Inteligencia Artificial"]
          }
        },
        no: {
          id: "ux_ui_design",
          carrera: "Diseño de Experiencia de Usuario (UX/UI)",
          subtitulo: "La perfecta intersección de psicología, tecnología y estética digital",
          descripcion: "Destacas por tu alta empatía, lógica de uso y buen gusto visual. Te dedicarás a entender profundamente el comportamiento humano frente a pantallas electrónicas, realizando mapas de empatía, prototipos interactivos de aplicaciones móviles y flujos de usuario intuitivos.",
          icono: "Smartphone",
          perfilAfinidad: {
            habilidades: ["Investigación cualitativa de usuarios (User Research)", "Diseño de flujos y mockups detallados (Figma)", "Principios de psicología cognitiva"],
            valores: ["Amabilidad y accesibilidad inclusiva", "Simplificación de lo complejo", "Estética funcional"],
            campoLaboral: ["Diseñador UX/UI para aplicaciones móviles de salud y banca", "Estratega de producto interactivo en agencias de innovación", "Consultor independiente de accesibilidad digital"]
          }
        }
      }
    },
    no: {
      id: "infra_vs_bio",
      pregunta: "¿Prefieres enfocar tu energía creativa hacia la construcción de edificaciones tridimensionales e ingeniería mecánica robótica, o prefieres interactuar con sistemas de seres vivos y soluciones biológicas/ambientales?",
      si: {
        id: "arq_vs_meca",
        pregunta: "¿Te emociona el proceso estético y espacial de plasmar planos de rascacielos y desarrollos urbanos sustentables, o sueñas con controlar la energía programando automatización industrial y robótica física?",
        si: {
          id: "architecture",
          carrera: "Arquitectura y Urbanismo Sostenible",
          subtitulo: "Escultores del hábitat y del espacio social",
          descripcion: "Combines tu talento para visualizar dimensiones físicas con la armonía del arte y el espacio. Crearás edificaciones, viviendas eficientes y rediseñarás metrópolis enteras para volverlas más humanas, seguras y respetuosas con el paisaje geográfico que las rodea.",
          icono: "Compass",
          perfilAfinidad: {
            habilidades: ["Modelado 3D y dibujo técnico espacial", "Planificación de territorios y bioconstrucción", "Gestión de presupuestos físicos y de diseño"],
            valores: ["Sostenibilidad urbana", "Belleza y proporción espacial", "Seguridad estructural"],
            campoLaboral: ["Despachos internacionales de arquitectura integrada", "Dirección de políticas de desarrollo urbano municipal", "Diseño autónomo de viviendas bioclimáticas con materiales nobles"]
          }
        },
        no: {
          id: "mecatronics",
          carrera: "Ingeniería Mecatrónica y Robótica",
          subtitulo: "Creadores de máquinas automatizadas de última tecnología",
          descripcion: "Te gusta desarmar juguetes de niño y entender cómo funciona el hardware físico. Como ingeniero mecatrónico, unificas electrónica moderna, mecánica de metales y algoritmos lógicos para dar vida a brazos quirúrgicos robotizados, autos eléctricos autónomos y drones industriales.",
          icono: "Cpu",
          perfilAfinidad: {
            habilidades: ["Diseño mecánico (CAD/SolidWorks)", "Procesamiento de señales y microsensores", "Programación en lenguajes embebidos (C++)"],
            valores: ["Precisión física óptima", "Automatización para simplificar tareas", "Innovación electromecánica"],
            campoLaboral: ["Plantas de manufactura automatizada y automotriz", "Laboratorios de desarrollo aeroespacial y drones", "Startups creadoras de prótesis biónicas médicas"]
          }
        }
      },
      no: {
        id: "biotec_vs_ambiental",
        pregunta: "¿Te visualizas dentro de laboratorios de alta complejidad aislando ADN y manipulando microorganismos benéficos, o te ves al aire libre combatiendo activamente la contaminación y evaluando el impacto ecológico de la industria?",
        si: {
          id: "biotechnology",
          carrera: "Biotecnología y Bioingeniería",
          subtitulo: "Reescribiendo el código de la vida para resolver la escasez",
          descripcion: "Te fascinan la química microscópica, las plantas y el potencial celular. La biotecnología es tu camino ideal: investigarás secuencias de genes para vacunas de nueva generación, programarás levaduras para producir plástico orgánico biodegradable o diseñarás biocombustibles sostenibles.",
          icono: "FlaskConical",
          perfilAfinidad: {
            habilidades: ["Cultivos celulares e ingeniería de tejidos", "Microbiología industrial y bioquímica aplicada", "Análisis de bioestadística computacional"],
            valores: ["Compromiso de bioética rigurosa", "Salud global integrada", "Avance tecnológico de la vida"],
            campoLaboral: ["Farmacéuticas de bioterapias personalizadas", "Empresas agroindustriales productoras de semillas mejoradas", "Institutos de investigación genética y clonación celular"]
          }
        },
        no: {
          id: "environmental_eng",
          carrera: "Ingeniería Ambiental y Sostenibilidad",
          subtitulo: "Guardianes de los ecosistemas planetarios",
          descripcion: "Tu causa de vida es rescatar el planeta de los efectos colaterales de la modernidad. Liderarás investigaciones para purificar fuentes de agua, diagnosticarás la sanidad de los suelos, evaluarás el impacto ambiental de minas e industrias y diseñarás planes gubernamentales de carbono cero.",
          icono: "Leaf",
          perfilAfinidad: {
            habilidades: ["Evaluación científica de suelos y corrientes hídricas", "Legislación y normatividad ecológica internacional", "Sistemas de Información Geográfica (Satelital)"],
            valores: ["Sostenibilidad profunda", "Conservación de la biodiversidad", "Justicia ecológica comunitaria"],
            campoLaboral: ["Organizaciones No Gubernamentales (ONGs) internacionales de ecología", "Auditoría pública nacional de cuidado natural", "Asesoría de transición verde para minería y energía"]
          }
        }
      }
    }
  },
  no: {
    id: "social_vs_creative",
    pregunta: "¿Sientes mayor afinidad por descifrar la mente humana, las dolencias del cuerpo y la educación directa de las personas, o te inclinas más por orquestar negocios innovadores, estrategias comerciales y el diseño artístico?",
    si: {
      id: "mente_vs_medicina",
      pregunta: "¿Prefieres enfocar tu vocación en desmenuzar las emociones y procesos de aprendizaje conversando y aconsejando psicológicamente, o prefieres diagnosticar patologías físicas con rigor anatómico interviniendo directamente?",
      si: {
        id: "psico_vs_pedago",
        pregunta: "¿Aspiras a trabajar resolviendo trastornos emocionales profundos y salud mental de pacientes en consulta privada, o te conmueve guiar el crecimiento cognitivo y formativo de estudiantes en escuelas y diseño social?",
        si: {
          id: "psychology",
          carrera: "Psicología Clínica y de la Salud",
          subtitulo: "Especialistas en bienestar mental y comportamiento humano",
          descripcion: "La mente humana no es un misterio indescifrable para ti, es tu vocación. Te formarás para curar heridas emocionales, estudiar el comportamiento neural frente al estrés de la vida moderna, guiar terapias de pareja o realizar acompañamiento psicológico en hospitales modernos.",
          icono: "Sparkles",
          perfilAfinidad: {
            habilidades: ["Escucha activa sin juicio moral", "Diagnóstico basado en manuales internacionales (DSM)", "Diseño de terapias cognitivas personalizadas"],
            valores: ["Absoluta empatía humana", "Privacidad y confidencialidad ética", "Compasión social"],
            campoLaboral: ["Consultorios privados de terapia individual y familiar", "Departamentos de bienestar mental en corporativos globales", "Especialista clínico en hospitales e institutos de salud mental"]
          }
        },
        no: {
          id: "pedagogy",
          carrera: "Pedagogía y Psicopedagogía",
          subtitulo: "Formadores pedagógicos y diseñadores de futuro social",
          descripcion: "Crees firmemente que educar adecuadamente es la única forma real de transformar sociedades completas. Aprenderás a inventar métodos de aprendizaje modernos apoyados en tecnologías lúdicas, guiarás a niños con dificultades de aprendizaje y capacitarás planteles educativos de alto nivel.",
          icono: "GraduationCap",
          perfilAfinidad: {
            habilidades: ["Diseño de mallas curriculares modernas", "Intervención de dificultades psicomotoras del habla", "Uso de herramientas de gamificación educativa"],
            valores: ["Paciencia infinita por el desarrollo", "Equidad en el derecho de educación", "Innovación académica"],
            campoLaboral: ["Director de desarrollo metodológico en colegios privados", "Asesor de políticas públicas del Ministerio de Educación", "Creador de plataformas infantiles de e-Learning educativo"]
          }
        }
      },
      no: {
        id: "med_vs_odonto",
        pregunta: "¿Deseas entrenarte en hospitales para salvar vidas resolviendo patologías de órganos internos y emergencias críticas, o prefieres enfocarte en dominar técnicas quirúrgicas finas y estéticas en la salud de la boca y rostro?",
        si: {
          id: "medicine",
          carrera: "Medicina Humana y Cirugía",
          subtitulo: "Abanderados científicos del autocuidado y la vida",
          descripcion: "Tu vocación es la máxima entrega humanitaria unida al rigor científico. Tras perfeccionar tu conocimiento del cuerpo humano, la anatomía y la farmacología celular, serás un líder del quirófano, un pediatra con sentido de urgencia o un excelente cardiólogo salvando vidas hospitalarias.",
          icono: "HeartPulse",
          perfilAfinidad: {
            habilidades: ["Diagnóstico clínico minucioso de patologías complejas", "Prácticas de inserción y cirugías de tejidos", "Respuestas de auxilio médico en situaciones límite"],
            valores: ["Respeto sagrado por la vida", "Rigor y precisión investigadora", "Servicio sin descanso"],
            campoLaboral: ["Unidades de cuidados intensivos en hospitales nacionales", "Centros privados de especialidad e investigación oncológica", "Organismos globales pioneros en salud pública (OMS/Médicos Sin Fronteras)"]
          }
        },
        no: {
          id: "dentistry",
          carrera: "Odontología y Rehabilitación Estética",
          subtitulo: "Escultores y sanadores de sonrisas",
          descripcion: "Unes la destreza manual de un joyero con el conocimiento de la medicina humana. Estudiarás la compleja musculatura maxilofacial del cráneo, realizarás cirugías correctivas de estética dental y devolverás la confianza psicológica, habla y nutrición a tus pacientes mediante hermosas sonrisas ornamentales.",
          icono: "Smile",
          perfilAfinidad: {
            habilidades: ["Excelente psicomotricidad fina y manual artística", "Cirugía periodontal y endodoncia de detalle", "Gestión de instrumental quirúrgico de última generación"],
            valores: ["Cuidado del dolor del paciente", "Estética visual armónica", "Excelencia higiénica extrema"],
            campoLaboral: ["Dirección de tu propia clínica dental integrada", "Especialista reconstructor en hospitales de trauma facial", "Consultor estético de sonrisas de celebridades"]
          }
        }
      }
    },
    no: {
      id: "negocios_vs_arte",
      pregunta: "¿Te ves a ti mismo asumiendo el liderazgo de un equipo de negocios, ideando startups de éxito y vendiendo con datos, o te inspira la creación artística independiente y la comunicación masiva de ideas?",
      si: {
        id: "admin_vs_mkt",
        pregunta: "¿Te gustaría dominar el balance financiero, la eficiencia logística de inversiones y la gestión de talento gerencial, o prefieres ser el genio comercial que idea campañas virales en TikTok y aumenta ventas con embudos de captación?",
        si: {
          id: "business_admin",
          carrera: "Administración de Empresas y Negocios Digitales",
          subtitulo: "Orquestadores de valor financiero y liderazgo corporativo",
          descripcion: "Naciste con madera de líder organizador y tienes facilidad de negocios. Aprenderás a descifrar flujos de dinero e inversiones, a motivar y dirigir equipos de excelencia y a internacionalizar corporaciones gestionando con enfoque tecnológico sostenible.",
          icono: "Briefcase",
          perfilAfinidad: {
            habilidades: ["Evaluación financiera de proyectos (EBITDA, ROI)", "Liderazgo inspirador de equipos ágiles (Scrum)", "Estrategias de expansión e internacionalización de marca"],
            valores: ["Liderazgo estratégico integrador", "Generación eficiente de riqueza y empleo", "Pensamiento pragmático e industrial"],
            campoLaboral: ["Director ejecutivo (CEO) o Gerente de finanzas de Startups", "Consultor estratégico en Big Four (Deloitte, McKinsey)", "Fundador y dueño de tu propio portafolio de negocios digitales"]
          }
        },
        no: {
          id: "digital_marketing",
          carrera: "Marketing Digital y Publicidad de Impacto",
          subtitulo: "Estrategas digitales de posicionamiento de marca",
          descripcion: "Te divierte analizar el comportamiento del consumidor, las tendencias virales y crear narrativas cautivadoras de venta. Te especializarás en el posicionamiento SEO, pauta publicitaria hipersegmentada de millones de dólares, desarrollo de campañas de branding y analítica web avanzada de embudos de ventas.",
          icono: "Megaphone",
          perfilAfinidad: {
            habilidades: ["Análisis de analíticas de comportamiento (Google Analytics)", "Creatividad publicitaria de persuasión y copywriting", "Gestión de plataformas publicitarias de gran alcance (Meta, YouTube Ads)"],
            valores: ["Creatividad de impacto con datos", "Innovación comercial arriesgada", "Constante adaptabilidad a tendencias"],
            campoLaboral: ["Director de adquisición de leads en e-Commerce masivo", "Estratega sénior en agencias de marketing y publicidad", "Consultor integral de marcas personales influyentes"]
          }
        }
      },
      no: {
        id: "grafico_vs_periodismo",
        pregunta: "¿Prefieres volcar tu originalidad expresando mensajes en imágenes estéticas, logotipos de marcas y composiciones visuales, o investigando noticias de actualidad y redactando historias que sacudan la opinión pública?",
        si: {
          id: "graphic_design",
          carrera: "Diseño Gráfico y Dirección de Arte",
          subtitulo: "Traductores visuales de cultura y marcas",
          descripcion: "Todo lo que tus ojos miran es susceptible de ser criticado estéticamente por ti. Como diseñador gráfico, dominarás la tipografía de nivel editorial, la paleta cromática, el diseño interactivo web, y crearás las identidades visuales que representan comercialmente a corporaciones mundiales.",
          icono: "Palette",
          perfilAfinidad: {
            habilidades: ["Ilustración digital y edición fotográfica avanzada", "Branding corporativo de marcas complejas", "Animación 2D orientada a motion graphics"],
            valores: ["Originalidad artística disruptiva", "Excelencia técnica e identidad estética", "Comunicación visual elocuente"],
            campoLaboral: ["Director de Arte Creativo en agencias de publicidad top", "Ilustrador independiente para editoriales impresas y digitales", "Especialista en imagen y marca gráfica para partidos políticos y ONGs"]
          }
        },
        no: {
          id: "journalism",
          carrera: "Periodismo Digital y Creación de Contenido",
          subtitulo: "Cronistas de la verdad y líderes de opinión en medios",
          descripcion: "Tienes un apetito de leer insaciable, instinto curioso y elocuente facilidad de palabra escrita. Te formarás como periodista multiplataforma: investigarás reportajes de corrupción, redactarás columnas de impacto en periódicos digitales, producirás documentales de video y liderarás podcasts sobre historia, cultura o política.",
          icono: "FileText",
          perfilAfinidad: {
            habilidades: ["Búsqueda e investigación rigurosa de fuentes", "Redacción elocuente, ágil y de alta retención lectora", "Locución clara y conducción audiovisual en vivo"],
            valores: ["Búsqueda estricta de la verdad objetiva", "Responsabilidad y ética informativa frente al poder", "Independencia de criterio"],
            campoLaboral: ["Redactor de política o cultura en diarios digitales prestigiosos", "Productor y locutor de tu propio canal de crónicas narrativas", "Director de comunicaciones de riesgo para grandes corporaciones o sector civil"]
          }
        }
      }
    }
  }
};
