// Principios y Garantías Fundamentales del Nuevo Código Procesal Penal de Salta
// Fuente: Ley Provincial Nº 8.520 (Promulgada por Decreto Nº 867 del 12/12/2025, BO Nº 22.092 del 15/12/2025)
// Libro Primero — Título I (Normas Fundamentales: Arts. 1º a 4º) y Título II Sección II (Disponibilidad: Arts. 9º a 16)

export const ACCUSATORY_PRINCIPLES = [
  {
    id: 'igualdad',
    article: 'Art. 2º CPP',
    title: 'Igualdad entre las partes',
    icon: '⚖️',
    group: 'acusatorio',
    definition: 'Equilibrio pleno de oportunidades procesales entre el Ministerio Público Fiscal, la querella y la defensa técnica en todas las etapas.',
    acordadaLink: 'Ac. 14565: OfiJu neutral e independiente del juez garantiza traslados equitativos (10+10 días), notificación por igual y debate contradictorio en audiencia.',
    impact: 'Impide asimetrías probatorias y asegura el acceso equivalente a la Carpeta Judicial Digital (CJD).'
  },
  {
    id: 'oralidad',
    article: 'Art. 2º CPP',
    title: 'Oralidad',
    icon: '🎙️',
    group: 'acusatorio',
    definition: 'Las peticiones, alegaciones, producción de prueba y resoluciones jurisdiccionales se sustancian y deciden oralmente en audiencia.',
    acordadaLink: 'Ac. 14565 Anexo I Art. 12 / Anexo II Art. 11: El registro audiovisual oficial sustituye las transcripciones; la OfiJu nunca desgraba audiencias.',
    impact: 'Elimina el expediente escrito burocrático y prioriza decisiones inmediatas frente a las partes.'
  },
  {
    id: 'publicidad',
    article: 'Art. 2º CPP',
    title: 'Publicidad',
    icon: '🏛️',
    group: 'acusatorio',
    definition: 'Todas las audiencias deben ser públicas, salvo las excepciones expresamente previstas en el Código (protección de víctimas, menores, reserva indispensable).',
    acordadaLink: 'Ac. 14565: Audiencias públicas presenciales o remotas/mixtas con acreditación de identidad y transparencia del sorteo OGA.',
    impact: 'Permite el control ciudadano y republicano de la administración de justicia penal.'
  },
  {
    id: 'contradiccion',
    article: 'Art. 2º CPP',
    title: 'Contradicción',
    icon: '🗣️',
    group: 'acusatorio',
    definition: 'Toda petición y medio de prueba debe someterse al control, confrontación y refutación bilateral de la contraparte antes de resolverse.',
    acordadaLink: 'Ac. 14565 Anexo I Art. 33 / Anexo III Art. 21: En audiencias multipropósito y apelaciones, el juez escucha primero al requirente y luego a la contraparte; salvo audiencias unilaterales urgentes (Art. 26).',
    impact: 'Asegura decisiones fundadas exclusivamente en información depurada por el debate.'
  },
  {
    id: 'concentracion',
    article: 'Art. 2º CPP',
    title: 'Concentración',
    icon: '🎯',
    group: 'acusatorio',
    definition: 'Reunir la mayor cantidad de actos y planteos en una misma audiencia o en sesiones continuas sin dispersión temporal.',
    acordadaLink: 'Ac. 14565 Anexo I Art. 9 y Anexo II Art. 8: Audiencias flexibles y multipropósito que resuelven múltiples cuestiones; intervalo máximo de 10 días entre jornadas no consecutivas.',
    impact: 'Evita la fragmentación de incidentes escritos y acorta drásticamente el tiempo del proceso.'
  },
  {
    id: 'inmediacion',
    article: 'Art. 2º CPP',
    title: 'Inmediación',
    icon: '👁️',
    group: 'acusatorio',
    definition: 'Contacto directo e ininterrumpido del juez o tribunal con las partes, el imputado y la producción de la prueba en audiencia (Art. 339 CPP).',
    acordadaLink: 'Ac. 14565 Anexo II Art. 18: En debates > 20 días se sortean jueces sustitutos con igual obligación de asistencia; en Impugnación el video oficial habilita resolver sin reenvío (Art. 427).',
    impact: 'El magistrado que decide percibe por sí mismo la prueba y los argumentos sin intermediarios.'
  },
  {
    id: 'simplicidad',
    article: 'Art. 2º CPP',
    title: 'Simplicidad',
    icon: '✨',
    group: 'acusatorio',
    definition: 'Trámites claros, directos y comprensibles que evitan ritualismos innecesarios y facilitan el acceso efectivo a la justicia.',
    acordadaLink: 'Ac. 14565: Número único de CJD para todas las instancias, actas sucintas con link al video y providencias de mero trámite resueltas directamente por la OfiJu.',
    impact: 'Libera al magistrado de tareas administrativas para que se avoque exclusivamente a juzgar.'
  },
  {
    id: 'celeridad',
    article: 'Art. 2º CPP',
    title: 'Celeridad',
    icon: '⚡',
    group: 'acusatorio',
    definition: 'Impulso ágil de las actuaciones respetando estrictamente los plazos perentorios legales y evitando dilaciones indebidas.',
    acordadaLink: 'Ac. 14565: Audiencias en horario vespertino o remotas para asegurar proximidad temporal, remisiones inmediatas por sistema y control de legalidad en 24 hs / imputación en 72 hs.',
    impact: 'Concreta la garantía constitucional de ser juzgado en un plazo razonable (máx. 3 años).'
  },
  {
    id: 'desformalizacion',
    article: 'Art. 2º CPP',
    title: 'Desformalización',
    icon: '📂',
    group: 'acusatorio',
    definition: 'Abandono del rigor formalista del expediente papel en favor de registros digitales ágiles, comunicaciones electrónicas y flexibilidad procedimental.',
    acordadaLink: 'Ac. 14565 Anexo I Art. 2, 12 y 26: Carpeta Judicial Digital, órdenes urgentes por medios electrónicos (Art. 199 CPP) y protocolo digital sin papel.',
    impact: 'Prioriza la eficacia sustancial de las garantías sobre las solemnidades burocráticas.'
  }
];

export const FUNDAMENTAL_GUARANTEES = [
  {
    id: 'juicio-previo',
    article: 'Art. 1º · Garantía 1',
    title: 'Juicio Previo y Principio de Legalidad',
    category: 'Garantías del Imputado',
    group: 'garantias',
    text: 'Nadie podrá ser penado sin juicio previo fundado en Ley anterior al hecho y sustanciado con respeto a la Constitución Nacional, la Constitución de la Provincia y este Código. No puede iniciarse investigación ni tramitarse denuncia o querella sino por actos u omisiones tipificados como delitos por Ley anterior.',
    practicalNote: 'Exige tipicidad penal previa y estricta sujeción al debido proceso acusatorio.'
  },
  {
    id: 'juez-natural',
    article: 'Art. 1º · Garantía 2',
    title: 'Juez Natural, Imparcial e Independiente',
    category: 'Estructura Jurisdiccional',
    group: 'garantias',
    text: 'Nadie podrá ser juzgado por otros jueces que los instituidos por la Ley antes del hecho y designados conforme a la Constitución Provincial. El juzgamiento se realiza por jueces imparciales e independientes, sin injerencia alguna, solo sometidos a la Constitución y a la Ley.',
    practicalNote: 'Se garantiza operativamente mediante Colegios de Jueces, exclusiones objetivas (Art. 59) y el sorteo auditable de la OGA (Acordada 14565).'
  },
  {
    id: 'estado-inocencia',
    article: 'Art. 1º · Garantía 3',
    title: 'Estado de Inocencia',
    category: 'Garantías del Imputado',
    group: 'garantias',
    text: 'El sujeto sometido a proceso debe ser considerado y tratado como inocente durante todas las instancias, hasta tanto una sentencia firme lo declare responsable y le imponga una pena o medida de seguridad.',
    practicalNote: 'Quien sufre prisión preventiva debe alojarse separado de condenados y ser tratado como inocente (Art. 269 CPP).'
  },
  {
    id: 'restriccion-derechos',
    article: 'Art. 1º · Garantía 4',
    title: 'Restricción de Derechos Fundamentales',
    category: 'Límites al Poder Punitivo',
    group: 'garantias',
    text: 'Las facultades que el Código reconoce para restringir o limitar derechos constitucionales o de tratados internacionales de Derechos Humanos deben ejercerse conforme a los principios de idoneidad, razonabilidad, proporcionalidad y necesariedad.',
    practicalNote: 'Test cuádruple obligatorio para allanamientos, intervenciones telefónicas, secuestros y medidas cautelares.'
  },
  {
    id: 'interpretacion-restrictiva',
    article: 'Art. 1º · Garantía 5',
    title: 'Regla de Interpretación Restrictiva',
    category: 'Límites al Poder Punitivo',
    group: 'garantias',
    text: 'Las disposiciones que restrinjan la libertad del imputado o limiten el ejercicio de sus facultades serán interpretadas restrictivamente. Queda prohibida la interpretación extensiva y la analogía, mientras no favorezcan la libertad o el ejercicio de sus facultades.',
    practicalNote: 'Solo se admite la analogía in bonam partem (favorable al imputado).'
  },
  {
    id: 'in-dubio-pro-reo',
    article: 'Art. 1º · Garantía 6',
    title: 'In Dubio Pro Reo',
    category: 'Garantías del Imputado',
    group: 'garantias',
    text: 'En caso de duda deberá estarse siempre a lo que sea más favorable al sujeto sometido a proceso.',
    practicalNote: 'Rige con máxima intensidad en la valoración probatoria del debate para dictar sentencia condenatoria.'
  },
  {
    id: 'non-bis-in-idem',
    article: 'Art. 1º · Garantía 7',
    title: 'Non Bis in Ídem',
    category: 'Límites al Poder Punitivo',
    group: 'garantias',
    text: 'Nadie podrá ser perseguido penalmente más de una vez por el mismo hecho, aunque se modifique su calificación legal o se afirmen nuevas circunstancias (salvo suspensión previa por obstáculo formal al ejercicio de la acción).',
    practicalNote: 'El sobreseimiento firme cierra irrevocable y definitivamente el proceso respecto del hecho (Art. 325 CPP).'
  },
  {
    id: 'defensa-en-juicio',
    article: 'Art. 1º · Garantía 8',
    title: 'Defensa en Juicio Inviolable',
    category: 'Garantías del Imputado',
    group: 'garantias',
    text: 'Inviolable desde el inicio hasta el fin de la ejecución de la sentencia. Comprende en plena igualdad con el órgano acusador: conocer la imputación, ser oído, asesoramiento letrado efectivo, ofrecer prueba, controlar su producción, alegar sobre su mérito e impugnar resoluciones.',
    practicalNote: 'Incluye el derecho al Doble Conforme cuando Impugnación revoca una absolución y condena (Art. 426 CPP).'
  },
  {
    id: 'derechos-victima',
    article: 'Art. 1º · Garantía 9',
    title: 'Derechos de la Víctima',
    category: 'Víctima y Acceso a Justicia',
    group: 'garantias',
    text: 'Quien alegare verosímilmente su calidad de víctima tiene derecho a ser tratado respetuosamente, informado, protegido y a intervenir en el proceso. Toda norma referente a la víctima se interpretará del modo que mejor convenga a sus intereses y efectiva intervención.',
    practicalNote: 'Debe ser notificada para opinar en sobreseimiento (3 días, Art. 322), juicio abreviado (Art. 380) y suspensión a prueba (Art. 16).'
  },
  {
    id: 'plazo-razonable',
    article: 'Art. 1º · Garantía 10',
    title: 'Duración del Proceso (Plazo Razonable)',
    category: 'Víctima y Acceso a Justicia',
    group: 'garantias',
    text: 'Toda persona sometida a proceso tiene derecho a ser juzgada en un plazo razonable y sin dilaciones indebidas, observándose estrictamente los plazos máximos indicados en el Código.',
    practicalNote: 'Concretado en límites fatales: IPP 1 año (+180 días), Prisión Preventiva 2 años y Proceso total 3 años (6 en complejos, Arts. 176, 275, 317 y 399).'
  },
  {
    id: 'libertad-declarar',
    article: 'Art. 1º · Garantía 11',
    title: 'Libertad de Declarar (No Autoincriminación)',
    category: 'Garantías del Imputado',
    group: 'garantias',
    text: 'La persona sometida a proceso tiene derecho a ser oída, pero no puede ser obligada a declarar contra sí misma ni a declararse culpable; su silencio no podrá valorarse como admisión de los hechos ni como indicio de culpabilidad.',
    practicalNote: 'En el juicio abreviado el juez debe verificar conformidad libre y voluntaria, y la condena nunca puede fundarse solo en la confesión (Art. 381).'
  },
  {
    id: 'restricciones-libertad',
    article: 'Art. 1º · Garantía 12',
    title: 'Restricciones a la Libertad y Reiterancia Delictiva',
    category: 'Límites al Poder Punitivo',
    group: 'garantias',
    text: 'Las medidas restrictivas de la libertad solo podrán fundarse en peligro real de fuga o de obstaculización de la investigación. En la evaluación de estos peligros procesales, el Juez competente tendrá especialmente en cuenta la reiterancia delictiva.',
    practicalNote: 'Novedad clave del Nuevo Código 2026 (Ley 8520): el Art. 271 define la reiterancia como imputación coexistente con otro u otros procesos penales.'
  }
];

export const STRUCTURAL_ARTICLES = [
  {
    id: 'art-3-conflictos',
    article: 'Art. 3º CPP',
    title: 'Solución de Conflictos y Acuerdos Procesales',
    group: 'estructura',
    text: 'Los Jueces y representantes del Ministerio Público procurarán resolver el conflicto surgido del hecho punible, prefiriendo soluciones que restablezcan la armonía entre sus protagonistas y la paz social. Las partes pueden acordar el trámite más adecuado privilegiando simplicidad y abreviación bajo debido proceso.',
    protocolApplication: 'Acordada 14565 (Anexo I Art. 23 y Anexo II Art. 26): Al inicio de CADA audiencia de Garantías o previa al debate, el juez debe interpelar obligatoriamente a las partes sobre juicio abreviado, probation, conciliación o mediación con informe de OMAS.'
  },
  {
    id: 'art-4-jurados',
    article: 'Art. 4º CPP',
    title: 'Participación Ciudadana — Juicio por Jurados',
    group: 'estructura',
    text: 'Los ciudadanos participarán en la administración de la justicia penal conforme a los artículos 24, 75 inc. 12 y 118 de la Constitución Nacional y según la Ley Provincial Nº 8.478.',
    protocolApplication: 'Acordada 14565 (Anexo II Art. 14 inc. d y Art. 38): Las causas regidas por Ley 8478 tramitan con gestión administrativa y logística de la Oficina de Juicio por Jurado (OfiJu Jur), con traspaso inmediato de la CJD.'
  }
];

export const AVAILABILITY_RULES = [
  {
    id: 'art-9-disponibilidad',
    article: 'Art. 9º CPP',
    title: 'Disponibilidad de la Acción Pública y Prohibiciones',
    group: 'disponibilidad',
    summary: 'El Fiscal puede disponer de la acción mediante: (1) Criterios de oportunidad, (2) Conversión de la acción, (3) Mediación, (4) Conciliación y reparación, (5) Suspensión del proceso a prueba y (6) Justicia restaurativa.',
    limits: '⛔ PROHIBIDO prescindir de la acción si el imputado es funcionario público por delito en ejercicio/razón de su cargo, o si el hecho ocurre en contexto de violencia de género o motivos discriminatorios (salvo excepciones taxativas de Arts. 13 y 16).'
  },
  {
    id: 'art-10-oportunidad',
    article: 'Arts. 10–11 CPP',
    title: 'Criterios de Oportunidad (7 supuestos)',
    group: 'disponibilidad',
    summary: 'Insignificancia (pena mínima ≤ 3 años y no funcionario), pena natural en delito culposo, pena irrelevante frente a otra condena, enfermedad terminal o > 70 años, desinterés de víctima en lesiones leves/amenazas (sin menores), casos no prioritarios por política criminal de Procuración, y colaboración eficaz en criminalidad organizada.',
    limits: '⏱️ En colaboración eficaz (inc. g): actuaciones reservadas separadas y plazo máximo de 4 meses desde la audiencia de imputación para confirmar datos.'
  },
  {
    id: 'art-12-conversion',
    article: 'Art. 12 CPP',
    title: 'Conversión de la Acción Pública en Privada',
    group: 'disponibilidad',
    summary: 'A pedido de la víctima procede si se aplicó criterio de oportunidad, si el Fiscal pidió sobreseimiento al cierre de la IPP, o en delitos de instancia privada / lesiones culposas autorizadas por el Fiscal.',
    limits: 'Con pluralidad de víctimas se requiere consentimiento de todas ellas.'
  },
  {
    id: 'art-13-15-mediacion',
    article: 'Arts. 13–15 CPP',
    title: 'Mediación Penal y Conciliación',
    group: 'disponibilidad',
    summary: 'Proceden hasta la audiencia de Control de Acusación inclusive. Rigen voluntariedad, confidencialidad, celeridad e imparcialidad. Si se cumple tras formalizada la IPP, se insta el sobreseimiento en audiencia convocada en ≤ 48 horas.',
    limits: '⛔ Excluidos en Mediación: delitos con pena > 6 años en abstracto, funcionarios/administración pública, víctimas menores (salvo Leyes 13.944 y 24.270), delitos contra la vida, integridad sexual, robos agravados, orden constitucional y violencia de género (Ley 26.485).'
  },
  {
    id: 'art-16-probation',
    article: 'Art. 16 CPP',
    title: 'Suspensión del Proceso a Prueba (Probation)',
    group: 'disponibilidad',
    summary: 'Propuesta hasta el cierre de Control de Acusación (o en juicio si cambia la calificación). Presentada ante OfiJu con o sin acuerdo fiscal (con ofrecimiento concreto de reparación). Control periódico por área específica de OfiJu / OMAS.',
    limits: '⛔ No procede en delitos dolosos con participación de funcionario público en función, ni en violencia familiar/género si informes interdisciplinarios lo desaconsejan. En delitos con inhabilitación, exige restricción cautelar y aviso a Re.N.A.T.'
  }
];
