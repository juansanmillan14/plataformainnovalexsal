// Diagramas de Flujo Interactivos — Protocolos Procesales Penales de Salta
// Basados en el Nuevo Código Procesal Penal (Ley 8.520, act. Mayo 2026) y Acordada Nº 14565 (Anexos I–IV)
// Geometría optimizada en lienzo 1120px (3 columnas con canales amplios de 130px+ para etiquetas sin superposición)

export const FLOWCHARTS = [
  {
    id: 'flujo-garantias',
    shortTitle: '1. Detención, Flagrancia e IPP',
    badge: 'Anexo I · OfiJu Gar + OfiJu Eje',
    title: 'Flujo de Detención, Control de Legalidad, Imputación e IPP',
    description: 'Recorrido decisional desde la aprehensión o turno telefónico hasta el cierre de la Investigación Penal Preparatoria (acusación o sobreseimiento).',
    width: 1120,
    height: 790,
    nodes: [
      {
        id: 'g1', x: 420, y: 24, w: 280, h: 68, type: 'start', ofiju: 'OFIJU_GAR',
        title: 'Detención / Flagrancia',
        sub: 'Registro inmediato en CJD',
        deadline: 'Inmediato',
        norm: 'Ac. 14565 Anexo I Arts. 2 y 19 · Arts. 266–268 CPP',
        detail: 'Ante detención en turno telefónico o aprehensión policial, se registra actuación, datos del detenido y medida. Si cae el sistema, comunicación inmediata a OfiJu Eje.',
        deadlineId: '24h-audiencia-unilateral'
      },
      {
        id: 'g2', x: 420, y: 132, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Flagrancia o Detenido?',
        sub: 'Nómina diaria → OfiJu Eje',
        deadline: 'Diario / ≤ 24 hs',
        norm: 'Art. 268 CPP · Anexo I Art. 20 · Anexo IV Art. 10',
        detail: 'OfiJu Gar remite diariamente la nómina de privados de libertad a OfiJu Eje. Si es aprehensión en flagrancia, el control de legalidad ante el Juez de Ejecución y Detenidos debe hacerse en ≤ 24 horas corridas (Art. 19 Const. Prov.).',
        deadlineId: '24h-flagrancia-control'
      },
      {
        id: 'g3', x: 24, y: 134, w: 256, h: 70, type: 'process', ofiju: 'OFIJU_EJE',
        title: 'Control de Legalidad',
        sub: 'Juez de Ejecución y Detenidos',
        deadline: '≤ 24 hs corridas',
        norm: 'Arts. 48 inc. d y 268 CPP · Anexo IV Art. 10',
        detail: 'OfiJu Eje abre/vincula la CJD con número único y celebra la audiencia de control de legalidad de la detención (puede ser vespertina o remota).',
        deadlineId: '24h-flagrancia-control'
      },
      {
        id: 'g4', x: 840, y: 134, w: 256, h: 70, type: 'process', ofiju: 'OFIJU_GAR',
        title: 'Audiencia Unilateral Urgente',
        sub: 'Allanamiento / Comprobación directa',
        deadline: '≤ 24 hs (o menor)',
        norm: 'Art. 199 CPP · Anexo I Art. 26',
        detail: 'Para medidas urgentes en turno telefónico, el juez solicita a OfiJu Gar fijar audiencia unilateral dentro de 24 hs y firma orden por medio electrónico.',
        deadlineId: '24h-audiencia-unilateral'
      },
      {
        id: 'g5', x: 420, y: 262, w: 280, h: 74, type: 'process', ofiju: 'OFIJU_GAR',
        title: 'Audiencia de Imputación + OMAS',
        sub: 'Multipropósito · Interpelación Art. 3',
        deadline: '≤ 72 hs corridas',
        norm: 'Arts. 266, 274, 309–310 CPP · Anexo I Arts. 21–23',
        detail: 'Con informe técnico previo de OMAS, se formaliza la imputación y el juez interpela obligatoriamente sobre salidas alternativas. Si no se resuelve coerción en 72 hs → libertad (salvo prórroga única fiscal ≤ 10 d por complejidad probatoria).',
        deadlineId: '72h-audiencia-imputacion'
      },
      {
        id: 'g6', x: 420, y: 382, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Salida Alternativa?',
        sub: 'Art. 3 · Mediación / Abrev. / Directo',
        deadline: 'En audiencia',
        norm: 'Arts. 3, 13–16, 379, 384 CPP · Anexo I Art. 23',
        detail: 'Las partes pueden acordar conciliación, mediación, suspensión a prueba, juicio abreviado o Acuerdo de Juicio Directo (Art. 384, salta directamente a Auto de Apertura).',
        deadlineId: null
      },
      {
        id: 'g7', x: 24, y: 382, w: 256, h: 74, type: 'end', ofiju: 'OFIJU_EJE',
        title: 'Salida Alternativa / Directo',
        sub: 'Control OMAS o pase a OfiJu Jui',
        deadline: 'Inmediato',
        norm: 'Arts. 14–16 y 384 CPP · Anexo II Art. 29 · Anexo IV Art. 28',
        detail: 'Si hay Probation o Condena Condicional, pasa a OfiJu Eje / OMAS para control periódico. Si hay Acuerdo de Juicio Directo, OfiJu Gar remite el auto de apertura a OfiJu Jui.',
        deadlineId: null
      },
      {
        id: 'g8', x: 420, y: 512, w: 280, h: 74, type: 'process', ofiju: 'OFIJU_GAR',
        title: 'Desarrollo de IPP y Cautelares',
        sub: 'Prisión Prev. ≤ 2a · Revisión ≤ 72h',
        deadline: '1 año (+180 d)',
        norm: 'Arts. 275, 277, 312–319 CPP · Anexo I Arts. 9–18',
        detail: 'La IPP dura máximo 1 año (prorrogable hasta 180 días en audiencia; en causas complejas 2 años + 1 año). Pedidos de cese/sustitución de coerción se resuelven en ≤ 72 hs (rechazo revisable en 24 hs).',
        deadlineId: '1a-duracion-ipp'
      },
      {
        id: 'g9', x: 840, y: 512, w: 256, h: 74, type: 'process', ofiju: 'OFIJU_GAR',
        title: 'Apelación en Garantías',
        sub: 'Tribunal de 2 Jueces de Garantías',
        deadline: '3 d caut. / 5 d otras',
        norm: 'Art. 422 CPP · Anexo I Arts. 32–33',
        detail: 'Contra resoluciones no definitivas de Garantías, OGA sortea 2 Jueces de Garantías que no intervinieron para audiencia oral de apelación.',
        deadlineId: '3d-apelacion-cautelar'
      },
      {
        id: 'g10', x: 170, y: 664, w: 280, h: 76, type: 'end', ofiju: 'OFIJU_GAR',
        title: 'Pedido de Sobreseimiento',
        sub: 'Vista 3 d · Secuestros y Costas',
        deadline: '3 días hábiles',
        norm: 'Arts. 321–325 CPP · Anexo I Arts. 30–31',
        detail: 'Víctima, querella y defensa tienen 3 días para objetar/oponerse. Se resuelve en audiencia. Prohibido archivar sin destino definitivo de bienes secuestrados (Ley 7838) y costas.',
        deadlineId: '3d-objecion-sobreseimiento'
      },
      {
        id: 'g11', x: 670, y: 664, w: 280, h: 76, type: 'end', ofiju: 'OFIJU_JUI',
        title: 'Acusación Fiscal → OfiJu Jui',
        sub: 'Vinculación CJD y pase a Juicio',
        deadline: 'Remisión digital',
        norm: 'Art. 326 CPP · Anexo II Art. 19',
        detail: 'El Fiscal carga la acusación escrita en OfiJu Gar, que vincula el número único de CJD y la habilita/remite digitalmente a la Oficina de Juicio (OfiJu Jui).',
        deadlineId: '10d-traslado-querella'
      }
    ],
    edges: [
      { from: 'g1', to: 'g2', label: '' },
      { from: 'g2', to: 'g3', label: 'Flagrancia ≤24h' },
      { from: 'g3', to: 'g5', label: 'Concluido control' },
      { from: 'g2', to: 'g4', label: 'Urgencia IPP' },
      { from: 'g2', to: 'g5', label: 'Solicitud Fiscal' },
      { from: 'g5', to: 'g6', label: 'Formalizada IPP' },
      { from: 'g6', to: 'g7', label: 'SÍ' },
      { from: 'g6', to: 'g8', label: 'NO · Sigue IPP' },
      { from: 'g8', to: 'g9', label: 'Incidente apelable' },
      { from: 'g8', to: 'g10', label: 'Sin mérito' },
      { from: 'g8', to: 'g11', label: 'Con mérito' }
    ]
  },
  {
    id: 'flujo-juicio',
    shortTitle: '2. Control de Acusación y Debate',
    badge: 'Anexo II · OfiJu Jui + OGA + OfiJu Jur',
    title: 'Flujo de Etapa de Juicio: Preparatoria, Abreviado y Debate Oral',
    description: 'Muestra el circuito completo en la Oficina de Juicio (OfiJu Jui), diferenciando causas con/sin detenidos, revisión probatoria, límite de 5 días para abreviado y cesura.',
    width: 1120,
    height: 850,
    nodes: [
      {
        id: 'j1', x: 420, y: 20, w: 280, h: 68, type: 'start', ofiju: 'OFIJU_JUI',
        title: 'Ingreso Acusación en OfiJu Jui',
        sub: 'CJD vinculada · Sorteo Juez Preparatorio',
        deadline: 'Art. 329 CPP',
        norm: 'Arts. 328–329 CPP · Anexo II Arts. 19–21',
        detail: 'OfiJu Jui recibe la acusación remitida por OfiJu Gar. En causas CON detenidos ya comunica en la 1ª providencia juez y fecha de audiencia y avisa a OfiJu Eje; SIN detenidos exige pedido expreso de parte (Art. 50).',
        deadlineId: '10d-traslado-querella'
      },
      {
        id: 'j2', x: 420, y: 128, w: 280, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Traslados de Acusación',
        sub: 'Querella 10 d → Defensa 10 d (+10)',
        deadline: '10 d + 10 d hábiles',
        norm: 'Arts. 328–330 CPP · Anexo II Art. 20',
        detail: 'Primero 10 días hábiles al querellante/actor civil; vencido ese plazo, 10 días hábiles al imputado y su defensa (prorrogables hasta 10 más por OfiJu) para ofrecer prueba y oponer excepciones.',
        deadlineId: '10d-traslado-defensa'
      },
      {
        id: 'j3', x: 420, y: 242, w: 280, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Control de Acusación',
        sub: 'Multipropósito · Excepciones · Prueba',
        deadline: 'Estipulaciones 334',
        norm: 'Arts. 331–335 CPP · Anexo II Arts. 17, 26, 39',
        detail: 'Interpelación obligatoria inicial sobre salidas alternativas con informe OMAS. Resolución de cuestiones preliminares, convenciones probatorias y admisibilidad de prueba para debate y cesura.',
        deadlineId: null
      },
      {
        id: 'j4', x: 840, y: 242, w: 256, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Impugnación de Prueba',
        sub: 'Reconsideración / Juez Revisor',
        deadline: 'Cuarto intermedio',
        norm: 'Art. 335 CPP · Anexo II Arts. 17 y 39',
        detail: 'Reconsideración resuelta en el acto por el mismo juez. Revisión resuelta en audiencia inmediata por el Juez Revisor unipersonal sorteado por OGA (irrecurrible; cabe protesta).',
        deadlineId: null
      },
      {
        id: 'j5', x: 420, y: 356, w: 280, h: 70, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Auto de Apertura del Juicio',
        sub: 'Irrecurrible · Prueba y secuestros',
        deadline: 'Inicia ventana 5 d',
        norm: 'Art. 336 CPP · Anexo II Art. 25',
        detail: 'Detalla prueba admitida por etapa (debate vs pena), testigos por parte, pericias pendientes y número de interno de bienes secuestrados. El juez notifica el límite de 5 días para juicio abreviado.',
        deadlineId: '5d-juicio-abreviado'
      },
      {
        id: 'j6', x: 420, y: 472, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Abreviado ≤ 5 días?',
        sub: 'Pleno (379) o Parcial (383)',
        deadline: '≤ 5 días hábiles',
        norm: 'Arts. 379–383 CPP · Anexo II Arts. 26–28',
        detail: 'Plazo fatal posterior a la notificación del auto de apertura. Interviene el juez de control de acusación. Si lo rechaza: queda excluido de instancias ulteriores y se elimina el video del sistema.',
        deadlineId: '5d-juicio-abreviado'
      },
      {
        id: 'j7', x: 24, y: 472, w: 256, h: 74, type: 'end', ofiju: 'OFIJU_JUI',
        title: 'Sentencia en Abreviado',
        sub: 'En la misma audiencia (Art. 381)',
        deadline: 'Inmediato',
        norm: 'Arts. 380–382 CPP · Anexo II Art. 27',
        detail: 'Admitido el acuerdo, se dicta sentencia en el acto (pena no mayor a la acordada). Si es condena condicional firme, remisión inmediata a OMAS; si es efectiva, a OfiJu Eje.',
        deadlineId: null
      },
      {
        id: 'j8', x: 420, y: 598, w: 280, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Integración Tribunal y Debate',
        sub: 'OGA: 5 d · Inicio ≥ 10 d · >20 d Sustituto',
        deadline: '5 d / ≥ 10 d hábiles',
        norm: 'Art. 337 CPP · Anexo II Arts. 18 y 30',
        detail: 'Firme la apertura y vencido el plazo de abreviado, la OGA integra el tribunal en 5 días y fija inicio del debate no antes de 10 días (si estima >20 días de debate, sortea juez sustituto).',
        deadlineId: '5d-integracion-tribunal'
      },
      {
        id: 'j9', x: 840, y: 598, w: 256, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: 'Juicio por Jurados (8478)',
        sub: 'Traspaso inmediato CJD a OfiJu Jur',
        deadline: 'Inmediato',
        norm: 'Art. 4 CPP · Ley 8478 · Anexo II Art. 38',
        detail: 'En causas de competencia del jurado popular, OfiJu Jur asume la logística de selección de jurados, debate, deliberación y audiencia posterior de cesura.',
        deadlineId: null
      },
      {
        id: 'j10', x: 400, y: 724, w: 320, h: 82, type: 'end', ofiju: 'OFIJU_JUI',
        title: 'Debate (2 Etapas) y Sentencia',
        sub: 'Culpabilidad → Cesura · Fundamentos ≤ 5/10/20 d',
        deadline: 'Delib. ≤ 48h · Fund. ≤ 5d',
        norm: 'Arts. 338, 346, 358–361 CPP · Anexo II Arts. 31, 36–37',
        detail: 'Suspensión máxima del debate: 10 días. Deliberación inmediata (excepcional 48 hs). Fundamentos diferibles hasta 5 días (10 si hubo suspensión; 20 si debate >3 meses). Pronunciamiento obligatorio sobre secuestros y costas.',
        deadlineId: '5d-diferimiento-sentencia'
      }
    ],
    edges: [
      { from: 'j1', to: 'j2', label: '' },
      { from: 'j2', to: 'j3', label: 'Vencidos traslados' },
      { from: 'j3', to: 'j4', label: 'Cuestiona prueba' },
      { from: 'j4', to: 'j5', label: 'Resuelta revisión' },
      { from: 'j3', to: 'j5', label: 'Sin impugnación' },
      { from: 'j5', to: 'j6', label: 'Notificado Auto' },
      { from: 'j6', to: 'j7', label: 'SÍ · Admitido' },
      { from: 'j6', to: 'j8', label: 'NO / Rechazado' },
      { from: 'j8', to: 'j9', label: 'Si es Ley 8478' },
      { from: 'j8', to: 'j10', label: 'Tribunal técnico' },
      { from: 'j9', to: 'j10', label: 'Veredicto + Cesura' }
    ]
  },
  {
    id: 'flujo-impugnacion',
    shortTitle: '3. Impugnación y Recursos',
    badge: 'Anexo III · OfiJu Imp',
    title: 'Flujo del Sistema Recursivo: Apelación, Queja y Doble Conforme',
    description: 'Circuito desde la interposición en CJD, control formal con intimación de 5 días, sorteo OGA (presidencia al 1° sorteado) y resolución sin reenvío.',
    width: 1120,
    height: 780,
    nodes: [
      {
        id: 'i1', x: 420, y: 24, w: 280, h: 72, type: 'start', ofiju: 'OFIJU_IMP',
        title: 'Interposición en CJD (Art. 422)',
        sub: 'Sentencia 10 d · Cautelar 3 d · Otras 5 d',
        deadline: '3 / 5 / 10 días',
        norm: 'Arts. 419–422 y 448 CPP · Anexo II Art. 41 · Anexo III Art. 19',
        detail: 'Presentado por escrito fundado (o en la misma audiencia). La oficina de origen (Gar, Jui o Eje) deriva el recurso de forma inmediata por sistema a OfiJu Imp.',
        deadlineId: '10d-apelacion-sentencia'
      },
      {
        id: 'i2', x: 420, y: 140, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Cumple Requisitos Formales?',
        sub: 'Control de OfiJu Imp',
        deadline: 'Inmediato',
        norm: 'Anexo III Art. 19 · Arts. 50 inc. c y 422 CPP',
        detail: 'OfiJu Imp identifica el tipo de trámite y verifica los recaudos formales de interposición.',
        deadlineId: '5d-subsanacion-apelacion'
      },
      {
        id: 'i3', x: 840, y: 140, w: 256, h: 74, type: 'process', ofiju: 'OFIJU_IMP',
        title: 'Subsanación / Queja',
        sub: 'Subsanar 5 d · Queja denegatoria 5 d',
        deadline: '5 días hábiles',
        norm: 'Anexo III Art. 19 · Art. 431 CPP',
        detail: 'Si hay defectos formales, se intima a corregirlos en 5 días bajo sanción de inadmisibilidad. Ante denegatoria indebida, procede Queja en 5 días con link audiovisual o copias.',
        deadlineId: '5d-subsanacion-apelacion'
      },
      {
        id: 'i4', x: 420, y: 268, w: 280, h: 72, type: 'process', ofiju: 'OFIJU_IMP',
        title: 'Sorteo OGA e Integración',
        sub: '1° sorteado = Presidente y 1° voto',
        deadline: 'Flujo de Casos',
        norm: 'Anexo III Arts. 14–18',
        detail: 'La OGA sortea a los magistrados de Impugnación (Top 4 horas → Top 2 audiencias → sorteo). El orden de sorteo fija presidencia y orden de votación (1°, 2° y 3° voto).',
        deadlineId: null
      },
      {
        id: 'i5', x: 420, y: 386, w: 280, h: 74, type: 'process', ofiju: 'OFIJU_IMP',
        title: 'Audiencia Oral de Apelación',
        sub: 'Agravios · Prueba · Motivos nuevos',
        deadline: 'Intervalo máx. 10 d',
        norm: 'Arts. 423–424 CPP · Anexo III Arts. 10–12, 20–21',
        detail: 'Presencial o remota. Los recurrentes exponen agravios y el imputado puede introducir motivos nuevos. Si se ofreció prueba con el recurso y resulta útil, se produce en este acto.',
        deadlineId: '10d-intervalo-audiencias'
      },
      {
        id: 'i6', x: 420, y: 506, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Objeto = Sentencia?',
        sub: 'Plazo de resolución Art. 425',
        deadline: '20 d vs. Inmediato',
        norm: 'Art. 425 CPP · Anexo III Art. 22',
        detail: 'El plazo depende del objeto del recurso: sentencia definitiva habilita hasta 20 días; cualquier otra resolución se decide de inmediato al finalizar la audiencia.',
        deadlineId: '20d-sentencia-impugnacion'
      },
      {
        id: 'i7', x: 40, y: 642, w: 270, h: 80, type: 'end', ofiju: 'OFIJU_IMP',
        title: 'Resolución Inmediata',
        sub: 'Al finalizar la audiencia',
        deadline: 'Inmediato',
        norm: 'Art. 425 CPP · Anexo III Art. 22',
        detail: 'En medidas cautelares, incidentes de ejecución u otras resoluciones no definitivas, los jueces resuelven y fundan al término de la audiencia.',
        deadlineId: null
      },
      {
        id: 'i8', x: 425, y: 642, w: 270, h: 80, type: 'end', ofiju: 'OFIJU_IMP',
        title: 'Sentencia de Impugnación',
        sub: 'Sin reenvío (Art. 427) · Costas',
        deadline: '≤ 20 días hábiles',
        norm: 'Arts. 425 y 427 CPP · Anexo III Arts. 22–24',
        detail: 'Se resuelve sin reenvío valorando los registros audiovisuales del debate. Debe expedirse sobre bienes secuestrados y costas.',
        deadlineId: '20d-sentencia-impugnacion'
      },
      {
        id: 'i9', x: 825, y: 642, w: 265, h: 80, type: 'end', ofiju: 'OFIJU_IMP',
        title: 'Doble Conforme (Art. 426)',
        sub: '3 nuevos jueces si revoca absolución',
        deadline: 'Nuevo sorteo OGA',
        norm: 'Art. 426 CPP · Anexo III Art. 15 inc. b',
        detail: 'Si la sentencia revoca una absolución y condena por primera vez (o agrava pena), el imputado puede apelar ante 3 nuevos Jueces de Impugnación sorteados por la OfiJu.',
        deadlineId: '10d-apelacion-sentencia'
      }
    ],
    edges: [
      { from: 'i1', to: 'i2', label: 'Derivación inmediata' },
      { from: 'i2', to: 'i3', label: 'Defectos / Denegado' },
      { from: 'i3', to: 'i4', label: 'Subsanado / Admitido' },
      { from: 'i2', to: 'i4', label: 'Admisible' },
      { from: 'i4', to: 'i5', label: 'Fijación OGA' },
      { from: 'i5', to: 'i6', label: 'Cierre debate' },
      { from: 'i6', to: 'i7', label: 'NO (Otras)' },
      { from: 'i6', to: 'i8', label: 'SÍ (Sentencia)' },
      { from: 'i8', to: 'i9', label: 'Revoca absolución' }
    ]
  },
  {
    id: 'flujo-ejecucion',
    shortTitle: '4. Ejecución de Pena y OMAS',
    badge: 'Anexo IV · OfiJu Eje + OMAS',
    title: 'Flujo de Ejecución Penal, Cómputo, Beneficios y Reglas de Conducta',
    description: 'Bifurcación operativa tras sentencia firme o salida alternativa: cómputo y cronograma proactivo para penas efectivas vs. seguimiento OMAS para modalidades alternativas.',
    width: 1120,
    height: 780,
    nodes: [
      {
        id: 'e1', x: 420, y: 24, w: 280, h: 70, type: 'start', ofiju: 'OFIJU_EJE',
        title: 'Sentencia Firme / Medida Alt.',
        sub: 'Comunicación Gar / Jui / Imp → OfiJu Eje',
        deadline: 'Inmediato',
        norm: 'Arts. 442 y 446 CPP · Anexo II Art. 32 · Anexo IV Arts. 18 y 28',
        detail: 'Solo se ejecutan sentencias firmes. Las oficinas de Garantías, Juicio o Impugnación comunican a OfiJu Eje toda condena efectiva, condicional, probation o libertad alternativa.',
        deadlineId: null
      },
      {
        id: 'e2', x: 420, y: 136, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Pena Efectiva o Reglas?',
        sub: 'Tipo de ejecución penal',
        deadline: 'Clasificación',
        norm: 'Anexo IV Cap. IV y Cap. VII',
        detail: 'Define si tramita por cómputo y régimen progresivo penitenciario (Ley 24.660) o por control de reglas de conducta vía OMAS.',
        deadlineId: null
      },
      {
        id: 'e3', x: 110, y: 268, w: 280, h: 74, type: 'process', ofiju: 'OFIJU_EJE',
        title: 'Cómputo de Pena (Art. 443)',
        sub: 'Vencimiento y fechas de aptitud',
        deadline: 'Oposición: 3 días',
        norm: 'Art. 443 CPP · Anexo IV Arts. 18–19',
        detail: 'El Juez de Ejecución fija vencimiento de condena y fechas de egresos transitorios/definitivos. Las partes tienen 3 días hábiles para oponerse en audiencia. Si hay unificación (Art. 444), se practica nuevo cómputo.',
        deadlineId: '3d-oposicion-computo'
      },
      {
        id: 'e4', x: 110, y: 396, w: 280, h: 76, type: 'process', ofiju: 'OFIJU_EJE',
        title: 'Cronograma Proactivo + SP',
        sub: 'Informes requeridos de oficio',
        deadline: 'Oficio proactivo',
        norm: 'Anexo IV Arts. 21 y 23',
        detail: 'Firme el cómputo, OfiJu Eje notifica el cronograma de beneficios al Servicio Penitenciario y solicita de oficio los informes del Consejo Correccional antes de cada vencimiento.',
        deadlineId: null
      },
      {
        id: 'e5', x: 110, y: 526, w: 280, h: 76, type: 'process', ofiju: 'OFIJU_EJE',
        title: 'Audiencia Beneficios / Urgencias',
        sub: 'Salidas, Condicional, Asistida, Domic.',
        deadline: 'Urgencias: Inmediato',
        norm: 'Anexo IV Arts. 14–17, 24–25',
        detail: 'Sorteo OGA por categoría para beneficios del régimen progresivo. Toda urgencia de detenidos o informe crítico se eleva de manera inmediata al Juez de Ejecución.',
        deadlineId: null
      },
      {
        id: 'e6', x: 110, y: 656, w: 280, h: 72, type: 'end', ofiju: 'OFIJU_IMP',
        title: 'Apelación Ejecución (Art. 448)',
        sub: 'Elevación inmediata a OfiJu Imp',
        deadline: '5 días hábiles',
        norm: 'Art. 448 CPP · Anexo IV Art. 27',
        detail: 'Las decisiones del Juez de Ejecución y Detenidos son apelables por escrito fundado en 5 días hábiles ante la Oficina Judicial para resolución en audiencia.',
        deadlineId: '5d-apelacion-general'
      },
      {
        id: 'e7', x: 730, y: 268, w: 280, h: 74, type: 'process', ofiju: 'OFIJU_EJE',
        title: 'Control de Reglas vía OMAS',
        sub: 'Condicional · Probation · Libertades',
        deadline: 'Registro en CJD',
        norm: 'Art. 446 CPP · Anexo IV Art. 28',
        detail: 'La OfiJu Eje a través de la OMAS controla periódicamente el cumplimiento de las reglas de conducta e incorpora constancias en la Carpeta Judicial Digital.',
        deadlineId: null
      },
      {
        id: 'e8', x: 730, y: 396, w: 280, h: 74, type: 'decision', ofiju: 'TODAS',
        title: '¿Incumplimiento o Grave?',
        sub: 'Alerta inmediata OMAS → Partes',
        deadline: 'Inmediato',
        norm: 'Anexo IV Art. 28 ap. II',
        detail: 'Si OMAS detecta incumplimiento o episodio grave, OfiJu Eje notifica de inmediato a las partes y magistrados.',
        deadlineId: null
      },
      {
        id: 'e9', x: 730, y: 526, w: 280, h: 80, type: 'end', ofiju: 'OFIJU_EJE',
        title: 'Audiencia Revocación / Cierre',
        sub: 'Ejecución (Condena) · OGA (Probation)',
        deadline: 'Audiencia con partes',
        norm: 'Art. 16 y Art. 446 CPP · Anexo IV Art. 28',
        detail: 'Condenas condicionales y beneficios Ley 24.660: resuelve Juez de Ejecución. Suspensión a prueba: resuelve juez sorteado por Sistema de Gestión de Flujo de Casos. Si cumplió todo → extinción/sobreseimiento.',
        deadlineId: null
      }
    ],
    edges: [
      { from: 'e1', to: 'e2', label: '' },
      { from: 'e2', to: 'e3', label: 'Pena Efectiva' },
      { from: 'e3', to: 'e4', label: 'Cómputo firme' },
      { from: 'e4', to: 'e5', label: 'Informes en CJD' },
      { from: 'e5', to: 'e6', label: 'Si se apela (5 d)' },
      { from: 'e2', to: 'e7', label: 'Condicional / Probation' },
      { from: 'e7', to: 'e8', label: 'Seguimiento' },
      { from: 'e8', to: 'e9', label: 'Aviso inmediato' }
    ]
  },
  {
    id: 'flujo-oga',
    shortTitle: '5. Algoritmo de Sorteo OGA',
    badge: 'Transversal · Anexos I a IV',
    title: 'Flujo del Sistema de Gestión de Flujo de Casos (Asignación de Jueces)',
    description: 'Mecanismo informático y auditable común a Garantías, Juicio, Impugnación y Ejecución que garantiza el principio de Juez Natural y distribución equitativa de carga.',
    width: 1120,
    height: 700,
    nodes: [
      {
        id: 'o1', x: 390, y: 24, w: 340, h: 68, type: 'start', ofiju: 'TODAS',
        title: 'Fijación de Audiencia (OGA)',
        sub: 'Agendas y partes · Horario vespertino / remoto',
        deadline: 'Intervalo ≤ 10 d',
        norm: 'Ac. 14565: Anexo I Art. 10, Anexo II Art. 9, Anexo III Art. 10',
        detail: 'La OGA fija día y hora (incluyendo horario vespertino o modalidad remota/mixta). Si dura >1 día, las jornadas no consecutivas no pueden superar 10 días entre sí.',
        deadlineId: '10d-intervalo-audiencias'
      },
      {
        id: 'o2', x: 390, y: 130, w: 340, h: 68, type: 'process', ofiju: 'OFIJU_GAR',
        title: '1. Clasificación por Categoría',
        sub: 'Detenidos · UDIS · GAP/UDEC · Jurados · etc.',
        deadline: 'Por Anexo',
        norm: 'Anexo I Art. 16 · Anexo II Art. 14 · Anexo III Art. 15 · Anexo IV Art. 15',
        detail: 'Cada unidad clasifica la causa en su grilla de categorías (amparos, habeas corpus y habeas data tienen categoría asignada explícita en cada anexo).',
        deadlineId: null
      },
      {
        id: 'o3', x: 390, y: 236, w: 340, h: 72, type: 'process', ofiju: 'OFIJU_JUI',
        title: '2. Exclusiones Previas Automáticas',
        sub: 'Licencias · Causales Art. 59 b–e · Debate activo',
        deadline: 'Constancia sistema',
        norm: 'Anexo I Art. 17 · Anexo II Art. 15 · Anexo III Art. 16 · Anexo IV Art. 16',
        detail: 'Se excluye automáticamente a jueces en licencia y por causales objetivas de excusación del Art. 59 CPP. En Juicio, también a quienes estén en debate o deliberación.',
        deadlineId: null
      },
      {
        id: 'o4', x: 390, y: 346, w: 340, h: 68, type: 'process', ofiju: 'OFIJU_IMP',
        title: '3. Filtro de Carga Horaria → Top 4',
        sub: '4 jueces con menor cantidad de horas efectivas',
        deadline: 'En la categoría',
        norm: 'Anexo I Art. 18 · Anexo II Art. 16 · Anexo III Art. 17 · Anexo IV Art. 17',
        detail: 'Entre los jueces disponibles, el sistema selecciona a los cuatro (4) magistrados que registren la menor cantidad de horas efectivas de audiencia dentro de esa categoría.',
        deadlineId: null
      },
      {
        id: 'o5', x: 390, y: 452, w: 340, h: 68, type: 'process', ofiju: 'OFIJU_EJE',
        title: '4. Filtro de Audiencias → Top 2',
        sub: '2 jueces con menor cantidad de audiencias asignadas',
        deadline: 'Equilibrio carga',
        norm: 'Anexo I Art. 18 · Anexo II Art. 16 · Anexo III Art. 17 · Anexo IV Art. 17',
        detail: 'Entre esos 4 magistrados preseleccionados, filtra a los dos (2) que registren la menor cantidad total de audiencias asignadas.',
        deadlineId: null
      },
      {
        id: 'o6', x: 390, y: 560, w: 340, h: 78, type: 'end', ofiju: 'TODAS',
        title: '5. Sorteo Aleatorio Final Auditable',
        sub: 'Designación en CJD · Imp: 1° = Presidente y 1° voto',
        deadline: 'Registro en CJD',
        norm: 'Ac. 14565 Anexo III Art. 18 · Anexo II Art. 18',
        detail: 'El sorteo aleatorio entre los 2 finalistas define al magistrado titular. Si el debate estimado supera 20 días, se sortean también jueces sustitutos; si se suspende la audiencia, OGA reprograma y reasigna.',
        deadlineId: null
      }
    ],
    edges: [
      { from: 'o1', to: 'o2', label: '' },
      { from: 'o2', to: 'o3', label: '' },
      { from: 'o3', to: 'o4', label: 'Habilitados' },
      { from: 'o4', to: 'o5', label: 'Top 4 horas' },
      { from: 'o5', to: 'o6', label: 'Top 2 audiencias' }
    ]
  }
];
