'use strict';

(() => {
  /* ------------------------------------------------------------------------
     Multi-page Bilingual Dictionary (ES / EN)
     Voice: José Tovar — direct, honest, technically grounded, dryly sarcastic,
     explaining clearly how engineering choices help businesses without hype.
     ------------------------------------------------------------------------ */
  const COPY = {
    es: {
      navCases: 'Casos',
      navAi: 'IA',
      navBlog: 'Blog',
      navAbout: 'Sobre mí',
      navContact: 'Contacto',
      menuLabel: 'Menú',

      /* Home */
      heroTitle: 'Meto IA en sistemas que ya están en producción.<br>Y reviso lo que escribe.',
      heroDescription:
        'Desde 2011 arreglo y modernizo sistemas que sostienen operaciones reales. Ahora también integro modelos, agentes y servidores MCP, con una regla simple: nada de lo que escribe una IA sube a producción sin que un humano lo entienda y lo pruebe.',
      heroStack:
        'Trabajo con Java, Spring Boot, .NET, Node.js, Python, PostgreSQL y APIs REST para que las aplicaciones respondan sin caerse y los datos de la empresa se mantengan ordenados y disponibles.',
      casesTitle: 'Casos.',
      casesSubtitle:
        'Sistemas reales donde había que arreglar, conectar o construir sin detener la operación del negocio.<br>Sin adornos ni promesas raras: el problema, lo que se hizo y con qué tecnología se resolvió.',
      card0Meta: 'Chile, 2022–2023',
      card0Title: 'Canal B2B.',
      card1Meta: 'Argentina, 2022',
      card1Title: 'Licitaciones.',
      card2Meta: 'Azure, 2018',
      card2Title: 'Horas extras.',
      card3Meta: 'México, 2021',
      caseStack0: 'Java 8, JSP y APIs REST.',
      caseStack1: 'Spring Boot, React y PostgreSQL.',
      caseStack2: '.NET, Angular, SQL Server y Azure.',
      caseStack3: 'Laravel, Vue y MySQL.',
      viewAllCases: 'Ver todos los casos',

      /* Casos */
      casesPageTitle: 'Casos: qué había y cómo quedó.',
      casesPageLead:
        'Cada proyecto explica qué necesitaba el negocio, qué construí o corregí y qué herramientas se usaron. No muestro capturas privadas ni nombres de clientes porque la confidencialidad no es opcional.',
      casesRailTitle: 'Trabajo real, no demos de fin de semana',
      casesRailCopy:
        'Haz clic en cualquier caso para leer el detalle completo. Si un sistema ya factura y tiene usuarios encima, improvisar sale caro.',
      caseDetail1Title: 'Canal B2B de telecomunicaciones',
      caseDetail1Ctx:
        'El área comercial dependía de aplicaciones antiguas para vender y facturar, y cada cambio corría el riesgo de frenar la operación diaria.',
      caseDetail1Work:
        'Optimicé los componentes en Java 8 y JSP para que el sistema respondiera estable, integré APIs externas para evitar cargas manuales y acompañé el desarrollo de aplicaciones nuevas.',
      caseDetail2Title: 'Compras, licitaciones y subastas',
      caseDetail2Ctx:
        'Una plataforma transaccional donde varias áreas gestionaban compras, licitaciones y usuarios al mismo tiempo, necesitando que los datos coincidieran entre módulos.',
      caseDetail2Work:
        'Construí servicios backend en Spring Boot, vistas en React y APIs REST sobre PostgreSQL para que cada módulo consultara la misma fuente de verdad sin duplicar información.',
      caseDetail3Title: 'Control de horas extras',
      caseDetail3Ctx:
        'La empresa necesitaba registrar y aprobar horas extras sin depender de hojas de cálculo dispersas que nadie terminaba de cuadrar a fin de mes.',
      caseDetail3Work:
        'Desarrollé APIs REST en .NET conectadas a SQL Server con interfaz en Angular y despliegue en Azure, dejando el registro centralizado y fácil de auditar.',
      caseDetail4Title: 'Reconocimientos a empresas socialmente responsables',
      caseDetail4Ctx:
        'No existía ninguna plataforma. Había que armar desde cero el registro de perfiles, las postulaciones y el proceso de votación sin que el sitio cediera en fechas límite.',
      caseDetail4Work:
        'Construí el backend en Laravel, la interfaz en Vue y el modelo de datos en MySQL para sostener todo el flujo de postulación y votación de forma ordenada.',
      problemsTitle: 'Qué ataco.',
      problemsSubtitle:
        'Lo que suele romperse cuando un sistema crece durante años y nadie tuvo tiempo de ordenarlo.',
      prob1Title: 'Código antiguo que nadie quiere tocar',
      prob1Desc:
        'Aplicaciones en Java 8, JSP o .NET viejo donde un módulo entero depende de la memoria de una sola persona. Primero leo, documento qué hace y recién después cambio algo para que el negocio siga andando.',
      prob2Title: 'IA metida a las apuradas',
      prob2Desc:
        'Código generado que nadie revisó, prompts con datos sensibles de clientes y agentes con permisos de administrador porque «así funcionaba rápido». Reviso qué entra, qué sale y qué queda registrado.',
      prob3Title: 'Consultas que se congelan con el histórico',
      prob3Desc:
        'Reportes que tardan minutos porque la tabla creció y nadie puso índices ni separó consultas. Mido dónde se frena, corrijo la base de datos y el usuario vuelve a tener su información en segundos.',
      prob4Title: 'Deploys que dan terror los viernes',
      prob4Desc:
        'Subir cambios a mano, sin pruebas ni vuelta atrás, convierte cada ajuste en una apuesta. Armo despliegues automatizados con rollback para que actualizar la web no deje a tus clientes viendo un error.',
      prob5Title: 'Sistemas que no se hablan entre sí',
      prob5Desc:
        'El mismo cliente guardado distinto en tres bases y alguien copiando datos a mano. Defino contratos claros entre APIs para que la información de la empresa sea una sola y esté al alcance.',
      prob6Title: 'Equipos donde cada quien programa a su manera',
      prob6Desc:
        'Si cada desarrollador despliega distinto y nadie revisa el código del otro, el mantenimiento se vuelve caro. Pongo reglas simples de ramas y revisión que el equipo realmente pueda cumplir.',

      /* IA */
      aiPageTitle: 'IA aplicada, sin magia ni fe ciega.',
      aiPageLead:
        'Uso modelos, agentes y servidores MCP en sistemas reales cuando ahorran trabajo de verdad. Si la solución correcta es código normal o arreglar una tabla, te lo digo antes de que pagues tokens innecesarios.',
      ai1Title: 'Modelos dentro del trabajo diario',
      ai1Desc:
        'Conecto modelos por API a las herramientas que el equipo ya usa todos los días para clasificar texto libre, extraer datos de documentos o preparar borradores que luego una persona valida.',
      ai1Rule: 'Si la tarea pasa una vez al mes, no hace falta un modelo: un script simple cuesta menos y falla menos.',
      ai2Title: 'Agentes con permisos claros',
      ai2Desc:
        'Un agente solo recibe las herramientas mínimas para su trabajo, con registro de todo lo que ejecuta y confirmación humana antes de modificar datos reales o escribir hacia afuera.',
      ai2Rule: 'Darle permisos libres a un agente no es innovación, es agendar un incidente.',
      ai3Title: 'Servidores MCP',
      ai3Desc:
        'Conecto modelos con herramientas y datos internos mediante MCP, usando credenciales propias y accesos de solo lectura cuando la tarea no requiere modificar nada.',
      ai3Rule: 'Lo que el agente no puede leer, no puede filtrar por accidente.',
      ai4Title: 'Revisión del código generado',
      ai4Desc:
        'Un modelo escribe código en dos segundos, pero no responde cuando se cae la aplicación a las tres de la mañana. Reviso entradas, contratos, errores, dependencias, secretos y pruebas antes de subirlo.',
      ai5Title: 'Cuándo decir que no a la IA',
      ai5Desc:
        'Ningún prompt arregla un índice faltante en PostgreSQL, un modelo de datos mal armado ni un proceso que nadie dentro de la empresa sabe explicar.',
      ai5Rule: 'Cuando el problema se resuelve con ingeniería clásica y no con IA, lo digo directo.',
      guardrailsTitle: 'Qué datos nunca salen de tu entorno',
      guardrailsDesc:
        'Nunca envío a proveedores externos credenciales, claves ni secretos, tampoco datos personales de clientes sin autorización explícita ni código confidencial por contrato. Antes de conectar una API, reviso exactamente qué sale y qué conserva el proveedor.',
      aiQuoteShort: 'Rápido no es lo mismo que bien hecho.',
      aiHonestNote:
        'Todavía no publico un caso detallado de IA aplicada porque no voy a inventar uno para llenar espacio. Cuando tenga uno que pueda contarse sin romper confidencialidad, aparecerá aquí.',
      auditSectionTitle: 'Ejemplo de revisión.',
      auditSectionSubtitle:
        '«El modelo lo generó en tres segundos y funcionaba en mi computadora.» Aquí se ve por qué eso no alcanza para subirlo a producción.',
      chk1: 'Validación de entrada',
      chk2: 'Contratos',
      chk3: 'Manejo de errores',
      chk4: 'Dependencias',
      chk5: 'Secretos',
      chk6: 'Pruebas',
      auditBeforeLabel: 'Lo que propuso el modelo',
      auditBeforeBadge: 'Inseguro',
      auditBeforeNote:
        'Permite inyección SQL por concatenar el texto directo en la consulta, trae todas las columnas con SELECT *, no pone límite de filas y se rompe si falta el parámetro.',
      auditAfterLabel: 'Después de revisarlo',
      auditAfterBadge: 'Corregido',
      auditAfterNote:
        'Usa consulta parametrizada para cerrar la inyección, valida la entrada devolviendo error 400, pide solo las columnas necesarias y limita a 100 filas. Igual, sin pruebas automáticas todavía no pasa a producción.',

      /* Blog index */
      blogSectionTitle: 'Artículos.',
      blogSectionSubtitle:
        'Textos cortos sobre seguridad básica, cuándo no meter IA y qué reviso antes de aprobar código generado por un modelo.',
      blogDate: '6 de diciembre de 2026',
      art1Title: 'Cómo apliqué el OWASP Top 10 en este sitio',
      art1Excerpt:
        'Qué medidas de seguridad sí aplican en una web estática para evitar que inyecten scripts o roben sesiones, y qué cosas dependen del servidor o del usuario.',
      art2Title: 'Cuándo no usar IA',
      art2Excerpt:
        'Por qué un índice faltante en la base de datos no se arregla con un prompt y qué preguntas hacer antes de pagar por un modelo que no necesitas.',
      art3Title: 'Cómo audito el código que escribe un modelo',
      art3Excerpt:
        'La lista concreta que reviso antes de aprobar código escrito por una IA para que no rompa producción ni deje huecos de seguridad.',
      readMore: 'Leer artículo',
      blogManifestoTitle: 'Por qué escribo estas notas.',
      blogManifestoCopy:
        'Para que sepas exactamente cómo trabajo antes de escribirme. Si buscas a alguien que te diga que sí a todo y luego improvisamos sobre la marcha, mejor nos ahorramos el tiempo desde el principio.',
      topic1: 'OWASP Top 10',
      topic2: 'Revisión de código',
      topic3: 'Cabeceras CSP',
      topic4: 'Índices SQL',
      topic5: 'Servidores MCP',
      topic6: 'Cero dependencias',

      /* Sobre mí */
      aboutTitle: 'Sobre mí.',
      aboutSubtitle:
        'No prometo milagros ni te voy a decir que la inteligencia artificial arregla cualquier problema. Trabajo con lo que hay y te digo la verdad si algo no tiene sentido.',
      aboutP1:
        'Empecé en 2011 en soporte técnico en Venezuela arreglando sistemas administrativos en producción. Ahí aprendí lo más importante de este oficio: cuando una aplicación se cae, hay gente real que no puede facturar ni cerrar su día.',
      aboutP2:
        'Trabajo en remoto con equipos y empresas en Venezuela, Chile, Argentina, Ecuador, México y España. Desde 2017 lidero equipos técnicos pequeños, y prefiero mil veces revisar un pull request a tiempo que dar discursos motivacionales.',
      aboutP3:
        'Uso modelos y agentes todos los días para programar más rápido, pero eso me volvió todavía más estricto al revisar. Que una máquina escriba cincuenta líneas en dos segundos no te exime de entenderlas ni de probarlas.',
      aboutLeadShort:
        'En producción desde 2011, y coordinando equipos técnicos desde 2017. Me adapto al sistema que tengas en lugar de pedirte rehacer todo desde cero por capricho.',
      aboutStat1: 'Desde 2011',
      aboutStat2: 'En remoto',
      aboutRemoteCopy:
        'Trabajo desde Bogotá con equipos y empresas en Venezuela, Chile, Argentina, Ecuador, México y España.',
      aboutReviewHeadline: 'Trabajo con IA todos los días, no le creo a ciegas.',
      aboutMetaNote:
        'TSU en Informática por el Instituto Universitario San Francisco (IUSF) de Fe y Alegría. Español nativo, inglés B1.',
      timelineTitle: 'Trayectoria en producción',
      tl0Role: 'Desarrollador Full Stack y AI Engineer',
      tl0Year: '2023 – Actualidad',
      tl0Item1:
        '<strong>Entregas completas:</strong> desarrollo interfaces en React y backends en Python y Node.js con PostgreSQL, sacando nuevas funciones a producción sin depender de terceros.',
      tl0Item2:
        '<strong>Automatización con IA:</strong> integro modelos de lenguaje y herramientas personalizadas (skills y hooks) para revisar código automáticamente, prevenir errores y ahorrar horas en tareas repetitivas.',
      tl0Item3:
        '<strong>Despliegue seguro:</strong> administro servicios en AWS sobre Linux con Docker y CI/CD, protegiendo accesos con JWT y gestión aislada de secretos.',
      tl1: 'Canal B2B de telecomunicaciones en Chile, manteniendo y mejorando sistemas críticos en Java 8 y JSP.',
      tl2: 'Plataforma de compras, licitaciones y subastas en Argentina, con Spring Boot, React y PostgreSQL.',
      tl3: 'Plataforma de reconocimientos a empresas socialmente responsables en México, construida desde cero con Laravel, Vue y MySQL.',
      tl4: 'Sistema interno de control de horas extras con .NET, Angular, SQL Server y despliegue en Azure.',
      tl5Year: '2017 – Actualidad',
      tl5: 'Líder técnico: revisión de código, decisiones de arquitectura práctica y acompañamiento de equipos pequeños.',
      tl6: 'Soporte técnico de sistemas administrativos y control de inventario en Venezuela.',
      systemsHeading: 'Sistemas que toqué',
      sys1: 'Canal B2B Telecom',
      sys2: 'Licitaciones y subastas',
      sys3: 'Seguimiento de paquetes',
      sys4: 'Empresas responsables',
      sys5: 'Alquiler de vehículos',
      sys6: 'Gestión de citas',
      sys7: 'Control de horas extras',
      sys8: 'Tours, vuelos y hospedaje',
      sys9: 'Administrativos e inventario',
      work1Title: 'Primero entiendo el negocio',
      work1Desc:
        'No toco una línea de código sin saber para qué sirve el sistema, quién lo usa todos los días y qué cuesta que se detenga.',
      work2Title: 'Cambios chicos y verificables',
      work2Desc:
        'Prefiero avanzar paso a paso y probar cada ajuste. Si el código lo sugirió un modelo, se lee línea por línea antes de integrarlo.',
      work3Title: 'Orden para quien venga después',
      work3Desc:
        'Dejo el código documentado, las decisiones explicadas y al equipo entendiendo cómo funciona para que no dependan de mí para siempre.',
      stackTitle: 'Stack.',
      stackTier1: 'Uso todos los días',
      stackItems1:
        'Java, C#/.NET, PHP, JavaScript, TypeScript, SQL y Git. Con esto mantengo backends estables, consultas rápidas y un historial ordenado de cambios.',
      stackTier2: 'IA aplicada, a diario',
      stackItems2:
        'Modelos por API, agentes con permisos acotados, servidores MCP, auditoría de código generado y criterio para saber cuándo conviene no usar IA.',
      stackTier3: 'Cuando el proyecto lo pide',
      stackItems3:
        'Spring Boot, Node.js, Python, Laravel, Angular, Vue, React, APIs REST, GraphQL, MongoDB, Redis, Docker y CI/CD para que los despliegues sean repetibles y seguros.',
      stackTier4: 'Lo suficiente para no romperlo',
      stackItems4:
        'Azure, AWS, Kubernetes y Terraform. No soy especialista exclusivo en nube, pero administro servidores Linux, contenedores y secretos sin dejar puertas abiertas.',

      /* Contacto */
      contactTitle: '¿Algo se rompió o necesitas ordenarlo?',
      contactLead: 'Escríbeme directo. Del otro lado respondo yo, no un bot ni un formulario eterno.',
      contactStudioHeading: 'Cuéntame qué pasa con tu sistema.',
      contactHint:
        'Para darte una respuesta útil desde el primer correo, dime qué sistema tienen hoy, qué está fallando o qué necesitan construir y en qué plazo. Si no soy la persona indicada o lo que piden no tiene sentido técnico, te lo diré de frente.',
      contactLinkedInDesc: 'Historial laboral y perfil profesional de José Luis Tovar Fernández.',
      contactGitHubDesc: 'Código público, herramientas y repositorios que mantengo.',
      contactTzTitle: 'Zona horaria',
      contactTzDesc: 'Bogotá, Colombia (UTC-5). Trabajo en remoto con equipos de América y Europa.',
      contactLangTitle: 'Idiomas',
      contactLangDesc: 'Español nativo e inglés B1, suficiente para leer documentación técnica y trabajar en equipos distribuidos.',

      /* Footer & Lightbox */
      footerCopyright: '© 2027 José Tovar',
      footerEmail: 'Correo',
      caseContextLabel: 'Qué pasaba',
      caseWorkLabel: 'Qué hice',
      backToBlog: '← Volver al blog',
      otherArticles: 'Otros artículos',
      articleAuthorTitle: 'Escrito por José Tovar',
      articleAuthorCopy:
        'Desarrollador full stack desde 2011. Escribo sobre lo que realmente funciona en producción y lo que conviene evitar antes de perder tiempo y presupuesto.',

      cases: [
        {
          meta: 'Chile, 2022–2023',
          title: 'Canal B2B de telecomunicaciones',
          src: 'assets/card-canal-b2b.png',
          alt: 'Ilustración del caso Canal B2B de telecomunicaciones',
          context:
            'El área comercial dependía de aplicaciones antiguas para vender y facturar, y cada cambio corría el riesgo de frenar la operación diaria.',
          work:
            'Optimicé los componentes en Java 8 y JSP para que el sistema respondiera estable, integré APIs externas para evitar cargas manuales y acompañé el desarrollo de aplicaciones nuevas.',
          tags: 'Java 8, JSP y APIs REST.'
        },
        {
          meta: 'Argentina, 2022',
          title: 'Compras, licitaciones y subastas',
          src: 'assets/card-licitaciones.png',
          alt: 'Ilustración del caso Compras, licitaciones y subastas',
          context:
            'Una plataforma transaccional donde varias áreas gestionaban compras, licitaciones y usuarios al mismo tiempo, necesitando que los datos coincidieran entre módulos.',
          work:
            'Construí servicios backend en Spring Boot, vistas en React y APIs REST sobre PostgreSQL para que cada módulo consultara la misma fuente de verdad sin duplicar información.',
          tags: 'Spring Boot, React y PostgreSQL.'
        },
        {
          meta: 'Azure, 2018',
          title: 'Control de horas extras',
          src: 'assets/card-horas-extras.png',
          alt: 'Ilustración del caso Control de horas extras',
          context:
            'La empresa necesitaba registrar y aprobar horas extras sin depender de hojas de cálculo dispersas que nadie terminaba de cuadrar a fin de mes.',
          work:
            'Desarrollé APIs REST en .NET conectadas a SQL Server con interfaz en Angular y despliegue en Azure, dejando el registro centralizado y fácil de auditar.',
          tags: '.NET, Angular, SQL Server y Azure.'
        },
        {
          meta: 'México, 2021',
          title: 'Reconocimientos a empresas socialmente responsables',
          src: 'assets/card-reconocimientos.png',
          alt: 'Ilustración del caso Reconocimientos a empresas socialmente responsables',
          context:
            'No existía ninguna plataforma. Había que armar desde cero el registro de perfiles, las postulaciones y el proceso de votación sin que el sitio cediera en fechas límite.',
          work:
            'Construí el backend en Laravel, la interfaz en Vue y el modelo de datos en MySQL para sostener todo el flujo de postulación y votación de forma ordenada.',
          tags: 'Laravel, Vue y MySQL.'
        }
      ],

      /* Blog Article 1: OWASP Top 10 */
      owaspH1: 'Cómo apliqué el OWASP Top 10 en este sitio',
      owaspMeta: '6 de diciembre de 2026, por José Tovar',
      owaspP1:
        'Cuando alguien escucha «sitio estático» suele asumir que no hay nada que proteger porque no existe base de datos ni login. Es una verdad a medias, y las verdades a medias suelen terminar en problemas absurdos. Aunque una página solo entregue HTML, CSS y JavaScript, sigue ejecutándose en el navegador de quien la visita.',
      owaspH2_1: 'Qué sí se puede proteger (y cómo ayuda a quien navega)',
      owaspP2:
        'El objetivo de aplicar criterios de seguridad como el OWASP Top 10 en una web sencilla no es presumir siglas, sino garantizar que el visitante vea exactamente el contenido que publicaste y no un script colado por un tercero.',
      owaspLi1:
        '<strong>Política de seguridad de contenido (CSP):</strong> define desde qué orígenes puede cargarse código, estilos o imágenes. Si mañana alguien intenta inyectar un script externo no autorizado, el navegador lo bloquea antes de ejecutarlo.',
      owaspLi2:
        '<strong>Cero dependencias innecesarias:</strong> cada librería externa que agregas es código de otra persona corriendo en tu sitio. Usar HTML, CSS y JavaScript nativos reduce la superficie de ataque y hace que la página cargue rápido sin depender de servidores ajenos.',
      owaspLi3:
        '<strong>Cabeceras HTTP claras:</strong> configurar encabezados como X-Content-Type-Options, Referrer-Policy y enlaces externos con rel="noopener noreferrer" evita fugas innecesarias de contexto y secuestro de pestañas.',
      owaspLi4:
        '<strong>Sin cookies ni rastreadores ocultos:</strong> si no recolectas datos personales innecesarios, tampoco los expones. Menos datos guardados significa menos riesgo para el usuario y menos dolores de cabeza legales para la empresa.',
      owaspH2_2: 'Lo que un sitio estático no puede resolver por sí solo',
      owaspP3:
        'Aquí conviene ser honesto: las cabeceras HTTP y un HTML limpio no protegen el equipo infectado del visitante, no reemplazan la seguridad de tu cuenta en el proveedor de hosting ni te salvan si subes contraseñas o llaves privadas por error al repositorio.',
      owaspCallout:
        'La seguridad básica no requiere comprar herramientas caras: empieza por no subir basura, reducir dependencias y configurar bien el servidor que entrega tus archivos.',
      owaspH2_3: 'Por qué le importa esto a un negocio',
      owaspP4:
        'Un sitio corporativo o un portafolio con scripts rotos o inyectados daña la confianza en dos segundos. Mantener la arquitectura limpia hace que la web no se caiga, cargue rápido en cualquier conexión y no dependa de actualizar cincuenta paquetes cada semana para tapar fallas.',

      /* Blog Article 2: Cuándo no usar IA */
      noAiH1: 'Cuándo no usar IA',
      noAiMeta: '6 de diciembre de 2026, por José Tovar',
      noAiP1:
        'Últimamente parece que si un proyecto no tiene un chat con inteligencia artificial metido a la fuerza, no sirve. En la práctica he visto empresas gastar presupuesto integrando modelos de lenguaje para resolver problemas que se arreglaban en veinte minutos con una consulta SQL decente o una regla de negocio clara.',
      noAiH2_1: 'Un prompt no arregla una base de datos lenta',
      noAiP2:
        'Si un reporte financiero tarda cuatro minutos en abrir, el problema no se resuelve poniéndole un asistente conversacional encima para que «resuma los datos». El problema suele ser una tabla con millones de registros sin índices, consultas mal armadas o información duplicada en tres lados distintos. Arreglar el índice hace que la pantalla abra en dos segundos y cuesta cero en llamadas de API.',
      noAiH2_2: 'Tres señales claras de que no necesitas IA todavía',
      noAiLi1:
        '<strong>El proceso ni siquiera está definido:</strong> si dentro de la empresa nadie se pone de acuerdo en cómo se aprueba una factura o cómo se clasifica un reclamo, un modelo solo va a automatizar el desorden más rápido.',
      noAiLi2:
        '<strong>La tarea ocurre muy pocas veces:</strong> si algo se hace una vez al mes y toma diez minutos a una persona o a un script determinista, mantener una integración con IA sale más caro que el tiempo que ahorra.',
      noAiLi3:
        '<strong>Necesitas resultados 100 % exactos y repetibles:</strong> cálculos contables, reglas fiscales o validaciones estrictas se hacen con código tradicional. Los modelos predicen texto probable, no garantizan aritmética exacta por sí solos.',
      noAiCallout:
        'Si alguien te asegura que meter un modelo de lenguaje arregla datos desordenados, pregúntale quién va a pagar la factura mensual cuando el problema de fondo siga intacto.',
      noAiH2_3: 'Cuándo sí vale la pena integrarla',
      noAiP3:
        'La IA brilla cuando hay volumen repetitivo de texto desordenado: clasificar tickets entrantes, extraer campos de correos o PDFs variados y preparar borradores que luego revisa una persona. Ahí sí le devuelve horas reales al equipo y el retorno es evidente sin inventar números mágicos.',

      /* Blog Article 3: Cómo audito el código */
      auditH1: 'Cómo audito el código que escribe un modelo',
      auditMeta: '6 de diciembre de 2026, por José Tovar',
      auditP1:
        'Uso modelos de lenguaje todos los días y me ahorran horas de trabajo mecánico. El problema empieza cuando alguien copia lo que devolvió el chat, ve que no arrojó error en su pantalla y lo sube directo a producción. Los modelos escriben código convincente incluso cuando está mal hecho.',
      auditH2_1: 'Los seis puntos que reviso antes de aprobar un cambio',
      auditLi1:
        '<strong>Validación de entrada:</strong> qué pasa si el usuario envía un campo vacío, texto enorme o caracteres raros. Si el código asume que el dato siempre llega bien, tarde o temprano alguien lo rompe.',
      auditLi2:
        '<strong>Contratos de datos:</strong> confirmo que los nombres de campos, tipos y códigos de respuesta coincidan con lo que esperan el frontend y los demás servicios para no romper integraciones existentes.',
      auditLi3:
        '<strong>Manejo de errores:</strong> evito bloques vacíos que esconden fallas silenciosas y me aseguro de que, si algo falla, quede un registro útil sin exponer trazas internas al usuario final.',
      auditLi4:
        '<strong>Dependencias:</strong> los modelos a veces inventan librerías o sugieren paquetes abandonados para resolver algo que el lenguaje ya trae nativo. Menos dependencias significa menos fallos futuros.',
      auditLi5:
        '<strong>Secretos y permisos:</strong> ninguna clave fija en el código, ningún acceso más amplio del necesario y consultas siempre parametrizadas para cerrar inyecciones SQL.',
      auditLi6:
        '<strong>Pruebas reales:</strong> no basta con probar el caso feliz. Hay que verificar bordes, entradas inválidas y comprobar que no se rompió nada que ya funcionaba.',
      auditH2_2: 'Un ejemplo típico de lo que atrapa una revisión',
      auditP2:
        'Es muy común que un modelo sugiera armar una consulta SQL metiendo variables directo en el texto, pidiendo todas las columnas y sin límite de resultados. En una base chica de prueba parece funcionar perfecto; en producción abre una vulnerabilidad seria y puede tumbar la memoria del servidor si un cliente tiene miles de registros.',
      auditCallout:
        'La velocidad con la que se genera una función no sirve de nada si luego pasas dos días recuperando datos o explicándole a un cliente por qué el sistema dejó de responder.',
      auditH2_3: 'Qué gana la empresa con esta disciplina',
      auditP3:
        'El equipo aprovecha la velocidad de la IA para entregar funciones antes, pero sin convertir el sistema en una caja negra llena de parches. El código sigue siendo legible, seguro y mantenible por cualquier persona del equipo meses después.'
    },

    en: {
      navCases: 'Cases',
      navAi: 'AI',
      navBlog: 'Blog',
      navAbout: 'About',
      navContact: 'Contact',
      menuLabel: 'Menu',

      /* Home */
      heroTitle: 'I put AI into systems already in production.<br>And review what it writes.',
      heroDescription:
        'Since 2011 I have been fixing and modernizing software that keeps real operations running. Now I also integrate models, agents, and MCP servers under one rule: nothing written by AI reaches production until a human understands and tests it.',
      heroStack:
        'I work with Java, Spring Boot, .NET, Node.js, Python, PostgreSQL, and REST APIs so web apps stay online and company data stays organized and accessible.',
      casesTitle: 'Cases.',
      casesSubtitle:
        'Real systems where code had to be fixed, connected, or built without stopping daily business operations.<br>No buzzwords or tall tales: what the problem was, what I built, and which tools solved it.',
      card0Meta: 'Chile, 2022–2023',
      card0Title: 'B2B Channel.',
      card1Meta: 'Argentina, 2022',
      card1Title: 'Procurement.',
      card2Meta: 'Azure, 2018',
      card2Title: 'Overtime.',
      card3Meta: 'Mexico, 2021',
      caseStack0: 'Java 8, JSP, and REST APIs.',
      caseStack1: 'Spring Boot, React, and PostgreSQL.',
      caseStack2: '.NET, Angular, SQL Server, and Azure.',
      caseStack3: 'Laravel, Vue, and MySQL.',
      viewAllCases: 'View all cases',

      /* Casos */
      casesPageTitle: 'Cases: what was there and how it ended up.',
      casesPageLead:
        'Each project explains what the business needed, what I built or repaired, and the exact tools used. I never show private screenshots or client names because confidentiality is not optional.',
      casesRailTitle: 'Real work, not weekend demos',
      casesRailCopy:
        'Click any case to read the full breakdown. When a system is already handling live users and billing, improvising gets expensive fast.',
      caseDetail1Title: 'B2B Telecom Channel',
      caseDetail1Ctx:
        'Sales and billing teams relied on aging applications every day, and any careless change risked stalling daily operations.',
      caseDetail1Work:
        'I optimized Java 8 and JSP components so pages stayed responsive, connected external APIs to remove manual re-entry, and supported the rollout of new applications.',
      caseDetail2Title: 'Procurement, Tenders & Auctions',
      caseDetail2Ctx:
        'A transactional platform where multiple departments handled purchasing, tenders, and users simultaneously and needed numbers to match across modules.',
      caseDetail2Work:
        'I built Spring Boot backend services, React interfaces, and REST APIs over PostgreSQL so every module read from one reliable source of truth.',
      caseDetail3Title: 'Overtime Tracking System',
      caseDetail3Ctx:
        'The company needed to log and approve overtime hours without chasing scattered spreadsheets every month.',
      caseDetail3Work:
        'I built .NET REST APIs backed by SQL Server, an Angular frontend, and Azure deployment so records stayed centralized and easy to audit.',
      caseDetail4Title: 'CSR Recognition Platform',
      caseDetail4Ctx:
        'There was no existing system. Everything had to be built from scratch—profiles, nominations, and voting—without crashing near submission deadlines.',
      caseDetail4Work:
        'I built the Laravel backend, Vue interface, and MySQL data model to support the entire nomination and voting flow cleanly.',
      problemsTitle: 'What I fix.',
      problemsSubtitle:
        'The usual things that break after a system grows for years with no time left to clean it up.',
      prob1Title: 'Legacy code nobody wants to touch',
      prob1Desc:
        'Java 8, JSP, or older .NET apps where an entire module lives inside one person’s head. I read, document what it actually does, and only then touch it so the business keeps moving.',
      prob2Title: 'AI bolted on in a hurry',
      prob2Desc:
        'Generated code nobody read, prompts leaking client information, and agents given admin rights because it was faster. I inspect what goes in, what comes out, and what gets logged.',
      prob3Title: 'Queries that freeze as history grows',
      prob3Desc:
        'Reports taking minutes because tables grew and nobody added proper indexes or separated heavy queries. I measure the bottleneck, fix the database, and users get their data back in seconds.',
      prob4Title: 'Terrifying Friday deployments',
      prob4Desc:
        'Uploading files by hand with no tests or rollback turns every release into a gamble. I set up automated deployments with rollback so shipping an update does not leave customers staring at an error.',
      prob5Title: 'Systems that refuse to talk to each other',
      prob5Desc:
        'The same customer stored three different ways while someone copies rows manually. I define clear API contracts so company information stays consistent and easy to reach.',
      prob6Title: 'Teams without shared engineering habits',
      prob6Desc:
        'When every developer ships differently and nobody reviews code, maintenance gets slow and costly. I put simple branching and review rules in place that the team can actually keep up with.',

      /* IA */
      aiPageTitle: 'Applied AI, with zero magic tricks.',
      aiPageLead:
        'I use models, agents, and MCP servers in real systems when they genuinely save work. If plain code or fixing a database table is the better answer, I tell you before you waste money on tokens.',
      ai1Title: 'Models inside everyday tools',
      ai1Desc:
        'I wire API models into internal tools teams already open daily to classify messy text, extract fields from documents, and draft responses a human can quickly approve.',
      ai1Rule: 'If a task happens once a month, skip the model: a plain script costs less and breaks less.',
      ai2Title: 'Agents with strict permissions',
      ai2Desc:
        'An agent only gets the minimum tools required for its job, full logging of every action, and human confirmation before changing live records or sending anything outside.',
      ai2Rule: 'Giving an agent unrestricted access is not bold—it is scheduling an outage.',
      ai3Title: 'MCP Servers',
      ai3Desc:
        'I connect models to internal data and tools via MCP using dedicated credentials and read-only permissions whenever writing is unnecessary.',
      ai3Rule: 'What an agent cannot read, it cannot accidentally leak.',
      ai4Title: 'Auditing generated code',
      ai4Desc:
        'A model writes fifty lines in two seconds, then disappears when production breaks at three in the morning. I review inputs, contracts, error handling, dependencies, secrets, and tests before shipping.',
      ai5Title: 'Knowing when to say no to AI',
      ai5Desc:
        'No prompt fixes a missing PostgreSQL index, a broken schema, or a workflow nobody inside the company can explain.',
      ai5Rule: 'When the right fix is regular software engineering instead of AI, I say so plainly.',
      guardrailsTitle: 'Data that never leaves your environment',
      guardrailsDesc:
        'Credentials, keys, and secrets never go to external providers, nor do customer personal records without explicit agreement or contractually confidential code. Before connecting any API, I check what leaves and what the vendor retains.',
      aiQuoteShort: 'Fast is not the same as right.',
      aiHonestNote:
        'I have not published a full applied-AI case study yet because I refuse to invent one just to fill a page. Once a real engagement can be shared without breaking confidentiality, it will live here.',
      auditSectionTitle: 'Code review example.',
      auditSectionSubtitle:
        '“The model wrote it in three seconds and it ran on my laptop.” Here is why that is not enough for production.',
      chk1: 'Input validation',
      chk2: 'Contracts',
      chk3: 'Error handling',
      chk4: 'Dependencies',
      chk5: 'Secrets',
      chk6: 'Tests',
      auditBeforeLabel: 'What the model suggested',
      auditBeforeBadge: 'Unsafe',
      auditBeforeNote:
        'Allows SQL injection by interpolating raw input directly into the query, pulls every column with SELECT *, sets no row limit, and crashes if the parameter is missing.',
      auditAfterLabel: 'After review',
      auditAfterBadge: 'Fixed',
      auditAfterNote:
        'Uses a parameterized query to block injection, validates input with a 400 response, selects only needed columns, and caps output at 100 rows. Even then, it still needs tests before merging.',

      /* Blog index */
      blogSectionTitle: 'Articles.',
      blogSectionSubtitle:
        'Short technical notes on basic web security, when to skip AI, and what I check before approving model-generated code.',
      blogDate: 'December 6, 2026',
      art1Title: 'How I applied OWASP Top 10 on this site',
      art1Excerpt:
        'Which security measures actually matter on a static website to prevent script injection, and what still depends on your server or users.',
      art2Title: 'When not to use AI',
      art2Excerpt:
        'Why a missing database index cannot be fixed with a prompt, and what questions to ask before paying for a model you do not need.',
      art3Title: 'How I audit code written by a model',
      art3Excerpt:
        'The exact checklist I run before approving AI-written code so it does not break production or open security holes.',
      readMore: 'Read article',
      blogManifestoTitle: 'Why I write these notes.',
      blogManifestoCopy:
        'So you know how I think before emailing me. If you want someone who nods along to everything and improvises later, it is better for both of us to know early.',
      topic1: 'OWASP Top 10',
      topic2: 'Code review',
      topic3: 'CSP headers',
      topic4: 'SQL indexes',
      topic5: 'MCP servers',
      topic6: 'Zero dependencies',

      /* Sobre mí */
      aboutTitle: 'About me.',
      aboutSubtitle:
        'I do not promise miracles and I will not claim AI fixes every problem. I work with what you actually have and tell you honestly when an idea does not make technical sense.',
      aboutP1:
        'I started in 2011 doing technical support in Venezuela, fixing live administrative software. That taught me the most useful lesson in engineering: when an app goes down, real people cannot invoice or finish their workday.',
      aboutP2:
        'I work remotely with teams and businesses across Venezuela, Chile, Argentina, Ecuador, Mexico, and Spain. Since 2017 I have led small technical teams, and I would much rather review a pull request on time than give pep talks.',
      aboutP3:
        'I use models and agents every day to move faster, which only made me stricter during code reviews. Just because a machine writes fifty lines in two seconds does not free you from understanding and testing them.',
      aboutLeadShort:
        'In production since 2011, and leading small technical teams since 2017. I adapt to your existing system instead of asking you to rewrite everything from scratch for fun.',
      aboutStat1: 'Since 2011',
      aboutStat2: 'Remote work',
      aboutRemoteCopy:
        'Working from Bogotá with teams and companies across Venezuela, Chile, Argentina, Ecuador, Mexico, and Spain.',
      aboutReviewHeadline: 'I work with AI every day, not blindly.',
      aboutMetaNote:
        'Higher Technician in Computer Science from Instituto Universitario San Francisco (IUSF) de Fe y Alegría. Native Spanish, English B1.',
      timelineTitle: 'Production track record',
      tl0Role: 'Full Stack Developer & AI Engineer',
      tl0Year: '2023 – Present',
      tl0Item1:
        '<strong>End-to-end delivery:</strong> building React interfaces and Python and Node.js backends with PostgreSQL, shipping new features to production without depending on third parties.',
      tl0Item2:
        '<strong>AI automation:</strong> integrating language models and custom tools (skills and hooks) to review code automatically, prevent errors, and save hours on repetitive tasks.',
      tl0Item3:
        '<strong>Secure deployment:</strong> managing AWS services on Linux with Docker and CI/CD, protecting access with JWT and isolated secrets management.',
      tl1: 'B2B Telecom Channel in Chile, maintaining and improving critical systems in Java 8 and JSP.',
      tl2: 'Procurement, tenders, and auctions platform in Argentina, built with Spring Boot, React, and PostgreSQL.',
      tl3: 'CSR recognition platform in Mexico, built from scratch using Laravel, Vue, and MySQL.',
      tl4: 'Internal overtime tracking system built with .NET, Angular, SQL Server, and Azure deployment.',
      tl5Year: '2017 – Present',
      tl5: 'Tech Lead: code reviews, practical architecture decisions, and mentoring small engineering teams.',
      tl6: 'Technical support for administrative and inventory control systems in Venezuela.',
      systemsHeading: 'Systems I worked on',
      sys1: 'B2B Telecom Channel',
      sys2: 'Procurement & Auctions',
      sys3: 'Parcel Tracking',
      sys4: 'CSR Recognition',
      sys5: 'Vehicle Rentals',
      sys6: 'Appointment Scheduling',
      sys7: 'Overtime Control',
      sys8: 'Tours, Flights & Stays',
      sys9: 'Admin & Inventory',
      work1Title: 'Understand the business first',
      work1Desc:
        'I do not touch a line of code without knowing what the system does, who uses it daily, and what it costs when it stops.',
      work2Title: 'Small, verifiable changes',
      work2Desc:
        'I prefer moving step by step and testing every adjustment. If code came from a model, it gets read line by line before merging.',
      work3Title: 'Leave it clearer for the next person',
      work3Desc:
        'I document the code, write down decisions, and make sure the team understands how it works so they are not locked into depending on me.',
      stackTitle: 'Stack.',
      stackTier1: 'Used every day',
      stackItems1:
        'Java, C#/.NET, PHP, JavaScript, TypeScript, SQL, and Git. Enough to keep backends stable, queries fast, and change history clean.',
      stackTier2: 'Applied AI, daily',
      stackItems2:
        'API models, permission-scoped agents, MCP servers, AI code auditing, and clear judgment on when to skip AI altogether.',
      stackTier3: 'When the project calls for it',
      stackItems3:
        'Spring Boot, Node.js, Python, Laravel, Angular, Vue, React, REST APIs, GraphQL, MongoDB, Redis, Docker, and CI/CD so deployments stay repeatable and safe.',
      stackTier4: 'Enough not to break it',
      stackItems4:
        'Azure, AWS, Kubernetes, and Terraform. I am not a full-time cloud architect, but I manage Linux servers, containers, and secrets without leaving doors wide open.',

      /* Contacto */
      contactTitle: 'Did something break or need order?',
      contactLead: 'Email me directly. You get me on the other side, not a bot or a ten-page intake form.',
      contactStudioHeading: 'Tell me what is going on with your system.',
      contactHint:
        'To give you a straight answer from the first reply, let me know what system you have today, what is failing or needs to be built, and your timeline. If I am not the right fit or the idea makes no technical sense, I will tell you upfront.',
      contactLinkedInDesc: 'Work history and professional profile of José Luis Tovar Fernández.',
      contactGitHubDesc: 'Public code, tools, and repositories I maintain.',
      contactTzTitle: 'Timezone',
      contactTzDesc: 'Bogotá, Colombia (UTC-5). Remote work with teams across the Americas and Europe.',
      contactLangTitle: 'Languages',
      contactLangDesc: 'Native Spanish and English B1, comfortable reading technical docs and working with distributed teams.',

      /* Footer & Lightbox */
      footerCopyright: '© 2027 José Tovar',
      footerEmail: 'Email',
      caseContextLabel: 'What was happening',
      caseWorkLabel: 'What I did',
      backToBlog: '← Back to blog',
      otherArticles: 'Other articles',
      articleAuthorTitle: 'Written by José Tovar',
      articleAuthorCopy:
        'Full-stack developer since 2011. I write about what actually holds up in production and what is worth skipping before burning time and budget.',

      cases: [
        {
          meta: 'Chile, 2022–2023',
          title: 'B2B Telecom Channel',
          src: 'assets/card-canal-b2b.png',
          alt: 'Illustration for B2B Telecom Channel case',
          context:
            'Sales and billing teams relied on aging applications every day, and any careless change risked stalling daily operations.',
          work:
            'I optimized Java 8 and JSP components so pages stayed responsive, connected external APIs to remove manual re-entry, and supported the rollout of new applications.',
          tags: 'Java 8, JSP, and REST APIs.'
        },
        {
          meta: 'Argentina, 2022',
          title: 'Procurement, Tenders & Auctions',
          src: 'assets/card-licitaciones.png',
          alt: 'Illustration for Procurement, Tenders & Auctions case',
          context:
            'A transactional platform where multiple departments handled purchasing, tenders, and users simultaneously and needed numbers to match across modules.',
          work:
            'I built Spring Boot backend services, React interfaces, and REST APIs over PostgreSQL so every module read from one reliable source of truth.',
          tags: 'Spring Boot, React, and PostgreSQL.'
        },
        {
          meta: 'Azure, 2018',
          title: 'Overtime Tracking System',
          src: 'assets/card-horas-extras.png',
          alt: 'Illustration for Overtime Tracking System case',
          context:
            'The company needed to log and approve overtime hours without chasing scattered spreadsheets every month.',
          work:
            'I built .NET REST APIs backed by SQL Server, an Angular frontend, and Azure deployment so records stayed centralized and easy to audit.',
          tags: '.NET, Angular, SQL Server, and Azure.'
        },
        {
          meta: 'Mexico, 2021',
          title: 'CSR Recognition Platform',
          src: 'assets/card-reconocimientos.png',
          alt: 'Illustration for CSR Recognition Platform case',
          context:
            'There was no existing system. Everything had to be built from scratch—profiles, nominations, and voting—without crashing near submission deadlines.',
          work:
            'I built the Laravel backend, Vue interface, and MySQL data model to support the entire nomination and voting flow cleanly.',
          tags: 'Laravel, Vue, and MySQL.'
        }
      ],

      /* Blog Article 1: OWASP Top 10 */
      owaspH1: 'How I applied OWASP Top 10 on this site',
      owaspMeta: 'December 6, 2026, by José Tovar',
      owaspP1:
        'When people hear “static website,” they usually assume there is nothing to protect because there is no database or login. That is a half-truth, and half-truths tend to cause avoidable messes. Even a site serving plain HTML, CSS, and JavaScript still executes inside your visitor’s browser.',
      owaspH2_1: 'What you can protect (and why visitors benefit)',
      owaspP2:
        'Applying OWASP Top 10 principles on a small site is not about showing off security acronyms. It is about making sure visitors see what you published instead of an injected third-party script.',
      owaspLi1:
        '<strong>Content Security Policy (CSP):</strong> defines which origins are allowed to load scripts, styles, and images. If someone tries to inject an unauthorized script, the browser blocks it before execution.',
      owaspLi2:
        '<strong>Zero unnecessary dependencies:</strong> every external package you pull in is someone else’s code running on your site. Plain HTML, CSS, and JavaScript keep the attack surface tiny and make pages load fast without relying on outside servers.',
      owaspLi3:
        '<strong>Sensible HTTP headers:</strong> setting X-Content-Type-Options, Referrer-Policy, and rel="noopener noreferrer" on external links prevents accidental context leaks and tab hijacking.',
      owaspLi4:
        '<strong>No cookies or hidden trackers:</strong> if you do not collect unnecessary personal data, you cannot leak it. Less stored data means less risk for users and fewer legal headaches for a business.',
      owaspH2_2: 'What a static site cannot protect on its own',
      owaspP3:
        'Honesty matters here: clean HTML and strict headers will not protect a visitor’s infected laptop, will not replace securing your hosting account, and will not save you if you accidentally commit private keys into a public repository.',
      owaspCallout:
        'Basic security does not require expensive tooling. It starts by not shipping junk, trimming dependencies, and configuring the server that delivers your files properly.',
      owaspH2_3: 'Why this matters to a business',
      owaspP4:
        'A company site with broken or hijacked scripts destroys trust in seconds. Keeping the setup lean ensures the site stays online, loads quickly on any connection, and does not force weekly dependency fire drills.',

      /* Blog Article 2: When not to use AI */
      noAiH1: 'When not to use AI',
      noAiMeta: 'December 6, 2026, by José Tovar',
      noAiP1:
        'Lately it feels like a project does not count unless someone bolts an AI chat onto it. In practice, I have watched companies spend real budget wiring language models onto problems that took twenty minutes to fix with a decent SQL query or a clear business rule.',
      noAiH2_1: 'A prompt will not fix a slow database',
      noAiP2:
        'If a financial report takes four minutes to load, putting a conversational assistant on top to “summarize the numbers” fixes nothing. Usually the culprit is a multi-million-row table missing an index, a poorly written query, or data duplicated in three places. Adding the right index brings the screen down to two seconds and costs zero in API calls.',
      noAiH2_2: 'Three clear signs you do not need AI yet',
      noAiLi1:
        '<strong>The workflow itself is undefined:</strong> if nobody inside the company agrees on how an invoice gets approved or how tickets are categorized, a model will only automate the confusion faster.',
      noAiLi2:
        '<strong>The task barely repeats:</strong> if something happens once a month and takes a person or a deterministic script ten minutes, maintaining an AI integration costs more than the time it saves.',
      noAiLi3:
        '<strong>You need 100% repeatable precision:</strong> accounting math, tax rules, and strict validations belong in deterministic code. Language models predict likely text; they do not guarantee exact arithmetic on their own.',
      noAiCallout:
        'If someone tells you a language model will magically fix disorganized data, ask them who is paying the monthly bill while the root problem sits untouched.',
      noAiH2_3: 'When AI actually earns its keep',
      noAiP3:
        'AI shines when there is repetitive volume of messy text: sorting incoming support tickets, pulling fields out of inconsistent emails or PDFs, and drafting responses a human reviews. That gives real hours back to the team without needing invented projections.',

      /* Blog Article 3: Auditing AI code */
      auditH1: 'How I audit code written by a model',
      auditMeta: 'December 6, 2026, by José Tovar',
      auditP1:
        'I use language models every day and they save hours of repetitive typing. Trouble starts when someone pastes chat output, sees no error on their laptop, and pushes straight to production. Models write very confident-looking code even when it is wrong.',
      auditH2_1: 'The six things I check before approving a change',
      auditLi1:
        '<strong>Input validation:</strong> what happens if a user sends an empty field, huge text, or unexpected characters. Code that assumes clean inputs always breaks eventually.',
      auditLi2:
        '<strong>Data contracts:</strong> verifying field names, types, and response codes still match what the frontend and neighboring services expect so nothing breaks downstream.',
      auditLi3:
        '<strong>Error handling:</strong> removing empty catch blocks that hide silent failures and making sure real errors log useful context without leaking stack traces to users.',
      auditLi4:
        '<strong>Dependencies:</strong> models sometimes hallucinate packages or pull abandoned libraries for tasks the language handles natively. Fewer packages mean fewer surprises later.',
      auditLi5:
        '<strong>Secrets and permissions:</strong> no hardcoded credentials, no broader access than necessary, and always parameterized queries to prevent SQL injection.',
      auditLi6:
        '<strong>Real tests:</strong> testing only the happy path is not enough. Edge cases, invalid inputs, and regression checks prove existing features still work.',
      auditH2_2: 'A classic bug caught during review',
      auditP2:
        'Models routinely suggest building a SQL query by dropping variables straight into a string, selecting every column, and omitting a row limit. On a tiny local test database it looks fine; in production it opens an injection hole and can exhaust server memory when a customer has thousands of records.',
      auditCallout:
        'Generating a function in three seconds saves nothing if you later spend two days recovering data or explaining to a client why the application went down.',
      auditH2_3: 'What the business gets out of this discipline',
      auditP3:
        'The team gets the speed benefit of AI to ship features sooner without turning the codebase into an unmaintainable black box. Months later, anyone on the team can still read, trust, and maintain it.'
    }
  };

  let currentLang = 'es';
  try {
    const saved = window.localStorage.getItem('guajilodev-lang');
    if (saved === 'en' || saved === 'es') currentLang = saved;
  } catch {
    // Ignore storage restrictions
  }
  let activeCaseIndex = 0;

  /* ------------------------------------------------------------------------
     Fallback light-dismiss for browsers without native <dialog closedby>
     ------------------------------------------------------------------------ */
  function attachDialogLightDismissFallback(dialog) {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const clickedInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!clickedInside) {
        dialog.close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Language Switcher (ES | EN) persisted across pages
     ------------------------------------------------------------------------ */
  const langButtons = document.querySelectorAll('[data-lang]');

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    try {
      window.localStorage.setItem('guajilodev-lang', currentLang);
    } catch {
      // Ignore storage restrictions
    }

    const dict = COPY[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key in dict) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (key in dict) el.innerHTML = dict[key];
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (lightboxDialog && lightboxDialog.open) {
      renderCaseItem(activeCaseIndex);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     Case Lightbox Modal (shared on index.html & casos.html)
     ------------------------------------------------------------------------ */
  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxContext = document.getElementById('lightboxContext');
  const lightboxWork = document.getElementById('lightboxWork');
  const lightboxTags = document.getElementById('lightboxTags');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  function renderCaseItem(index) {
    if (!lightboxDialog) return;
    const items = COPY[currentLang].cases;
    activeCaseIndex = (index + items.length) % items.length;
    const item = items[activeCaseIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxMeta.textContent = item.meta;
    lightboxTitle.textContent = item.title;
    lightboxContext.textContent = item.context;
    lightboxWork.textContent = item.work;
    lightboxTags.textContent = item.tags;
  }

  function openLightbox(index) {
    if (!lightboxDialog) return;
    renderCaseItem(index);
    lightboxDialog.showModal();
  }

  document.querySelectorAll('[data-gallery-index]').forEach((card) => {
    const idx = Number(card.dataset.galleryIndex || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxDialog && lightboxPrev && lightboxNext) {
    lightboxPrev.addEventListener('click', () => renderCaseItem(activeCaseIndex - 1));
    lightboxNext.addEventListener('click', () => renderCaseItem(activeCaseIndex + 1));

    lightboxDialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        renderCaseItem(activeCaseIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderCaseItem(activeCaseIndex + 1);
      }
    });
  }

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll('dialog').forEach(attachDialogLightDismissFallback);

  if (currentLang !== 'es') {
    applyLanguage(currentLang);
  }

  /* ------------------------------------------------------------------------
     Responsive Site Navigation (Native Popover + ResizeObserver `is-wide`)
     ------------------------------------------------------------------------ */
  function initResponsiveNav() {
    const header = document.querySelector('.site-header');
    const headerInner = header ? header.querySelector('.header-inner') : null;
    const menuBtn = header ? header.querySelector('.menu-button') : null;
    const menuList = document.getElementById('site-menu');
    if (!header || !headerInner || !menuBtn || !menuList) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    let lastHeaderWidth = 0;
    let fallbackOpen = false;

    function syncExpanded(open) {
      menuBtn.setAttribute('aria-expanded', String(Boolean(open)));
    }

    function setFallbackState(open) {
      fallbackOpen = Boolean(open);
      menuList.classList.toggle('is-fallback-open', fallbackOpen);
      menuList.classList.toggle('is-fallback-closed', !fallbackOpen);
      syncExpanded(fallbackOpen);
    }

    if (supportsPopover) {
      menuList.addEventListener('toggle', (event) => {
        syncExpanded(event.newState === 'open');
      });
    } else {
      menuBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        if (header.classList.contains('is-wide')) return;
        setFallbackState(!fallbackOpen);
      });
      document.addEventListener('click', (event) => {
        if (!fallbackOpen) return;
        if (!menuList.contains(event.target) && !menuBtn.contains(event.target)) {
          setFallbackState(false);
        }
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && fallbackOpen) {
          setFallbackState(false);
          menuBtn.focus();
        }
      });
    }

    function measureAndLayout(force) {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains('is-wide');
      if (!force && !wasWide && currentWidth <= lastHeaderWidth) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasPopoverOpen = supportsPopover && menuList.hasAttribute('popover') && menuList.matches(':popover-open');

      header.classList.add('is-measuring');
      menuList.removeAttribute('popover');
      menuList.classList.remove('is-fallback-open', 'is-fallback-closed');
      header.classList.add('is-wide');

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth && window.innerWidth >= 820;

      if (fitsInline) {
        header.classList.add('is-wide');
        menuList.removeAttribute('popover');
        syncExpanded(false);
        fallbackOpen = false;
      } else {
        header.classList.remove('is-wide');
        if (supportsPopover) {
          menuList.setAttribute('popover', 'auto');
          if (wasPopoverOpen) {
            try {
              menuList.showPopover();
            } catch {
              // Ignore if already open
            }
          }
          syncExpanded(menuList.matches(':popover-open'));
        } else {
          setFallbackState(fallbackOpen);
        }
      }

      window.requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    }

    measureAndLayout(true);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => measureAndLayout(false));
      ro.observe(header);
      ro.observe(menuList);
    } else {
      window.addEventListener('resize', () => measureAndLayout(true), { passive: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measureAndLayout(true));
    }

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.requestAnimationFrame(() => measureAndLayout(true));
      });
    });
  }

  initResponsiveNav();

  /* ------------------------------------------------------------------------
     Animated 3D Depth-of-Field Glowing Blue Network Nodes (Home Hero)
     ------------------------------------------------------------------------ */
  function initNetworkNodes() {
    const canvas = document.getElementById('networkNodesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 620;
    const H = 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.scale(dpr, dpr);

    let seed = 4217;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    const NODE_COUNT = 64;
    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const t = i / (NODE_COUNT - 1);
      const bandX = 110 + t * 420 + (rand() - 0.5) * 210;
      const bandY = 530 - t * 410 + Math.sin(t * Math.PI * 2.2) * 75 + (rand() - 0.5) * 180;
      const z = rand();
      nodes.push({
        baseX: Math.max(40, Math.min(W - 40, bandX)),
        baseY: Math.max(45, Math.min(H - 45, bandY)),
        x: bandX,
        y: bandY,
        z,
        phaseX: rand() * Math.PI * 2,
        phaseY: rand() * Math.PI * 2,
        speedX: 0.25 + rand() * 0.42,
        speedY: 0.22 + rand() * 0.38,
        ampX: 12 + rand() * 20,
        ampY: 10 + rand() * 18
      });
    }

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.addEventListener(
        'pointermove',
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
          targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        },
        { passive: true }
      );
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function drawNode(n) {
      const blur = Math.abs(n.z - 0.52);
      const isSharp = blur < 0.2;

      if (isSharp) {
        const haloR = 11 + (1 - blur / 0.2) * 5;
        const g = ctx.createRadialGradient(n.x, n.y, 0.5, n.x, n.y, haloR);
        g.addColorStop(0, 'rgba(235, 250, 255, 0.95)');
        g.addColorStop(0.28, 'rgba(92, 198, 255, 0.65)');
        g.addColorStop(0.65, 'rgba(32, 118, 224, 0.18)');
        g.addColorStop(1, 'rgba(10, 44, 108, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f2fbff';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const radius = 9 + blur * 26;
        const peakAlpha = Math.max(0.22, 0.62 - blur * 0.65);
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius);
        g.addColorStop(0, `rgba(116, 206, 255, ${peakAlpha.toFixed(2)})`);
        g.addColorStop(0.42, `rgba(42, 134, 232, ${(peakAlpha * 0.58).toFixed(2)})`);
        g.addColorStop(1, 'rgba(12, 54, 132, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function render(now, animate) {
      const t = now * 0.001;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const depthShift = (n.z - 0.5) * 1.4;
        n.x = n.baseX + Math.sin(t * n.speedX + n.phaseX) * n.ampX + mouseX * depthShift;
        n.y = n.baseY + Math.cos(t * n.speedY + n.phaseY) * n.ampY + mouseY * depthShift;
      }

      const maxDist = 148;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dz = Math.abs(a.z - b.z);
          if (dz > 0.36) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDist) continue;

          const avgBlur = (Math.abs(a.z - 0.52) + Math.abs(b.z - 0.52)) * 0.5;
          const proximity = 1 - dist / maxDist;
          const depthFactor = Math.max(0.2, 1 - avgBlur * 1.45);
          const alpha = proximity * depthFactor * 0.58;

          ctx.strokeStyle =
            avgBlur < 0.22
              ? `rgba(110, 206, 255, ${alpha.toFixed(3)})`
              : `rgba(48, 138, 228, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = avgBlur < 0.22 ? 1.05 : 1.75;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const sorted = nodes.slice().sort((a, b) => a.z - b.z);
      for (let i = 0; i < sorted.length; i++) {
        drawNode(sorted[i]);
      }

      if (animate) {
        window.requestAnimationFrame((ts) => render(ts, true));
      }
    }

    render(0, !prefersReducedMotion);
  }

  initNetworkNodes();

  /* ------------------------------------------------------------------------
     Subtle hero backdrop parallax on desktop scroll (respects reduced motion)
     ------------------------------------------------------------------------ */
  const heroImg = document.querySelector('.hero-backdrop-img');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroImg && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.12, 90);
          heroImg.style.transform = `scale(1.02) translate3d(0, ${offset}px, 0)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
})();
