// Contenido de la página de Preescolar.

    // Datos exactos de las 6 experiencias de Preescolar mapeados a la paleta de 4 colores
export const experiencesData = [
      {
        id: 'art',
        shortName: 'ART CLASS',
        title: 'Art Class',
        subtitle: 'Sensibilidad, creatividad y expresión libre',
        badge: 'BILINGÜE • ARTE',
        emoji: '🎨',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
        summary: 'Art class is a vibrant space full of color, where children learn concepts and techniques in english, exploring vocabulary and instructions through our experiences.',
        fullText: 'Art class is a vibrant space full of color, where children learn concepts and techniques in english, exploring vocabulary and instructions through our experiences. It’s a place where we simulate sensitivity and perception, expressing our thoughts and feelings through imagination and creativity. ¡Emilio’s Preschool art is the journey of a free soul!',
        highlights: ['Técnicas artísticas en inglés', 'Exploración sensorial y creativa', 'Expresión libre de emociones']
      },
      {
        id: 'english',
        shortName: 'ENGLISH CLASS',
        title: 'English Class',
        subtitle: 'Inmersión natural, canciones y curiosidad',
        badge: 'SECOND LANGUAGE',
        emoji: '🔤',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        summary: 'English class is a place of magic and motivation, where we can focus on learning through fun and the exploration of new vocabulary in a second language.',
        fullText: 'English class is a place of magic and motivation, where we can focus on learning through fun and the exploration of new vocabulary in a second language. We also encourage children to return home curious and eager to investigate, listen to songs, sing and watch their favorite programs, all in english. Above all, we include each of the commands in their daily routines in a natural and passionate way.',
        highlights: ['Comandos en rutinas diarias', 'Canciones y juegos fonéticos', 'Aprendizaje natural y apasionado']
      },
      {
        id: 'corporal',
        shortName: 'DIMENSIÓN CORPORAL',
        title: 'Dimensión Corporal',
        subtitle: 'Danza, teatro y gimnasia formativa',
        badge: 'EXPRESIÓN Y MOVIMIENTO',
        emoji: '🤸',
        image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80',
        summary: 'Desde la dimensión corporal se trabaja la danza, el teatro y la gimnasia desarrollando en los niños habilidades y destrezas en su corporalidad.',
        fullText: 'Desde la dimensión corporal se trabaja la danza, el teatro y la gimnasia desarrollando en los niños habilidades y destrezas en su corporalidad, equilibrio, ritmo, expresión escénica y confianza en sí mismos dentro de ambientes alegres y seguros.',
        highlights: ['Danza y ritmo', 'Teatro y expresión escénica', 'Gimnasia y equilibrio']
      },
      {
        id: 'cheers',
        shortName: 'CHEERS INFANTIL',
        title: 'Grupo de Cheers Infantil',
        subtitle: 'Unión, alegría, disciplina y trabajo en equipo',
        badge: 'TALENTO Y EQUIPO',
        emoji: '📣',
        image: 'https://images.unsplash.com/photo-1526634332515-d56c5fd16991?auto=format&fit=crop&w=800&q=80',
        summary: 'Las niñas tienen la posibilidad de pertenecer a nuestro grupo de Cheers infantil, que se caracteriza por ser un grupo unido, alegre y disciplinado.',
        fullText: 'Las niñas tienen la posibilidad de pertenecer a nuestro grupo de Cheers infantil, que se caracteriza por ser un grupo unido, alegre, disciplinado y con compromiso en los entrenamientos y en los diferentes concursos a los que asistimos representando con orgullo al Colegio Emilio Valenzuela.',
        highlights: ['Trabajo en equipo y unión', 'Disciplina positiva y alegría', 'Participación en concursos']
      },
      {
        id: 'musica',
        shortName: 'SEMILLERO MUSICAL',
        title: 'Semillero Musical',
        subtitle: 'Exploración sonora e instrumentos',
        badge: 'MÚSICA Y TALENTO',
        emoji: '🎹',
        image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
        summary: 'Además de nuestras clases de música, el “semillero musical” permite explorar y potenciar habilidades de escucha y coordinación motora.',
        fullText: 'Además de nuestras clases de música, el “semillero musical” es un espacio en el cual los niños y niñas tienen la oportunidad de explorar y potenciar sus habilidades de escucha y coordinación motora a través del reconocimiento de diferentes instrumentos demostrando sus talentos en los eventos institucionales.',
        highlights: ['Reconocimiento de instrumentos', 'Coordinación motora y escucha', 'Muestras en eventos institucionales']
      },
      {
        id: 'natacion',
        shortName: 'CLASES DE NATACIÓN',
        title: 'Clases de Natación',
        subtitle: 'Destrezas y seguridad en ambientes acuáticos',
        badge: 'DENTRO DEL HORARIO',
        emoji: '🏊',
        image: 'https://images.unsplash.com/photo-1560089000-7433a4ebbd64?auto=format&fit=crop&w=800&q=80',
        summary: 'Dentro del horario escolar nuestros niños y niñas tienen la posibilidad de asistir a clases de natación fortaleciendo sus habilidades motrices.',
        fullText: 'Dentro del horario escolar nuestros niños y niñas tienen la posibilidad de asistir a clases de natación fortaleciendo así sus habilidades motrices y afianzando las destrezas y seguridad en los ambientes acuáticos con acompañamiento especializado.',
        highlights: ['Integrada en jornada escolar', 'Seguridad en el agua', 'Fortalecimiento motriz integral']
      }
    ] as const;

    // Pilares socioemocionales para el carrusel de la sección "Desde su SER"
export const pillarsData = [
      [
        {
          title: 'Acompañamiento de Tutores',
          role: 'CERCANÍA Y VÍNCULO AFECTIVO',
          quote: 'Cada grupo cuenta con tutores dedicados que observan, escuchan y guían el crecimiento emocional y la autonomía diaria de cada niño y niña.',
          emoji: '👩‍🏫'
        },
        {
          title: 'Equipo de Orientación Escolar',
          role: 'ESTRATEGIAS DESDE LA PREVENCIÓN',
          quote: 'Trabajamos de la mano con las familias brindando herramientas prácticas de crianza amorosa, regulación emocional y hábitos saludables.',
          emoji: '💛'
        }
      ],
      [
        {
          title: 'Formación Católica y en Valores',
          role: 'ESPIRITUALIDAD Y RESPETO',
          quote: 'Cultivamos la gratitud, la solidaridad, el respeto por el otro y el cuidado de la naturaleza como parte natural de la vida escolar.',
          emoji: '🕊️'
        },
        {
          title: 'Alianza Familia – Colegio',
          role: 'CRECEMOS EN COMUNIDAD',
          quote: 'Mantenemos comunicación constante y cálida con los padres de familia para celebrar cada logro en el SER, el saber y el saber hacer.',
          emoji: '🏡'
        }
      ]
    ] as const;

    // Horarios por nivel (Modal interactivo)
export const schedulesByLevel = {
      prejardin: [
        { time: '7:45 a.m. – 8:15 a.m.', activity: 'Acogida cálida, oración de la mañana y círculo de emociones', tag: 'SER & Valores', color: 'bg-coralSoft text-coral' },
        { time: '8:15 a.m. – 9:15 a.m.', activity: 'Exploración sensorial, Art Class & English commands', tag: 'Bilingüismo', color: 'bg-limeLight text-charcoal' },
        { time: '9:15 a.m. – 10:00 a.m.', activity: 'Lonchera saludable y juego libre en zonas verdes', tag: 'Naturaleza', color: 'bg-white text-charcoal border border-charcoal/15' },
        { time: '10:00 a.m. – 11:30 a.m.', activity: 'Dimensión Corporal (Danza / Gimnasia) y Semillero Musical', tag: 'Lúdica', color: 'bg-coralSoft text-coral' },
        { time: '11:30 a.m. – 12:30 p.m.', activity: 'Almuerzo acompañado y hábitos de autonomía', tag: 'Autonomía', color: 'bg-limeLight text-charcoal' },
        { time: '12:30 p.m. – 2:15 p.m.', activity: 'Proyectos integradores, cuento y cierre de la aventura', tag: 'Experiencial', color: 'bg-white text-charcoal border border-charcoal/15' }
      ],
      jardin: [
        { time: '7:45 a.m. – 8:15 a.m.', activity: 'Buenos días Emilistas, reflexión en valores y asamblea', tag: 'SER & Valores', color: 'bg-coralSoft text-coral' },
        { time: '8:15 a.m. – 9:30 a.m.', activity: 'English Class & Pensamiento lógico a través del juego', tag: 'Bilingüismo', color: 'bg-limeLight text-charcoal' },
        { time: '9:30 a.m. – 10:15 a.m.', activity: 'Lonchera y exploración al aire libre', tag: 'Naturaleza', color: 'bg-white text-charcoal border border-charcoal/15' },
        { time: '10:15 a.m. – 11:45 a.m.', activity: 'Clases de Natación / Teatro y expresión corporal', tag: 'Motricidad', color: 'bg-coralSoft text-coral' },
        { time: '11:45 a.m. – 12:45 p.m.', activity: 'Almuerzo y descanso activo', tag: 'Bienestar', color: 'bg-limeLight text-charcoal' },
        { time: '12:45 p.m. – 2:30 p.m.', activity: 'Art Class, Semillero Musical y Cheers Infantil', tag: 'Talentos', color: 'bg-white text-charcoal border border-charcoal/15' }
      ],
      transicion: [
        { time: '7:45 a.m. – 8:15 a.m.', activity: 'Encuentro con tutores, valores y planeación del día', tag: 'Liderazgo', color: 'bg-coralSoft text-coral' },
        { time: '8:15 a.m. – 9:45 a.m.', activity: 'Proyectos integradores, lectoescritura creativa y English Class', tag: 'Saber Hacer', color: 'bg-limeLight text-charcoal' },
        { time: '9:45 a.m. – 10:30 a.m.', activity: 'Lonchera y retos motrices en zonas naturales', tag: 'Naturaleza', color: 'bg-white text-charcoal border border-charcoal/15' },
        { time: '10:30 a.m. – 12:00 m.', activity: 'Natación, Semillero Musical y Dimensión Corporal', tag: 'Integral', color: 'bg-coralSoft text-coral' },
        { time: '12:00 m. – 1:00 p.m.', activity: 'Almuerzo y convivencia', tag: 'Comunidad', color: 'bg-limeLight text-charcoal' },
        { time: '1:00 p.m. – 2:45 p.m.', activity: 'Art Class, investigación y preparación para Primaria', tag: 'Creatividad', color: 'bg-white text-charcoal border border-charcoal/15' }
      ]
    } as const;

    