// Edita aquí la misión. Para jugar sin fotografía deja photo en ''.
const MISSION = (() => {
  const agent = 'Gasti';
  const friend = 'Charly';
  const partner = 'Luli';
  const participants = ['Chano', 'Mary', 'Candela', 'Guille', 'Casandra', 'Meli', partner, friend, agent];
  const suspects = participants.filter(name => name !== agent);
  const filename = 'identidad_oculta.js';
  const remote = 'REMOTO';

  return {
    agent, friend, partner, participants, suspects,
    photo: './assets/fotoCharlyYO.jpeg',
    photoPosition: 'right 53%',
    date: '24.12.2026',
    caseId: 'SS-2026-009',
    timing: { boot: 1550, guard: 285, errorScan: 470, execute: 750, reverse: 1250, link: 950, reveal: 3080, confetti: 4700 },
    boot: [
      'INITIALIZING SECRET SANTA PROTOCOL',
      'CONNECTING TO NORTH POLE SERVERS',
      'SCANNING FAMILY DATABASE',
      `${participants.length} PARTICIPANTS DETECTED`,
      `${suspects.length} POTENTIAL SUSPECTS`,
      'SECURE CONNECTION ESTABLISHED'
    ],
    ui: {
      agency: 'Santa Claus Intelligence Agency', protocol: 'Secret Santa', subtitle: 'Identity Protocol',
      secure: 'Conexión segura', soundOn: 'Activar sonido', soundOff: 'Silenciar sonido', noSound: 'Sonido no disponible',
      file: 'Expediente', suspects: 'Sospechosos', identity: 'Identidad', classified: 'Clasificada',
      level: 'Amenaza', threat: 'Navideño', read: 'Leer en voz alta', start: 'Iniciar protocolo',
      test: 'Prueba', evidence: 'Evidencias', progress: 'Progreso de la misión',
      clue: 'Pista', unlocked: 'desbloqueada', hint: 'Solicitar pista', retry: 'Vuelve a intentarlo',
      next: 'Continuar investigación', identify: 'Iniciar identificación final',
      folder: 'Archivos interceptados', signal: 'Señal interceptada', alphabet: 'Alfabeto de 26 letras · Sin Ñ',
      database: 'Base de sospechosos', matching: 'Analizando', comparison: 'Coincidencia',
      completed: 'Misión completada', gift: 'Regalo desbloqueado', replay: 'Reiniciar experiencia'
    },
    welcome: {
      greeting: 'Bienvenido, agente',
      briefing: [
        'Nuestros sistemas han detectado un regalo de procedencia desconocida.',
        'Tu misión es descubrir la identidad del responsable de esta operación.',
        'Dispones de **cuatro pruebas** para resolver el caso.'
      ],
      rule: 'Por motivos de seguridad nacional navideña, deberás leer todas las instrucciones, pistas y mensajes del sistema **en voz alta** ante los presentes.',
      remark: 'Confiamos en tus capacidades. Aunque todavía no tenemos pruebas de ellas.'
    },
    tests: [
      {
        type: 'files', title: 'Acceso a archivos interceptados',
        prompt: [
          'Hemos interceptado varios documentos pertenecientes a los miembros de esta organización familiar.',
          'Entre ellos se encuentra un **archivo JavaScript** que podría revelar información sobre el sospechoso. Localízalo.'
        ],
        choices: ['Chano_manual_del_asado.pdf', 'Guille_el_cordobes.mp4', 'Mary_jornada_laboral_4_dias.txt', 'Candela_como_no_gastar_dinero.xlsx', filename],
        answer: filename,
        errors: {
          'Chano_manual_del_asado.pdf': 'Archivo irrelevante. Contiene 847 páginas sobre cómo hacer un asado. El departamento de inteligencia sigue sin comprender por qué necesita tantas.',
          'Guille_el_cordobes.mp4': 'Archivo irrelevante. Contenido relacionado con fútbol y asuntos de jurisdicción cordobesa.',
          'Mary_jornada_laboral_4_dias.txt': 'Acceso denegado. Este departamento no opera los viernes. Inténtelo de lunes a jueves.',
          'Candela_como_no_gastar_dinero.xlsx': 'Archivo protegido. La propietaria ha solicitado una comisión por cada intento de acceso. Operación cancelada por rata.'
        },
        help: [
          `¿En serio, ${agent}? Estábamos buscando un archivo JavaScript. Tiene extensión .js.`,
          `Pulsa **${filename}**.`,
          'La central empieza a cuestionar seriamente tu contratación.'
        ],
        logs: ['FILE EXECUTED SUCCESSFULLY', 'PROFESSIONAL PROFILE IDENTIFIED', 'EVIDENCE STORED'],
        finding: 'El sospechoso no solo es aficionado a la informática. También **se dedica profesionalmente a ella**.',
        summary: 'Dedicación profesional a la informática.',
        icon: 'code'
      },
      {
        type: 'signal', title: 'Descifrado de comunicaciones',
        prompt: [
          'Hemos interceptado una comunicación del sospechoso.',
          'Sin embargo, el mensaje ha llegado **invertido** durante la transmisión. Restablece el orden correcto para descifrarlo.'
        ],
        choices: [remote, 'REGALO', 'REINICIO'],
        answer: remote,
        errors: {
          REGALO: 'Error de descifrado. La central recomienda leer de derecha a izquierda, no inventarse palabras.',
          REINICIO: 'Resultado incorrecto. Estamos empezando a entender por qué la misión incluía un botón de ayuda.'
        },
        help: [
          'Nuestros servidores no estaban preparados para semejante nivel de dificultad intelectual.',
          `Es una palabra escrita al revés, ${agent}. La respuesta es **${remote}**.`,
          'Respira. Todavía quedan dos pruebas.'
        ],
        logs: ['PHYSICAL PRESENCE: NOT DETECTED', 'REMOTE CONNECTION: ACTIVE', 'VIDEO CHANNEL: ESTABLISHED'],
        finding: 'El sospechoso no se encuentra físicamente en esta sala. Nuestros sistemas indican que está **conectado mediante videollamada**.',
        extra: 'La distancia no ha impedido que esta operación navideña se lleve a cabo.',
        summary: 'Presencia mediante conexión remota.',
        icon: 'video'
      },
      {
        type: 'links', title: 'Análisis de vínculos personales',
        prompt: [
          'La investigación ha detectado que el sospechoso mantiene un **vínculo sentimental** con una de las personas presentes.',
          'Su identidad ha sido cifrada mediante un código numérico. Cada número representa la **posición de una letra** en el alfabeto.'
        ],
        alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        choices: ['Mary', 'Candela', 'Meli', partner],
        answer: partner,
        errors: {
          Mary: 'Vínculo no confirmado. La central recomienda consultar el abecedario antes de iniciar una crisis familiar.',
          Candela: 'Coincidencia insuficiente. No queremos provocar problemas de pareja esta noche.',
          Meli: 'Vínculo no confirmado. La central recomienda consultar el abecedario antes de iniciar una crisis familiar.'
        },
        help: [
          `Atención: la central ha decidido suspender temporalmente las pruebas de inteligencia del agente ${agent}.`,
          `**${partner.toUpperCase()}, ${agent}. ${partner.toUpperCase()}.** Si necesitas otra pista después de esto, tendremos que llamar a un adulto responsable.`
        ],
        logs: ['PERSONAL LINK FOUND', 'RELATIONSHIP CONFIRMED', 'EVIDENCE STORED'],
        finding: `Vínculo sentimental confirmado. La pareja del sospechoso es **${partner}**.`,
        extra: `${partner} queda bajo investigación como posible cómplice de esta operación. De momento, no se presentarán cargos.`,
        summary: `Vínculo sentimental con ${partner}.`,
        icon: 'link'
      },
      {
        type: 'suspects', title: 'Protocolo de identificación final',
        prompt: [
          `Agente ${agent}, hemos recopilado información suficiente. Analiza las pruebas obtenidas e **identifica al responsable** de este regalo.`,
          'El destino de la Navidad depende de ti. Bueno, tampoco tanto.'
        ],
        choices: suspects,
        answer: friend,
        errors: {
          Chano: 'Sospechoso descartado. Todas sus operaciones recientes están relacionadas con el asado. No se descarta que esté pensando en carne ahora mismo.',
          Mary: 'Sospechosa descartada. La investigación de su jornada laboral continúa abierta. Se retomará el lunes, evidentemente.',
          Candela: 'Sospechosa descartada. El departamento financiero considera altamente improbable una operación que implique gastar dinero.',
          Guille: 'Sospechoso descartado. Las autoridades cordobesas han confirmado su coartada futbolística.',
          Casandra: 'Sospechosa descartada. No existen coincidencias suficientes con el perfil investigado.',
          Meli: 'Sospechosa descartada. Las pruebas recopiladas no coinciden con su identidad.',
          [partner]: 'Sospechosa descartada. Su participación como posible cómplice no la convierte en autora de la operación.'
        },
        help: [
          '**ERROR CRÍTICO: AGENTE NO RESPONDE.**',
          `${agent}, tenemos tres pistas: es informático. Está en videollamada. Su pareja es ${partner}.`,
          `Si todavía no sabes quién es, recomendamos reiniciar al agente. La respuesta es **${friend}**.`
        ]
      }
    ],
    scan: ['ANALYZING TARGET...', 'CROSS-REFERENCING EVIDENCE...', 'MATCH FOUND', 'IDENTITY VERIFIED', 'CONFIDENCE LEVEL: 100%', 'CLASSIFIED FILE UNLOCKED'],
    profile: {
      confirmed: 'Identidad confirmada', stamp: 'Desclasificado',
      fields: [
        ['Nombre en clave', friend], ['Especialidad', 'Informática'],
        ['Método de asistencia', 'Conexión remota'], ['Cómplice potencial', partner],
        ['Nivel de peligrosidad', 'Friki certificado'], ['Estado de la misión', 'Regalo entregado']
      ]
    },
    report: {
      title: `Informe del agente ${agent}`,
      tests: 'Pruebas', hints: 'Pistas solicitadas', errors: 'Errores',
      ranks: [
        ['Agente de élite', 'Contra todo pronóstico, ha demostrado capacidades intelectuales suficientes. La central está gratamente sorprendida.'],
        ['Agente operativo', 'Rendimiento aceptable. Se recomienda no confiarse demasiado.'],
        ['Agente en prácticas', 'Necesita supervisión, pero todavía podemos trabajar con él.'],
        ['Agente bajo supervisión', 'La central ha abierto una investigación sobre el proceso de selección de personal.'],
        ['Becario del Polo Norte', 'Cuatro pruebas. Cuatro pistas. Papá Noel ha decidido mantenerte en plantilla únicamente por motivos navideños.']
      ]
    },
    letter: {
      title: 'Mensaje personal',
      paragraphs: [
        `**¡Enhorabuena, ${agent}!**`,
        'Has conseguido resolver el expediente y descubrir quién es tu amigo invisible.',
        'Podría haber escrito una adivinanza en un papel como una persona normal, pero los dos sabemos que eso habría sido demasiado fácil.',
        'Aunque este año me haya tocado estar en remoto, no quería perderme la oportunidad de hacer algo diferente.',
        'Espero que te guste mucho el regalo.',
        '**¡Feliz Navidad!**'
      ],
      instruction: `Agente ${agent}: mira ahora a la pantalla de la videollamada.`,
      reaction: 'El responsable de esta operación está esperando tu reacción.'
    }
  };
})();
