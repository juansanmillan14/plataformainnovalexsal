// Arquitectura normativa completa de la Línea de Tiempo y los 4 Protocolos de la Acordada 14565
// Poder Judicial de Salta — Nuevo Código Procesal Penal (Texto Ordenado Ley 8520, act. Mayo 2026)

export const PROCEDURAL_ROUTES = [
  {
    id: 'ordinario-detenido',
    name: 'Proceso Ordinario (Con Detenido)',
    badge: 'Ruta Crítica · Plazos en Horas',
    description: 'Recorrido completo con persona privada de libertad: desde la orden de detención o flagrancia hasta el juicio oral, impugnación y ejecución penal.',
    stepIds: ['step-1', 'step-2', 'step-3', 'step-4', 'step-5', 'step-6', 'step-7', 'step-8', 'step-9', 'step-10', 'step-11', 'step-12', 'step-13', 'step-14']
  },
  {
    id: 'ordinario-libertad',
    name: 'Proceso Ordinario (En Libertad)',
    badge: 'Audiencias a Pedido de Parte',
    description: 'Trámite sin privación de libertad: la OfiJu Jui no fija audiencias sin pedido expreso de las partes (Art. 50 CPP y Anexo II Art. 23).',
    stepIds: ['step-1', 'step-4', 'step-5', 'step-6', 'step-7', 'step-8', 'step-9', 'step-10', 'step-11', 'step-12', 'step-13', 'step-14']
  },
  {
    id: 'abreviado-directo',
    name: 'Salidas Alternativas, Juicio Abreviado y Directo',
    badge: 'Arts. 3, 14, 16, 379–384 CPP',
    description: 'Interpelación obligatoria al inicio de cada audiencia: conciliación, mediación, suspensión a prueba, juicio directo en imputación o abreviado hasta 5 días post apertura.',
    stepIds: ['step-1', 'step-3', 'step-4', 'step-7', 'step-8-abrev', 'step-12', 'step-14']
  },
  {
    id: 'complejo-jurados',
    name: 'Causas Complejas y Juicio por Jurados',
    badge: 'Art. 398–399 CPP · Ley 8478',
    description: 'Extensión y duplicación de plazos procesales (6 años proceso, 2+1 años IPP), sorteos de jueces sustitutos (>20 días) y traspaso a OfiJu Jur.',
    stepIds: ['step-1', 'step-3', 'step-4', 'step-5', 'step-6', 'step-7', 'step-8', 'step-9-jurado', 'step-10', 'step-11', 'step-12', 'step-13', 'step-14']
  }
];

export const TIMELINE_STEPS = [
  {
    id: 'step-1',
    order: 1,
    phase: 'Etapa I · Inicio y Garantías (OfiJu Gar)',
    phaseKey: 'garantias',
    ofiju: 'OFIJU_GAR',
    ofijuLabel: 'OfiJu Gar (Anexo I)',
    title: 'Apertura de Carpeta Judicial Digital (CJD) y Medidas Urgentes',
    shortDeadline: 'Inmediato / ≤ 24 hs',
    deadlineId: '24h-audiencia-unilateral',
    normativa: 'Ac. 14565 Anexo I (Arts. 2, 4, 19, 25–27) · Art. 199 CPP',
    summary: 'Ante la primera solicitud jurisdiccional se abre la CJD con número único obligatorio para todo el proceso. Si el fiscal requiere allanamiento o comprobación directa urgente en turno telefónico, la audiencia unilateral se fija en máximo 24 hs.',
    actions: [
      'Apertura de la CJD con número único de identificación obligatorio en todas las instancias (Anexo I, Art. 2).',
      'Declaración jurada de partes intervinientes y datos de contacto (domicilio, teléfono, email) para notificaciones válidas (Art. 4).',
      'En urgencias del turno telefónico: registro inmediato en sistema; si cae el sistema, comunicación expedita a OfiJu Eje (Art. 19).',
      'Comprobaciones directas urgentes (Art. 199 CPP): audiencia unilateral en ≤ 24 hs o menor plazo si la urgencia lo exige; orden firmada electrónicamente (Art. 26).',
      'Planteos sin controversia (ej. entrega de bienes secuestrados no controvertida): resueltos sin audiencia por juez de turno en 3 días (Art. 27 / Art. 175 CPP).'
    ],
    actors: ['Fiscal (MPF)', 'OfiJu Gar', 'Juez de Garantías de Turno', 'OfiJu Eje (si hay detenido)'],
    example: 'Un fiscal llama de madrugada en turno solicitando un allanamiento urgente. El juez autoriza por medio electrónico (Art. 199) o pide a OfiJu Gar audiencia unilateral dentro de 24 hs y se registra en la CJD.'
  },
  {
    id: 'step-2',
    order: 2,
    phase: 'Etapa I · Inicio y Garantías (OfiJu Gar / Eje)',
    phaseKey: 'ejecucion',
    ofiju: 'OFIJU_EJE',
    ofijuLabel: 'OfiJu Eje (Anexo IV)',
    title: 'Comunicación de Detención y Audiencia de Control de Legalidad',
    shortDeadline: 'Diario / ≤ 24 hs (Flagrancia)',
    deadlineId: '24h-flagrancia-control',
    normativa: 'Arts. 48 inc. d, 266–268 CPP · Ac. 14565 Anexo I Art. 20 y Anexo IV Art. 10',
    summary: 'OfiJu Gar remite diariamente a OfiJu Eje la nómina de privados de libertad. En flagrancia, el aprehendido debe ser conducido dentro de 24 horas corridas ante el Juez de Ejecución y Detenidos para control constitucional de legalidad.',
    actions: [
      'OfiJu Gar remite diariamente por sistema la nómina actualizada de detenidos a OfiJu Eje (Anexo I, Art. 20).',
      'OfiJu Eje crea o vincula la CJD con número único y coordina la Audiencia de Control de Legalidad (Anexo IV, Art. 10).',
      'Aprehensión en flagrancia (Art. 268 CPP): conducción obligatoria en 24 horas corridas ante Juez de Ejecución y Detenidos (Art. 19 Const. Prov.).',
      'Registro en acta sucinta con link al video oficial (sin transcripción de argumentos) firmada digitalmente (Anexo IV, Art. 12).'
    ],
    actors: ['OfiJu Gar', 'OfiJu Eje', 'Juez de Ejecución y Detenidos', 'Defensa', 'Imputado'],
    example: 'Ingresado un detenido en flagrancia el viernes a las 20:00 hs, la OfiJu Eje agenda la audiencia de control de legalidad (incluso en horario vespertino/remoto) antes del sábado a las 20:00 hs.'
  },
  {
    id: 'step-3',
    order: 3,
    phase: 'Etapa I · Garantías (OfiJu Gar)',
    phaseKey: 'garantias',
    ofiju: 'OFIJU_GAR',
    ofijuLabel: 'OfiJu Gar + OMAS',
    title: 'Audiencia de Imputación y Medidas de Coerción / Sustitutivas',
    shortDeadline: '≤ 72 horas corridas (+10 d prórroga única)',
    deadlineId: '72h-audiencia-imputacion',
    normativa: 'Arts. 266, 267, 269–278, 309–310 CPP · Ac. 14565 Anexo I Arts. 21–23',
    summary: 'Con informe técnico previo de la OMAS, el Juez de Garantías sorteado por la OGA celebra la audiencia flexible y multipropósito dentro de las 72 horas desde la detención. Se formaliza la imputación y se debaten salidas alternativas o cautelares.',
    actions: [
      'El Fiscal remite el formulario digital de solicitud de audiencia de imputación con datos de imputado, víctima, defensa y querella (Anexo I, Art. 21).',
      'La OMAS incorpora obligatoriamente el informe técnico sobre condiciones personales antes de la audiencia (Anexo I, Art. 22; Art. 274 CPP).',
      'Al inicio, el Juez interpela obligatoriamente a las partes sobre medidas alternativas: conciliación, mediación, suspensión a prueba o juicio abreviado (Anexo I, Art. 23; Art. 3 CPP).',
      'Si no se dicta coerción en 72 horas corridas, corresponde libertad (Art. 267). Excepcionalmente y por única vez, el fiscal puede pedir prórroga de detención hasta 10 días por complejidad probatoria (Art. 266).',
      'Posibilidad de acordar Juicio Directo en esta misma audiencia (Art. 384 CPP).'
    ],
    actors: ['Juez de Garantías (sorteo OGA)', 'Fiscal', 'Defensa', 'OMAS', 'Víctima / Querella'],
    example: 'Detenido el lunes a las 09:00 hs, antes del jueves a las 09:00 hs se realiza la audiencia multipropósito: el fiscal formaliza el hecho, OMAS informa arraigo y se discute prisión preventiva o arresto domiciliario.'
  },
  {
    id: 'step-4',
    order: 4,
    phase: 'Etapa I · Investigación Penal Preparatoria (IPP)',
    phaseKey: 'garantias',
    ofiju: 'OFIJU_GAR',
    ofijuLabel: 'OfiJu Gar (Anexo I)',
    title: 'Desarrollo y Control Jurisdiccional de la IPP',
    shortDeadline: '1 año (+180 días prórroga) · Cautelar: ≤ 72 hs',
    deadlineId: '1a-duracion-ipp',
    normativa: 'Arts. 312–319, 275, 277 CPP · Ac. 14565 Anexo I Arts. 9–18, 28–33',
    summary: 'Durante la IPP (máximo 1 año desde la última formalización; 2 años en causas complejas), cualquier incidente se tramita en audiencias flexibles y multipropósito ante jueces sorteados por el Sistema de Gestión de Flujo de Casos.',
    actions: [
      'Duración máxima IPP: 1 año (Art. 317), prorrogable en audiencia hasta 180 días más (Art. 318). En causas complejas: 2 años + 1 año de prórroga (Art. 399).',
      'Límite de Prisión Preventiva: máximo 2 años sin condena no firme (+1 año único en causas complejas con comunicación a Corte, Art. 275).',
      'Pedido de revocación/sustitución de coerción: audiencia en ≤ 72 hs; rechazo revisable en 24 hs (Art. 277).',
      'Diligencias urgentes propuestas por partes: Fiscal responde en 48 hs; rechazo revisable por juez en 3 días (Art. 312).',
      'Apelación de resoluciones no definitivas de Garantías: tribunal revisor de 2 Jueces de Garantías sorteados por OGA que no hayan intervenido (Anexo I, Art. 32).'
    ],
    actors: ['Fiscal (director IPP)', 'Defensa', 'Querella', 'OfiJu Gar / OGA', 'Colegio de Jueces de Garantías'],
    example: 'A los 10 meses de formalizada la IPP, la defensa pide sustitución de cautelar (audiencia ≤ 72 hs) y el fiscal pide prórroga de 180 días antes de que venza el año.'
  },
  {
    id: 'step-5',
    order: 5,
    phase: 'Etapa I → II · Conclusión de la IPP',
    phaseKey: 'garantias',
    ofiju: 'OFIJU_GAR',
    ofijuLabel: 'OfiJu Gar → OfiJu Jui',
    title: 'Cierre de la IPP: Sobreseimiento o Acusación Fiscal',
    shortDeadline: '3 días (Sobreseimiento) / Remisión a OfiJu Jui',
    deadlineId: '3d-objecion-sobreseimiento',
    normativa: 'Arts. 320–326 CPP · Ac. 14565 Anexo I Arts. 30–31 y Anexo II Art. 19',
    summary: 'El Fiscal cierra la IPP solicitando el sobreseimiento (con vista de 3 días a víctima, querellante y defensa) o presentando la Acusación escrita ante OfiJu Gar para su habilitación y remisión a OfiJu Jui.',
    actions: [
      'Si solicita Sobreseimiento: vista por 3 días hábiles a víctima/querellante/defensa (Art. 322) y resolución en audiencia ante Juez de Garantías (Art. 323).',
      'Toda resolución que pone fin al proceso debe expedirse sobre bienes secuestrados (Ley 7838, Ac. 11904 y 14197) y costas; prohibido archivar sin destino de secuestros (Anexo I, Arts. 30–31).',
      'Si presenta Acusación escrita (Art. 326): se ingresa en sistema ante OfiJu Gar, que vincula la CJD y la remite habilitada a OfiJu Jui (Anexo II, Art. 19).'
    ],
    actors: ['Fiscal', 'OfiJu Gar', 'OfiJu Jui', 'Víctima / Querella', 'Defensa'],
    example: 'Concluida la investigación, el fiscal carga su acusación escrita en la CJD ante OfiJu Gar, que la vincula con su número único y la deriva digitalmente a la Oficina de Juicio (OfiJu Jui).'
  },
  {
    id: 'step-6',
    order: 6,
    phase: 'Etapa II · Fase Preparatoria del Juicio (OfiJu Jui)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui (Anexo II)',
    title: 'Traslados de Acusación a Querella y Defensa',
    shortDeadline: '10 días (Querella) → 10 días (+10 prórroga Defensa)',
    deadlineId: '10d-traslado-defensa',
    normativa: 'Arts. 328–330 CPP · Ac. 14565 Anexo II Arts. 20–23',
    summary: 'La OfiJu Jui notifica primero al querellante/actor civil por 10 días hábiles y luego corre traslado al imputado y su defensa por 10 días hábiles (prorrogables hasta 10 más) para ofrecer prueba y plantear excepciones.',
    actions: [
      'Traslado de la acusación fiscal al querellante (adherir o acusar) y actor civil (concretar demanda) por 10 días hábiles (Art. 328 CPP; Anexo II Art. 20).',
      'Vencido ese plazo, traslado al imputado y defensa por 10 días hábiles — prorrogables por la OfiJu hasta 10 días más si la defensa lo justifica (Art. 329 CPP).',
      'En causas CON detenidos: en la primera providencia OfiJu Jui ya comunica el Juez y la fecha/hora de Control de Acusación fijados por OGA, y avisa a OfiJu Eje (Anexo II, Art. 21).',
      'En causas SIN detenidos: OfiJu Jui no puede fijar audiencia sin pedido expreso de las partes (Art. 50 CPP; Anexo II, Art. 23).'
    ],
    actors: ['OfiJu Jui', 'OGA', 'Querellante / Actor Civil', 'Imputado y Defensa', 'OfiJu Eje'],
    example: 'Vencidos los 10 días del querellante, OfiJu Jui corre traslado a la defensa por 10 días hábiles para que presente lista de testigos, peritos, excepciones o proponga salidas alternativas.'
  },
  {
    id: 'step-7',
    order: 7,
    phase: 'Etapa II · Fase Preparatoria del Juicio (OfiJu Jui)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui (Anexo II)',
    title: 'Audiencia de Control de Acusación y Auto de Apertura',
    shortDeadline: 'Reconsideración inmediata · Auto irrecurrible',
    deadlineId: '5d-juicio-abreviado',
    normativa: 'Arts. 331–336 CPP · Ac. 14565 Anexo II Arts. 17, 25–26, 39',
    summary: 'Audiencia flexible y multipropósito clave: se depuran excepciones, se promueven salidas alternativas y convenciones probatorias, se admite o excluye prueba (con revisión por juez revisor unipersonal) y se dicta el Auto de Apertura del Juicio Oral.',
    actions: [
      'Interpelación obligatoria inicial sobre juicio abreviado, suspensión a prueba, conciliación o mediación con informe de OMAS (Anexo II, Art. 26).',
      'Resolución de cuestiones preliminares (excepciones, nulidades, sobreseimiento, unión/separación de juicios, Art. 331).',
      'Control de admisibilidad probatoria (relevancia, confiabilidad, no superabundancia) y promoción activa de estipulaciones probatorias (Arts. 332–334).',
      'Impugnación de prueba: reconsideración resuelta en el acto por el mismo juez, o revisión inmediata (cuarto intermedio) por el Juez Revisor unipersonal sorteado (Art. 335 CPP; Anexo II Art. 39).',
      'Auto de Apertura detallado (prueba pendiente, órgano comisionado, puntos de pericia, testigos por parte, bienes en Dirección de Secuestros, etapa de debate vs pena — Anexo II Art. 25).'
    ],
    actors: ['Juez de Control de Acusación', 'Juez Revisor (si hay impugnación de prueba)', 'Fiscal', 'Defensa', 'Querella'],
    example: 'El juez rechaza un testigo por superabundante; la defensa pide revisión, se dispone cuarto intermedio y el Juez Revisor sorteado por OGA resuelve en audiencia inmediata. Luego se dicta el Auto de Apertura.'
  },
  {
    id: 'step-8-abrev',
    order: 8,
    phase: 'Etapa II · Vía Alternativa (OfiJu Jui)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui (Anexo II)',
    title: 'Ventana Límite de Juicio Abreviado (Pleno o Parcial)',
    shortDeadline: 'Hasta 5 días hábiles post Auto de Apertura',
    deadlineId: '5d-juicio-abreviado',
    normativa: 'Arts. 379–383 CPP · Ac. 14565 Anexo II Arts. 26–28',
    summary: 'Límite temporal estricto notificado por el Juez: las partes solo pueden presentar un acuerdo de Juicio Abreviado (pleno o parcial) hasta 5 días hábiles posteriores a la notificación del Auto de Apertura.',
    actions: [
      'El juez advierte expresamente el plazo fatal de 5 días posteriores a la notificación del auto de apertura (Anexo II, Art. 26).',
      'Interviene el mismo juez de control de acusación (Anexo II, Arts. 27–28). Se cita a la víctima y querellante (opinión no vinculante, Art. 380).',
      'Si se admite el acuerdo pleno: sentencia dictada en la misma audiencia (pena no superior a la acordada, Art. 381).',
      'Si se rechaza el acuerdo: se informa a OfiJu Jui, el juez queda excluido de instancias ulteriores y se elimina el registro audiovisual de esa audiencia del sistema (Anexo II, Art. 27; Art. 382 CPP).'
    ],
    actors: ['Juez de Control de Acusación', 'Fiscal', 'Imputado y Defensa', 'Víctima / Querellante', 'OfiJu Jui'],
    example: 'Notificado el auto de apertura el martes, las partes acuerdan un abreviado el viernes (día 3 hábil). Si el juez lo rechaza, se borra el video de la audiencia y otro magistrado llevará el juicio.'
  },
  {
    id: 'step-8',
    order: 8,
    phase: 'Etapa II · Preparación del Debate (OfiJu Jui / OGA)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui + OGA',
    title: 'Integración del Tribunal y Fijación del Debate Oral',
    shortDeadline: '5 días (Integración) → ≥ 10 días (Inicio Debate)',
    deadlineId: '5d-integracion-tribunal',
    normativa: 'Art. 337 CPP · Ac. 14565 Anexo II Arts. 14–18, 30',
    summary: 'Firme el auto de apertura y vencidos los 5 días del abreviado, la OGA sortea al Tribunal de Debate (unipersonal o colegiado + juez sustituto si se estima >20 días) en 5 días y fija inicio no antes de 10 días.',
    actions: [
      'Integración del Tribunal dentro de 5 días hábiles mediante el Sistema de Gestión de Flujo de Casos (Anexo II, Art. 30; Art. 337 CPP).',
      'Notificación inmediata a los jueces de la nómina completa de partes y víctimas a fines de excusaciones/recusaciones (Art. 59 CPP).',
      'Debate estimado > 20 días: sorteo obligatorio de 1 o más jueces sustitutos (Anexo II, Arts. 18 y 30).',
      'Fijación de fecha de debate: no antes de 10 días hábiles desde integración definitiva (abreviable por acuerdo).',
      'Citaciones a testigos/peritos y logística de secuestros a cargo de OfiJu Jui; las partes tienen deber de colaborar bajo apercibimiento de desistimiento (Anexo II, Art. 30).'
    ],
    actors: ['OfiJu Jui', 'OGA', 'Juez/Tribunal de Debate', 'Partes, Testigos y Peritos'],
    example: 'Firme la apertura y renunciado el plazo de abreviado, la OGA integra en 5 días un tribunal colegiado (y un sustituto por estimarse 25 jornadas) y fija el debate para dentro de 15 días hábiles.'
  },
  {
    id: 'step-9-jurado',
    order: 9,
    phase: 'Etapa II · Juicio por Jurados (OfiJu Jur)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jur (Ley 8478)',
    title: 'Gestión Específica de Juicio por Jurados (Ley 8478)',
    shortDeadline: 'Traspaso inmediato de CJD',
    deadlineId: '10d-antelacion-debate',
    normativa: 'Ley 8478 · Ac. 14565 Anexo II Arts. 14 inc. d y 38',
    summary: 'En las causas de competencia del Juicio por Jurados, la Oficina de Juicio por Jurado (OfiJu Jur) asume la gestión operativa, coordinando el traspaso inmediato de la CJD, selección de jurados, debate y deliberación.',
    actions: [
      'Clasificación diferenciada en la categoría "Juicio por Jurado" del Sistema de Gestión de Flujo de Casos (Anexo II, Art. 14).',
      'Traspaso inmediato de la Carpeta Judicial Digital desde OfiJu Gar/Jui hacia OfiJu Jur (Anexo II, Art. 38).',
      'Logística de audiencia de selección (voir dire), debate oral público, instrucciones al jurado y audiencia posterior de cesura de pena.'
    ],
    actors: ['OfiJu Jur', 'Juez Técnico Director', 'Jurado Popular', 'Fiscal', 'Defensa'],
    example: 'En una causa de homicidio agravado (GAP/UFem), tras el auto de apertura la CJD pasa de inmediato a OfiJu Jur para organizar el juicio por jurados conforme Ley 8478.'
  },
  {
    id: 'step-9',
    order: 9,
    phase: 'Etapa II · Fase de Debate (OfiJu Jui)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui (Anexo II)',
    title: 'Debate Oral y Público (Dividido en 2 Etapas — Cesura)',
    shortDeadline: 'Intervalo/Suspensión máx.: 10 días',
    deadlineId: '10d-intervalo-audiencias',
    normativa: 'Arts. 338–359 CPP · Ac. 14565 Anexo II Arts. 9–12, 34',
    summary: 'El juicio oral se divide obligatoriamente en dos etapas: (1) Determinación del hecho y culpabilidad, y (2) Audiencia de determinación de la pena (cesura). Nunca se fija debate respecto de un imputado rebelde.',
    actions: [
      'Primera etapa (Art. 338): alegatos de apertura, producción oral de prueba, alegatos de clausura y veredicto de culpabilidad o absolución.',
      'Continuidad y suspensión: sesiones consecutivas o días no consecutivos que no superen 10 días entre sí; suspensión máxima 10 días (Art. 346 CPP; Anexo II Art. 9).',
      'Segunda etapa / Cesura (Art. 359): ante veredicto de culpabilidad, ofrecimiento y debate específico para fijar monto, modalidad y lugar de cumplimiento de la pena.',
      'Prohibición expresa: en ningún caso se fijan audiencias de debate respecto de imputados en estado de rebeldía (Anexo II, Art. 34).'
    ],
    actors: ['Juez o Tribunal de Debate', 'Fiscal', 'Defensa', 'Imputado', 'Querella', 'OfiJu Jui'],
    example: 'El debate se extiende por 4 jornadas. Al dictarse veredicto de culpabilidad, el juez solicita a OfiJu Jui fijar la audiencia de cesura para discutir la pena.'
  },
  {
    id: 'step-10',
    order: 10,
    phase: 'Etapa II · Sentencia (OfiJu Jui)',
    phaseKey: 'juicio',
    ofiju: 'OFIJU_JUI',
    ofijuLabel: 'OfiJu Jui (Anexo II)',
    title: 'Deliberación, Veredicto y Lectura Integral de Sentencia',
    shortDeadline: 'Inmediato (Delib. ≤ 48 hs) · Fundamentos ≤ 5 / 10 / 20 días',
    deadlineId: '5d-diferimiento-sentencia',
    normativa: 'Arts. 358, 360–364 CPP · Ac. 14565 Anexo II Arts. 31, 36–37',
    summary: 'Cerrado el debate, la deliberación es inmediata (extensión excepcional 48 hs). Los fundamentos pueden diferirse hasta 5 días hábiles (10 si hubo suspensión del Art. 346; 20 si el debate duró >3 meses), notificándose con la lectura integral.',
    actions: [
      'Deliberación secreta inmediata; extensión excepcional hasta 48 hs (96 hs en causas complejas, Art. 358 y 399).',
      'Diferimiento de fundamentos: hasta 5 días hábiles; 10 días si hubo suspensión Art. 346; hasta 20 días si el debate superó 3 meses (Art. 361).',
      'Notificación verbal en el veredicto de la fecha/hora de lectura integral. Si el imputado en libertad no asiste, OfiJu Jui notifica por cédula con copia íntegra (Anexo II, Art. 31).',
      'Pronunciamiento obligatorio sobre bienes secuestrados (Art. 36) y costas (Art. 37). Absolución hace cesar de inmediato las medidas de coerción (Art. 364).'
    ],
    actors: ['Tribunal de Debate', 'OfiJu Jui', 'Imputado y Defensa', 'Fiscal', 'Querella'],
    example: 'El tribunal anuncia veredicto condenatorio el viernes y cita verbalmente a lectura integral de fundamentos para el viernes siguiente (día 5 hábil). Desde esa lectura corren los 10 días para apelar.'
  },
  {
    id: 'step-11',
    order: 11,
    phase: 'Etapa III · Impugnación (OfiJu Imp)',
    phaseKey: 'impugnacion',
    ofiju: 'OFIJU_IMP',
    ofijuLabel: 'OfiJu Imp (Anexo III)',
    title: 'Interposición de Apelación, Control Formal y Remisión',
    shortDeadline: '10 d (Sent.) / 3 d (Caut.) / 5 d (Otras) · Subsanación: 5 d',
    deadlineId: '10d-apelacion-sentencia',
    normativa: 'Arts. 419–422, 431 CPP · Ac. 14565 Anexo II Art. 41 y Anexo III Art. 19',
    summary: 'Presentado el recurso en la CJD, la oficina de origen lo deriva de inmediato a OfiJu Imp, que verifica requisitos formales y puede intimar subsanación en 5 días hábiles bajo sanción de inadmisibilidad.',
    actions: [
      'Plazos de interposición (Art. 422): 10 días hábiles (sentencias/sobreseimientos), 3 días corridos (medida cautelar), 5 días hábiles (demás resoluciones y ejecución). Duplicados en causas complejas.',
      'Derivación inmediata por sistema desde OfiJu Gar, Jui o Eje hacia OfiJu Imp (Anexo III, Art. 19; Anexo II, Art. 41).',
      'Control formal por OfiJu Imp: si hay defectos formales, intima por 5 días hábiles a subsanar bajo sanción de inadmisibilidad (Anexo III, Art. 19).',
      'Queja por recurso mal denegado: 5 días hábiles ante OfiJu acompañando enlace audiovisual o copias (Art. 431).'
    ],
    actors: ['Parte Recurrente', 'OfiJu de Origen', 'OfiJu Imp', 'OGA'],
    example: 'La defensa apela una sentencia condenatoria al día 8 hábil en la CJD. OfiJu Jui la deriva en el acto a OfiJu Imp; si faltase un requisito formal, intima por 5 días a subsanar.'
  },
  {
    id: 'step-12',
    order: 12,
    phase: 'Etapa III · Impugnación (OfiJu Imp)',
    phaseKey: 'impugnacion',
    ofiju: 'OFIJU_IMP',
    ofijuLabel: 'OfiJu Imp (Anexo III)',
    title: 'Audiencia Oral de Apelación y Sentencia de Impugnación',
    shortDeadline: 'Sentencia: ≤ 20 días · Otras: Inmediato',
    deadlineId: '20d-sentencia-impugnacion',
    normativa: 'Arts. 423–427 CPP · Ac. 14565 Anexo III Arts. 14–22',
    summary: 'El tribunal sorteado por la OGA (presidencia y 1° voto para el primer magistrado sorteado) celebra la audiencia oral de agravios —con producción de prueba si fue admitida— y dicta sentencia en ≤ 20 días sin reenvío como regla.',
    actions: [
      'Sorteo de jueces de Impugnación mediante el Sistema de Gestión de Flujo de Casos; el 1° sorteado preside y emite el 1° voto (Anexo III, Art. 18).',
      'Audiencia oral (presencial o remota): el recurrente expone y puede ampliar agravios; el imputado puede introducir motivos nuevos (Art. 423; Anexo III Art. 21).',
      'Plazo para resolver (Art. 425; Anexo III Art. 22): hasta 20 días posteriores a la audiencia si se impugna sentencia definitiva; inmediato al finalizar la audiencia en los demás supuestos.',
      'Prohibición de reenvío como regla (Art. 427) y garantía de Doble Conforme con 3 nuevos jueces de Impugnación si se revoca absolución y se condena (Art. 426).'
    ],
    actors: ['Tribunal de Impugnación', 'OfiJu Imp', 'Recurrente y Contraparte', 'Imputado'],
    example: 'Celebrada la audiencia de apelación contra condena el 1° del mes, el Tribunal de Impugnación resuelve sin reenvío revisando el video del debate dentro de los 20 días hábiles posteriores.'
  },
  {
    id: 'step-13',
    order: 13,
    phase: 'Etapa IV · Ejecución de Pena (OfiJu Eje)',
    phaseKey: 'ejecucion',
    ofiju: 'OFIJU_EJE',
    ofijuLabel: 'OfiJu Eje (Anexo IV)',
    title: 'Cómputo de Pena, Oposición y Cronograma de Beneficios',
    shortDeadline: '3 días (Oposición al Cómputo)',
    deadlineId: '3d-oposicion-computo',
    normativa: 'Arts. 442–444 CPP · Ac. 14565 Anexo IV Arts. 18–23',
    summary: 'Firme la condena de cumplimiento efectivo, el Juez de Ejecución practica el cómputo de pena (observable en 3 días). Una vez firme, OfiJu Eje arma el cronograma de beneficios y solicita de oficio los informes penitenciarios con antelación.',
    actions: [
      'Comunicación de sentencia firme desde OfiJu Gar/Jui/Imp hacia OfiJu Eje (Art. 442 CPP; Anexo IV Art. 18).',
      'Cómputo de pena fijando vencimiento y fechas de aptitud para salidas transitorias, semilibertad, libertad condicional y asistida (Art. 443).',
      'Oposición al cómputo: 3 días hábiles para observarlo, resolviéndose en audiencia (Anexo IV, Art. 19).',
      'Cronograma proactivo de beneficios notificado al Servicio Penitenciario; OfiJu Eje requiere de oficio los informes del Consejo Correccional antes de cada vencimiento (Anexo IV, Arts. 21 y 23).',
      'Unificación de penas o condenas: intervención de Jueces de Juicio y nuevo cómputo en OfiJu Eje (Art. 444; Anexo IV Art. 20).'
    ],
    actors: ['Juez de Ejecución y Detenidos', 'OfiJu Eje', 'Servicio Penitenciario', 'Defensa', 'Fiscal'],
    example: 'Firme una condena de 4 años, el juez practica cómputo; pasados 3 días hábiles sin oposición, OfiJu Eje carga el cronograma de beneficios y pide informes antes de la fecha de salidas transitorias.'
  },
  {
    id: 'step-14',
    order: 14,
    phase: 'Etapa IV · Control y Reglas de Conducta (OfiJu Eje / OMAS)',
    phaseKey: 'ejecucion',
    ofiju: 'OFIJU_EJE',
    ofijuLabel: 'OfiJu Eje + OMAS',
    title: 'Control de Reglas de Conducta, Libertad y Beneficios',
    shortDeadline: 'Inmediato (Incumplimientos / Urgencias) · Apelación: 5 días',
    deadlineId: '5d-apelacion-general',
    normativa: 'Arts. 446, 448 CPP · Ac. 14565 Anexo II Art. 32 y Anexo IV Arts. 22–28',
    summary: 'La OfiJu Eje a través de la OMAS controla las condenas condicionales, suspensiones a prueba y libertades condicionales/asistidas, notificando de inmediato incumplimientos y elevando urgencias de detenidos.',
    actions: [
      'Remisión inmediata de condenas condicionales firmes desde OfiJu Jui a OMAS / OfiJu Eje (Anexo II, Art. 32; Anexo IV, Art. 28).',
      'Registro periódico del cumplimiento de reglas de conducta en la CJD por OMAS.',
      'Ante incumplimiento o evento grave: notificación inmediata a las partes y audiencia de revocación o modificación (Juez de Ejecución para condenas/Ley 24.660; juez sorteado para Probation).',
      'Las decisiones del Juez de Ejecución son apelables en 5 días hábiles ante OfiJu Imp (Art. 448 CPP; Anexo IV Art. 27).',
      'Acción de Revisión (Art. 433): procede en todo tiempo a favor del condenado (OfiJu Jui si es por ley/jurisprudencia más benigna; OfiJu Imp en los demás supuestos, Anexo II Art. 42).'
    ],
    actors: ['OfiJu Eje', 'OMAS', 'Juez de Ejecución y Detenidos', 'OfiJu Imp', 'Condenado / Defensa'],
    example: 'OMAS detecta que un condenado condicional incumplió reglas de conducta; OfiJu Eje notifica de inmediato a fiscal y defensa y fija audiencia ante el Juez de Ejecución.'
  }
];

export const ANEXOS_ACORDADA = [
  {
    id: 'anexo-1',
    anexo: 'Anexo I',
    code: 'OFIJU_GAR',
    shortName: 'OfiJu Gar',
    title: 'Oficina de Garantías',
    color: '#1D4ED8',
    articlesRange: 'Arts. 1° a 34 (Acordada 14565)',
    role: 'Soporte administrativo e instrumental del Colegio de Jueces de Garantías durante la Investigación Penal Preparatoria (IPP), medidas urgentes, detenciones y audiencias multipropósito.',
    keyPlazos: [
      'Inmediato: Registro de detenciones en turno y notificación de apelaciones al juez (Arts. 19, 32).',
      'Diario: Remisión de nómina de privados de libertad a OfiJu Eje (Art. 20).',
      '≤ 24 horas: Audiencia unilateral para comprobaciones directas urgentes (Art. 26 / Art. 199 CPP).',
      '≤ 72 horas: Audiencia de imputación desde la detención con informe OMAS (Arts. 21–22 / Art. 266 CPP).',
      '≤ 10 días: Intervalo máximo entre jornadas no consecutivas de una audiencia (Art. 10).'
    ],
    categories: [
      'a) Privación de la libertad',
      'b) Medidas alternativas, juicio abreviado, probation, sobreseimientos, nulidades y querellante/actor civil',
      'c) Medidas de seguridad, exclusión de hogar, cautelares, usurpaciones, no innovar (+ Amparo, Habeas Corpus y Habeas Data)',
      'd) Cuestiones previas, excepciones, competencias, excusaciones/recusaciones, extradiciones y exhortos',
      'e) Pedidos de medidas probatorias durante la IPP',
      'f) Medidas urgentes y audiencias unilaterales',
      'g) Recursos de apelación contra resoluciones no definitivas (Tribunal de 2 Jueces de Garantías)',
      'h) Actuaciones contravencionales u otras de Garantías'
    ],
    specialRules: [
      'Todas las audiencias son flexibles y multipropósito (Art. 9).',
      'Acta sucinta + link al video oficial; la oficina NUNCA transcribe ni desgraba audiencias (Art. 12).',
      'No se puede archivar ninguna causa sin pronunciamiento sobre bienes secuestrados (Ley 7838) y costas (Arts. 30–31).'
    ]
  },
  {
    id: 'anexo-2',
    anexo: 'Anexo II',
    code: 'OFIJU_JUI',
    shortName: 'OfiJu Jui',
    title: 'Oficina de Juicio',
    color: '#9F1239',
    articlesRange: 'Arts. 1° a 43 (Acordada 14565)',
    role: 'Asiste al Colegio de Jueces de Juicio en sus dos fases: Fase Preparatoria (Control de Acusación) y Fase de Debate Oral, además de coordinar el traspaso a OfiJu Jur en Juicio por Jurados.',
    keyPlazos: [
      '10 días: Traslado a querella/actor civil y luego 10 días (+10 prórroga) a defensa (Art. 20 / Arts. 328–331 CPP).',
      '5 días: Ventana máxima para solicitar Juicio Abreviado tras notificación del auto de apertura (Art. 26 / Art. 379 CPP).',
      '> 20 días: Umbral estimado de debate que obliga a sortear 1 o más jueces sustitutos (Arts. 18 y 30).',
      'Semanal: Remisión de nómina de imputados en rebeldía a los jueces (Art. 34).',
      'Inmediato: Remisión de condenas condicionales firmes a OMAS (Art. 32) y de apelaciones a OfiJu Imp (Art. 41).'
    ],
    categories: [
      'a) Causas con personas privadas de la libertad',
      'b) Unidad de Delitos contra la Integridad Sexual (UDIS)',
      'c) Graves Atentados contra las Personas (GAP), Femicidios (UFem) y Delitos Económicos y Complejos (UDEC)',
      'd) Juicio por Jurado (Ley 8478 — coordinación con OfiJu Jur)',
      'e) Violencia Familiar y/o de Género',
      'f) Fiscalías No Especializadas, UniCRoH, Ciberdelincuencia, Descentralizadas, UFiNar (+ Amparo/HC/HD)',
      'g) Querellas privadas (acción privada)',
      'h) Apelaciones (Tribunal de 2 Jueces de Juicio; Revisor unipersonal para prueba)'
    ],
    specialRules: [
      'Causas SIN detenidos: prohibido fijar audiencias sin pedido expreso de partes (Art. 23 / Art. 50 CPP).',
      'Si se rechaza un Juicio Abreviado: el juez queda excluido y se elimina el video del sistema (Art. 27).',
      'Nunca se fijan audiencias de debate respecto de imputados declarados en rebeldía (Art. 34).'
    ]
  },
  {
    id: 'anexo-3',
    anexo: 'Anexo III',
    code: 'OFIJU_IMP',
    shortName: 'OfiJu Imp',
    title: 'Oficina de Impugnación',
    color: '#6D28D9',
    articlesRange: 'Arts. 1° a 27 (Acordada 14565)',
    role: 'Tramita los recursos de apelación ante el Colegio de Jueces de Impugnación, acciones de revisión, quejas por recurso mal denegado y controla el cumplimiento de requisitos formales.',
    keyPlazos: [
      'Inmediato: Remisión por sistema desde OfiJu Gar, Jui o Eje al interponerse el recurso (Art. 19).',
      '5 días: Intimación para subsanar defectos formales bajo sanción de inadmisibilidad (Art. 19 / Art. 422 CPP).',
      '≤ 10 días: Intervalo máximo entre jornadas no consecutivas de una audiencia (Art. 10).',
      '≤ 20 días: Plazo para dictar sentencia cuando se apela una sentencia definitiva (Art. 22 / Art. 425 CPP).',
      'Inmediato (fin de audiencia): Resolución en los demás supuestos apelados (Art. 22).'
    ],
    categories: [
      'a) Causas con personas privadas de libertad',
      'b) Apelaciones contra sentencias definitivas de Juicio y de Impugnación (Doble Conforme)',
      'c) Apelaciones contra decisiones de sobreseimiento',
      'd) Apelaciones contra resoluciones en incidentes de ejecución de pena y medidas de seguridad',
      'e) Acciones de revisión (+ Amparo, Habeas Corpus y Habeas Data)',
      'f) Queja por recurso mal denegado'
    ],
    specialRules: [
      'El magistrado sorteado en 1° término ejerce la Presidencia y emite el 1° voto (Art. 18).',
      'El imputado puede introducir motivos nuevos oralmente en la audiencia de apelación (Art. 21).',
      'Regla transitoria (Art. 25): resoluciones notificadas tras la vigencia de Ley 8520 tramitan por el nuevo régimen recursivo.'
    ]
  },
  {
    id: 'anexo-4',
    anexo: 'Anexo IV',
    code: 'OFIJU_EJE',
    shortName: 'OfiJu Eje',
    title: 'Oficina de Ejecución y Detenidos',
    color: '#047857',
    articlesRange: 'Arts. 1° a 29 (Acordada 14565)',
    role: 'Centraliza el registro de privados de libertad, audiencias de control de legalidad, cómputos de pena, cronogramas del régimen progresivo, cuestiones personales de detenidos y control de reglas vía OMAS.',
    keyPlazos: [
      'Inmediato: Apertura de CJD tras nómina diaria, comunicación de libertades, vinculación de informes del SP, elevación de urgencias y aviso de incumplimientos (Arts. 22–28).',
      '3 días: Oposición de partes al cómputo de pena (Art. 19 / Art. 443 CPP).',
      '5 días: Apelación de decisiones del Juez de Ejecución (Art. 27 / Art. 448 CPP).',
      'Proactivo (de oficio): Requerimiento de informes del SP con antelación a cada fecha del cronograma de beneficios (Art. 21).'
    ],
    categories: [
      'a) Salidas transitorias y semilibertades',
      'b) Libertades condicional y asistida',
      'c) Prisión domiciliaria',
      'd) Medidas de seguridad (+ Amparo, Habeas Corpus y Habeas Data)',
      'e) Apelaciones y nulidades'
    ],
    specialRules: [
      'Competencia exclusiva sobre cuestiones personales del detenido ajenas al objeto procesal (Art. 24 / Art. 48 inc. g CPP).',
      'Providencias específicas de mero trámite: salidas médicas avaladas, cambios de domicilio/referentes con informes previos (Art. 8 ap. II).',
      'Control periódico de condenas condicionales, probation y libertades mediante OMAS (Art. 28).'
    ]
  }
];

export const PROVIDENCIAS_MERO_TRAMITE = {
  ofijuPuedeProveer: [
    'Carga en sistema de presentaciones de letrados y cambios de defensa.',
    'Intimación para reposición de estampillado previsional o tasas.',
    'Autorización de compulsa, extracción de copias y préstamos "ad effectum videndi".',
    'Fijación y reprogramación de audiencias en coordinación con la OGA.',
    'Ampliación, suspensión y reanudación de plazos procesales.',
    'Información a las partes sobre el estado procesal de la causa.',
    'Disposición de traslados, vistas y emplazamientos derivados de planteos.',
    'Firma de oficios y comunicaciones consignando nombre del magistrado y contenido de la decisión.',
    'Gestión de traslados de detenidos (previa orden jurisdiccional) para audiencias, exámenes Ley 7775, turnos médicos, Registro Civil, estudios o velatorios de 1° grado.'
  ],
  exclusivoJuez: [
    'Oficios que dispongan LIBERTADES de personas privadas de libertad.',
    'Oficios que ordenen ARRESTOS DOMICILIARIOS.',
    'Oficios que dispongan MEDIDAS DE RESTRICCIÓN DE LA LIBERTAD.',
    'Resoluciones jurisdiccionales sobre medidas cautelares, admisibilidad probatoria, sentencias y destinos definitivos de bienes secuestrados.'
  ]
};
