// Lexsali — Agente Tutor Amigable paso a paso de Plataforma Innovalexsal
// Enseña de manera clara, cercana y práctica cada etapa del Nuevo Código Procesal Penal de Salta
// (Ley 8.520 — Act. Mayo 2026) y la Acordada Nº 14565, exactamente siguiendo los pasos de cada ruta.
// Cada paso incluye: 2 posibilidades de "Truco para recordar" y 2 preguntas rápidas de 2 opciones (A / B).

import { TIMELINE_STEPS, PROCEDURAL_ROUTES } from './data/protocols.js';
import { buildLocalAgentResponse, queryLiveGeminiNotebook } from './agent.js';

export const LEXSALI_STEP_LESSONS = {
  'step-1': {
    friendlyIntro: '¡Empecemos por el principio! Todo proceso penal judicializado arranca abriendo su "legajo digital único": la Carpeta Judicial Digital (CJD). Así nadie pierde un escrito y todas las oficinas hablan el mismo idioma.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: '1 sola CJD con 1 número único para todas las instancias; y en urgencias de turno (allanamientos), reloj máximo de 24 horas para la audiencia unilateral.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Piensa en la CJD como el "DNI digital de la causa": nace en Garantías y la acompaña igual en Juicio, Impugnación y Ejecución sin volver al papel.'
      }
    ],
    quizzes: [
      {
        question: 'Si el fiscal pide un allanamiento urgente en turno telefónico, ¿cuál es el plazo máximo para fijar la audiencia unilateral?',
        options: ['Hasta 24 horas (o menos según urgencia)', 'Hasta 5 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Anexo I Art. 26 (Acordada 14565) y Art. 199 CPP: máximo 24 horas, o menos si la urgencia lo exige.',
        feedbackWrong: '¡Buen intento! Para comprobaciones directas urgentes en turno, el límite máximo es 24 horas (Anexo I Art. 26 y Art. 199 CPP).'
      },
      {
        question: 'Si el sistema informático se cae durante un turno con detención, ¿qué debe hacerse?',
        options: ['Esperar al día hábil siguiente sin avisar', 'Comunicar de inmediato a OfiJu Eje por vía institucional y cargar luego'],
        correctIndex: 1,
        feedbackOk: '¡Perfecto! Anexo I Art. 19: comunicación inmediata por la vía más expedita a OfiJu Eje y carga en sistema apenas se restablezca.',
        feedbackWrong: '¡Ojo con la contingencia! El Anexo I Art. 19 ordena avisar de inmediato a OfiJu Eje por correo/mensajería oficial y luego volcarlo al sistema.'
      }
    ]
  },
  'step-2': {
    friendlyIntro: 'Cuando alguien es detenido, el sistema activa una alerta diaria inmediata entre oficinas. Si fue aprehendido en flagrancia (con las manos en la masa), la Constitución de Salta exige que un juez controle la legalidad de esa detención muy rápido.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Flagrancia = 24 horas CORRIDAS ante el Juez de Ejecución y Detenidos (OfiJu Eje). ¡Sábados, domingos y feriados cuentan!'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Imagina el Control de Legalidad como el "check-in constitucional" obligatorio del Art. 19 Const. Prov.: verifica que nadie esté detenido arbitrariamente.'
      }
    ],
    quizzes: [
      {
        question: '¿Ante qué magistrado y en qué plazo debe conducirse al aprehendido en flagrancia para control de legalidad?',
        options: ['Juez de Ejecución y Detenidos dentro de 24 horas corridas', 'Juez de Juicio dentro de 72 horas hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Brillante! Art. 268 CPP y Art. 19 Const. Prov.: 24 horas corridas ante el Juez de Ejecución y Detenidos.',
        feedbackWrong: 'Recuerda: en flagrancia son 24 horas corridas ante el Juez de Ejecución y Detenidos (Art. 268 CPP / Anexo IV Art. 10).'
      },
      {
        question: '¿Con qué frecuencia remite OfiJu Gar la nómina actualizada de personas detenidas hacia OfiJu Eje?',
        options: ['Diariamente por sistema', 'Una vez por semana'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Anexo I Art. 20: remisión diaria por sistema (semanal es la nómina de rebeldes en OfiJu Jui).',
        feedbackWrong: 'La nómina de detenidos se remite DIARIAMENTE (Anexo I Art. 20). Lo que es semanal es la lista de rebeldes en Juicio.'
      }
    ]
  },
  'step-3': {
    friendlyIntro: 'Llegamos a una de las audiencias más importantes del proceso: la Audiencia de Imputación. Aquí el fiscal explica formalmente de qué se acusa a la persona, el juez pregunta si hay una salida alternativa (Art. 3) y, si está detenida, se decide si sigue presa o con una medida menos grave usando el informe de la OMAS.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Regla del 72: máximo 72 horas corridas desde la detención. Si no se dicta coerción → libertad (salvo prórroga única fiscal de hasta 10 días).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Antes de abrir la audiencia, revisa el "trío obligatorio": 1) Formulario fiscal, 2) Informe OMAS listo y 3) Pregunta inicial del juez por salidas alternativas (Art. 3).'
      }
    ],
    quizzes: [
      {
        question: '¿Qué informe técnico debe estar disponible al momento de la audiencia de imputación con detenido?',
        options: ['Informe de la OMAS (Medidas Alternativas y Sustitutivas)', 'Cómputo de pena del Servicio Penitenciario'],
        correctIndex: 0,
        feedbackOk: '¡Excelente! Anexo I Art. 22: la OMAS aporta datos de arraigo y condiciones personales para evaluar alternativas a la prisión preventiva.',
        feedbackWrong: 'El informe técnico previo obligatorio es el de la OMAS (Anexo I Art. 22 y Art. 274 CPP).'
      },
      {
        question: '¿Puede el fiscal pedir excepcionalmente una prórroga del plazo de detención de 72 horas?',
        options: ['Sí, por única vez hasta 10 días por complejidad probatoria', 'No, nunca admite prórroga'],
        correctIndex: 0,
        feedbackOk: '¡Muy bien! Arts. 266 y 267 CPP permiten una prórroga excepcional y única de hasta 10 días en audiencia por complejidad probatoria.',
        feedbackWrong: 'Sí existe una excepción: por única vez en la audiencia del Art. 310, hasta 10 días por complejidad probatoria (Art. 266 CPP).'
      }
    ]
  },
  'step-4': {
    friendlyIntro: 'Ahora entra en marcha la Investigación Penal Preparatoria (IPP), dirigida por el Fiscal. Los Jueces de Garantías ya no "investigan", sino que controlan garantías y resuelven pedidos en audiencias flexibles y multipropósito, asignados por el sorteo justo de la OGA.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: '"1 + 180" para la IPP ordinaria (1 año + 180 días prórroga); "2 años" tope de prisión preventiva; y "72 hs" para audiencia de revocación de cautelar.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'El Juez de Garantías actúa como "árbitro de cancha": el fiscal arma la investigación y el juez solo interviene en audiencias flexibles multipropósito.'
      }
    ],
    quizzes: [
      {
        question: '¿Cuál es la duración máxima ordinaria de la IPP contada desde la última formalización?',
        options: ['1 año (prorrogable hasta 180 días en audiencia)', '3 años (sin prórroga)'],
        correctIndex: 0,
        feedbackOk: '¡Muy bien! Arts. 317 y 318 CPP: 1 año de duración ordinaria, prorrogable hasta 180 días (3 años es el tope de todo el proceso).',
        feedbackWrong: 'La IPP ordinaria dura hasta 1 año (Art. 317) + 180 días de prórroga (Art. 318). Los 3 años son el máximo del proceso entero (Art. 176).'
      },
      {
        question: 'Si la defensa pide sustituir una prisión preventiva, ¿en qué plazo máximo debe celebrarse la audiencia?',
        options: ['Dentro de las 72 horas corridas', 'Dentro de los 10 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Art. 277 CPP: la audiencia nunca puede demorar más de 72 horas (y si se rechaza, es revisable en 24 horas).',
        feedbackWrong: 'Art. 277 CPP: la solicitud de revocación o sustitución de coerción se resuelve en audiencia en un plazo nunca mayor a 72 horas.'
      }
    ]
  },
  'step-5': {
    friendlyIntro: 'Cuando el Fiscal termina de investigar, tiene una bifurcación clara: o pide el Sobreseimiento (cerrar la causa porque no hay delito o prueba suficiente) o presenta la Acusación por escrito para llevar el caso a Juicio.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Vista de sobreseimiento = 3 días hábiles para víctima/querella/defensa. Cierre sin bienes secuestrados resueltos = 0 posibilidades (prohibido archivar).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Regla de la "puerta cerrada": antes de archivar cualquier causa, el juez siempre debe pasar llave sobre dos cosas: bienes secuestrados (Ley 7838) y costas.'
      }
    ],
    quizzes: [
      {
        question: '¿Se puede archivar una causa sin pronunciarse sobre el destino definitivo de los bienes secuestrados?',
        options: ['No, está expresamente prohibido (Anexo I Art. 30)', 'Sí, si son bienes menores'],
        correctIndex: 0,
        feedbackOk: '¡Perfecto! Anexo I Art. 30 (y Anexos II y III): nunca se archiva sin resolver la totalidad de los bienes secuestrados y costas.',
        feedbackWrong: '¡Regla de oro de la Acordada 14565! En ningún caso puede archivarse sin pronunciamiento expreso sobre todos los secuestros (Ley 7838).'
      },
      {
        question: '¿Qué plazo tiene la víctima o querellante para objetar/oponerse a un pedido fiscal de sobreseimiento?',
        options: ['3 días hábiles', '10 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Correcto! Art. 322 CPP: 3 días hábiles desde la intervención dada por la Oficina Judicial.',
        feedbackWrong: 'El plazo para objetar o oponerse al pedido de sobreseimiento es de 3 días hábiles (Art. 322 CPP).'
      }
    ]
  },
  'step-6': {
    friendlyIntro: '¡Cambiamos de oficina! La causa pasa de Garantías (OfiJu Gar) a Juicio (OfiJu Jui). Acá se corre un traslado ordenado para que nadie vaya a ciegas al juicio: primero mira la querella/actor civil y después la defensa.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Fórmula "10 → 10 (+10)": 10 días hábiles a querella/actor civil, y luego 10 días hábiles a defensa (prorrogables hasta 10 más por OfiJu).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Semáforo de audiencias en OfiJu Jui: con DETENIDO arranca en verde automático (1ª providencia); en LIBERTAD espera el "toque de timbre" (pedido expreso de parte).'
      }
    ],
    quizzes: [
      {
        question: 'En causas SIN personas privadas de libertad, ¿puede OfiJu Jui fijar la audiencia de control sin pedido expreso de las partes?',
        options: ['No, requiere pedido expreso de las partes', 'Sí, la fija siempre automáticamente'],
        correctIndex: 0,
        feedbackOk: '¡Exactísimo! Art. 50 último párrafo CPP y Anexo II Art. 23: solo con detenidos se fija en la primera providencia.',
        feedbackWrong: 'En causas con imputado en libertad, la OfiJu Jui no puede fijar audiencias sin pedido expreso de partes (Anexo II Art. 23).'
      },
      {
        question: '¿Puede prorrogarse el traslado de 10 días que recibe la defensa para ofrecer prueba?',
        options: ['Sí, la OfiJu puede prorrogarlo hasta por otros 10 días', 'No, es improrrogable'],
        correctIndex: 0,
        feedbackOk: '¡Bien visto! Art. 329 CPP: si la defensa lo justifica, la Oficina Judicial puede otorgar prórroga hasta por otros 10 días.',
        feedbackWrong: 'Sí se puede: el Art. 329 CPP autoriza a la Oficina Judicial a prorrogarlo hasta por otros 10 días si la defensa lo justifica.'
      }
    ]
  },
  'step-7': {
    friendlyIntro: 'Esta audiencia es el "filtro inteligente" antes del juicio oral. El juez de control de acusación escucha excepciones, promueve acuerdos probatorios (para no discutir hechos obvios) y decide qué pruebas pasan al juicio. Al cierre dicta el Auto de Apertura.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: '1 Juez Revisor unipersonal para cuestiones de prueba (Art. 335); 2 Jueces de Juicio para las demás apelaciones no definitivas.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Piensa en el Auto de Apertura como el "guion limpio del debate": solo deja pasar prueba relevante y confiable, evitando sorpresas y pérdida de tiempo.'
      }
    ],
    quizzes: [
      {
        question: '¿Cómo se impugna la admisión o rechazo de una prueba en la audiencia de Control de Acusación?',
        options: ['Reconsideración en el acto o Revisión por un Juez Revisor unipersonal', 'Apelación escrita de 20 días ante Impugnación'],
        correctIndex: 0,
        feedbackOk: '¡Impecable! Art. 335 CPP y Anexo II Art. 39: reconsideración por el mismo juez o revisión en cuarto intermedio por Juez Revisor unipersonal.',
        feedbackWrong: 'Se resuelve ágilmente por reconsideración en la misma audiencia o por el Juez Revisor unipersonal sorteado (Art. 335 CPP).'
      },
      {
        question: '¿Es apelable el Auto de Apertura del Juicio Oral (Art. 336 CPP)?',
        options: ['No, es irrecurrible', 'Sí, en 10 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Correcto! Art. 336 último párrafo CPP: el auto de apertura del juicio oral es irrecurrible (sin perjuicio de la protesta previa).',
        feedbackWrong: 'El Art. 336 CPP establece expresamente que el auto de apertura del juicio oral es irrecurrible.'
      }
    ]
  },
  'step-8-abrev': {
    friendlyIntro: '¿Quieren evitar el debate oral porque hay acuerdo sobre los hechos y la pena? El Código fija una ventana súper clara: el Juicio Abreviado (pleno o parcial) solo se admite hasta 5 días hábiles después de notificado el Auto de Apertura.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Ventana fatal de 5 días hábiles post Auto de Apertura (Arts. 379 y 383). Si el juez lo rechaza: 0 huella (se excluye al juez y se borra el video).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'El rechazo del abreviado funciona como "borrón y cuenta nueva": protege la imparcialidad para que el juez del debate nunca conozca ese intento fallido.'
      }
    ],
    quizzes: [
      {
        question: '¿Qué pasa si el juez rechaza el acuerdo de Juicio Abreviado?',
        options: ['El juez queda excluido de actuar luego y se elimina el video del sistema', 'El mismo juez dirige el debate oral con la confesión'],
        correctIndex: 0,
        feedbackOk: '¡Totalmente correcto! Anexo II Art. 27 y Art. 382 CPP protegen la imparcialidad excluyendo al juez y borrando el video.',
        feedbackWrong: 'Si se rechaza, el juez queda excluido de instancias posteriores y se elimina el registro audiovisual (Anexo II Art. 27 / Art. 382 CPP).'
      },
      {
        question: '¿Hasta cuándo puede solicitarse el Juicio Abreviado (pleno o parcial)?',
        options: ['Hasta 5 días posteriores a la notificación del Auto de Apertura', 'En cualquier momento durante los alegatos finales'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Arts. 379 y 383 CPP y Anexo II Art. 26: el límite temporal es de 5 días hábiles posteriores a la notificación del auto de apertura.',
        feedbackWrong: 'Solo es admisible hasta 5 días después de notificado el Auto de Apertura (Art. 379 CPP / Anexo II Art. 26).'
      }
    ]
  },
  'step-8': {
    friendlyIntro: 'Con el Auto de Apertura firme y sin abreviado, la OGA prepara el gran escenario: sortea en 5 días al Tribunal de Debate (unipersonal o colegiado) y fija la fecha de inicio no antes de 10 días hábiles para que todos puedan citar a sus testigos.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Escalera "5 - 10 - 20": 5 días para integrar Tribunal · mínimo 10 días antes de iniciar debate · >20 días estimados = sortear Juez Sustituto.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'El juez sustituto es el "suplente de banco" en debates maratónicos: asiste a todas las audiencias para reemplazar de inmediato si un titular se enferma.'
      }
    ],
    quizzes: [
      {
        question: '¿A partir de qué duración estimada del debate oral es obligatorio sortear jueces sustitutos?',
        options: ['Más de 20 días', 'Más de 5 días'],
        correctIndex: 0,
        feedbackOk: '¡Acertaste! Anexo II Arts. 18 y 30: cuando se infiere que el debate superará 20 días, se sortean uno o más jueces sustitutos.',
        feedbackWrong: 'El umbral legal es cuando se estima que la audiencia de debate se prolongará por más de 20 días (Anexo II Art. 18).'
      },
      {
        question: '¿Qué pasa si una parte no colabora injustificadamente para ubicar y citar a sus propios testigos?',
        options: ['Puede dar lugar al desistimiento de esa prueba', 'La causa se archiva automáticamente'],
        correctIndex: 0,
        feedbackOk: '¡Muy bien! Anexo II Art. 30 y Art. 337 CPP: las partes tienen deber de colaborar y su falta injustificada puede llevar al desistimiento.',
        feedbackWrong: 'Las partes deben colaborar en la ubicación de sus testigos; no hacerlo injustificadamente puede implicar el desistimiento de esa prueba (Anexo II Art. 30).'
      }
    ]
  },
  'step-9-jurado': {
    friendlyIntro: 'En los delitos más graves regidos por la Ley Provincial Nº 8.478, entra en escena la participación ciudadana del Art. 4º CPP: el Juicio por Jurados. La gestión logística pasa de inmediato a una unidad especializada: la OfiJu Jur.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Art. 4º CPP + Ley 8.478 = OfiJu Jur. Traspaso INMEDIATO de la Carpeta Judicial Digital para organizar todo el juicio popular.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Piensa en la OfiJu Jur como la "productora especializada": coordina ciudadanos jurados, audiencia voir dire, sala, deliberación y luego la cesura.'
      }
    ],
    quizzes: [
      {
        question: '¿Qué oficina coordina la gestión administrativa y operativa del Juicio por Jurados (Ley 8.478)?',
        options: ['OfiJu Jur (Oficina de Juicio por Jurado)', 'OfiJu Eje (Ejecución y Detenidos)'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Anexo II Art. 38: la OfiJu Jur gestiona el traspaso inmediato de la CJD y toda la logística del jurado.',
        feedbackWrong: 'La unidad encargada es la OfiJu Jur (Oficina de Juicio por Jurado), prevista en el Art. 38 del Anexo II.'
      },
      {
        question: '¿En qué artículo del CPP de Salta se consagra el principio de Participación Ciudadana?',
        options: ['Art. 4º CPP', 'Art. 171 CPP'],
        correctIndex: 0,
        feedbackOk: '¡Brillante! Art. 4º CPP (en consonancia con Arts. 24, 75 inc. 12 y 118 CN y Ley Provincial 8.478).',
        feedbackWrong: 'Es el Art. 4º del CPP de Salta (el Art. 171 regula el cómputo de plazos).'
      }
    ]
  },
  'step-9': {
    friendlyIntro: '¡Llegó el Debate Oral y Público! Un dato muy importante del Nuevo Código de Salta es que el juicio se divide en DOS etapas: primero se decide solo si la persona es culpable o inocente; y recién si es culpable se hace una segunda audiencia (Cesura) para discutir qué pena corresponde.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: '2 etapas (Culpabilidad → Cesura), suspensión/intervalo máximo de 10 días (Art. 346) y 0 debates con imputado rebelde (Anexo II Art. 34).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Imagina dos partidos separados: en el primero se define "¿lo hizo?" (veredicto); solo si la respuesta es sí, se juega el segundo tiempo: "¿qué pena merece?" (cesura).'
      }
    ],
    quizzes: [
      {
        question: '¿Cuál es el límite máximo de suspensión o de intervalo entre jornadas no consecutivas del debate?',
        options: ['10 días', '30 días'],
        correctIndex: 0,
        feedbackOk: '¡Excelente! Art. 346 CPP y Anexo II Art. 9: máximo 10 días para preservar la concentración y la inmediación.',
        feedbackWrong: 'El límite es de 10 días (Art. 346 CPP y Anexo II Art. 9).'
      },
      {
        question: '¿Puede fijarse audiencia de debate oral respecto de un imputado declarado en rebeldía?',
        options: ['No, en ningún caso (Anexo II Art. 34)', 'Sí, si su abogado está presente'],
        correctIndex: 0,
        feedbackOk: '¡Correcto! Anexo II Art. 34 prohíbe expresamente fijar audiencias de debate respecto de imputados en estado de rebeldía.',
        feedbackWrong: 'Nunca: el Anexo II Art. 34 prohíbe fijar audiencias de debate mientras el imputado esté en rebeldía.'
      }
    ]
  },
  'step-10': {
    friendlyIntro: 'Cerrado el debate, los jueces pasan a deliberar en secreto de inmediato (excepcionalmente hasta 48 horas). Después leen el veredicto y, si necesitan más tiempo para redactar los fundamentos completos, pueden diferir la lectura integral unos días.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Escalera de fundamentos (Art. 361): 5 días (regla) · 10 días (si hubo suspensión Art. 346) · 20 días (si el debate duró >3 meses).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'La lectura integral es el "disparo de largada" del reloj de apelación: los asistentes quedan notificados en ese mismo acto.'
      }
    ],
    quizzes: [
      {
        question: '¿Cuál es el plazo ordinario máximo para diferir la redacción de los fundamentos de la sentencia?',
        options: ['5 días', '20 días'],
        correctIndex: 0,
        feedbackOk: '¡Muy bien! Art. 361 CPP: 5 días como regla (10 si hubo suspensión y 20 solo si el debate superó 3 meses).',
        feedbackWrong: 'La regla ordinaria es 5 días (20 días aplica solo cuando el debate se prolongó por más de 3 meses).'
      },
      {
        question: 'Si el imputado en libertad no asiste a la audiencia de lectura de sentencia pese a estar notificado, ¿qué hace OfiJu Jui?',
        options: ['Lo notifica por cédula con copia íntegra en su domicilio real', 'Se da por desistido cualquier derecho sin notificarlo'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Anexo II Art. 31: la OfiJu Jui notifica mediante cédula adjuntando copia íntegra de la sentencia.',
        feedbackWrong: 'El Anexo II Art. 31 indica que OfiJu Jui debe notificarlo por cédula con copia íntegra en su domicilio real constituido.'
      }
    ]
  },
  'step-11': {
    friendlyIntro: 'Si alguna parte considera que hubo un error en una resolución impugnable, presenta el recurso de apelación en la CJD. La oficina de origen lo deriva en el acto a la Oficina de Impugnación (OfiJu Imp), que hace un control formal.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Fórmula "3 - 5 - 10" (Art. 422): 3 días corridos (cautelares) · 5 días hábiles (otras y ejecución) · 10 días hábiles (sentencias y sobreseimientos).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Piensa en el control formal de OfiJu Imp como una "segunda oportunidad de 5 días": antes de rechazar por un defecto formal, intima a subsanarlo.'
      }
    ],
    quizzes: [
      {
        question: 'Si hay defectos formales en una apelación, ¿qué plazo otorga OfiJu Imp para subsanarlos?',
        options: ['5 días hábiles bajo sanción de inadmisibilidad', '24 horas corridas'],
        correctIndex: 0,
        feedbackOk: '¡Genial! Anexo III Art. 19 y Art. 422 CPP: intimación por 5 días hábiles para subsanar defectos formales.',
        feedbackWrong: 'El plazo de subsanación formal es de 5 días hábiles bajo sanción de inadmisibilidad (Anexo III Art. 19).'
      },
      {
        question: '¿Cuál es el plazo para apelar una medida cautelar según el Art. 422 CPP?',
        options: ['3 días (corridos por Art. 171)', '10 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! 3 días corridos para medidas cautelares (10 días es para sentencias definitivas y sobreseimientos).',
        feedbackWrong: 'Para medidas cautelares son 3 días corridos (Arts. 422 y 171 CPP).'
      }
    ]
  },
  'step-12': {
    friendlyIntro: 'En la etapa de Impugnación también manda la oralidad: se celebra una audiencia pública donde el recurrente expone sus agravios (¡y el imputado incluso puede sumar motivos nuevos!). Gracias al registro audiovisual del juicio, los jueces resuelven como regla SIN reenvío.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: '1° sorteado = Presidente y 1° voto. Plazo para resolver: 20 días si es sentencia; INMEDIATO al terminar la audiencia en los demás casos.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Sin reenvío (Art. 427) significa "no patear la pelota para atrás": con el video del debate, Impugnación resuelve el fondo directamente.'
      }
    ],
    quizzes: [
      {
        question: 'Si se apela una sentencia definitiva, ¿qué plazo tiene Impugnación tras la audiencia para resolver?',
        options: ['Hasta 20 días posteriores a la audiencia', 'Hasta 60 días'],
        correctIndex: 0,
        feedbackOk: '¡Correcto! Art. 425 CPP y Anexo III Art. 22: hasta 20 días posteriores a la audiencia.',
        feedbackWrong: 'El plazo máximo para dictar sentencia de Impugnación es de 20 días posteriores a la audiencia (Art. 425 CPP).'
      },
      {
        question: 'Si Impugnación revoca una absolución y condena por primera vez, ¿qué garantía se activa?',
        options: ['Doble Conforme ante 3 nuevos jueces sorteados (Art. 426)', 'La condena queda irrecurrible de inmediato'],
        correctIndex: 0,
        feedbackOk: '¡Excelente! Art. 426 CPP: el imputado tiene derecho a revisión amplia por 3 nuevos jueces de Impugnación.',
        feedbackWrong: 'Se activa la garantía de Doble Conforme (Art. 426 CPP): revisión ante 3 nuevos jueces sorteados por OfiJu.'
      }
    ]
  },
  'step-13': {
    friendlyIntro: 'Cuando una condena queda firme y es de cumplimiento efectivo, la posta pasa a la Oficina de Ejecución y Detenidos (OfiJu Eje). Allí el juez practica el Cómputo de Pena para que todos sepan con exactitud cuándo vence la condena y cuándo puede acceder a beneficios.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Oposición al cómputo = 3 días hábiles (Art. 443). Cronograma proactivo: OfiJu Eje pide informes del SP DE OFICIO antes de cada fecha.'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'Imagina el cronograma de OfiJu Eje como una "agenda con recordatorios automáticos": pide informes antes de que venza la fecha de salidas o libertad condicional.'
      }
    ],
    quizzes: [
      {
        question: '¿Qué plazo tienen las partes para observar el cómputo de pena practicado por el Juez de Ejecución?',
        options: ['3 días hábiles', '15 días hábiles'],
        correctIndex: 0,
        feedbackOk: '¡Perfecto! Art. 443 CPP y Anexo IV Art. 19: 3 días hábiles, resolviéndose la oposición en audiencia.',
        feedbackWrong: 'El plazo para observar el cómputo de pena es de 3 días hábiles (Art. 443 CPP).'
      },
      {
        question: 'Una vez firme el cómputo, ¿quién impulsa el pedido de informes al Servicio Penitenciario antes de cada beneficio?',
        options: ['OfiJu Eje de oficio con antelación suficiente', 'Solo el interno cuando ya venció la fecha'],
        correctIndex: 0,
        feedbackOk: '¡Muy bien! Anexo IV Art. 21: OfiJu Eje confecciona el cronograma y requiere de oficio los informes con antelación.',
        feedbackWrong: 'Según el Anexo IV Art. 21, la OfiJu Eje debe requerir de oficio los informes con antelación suficiente.'
      }
    ]
  },
  'step-14': {
    friendlyIntro: '¡Último paso del recorrido! Si la condena es condicional, o hubo probation o libertad condicional/asistida, entra a acompañar la OMAS junto a OfiJu Eje. Registran el cumplimiento periódico en la CJD y, si pasa algo grave o hay incumplimiento, avisan de inmediato para celebrar audiencia.',
    memoryTricks: [
      {
        label: 'Opción 1 · Regla numérica',
        text: 'Incumplimientos y urgencias de detenidos = aviso INMEDIATO. Apelación de decisiones de Ejecución = 5 días hábiles (Art. 448).'
      },
      {
        label: 'Opción 2 · Analogía práctica',
        text: 'OMAS es el "radar de seguimiento": registra el cumplimiento en CJD y dispara alerta inmediata si algo se desvía.'
      }
    ],
    quizzes: [
      {
        question: '¿Cuál es el plazo para apelar una resolución del Juez de Ejecución y Detenidos?',
        options: ['5 días hábiles', '24 horas'],
        correctIndex: 0,
        feedbackOk: '¡Felicitaciones! Art. 448 CPP y Anexo IV Art. 27: 5 días hábiles por escrito fundado ante la Oficina Judicial.',
        feedbackWrong: 'Las resoluciones del Juez de Ejecución son apelables en 5 días hábiles (Art. 448 CPP).'
      },
      {
        question: '¿Cómo actúa OfiJu Eje ante un incumplimiento de reglas de conducta o evento grave detectado por OMAS?',
        options: ['Notifica de inmediato a las partes/magistrados para audiencia', 'Espera al cierre del año calendario'],
        correctIndex: 0,
        feedbackOk: '¡Exacto! Anexo IV Art. 28: notificación inmediata para sustanciar la revocación o modificación en audiencia.',
        feedbackWrong: 'El Anexo IV Art. 28 dispone la notificación INMEDIATA a las partes y magistrados.'
      }
    ]
  }
};

export function getLexsaliRoute(routeId) {
  const route = PROCEDURAL_ROUTES.find((r) => r.id === routeId) || PROCEDURAL_ROUTES[0];
  const stepMap = new Map(TIMELINE_STEPS.map((s) => [s.id, s]));
  const steps = route.stepIds.map((id, idx) => ({
    index: idx,
    step: stepMap.get(id),
    lesson: LEXSALI_STEP_LESSONS[id] || null
  })).filter((x) => x.step);
  return { route, steps };
}

export function buildLexsaliFriendlyReply(question, currentStep) {
  const q = (question || '').toLowerCase();

  if (q.includes('cesura')) {
    return {
      title: '🎓 Lexsali te explica: ¿Qué es la Cesura del Debate?',
      body:
        '¡Muy buena pregunta! La **cesura** (Arts. 338 y 359 del CPP de Salta) significa dividir el juicio oral en **dos momentos separados**:\n\n' +
        '1. **Primera etapa:** Se discute únicamente si el hecho ocurrió y si el imputado es culpable o inocente.\n' +
        '2. **Segunda etapa (Cesura):** Solo si hubo veredicto de culpabilidad, se hace una audiencia aparte para discutir cuánta pena corresponde, su modalidad y lugar de cumplimiento.\n\n' +
        '💡 **¿Por qué es tan bueno este sistema?** Porque evita contaminar el juicio sobre la culpabilidad con discusiones sobre antecedentes o detalles de la pena.',
      citations: ['Arts. 338 y 359 CPP (Ley 8.520)']
    };
  }

  if (q.includes('omas')) {
    return {
      title: '🎓 Lexsali te explica: ¿Qué hace la OMAS?',
      body:
        'La **OMAS** es la **Oficina de Medidas Alternativas y Sustitutivas**. ¡Es una gran aliada en dos momentos clave del proceso!\n\n' +
        '• **Al comienzo (Garantías y Juicio):** Prepara un informe técnico sobre las condiciones personales y arraigo del detenido *antes* de la audiencia de imputación (Anexo I Art. 22) o previa al debate (Anexo II Art. 26), ayudando a evaluar salidas alternativas o medidas menos graves que la prisión preventiva.\n' +
        '• **En el cierre / Ejecución (OfiJu Eje):** Controla periódicamente que se cumplan las reglas de conducta en condenas condicionales, probation y libertades condicionales/asistidas, dejando constancia en la CJD y avisando de inmediato si hay incumplimientos (Anexo IV Art. 28).',
      citations: ['Ac. 14565 Anexo I Art. 22', 'Anexo II Art. 26 y 32', 'Anexo IV Art. 28']
    };
  }

  if (q.includes('cjd') || q.includes('carpeta judicial')) {
    return {
      title: '🎓 Lexsali te explica: ¿Qué es la Carpeta Judicial Digital (CJD)?',
      body:
        'La **Carpeta Judicial Digital (CJD)** reemplaza al viejo expediente de papel. Es el registro oficial, cronológico y digital del fuero penal de Salta (Art. 2º de los cuatro Anexos de la Acordada 14565).\n\n' +
        '• Se abre ante la **primera petición** que requiera intervención judicial.\n' +
        '• Recibe un **número único de identificación** que acompaña a la causa en todas las instancias (Garantías, Juicio, Impugnación y Ejecución).\n' +
        '• Guarda las peticiones, resoluciones y **actas sucintas con el link al video oficial** de cada audiencia (sin transcripciones).',
      citations: ['Ac. 14565 Anexo I–IV Art. 2º y Art. 12']
    };
  }

  const base = buildLocalAgentResponse(question, 'ofiju');
  const stepContext = currentStep
    ? `\n\n🧭 **Recordatorio de tu paso actual:** estás viendo **«${currentStep.title}»** (${currentStep.shortDeadline}).`
    : '';
  return {
    title: `🎓 Lexsali responde: ${base.title.replace('Respuesta Normativa — Innovalexsal', 'Tu consulta')}`,
    body: `¡Con gusto te ayudo a entender esto! 😊\n\n${base.body}${stepContext}`,
    citations: base.citations
  };
}

export async function askLexsaliLive(question, currentStep) {
  const ctx = currentStep ? ` (el estudiante está revisando el paso "${currentStep.title}" - ${currentStep.normativa})` : '';
  const friendlyPrompt = `Responde como Lexsali, un tutor amigable, claro y didáctico del Nuevo Código Procesal Penal de Salta y la Acordada 14565${ctx}. Explica paso a paso y en lenguaje accesible, citando artículos exactos: ${question}`;
  return await queryLiveGeminiNotebook(friendlyPrompt, 'Estudiante / Guía Amigable Lexsali');
}
