// Agente Innovalexsal — Asistente Procesal Penal de Salta
// Combina motor normativo verificado local (CPP Ley 8520 + Acordada 14565)
// con consulta profunda opcional en vivo al cuaderno de Gemini Notebook vía /api/ask-notebook.

import { DEADLINES_DATA } from './data/deadlines.js';
import { TIMELINE_STEPS, ANEXOS_ACORDADA, PROVIDENCIAS_MERO_TRAMITE } from './data/protocols.js';
import {
  ACCUSATORY_PRINCIPLES,
  FUNDAMENTAL_GUARANTEES,
  STRUCTURAL_ARTICLES,
  AVAILABILITY_RULES
} from './data/principles.js';

export const USER_ROLES = [
  { id: 'ofiju', label: 'Operador OfiJu / OGA', icon: '🏛️', focus: 'CJD, sorteos OGA, notificaciones, providencias de mero trámite y remisiones' },
  { id: 'magistrado', label: 'Juez / Secretario', icon: '⚖️', focus: 'Control jurisdiccional, audiencias multipropósito, firmas exclusivas y plazos de sentencia' },
  { id: 'fiscal', label: 'Ministerio Público Fiscal', icon: '📋', focus: 'Turnos urgentes, imputación 72h, IPP 1 año, acusación y salidas alternativas' },
  { id: 'defensa', label: 'Defensa Técnica', icon: '🛡️', focus: 'Control de legalidad 24h, cese/sustitución 72h, traslado 10+10 días, apelaciones' },
  { id: 'querella', label: 'Víctima / Querella', icon: '👥', focus: 'Constitución, vista sobreseimiento 3 días, adhesión/acusación 10 días y opinión en abreviado' }
];

export const GUIDED_SCENARIOS = [
  {
    id: 'detenido-flagrancia',
    title: 'Persona detenida / Flagrancia ahora',
    tag: 'Urgente · 24h / 72h',
    steps: [
      '1. **Registro inmediato (Anexo I, Art. 19):** Cargar actuación, dependencia, datos del detenido y medida en el sistema (si cae el sistema, avisar en el acto a OfiJu Eje por vía institucional).',
      '2. **Nómina diaria y Control de Legalidad (Anexo I Art. 20 / Anexo IV Art. 10 / Art. 268 CPP):** OfiJu Gar remite nómina diaria a OfiJu Eje. En flagrancia, conducción obligatoria ante Juez de Ejecución y Detenidos dentro de **24 horas corridas** (Art. 19 Const. Prov.).',
      '3. **Informe OMAS previo (Anexo I, Art. 22):** Debe incorporarse antes de la audiencia de imputación para discutir medidas sustitutivas.',
      '4. **Audiencia de Imputación (Anexo I, Art. 21 / Arts. 266–267 CPP):** Debe celebrarse dentro de **72 horas corridas** desde la detención. Al inicio el juez interpela sobre medidas alternativas (Art. 23). Si no se dicta coerción en 72 hs → libertad inmediata (salvo prórroga única fiscal hasta 10 días por complejidad probatoria).',
      '5. **Firma exclusiva (Anexo I, Art. 8):** Cualquier oficio de libertad, arresto domiciliario o restricción de libertad **solo** puede ser firmado por el Juez competente.'
    ]
  },
  {
    id: 'acusacion-juicio',
    title: 'Ingresa Acusación Fiscal (paso a Juicio)',
    tag: 'OfiJu Jui · 10 + 10 + 5 días',
    steps: [
      '1. **Ingreso y vinculación CJD (Anexo II, Art. 19):** La acusación se ingresa por sistema ante OfiJu Gar, que vincula el número único de CJD y remite a OfiJu Jui.',
      '2. **Traslado a Querella / Actor Civil (Art. 328 CPP / Anexo II Art. 20):** **10 días hábiles** para adherir, acusar o concretar demanda civil.',
      '3. **Traslado a Imputado y Defensa (Art. 329 CPP / Anexo II Art. 20):** **10 días hábiles** (prorrogables hasta 10 días más por OfiJu) para ofrecer prueba y plantear excepciones.',
      '4. **Fijación de Control de Acusación (Anexo II, Arts. 21 y 23):** Si hay detenido, se fija ya en la primera providencia y se notifica a OfiJu Eje. Si está en libertad, **requiere pedido expreso de parte**.',
      '5. **Auto de Apertura y ventana de Abreviado (Anexo II, Arts. 25–26 / Art. 379 CPP):** Notificado el auto de apertura, hay **5 días hábiles fatales** para pedir juicio abreviado pleno o parcial. Luego la OGA integra Tribunal en 5 días y fija debate no antes de 10 días (si estima >20 días de debate, sortea juez sustituto).'
    ]
  },
  {
    id: 'recurso-apelacion',
    title: 'Se interpone Recurso de Apelación',
    tag: 'OfiJu Imp · 3 / 5 / 10 / 20 días',
    steps: [
      '1. **Verificar plazo de interposición (Art. 422 CPP):** **10 días hábiles** para sentencias/sobreseimientos · **3 días corridos** para medida cautelar · **5 días hábiles** para demás resoluciones y decisiones de Ejecución (Art. 448).',
      '2. **Remisión inmediata (Anexo I Art. 32 / Anexo II Art. 41 / Anexo III Art. 19):** La oficina de origen notifica al juez o deriva inmediatamente por sistema a OfiJu Imp.',
      '3. **Control formal e intimación (Anexo III, Art. 19):** Si hay defectos formales, OfiJu Imp intima a subsanarlos en **5 días hábiles** bajo sanción de inadmisibilidad.',
      '4. **Integración del Tribunal (Anexo I Art. 32 / Anexo II Art. 40 / Anexo III Art. 18):** En Garantías/Juicio (no definitivas): 2 jueces sorteados. En Impugnación: sorteo OGA (el 1° sorteado preside y emite el 1° voto).',
      '5. **Resolución (Art. 425 CPP / Anexo III Art. 22):** Sentencias definitivas → **20 días hábiles** posteriores a la audiencia (sin reenvío como regla, Art. 427). Demás supuestos → **inmediato** al finalizar la audiencia.'
    ]
  },
  {
    id: 'condena-ejecucion',
    title: 'Sentencia condenatoria firme (Ejecución / OMAS)',
    tag: 'OfiJu Eje · Cómputo y Reglas',
    steps: [
      '1. **Condena efectiva (Art. 442 CPP / Anexo IV Art. 18):** OfiJu Gar/Jui/Imp remite sentencia firme a OfiJu Eje para formación de carpeta de ejecución y cómputo de pena.',
      '2. **Cómputo de pena y oposición (Art. 443 CPP / Anexo IV Art. 19):** Notificado el cómputo, las partes tienen **3 días hábiles** para observarlo (se resuelve en audiencia).',
      '3. **Cronograma proactivo (Anexo IV, Arts. 21 y 23):** Firme el cómputo, OfiJu Eje notifica el cronograma al Servicio Penitenciario y pide informes del Consejo Correccional de oficio antes de cada vencimiento.',
      '4. **Condena condicional / Probation (Anexo II Art. 32 / Anexo IV Art. 28):** Remisión inmediata a OMAS / OfiJu Eje para control periódico de reglas en la CJD. Todo incumplimiento se notifica de inmediato a las partes para audiencia.'
    ]
  }
];

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function rolePrefix(roleId) {
  switch (roleId) {
    case 'ofiju':
      return '🏛️ **Enfoque Operativo (OfiJu / OGA):** ';
    case 'magistrado':
      return '⚖️ **Enfoque Jurisdiccional (Juez / Secretario):** ';
    case 'fiscal':
      return '📋 **Enfoque Acusatorio (MPF):** ';
    case 'defensa':
      return '🛡️ **Enfoque de Defensa Técnica:** ';
    case 'querella':
      return '👥 **Enfoque Víctima / Querella:** ';
    default:
      return '';
  }
}

export function buildLocalAgentResponse(userQuery, roleId = 'ofiju') {
  const q = normalizeText(userQuery);
  const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);

  // 1. Reglas especiales de consulta directa
  if (q.includes('sorteo') || q.includes('flujo de casos') || q.includes('asignacion') || q.includes('oga')) {
    return {
      mode: 'local',
      title: 'Sistema de Gestión de Flujo de Casos (OGA)',
      body:
        `${rolePrefix(roleId)}Conforme a la **Acordada 14565** (Anexo I Arts. 14–18, Anexo II Arts. 13–16, Anexo III Arts. 14–17 y Anexo IV Arts. 14–17), la asignación de magistrados es informática y auditable:\n\n` +
        `1. **Exclusiones previas:** Se excluye automáticamente a jueces con licencia y con causales objetivas de excusación (Art. 59 incs. b, c, d, e CPP). En Juicio, también a quienes estén en debate o deliberación.\n` +
        `2. **Filtro 1 (Carga horaria):** Dentro de la categoría de la causa, el sistema toma a los **cuatro (4) jueces** con menor cantidad de horas efectivas de audiencia.\n` +
        `3. **Filtro 2 (Cantidad de audiencias):** Entre esos 4, filtra a los **dos (2) jueces** con menor cantidad de audiencias asignadas.\n` +
        `4. **Sorteo final:** Realiza el **sorteo aleatorio** definitivo entre esos 2 magistrados.\n\n` +
        `📌 *En Impugnación (Anexo III, Art. 18):* El juez sorteado en primer término preside y emite el 1° voto.`,
      citations: ['Ac. 14565 Anexo I Arts. 14–18', 'Ac. 14565 Anexo II Arts. 13–16', 'Ac. 14565 Anexo III Art. 18', 'Art. 59 CPP']
    };
  }

  if (q.includes('mero tramite') || q.includes('providencia') || q.includes('oficio') || q.includes('firma')) {
    return {
      mode: 'local',
      title: 'Providencias de Mero Trámite y Límites de Firma (Art. 50 inc. b CPP)',
      body:
        `${rolePrefix(roleId)}Los funcionarios de la OfiJu (Gar, Jui, Imp y Eje) pueden proveer:\n` +
        PROVIDENCIAS_MERO_TRAMITE.ofijuPuedeProveer.slice(0, 6).map((x) => `• ${x}`).join('\n') +
        `\n\n⚠️ **LÍMITE ESTRICTO — Firma exclusiva del Juez competente:**\n` +
        PROVIDENCIAS_MERO_TRAMITE.exclusivoJuez.slice(0, 3).map((x) => `• ${x}`).join('\n') +
        `\n\n📌 *Adicional OfiJu Eje (Anexo IV, Art. 8 ap. II):* Puede proveer salidas médicas avaladas y ajustes de domicilio/referentes con informes previos.`,
      citations: ['Art. 50 inc. b CPP', 'Ac. 14565 Anexo I Art. 8', 'Ac. 14565 Anexo II Art. 7', 'Ac. 14565 Anexo IV Art. 8']
    };
  }

  if (q.includes('computo') && (q.includes('plazo') || q.includes('habil') || q.includes('corrido') || q.includes('gracia') || q.includes('171'))) {
    return {
      mode: 'local',
      title: 'Reglas de Cómputo de Plazos Procesales (Art. 171 CPP Salta)',
      body:
        `${rolePrefix(roleId)}El **Art. 171 del CPP de Salta (Ley 8520)** fija reglas claras:\n\n` +
        `• **Perentoriedad y vencimiento:** Los plazos legales y judiciales son perentorios y vencen a las **24:00 hs** del último día señalado.\n` +
        `• **Plazo de gracia:** Si vence fuera del horario judicial (Art. 163), el acto puede cumplirse durante las **dos (2) primeras horas del día hábil siguiente**.\n` +
        `• **Plazos por horas:** Corren inmediatamente después del hecho que fija su inicio, **sin interrupción** (horas corridas).\n` +
        `• **Plazos por días:** Comienzan al día siguiente de la comunicación. Se computan **solo días y horas hábiles**, **SALVO** disposición expresa en contrario o **medidas cautelares** (donde corren días y horas corridos).\n` +
        `• **Plazos comunes:** Corren desde la última comunicación practicada.\n` +
        `• **Procedimientos complejos (Art. 399):** Se duplican plazos de partes, audiencias, debate, deliberación e impugnaciones (proceso 6 años; IPP 2+1 años).`,
      citations: ['Art. 171 CPP', 'Art. 172 CPP', 'Art. 173 CPP', 'Art. 399 CPP']
    };
  }

  if (q.includes('secuestr') || q.includes('bienes') || q.includes('archivo') || q.includes('costas')) {
    return {
      mode: 'local',
      title: 'Bienes Secuestrados y Costas — Regla de Archivo Obligatorio',
      body:
        `${rolePrefix(roleId)}En **todas** las resoluciones dictadas en audiencia que pongan fin al proceso o resuelvan una cuestión incidental:\n\n` +
        `• El juez debe disponer el **destino definitivo de los bienes secuestrados** conforme a la **Ley 7838** y **Acordadas 11904 y 14197**.\n` +
        `• ⛔ **Prohibición absoluta:** En ningún caso puede disponerse el archivo de las actuaciones sin pronunciamiento expreso sobre la totalidad de los elementos secuestrados.\n` +
        `• En el Auto de Apertura (Anexo II, Art. 25), deben consignarse los bienes a exhibir en debate con su número de interno en la Dirección de Bienes Secuestrados.\n` +
        `• Además, el juez debe pronunciarse siempre sobre la **imposición de costas**.`,
      citations: ['Ac. 14565 Anexo I Arts. 30–31', 'Anexo II Arts. 25, 36–37', 'Anexo III Arts. 23–24', 'Ley 7838']
    };
  }

  if (q.includes('acta') || q.includes('video') || q.includes('transcri') || q.includes('audiovisual') || q.includes('remota')) {
    return {
      mode: 'local',
      title: 'Registro Audiovisual, Actas Sucintas y Audiencias Remotas',
      body:
        `${rolePrefix(roleId)}Conforme a la **Acordada 14565** (Arts. 11–12 Anexos I, III, IV; Arts. 10–11 Anexo II):\n\n` +
        `• **Registro oficial:** El soporte audiovisual producido por la OfiJu es la prueba oficial y suficiente de todo lo ocurrido en audiencia.\n` +
        `• **Acta sucinta:** Solo contiene fecha, horas de inicio/fin, lugar, identificación de presentes, parte dispositiva y el **link al registro audiovisual**, firmada digitalmente por el juez en la CJD.\n` +
        `• ⛔ **Cero transcripciones:** Se omite cualquier transcripción de argumentos. En ningún caso la OfiJu transcribe o desgraba el registro.\n` +
        `• **Participación remota:** La OfiJu puede disponer celebración virtual o mixta asegurando identidad y calidad de audio/video (el juez puede exigir presencialidad por complejidad).`,
      citations: ['Ac. 14565 Anexo I Arts. 11–12', 'Anexo II Arts. 10–11', 'Anexo III Arts. 11–12', 'Anexo IV Arts. 11–12']
    };
  }

  // 2. Búsqueda ponderada sobre Principios, Plazos y Hitos
  const allPrinciples = [
    ...ACCUSATORY_PRINCIPLES.map((p) => ({
      article: p.article,
      title: p.title,
      detail: `${p.definition} En Acordada 14565: ${p.acordadaLink}`
    })),
    ...FUNDAMENTAL_GUARANTEES.map((g) => ({
      article: g.article,
      title: g.title,
      detail: `${g.text} (${g.practicalNote})`
    })),
    ...STRUCTURAL_ARTICLES.map((s) => ({
      article: s.article,
      title: s.title,
      detail: `${s.text} Operatividad: ${s.protocolApplication}`
    })),
    ...AVAILABILITY_RULES.map((a) => ({
      article: a.article,
      title: a.title,
      detail: `${a.summary} ${a.limits}`
    }))
  ];

  const scoredPrinciples = allPrinciples
    .map((p) => {
      const hay = normalizeText(`${p.article} ${p.title} ${p.detail}`);
      const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
      return { item: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const scoredDeadlines = DEADLINES_DATA.map((d) => {
    const hay = normalizeText(`${d.plazoLabel} ${d.stage} ${d.acto} ${d.normativa} ${d.ejemplo}`);
    const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
    return { item: d, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const scoredSteps = TIMELINE_STEPS.map((s) => {
    const hay = normalizeText(`${s.phase} ${s.title} ${s.summary} ${s.normativa} ${s.actions.join(' ')}`);
    const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
    return { item: s, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (scoredPrinciples.length > 0 || scoredDeadlines.length > 0 || scoredSteps.length > 0) {
    const lines = [rolePrefix(roleId) + 'Encontré estas pautas exactas en el **CPP Salta 2026 (Ley 8520)** y la **Acordada Nº 14565**:\n'];
    const citations = new Set();

    if (scoredPrinciples.length > 0) {
      lines.push('**Principios y Garantías Fundamentales aplicables:**');
      scoredPrinciples.forEach(({ item }) => {
        lines.push(`• **${item.title}** (*${item.article}*): ${item.detail}`);
        citations.add(`${item.article} (Ley 8520)`);
      });
      lines.push('');
    }

    if (scoredSteps.length > 0) {
      lines.push('**Etapas y Protocolos aplicables:**');
      scoredSteps.forEach(({ item }) => {
        lines.push(`• **${item.title}** (${item.ofijuLabel} · *${item.shortDeadline}*): ${item.summary}`);
        citations.add(item.normativa);
      });
      lines.push('');
    }

    if (scoredDeadlines.length > 0) {
      lines.push('**Plazos normativos clave:**');
      scoredDeadlines.forEach(({ item }) => {
        const comp = item.computation === 'habiles' ? 'días hábiles' : item.computation === 'corridos' ? 'corridos' : 'inmediato';
        lines.push(`• **${item.plazoLabel}** (${comp}) — ${item.acto}. *(${item.normativa})*`);
        citations.add(item.normativa);
      });
    }

    lines.push('\n💡 *Tip:* Si necesitas una consulta profunda sobre un artículo específico del PDF del Código o la Acordada, activa el botón **«Consulta Profunda Gemini Notebook»** aquí abajo.');

    return {
      mode: 'local',
      title: 'Respuesta Normativa — Innovalexsal',
      body: lines.join('\n'),
      citations: Array.from(citations).slice(0, 4)
    };
  }

  // Fallback orientado
  const anexosList = ANEXOS_ACORDADA.map((a) => `• **${a.anexo} (${a.shortName}):** ${a.title}`).join('\n');
  return {
    mode: 'local',
    title: 'Agente Innovalexsal — Guía de Consulta',
    body:
      `${rolePrefix(roleId)}No encontré una coincidencia exacta en el índice rápido para *"${userQuery}"*, pero puedo ayudarte con:\n\n` +
      `• Plazos de **flagrancia (24h)**, **imputación (72h)**, **IPP (1 año + 180d)**, **traslados (10+10d)**, **juicio abreviado (5d)**, **apelaciones (3/5/10/20d)** o **cómputo de pena (3d)**.\n` +
      `• Reglas de **cómputo del Art. 171**, **procedimientos complejos (Art. 399)**, **sorteo OGA**, **providencias de mero trámite**, **bienes secuestrados** o **actas audiovisuales**.\n` +
      `${anexosList}\n\n` +
      `🔎 También puedes pulsar **«Consultar en Vivo a Gemini Notebook»** para buscar directamente dentro del texto completo de los 462 artículos del Código 2026 y la Acordada 14565.`,
    citations: ['CPP Salta (Ley 8520)', 'Acordada Nº 14565']
  };
}

export async function queryLiveGeminiNotebook(question, roleId = 'ofiju') {
  const roleObj = USER_ROLES.find((r) => r.id === roleId);
  const res = await fetch('/api/ask-notebook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      role: roleObj ? roleObj.label : 'Operador Judicial'
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `HTTP ${res.status}`);
  }
  return await res.json();
}
