// Motor de Cálculo de Plazos Procesales Penales — Código Procesal Penal de Salta (Art. 171 y Art. 399)
import { DEADLINES_DATA, SALTA_HOLIDAYS_2026 } from './data/deadlines.js';

const HOLIDAY_MAP = new Map(SALTA_HOLIDAYS_2026.map((h) => [h.date, h.name]));

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isNonWorkingDay(date, includeFeria = false) {
  const dow = date.getDay(); // 0 = Sun, 6 = Sat
  if (dow === 0 || dow === 6) {
    return { nonWorking: true, reason: dow === 0 ? 'Domingo' : 'Sábado' };
  }
  const iso = toISODate(date);
  if (HOLIDAY_MAP.has(iso)) {
    return { nonWorking: true, reason: HOLIDAY_MAP.get(iso) };
  }
  if (includeFeria) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    // Feria judicial típica de Salta: Enero (1-31) y 2 semanas en Julio (aprox 13-26)
    if (month === 1) {
      return { nonWorking: true, reason: 'Feria Judicial de Enero (Salta)' };
    }
    if (month === 7 && day >= 13 && day <= 26) {
      return { nonWorking: true, reason: 'Feria Judicial de Invierno (estimada)' };
    }
  }
  return { nonWorking: false, reason: null };
}

function nextBusinessDay(date, includeFeria = false) {
  const d = new Date(date.getTime());
  d.setDate(d.getDate() + 1);
  while (isNonWorkingDay(d, includeFeria).nonWorking) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

export function formatDateTimeAR(date, includeTime = true) {
  const opts = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  if (includeTime) {
    opts.hour = '2-digit';
    opts.minute = '2-digit';
    opts.hour12 = false;
  }
  const formatted = new Intl.DateTimeFormat('es-AR', opts).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function calculateDeadline({
  deadlineId,
  startDateStr,
  startTimeStr = '09:00',
  isComplex = false,
  includeFeria = false
}) {
  const item = DEADLINES_DATA.find((d) => d.id === deadlineId);
  if (!item) return null;

  const [y, m, d] = startDateStr.split('-').map(Number);
  const [hh, mm] = (startTimeStr || '09:00').split(':').map(Number);
  const start = new Date(y, m - 1, d, hh, mm, 0, 0);

  const multiplier = isComplex && item.complexMultiplier > 1 ? item.complexMultiplier : 1;
  const effectiveAmount = item.amount * multiplier;
  const skippedDays = [];
  let dueDate = new Date(start.getTime());
  let graceDate = null;
  let ruleExplanation = '';

  if (item.unit === 'hours') {
    // Art. 171 CPP: Los plazos por horas corren inmediatamente sin interrupción.
    dueDate = new Date(start.getTime() + effectiveAmount * 60 * 60 * 1000);
    ruleExplanation =
      'Art. 171 CPP: Los plazos determinados por horas comienzan a correr inmediatamente después de ocurrido el acontecimiento que fija su iniciación, sin interrupción (horas corridas, incluyendo fines de semana y feriados).';
  } else if (item.unit === 'years') {
    const wholeYears = Math.floor(effectiveAmount);
    const extraMonths = Math.round((effectiveAmount - wholeYears) * 12);
    dueDate = new Date(start.getTime());
    dueDate.setFullYear(dueDate.getFullYear() + wholeYears);
    if (extraMonths > 0) dueDate.setMonth(dueDate.getMonth() + extraMonths);
    dueDate.setHours(23, 59, 0, 0);
    ruleExplanation =
      'Plazo legal máximo de duración en años corridos contados desde la formalización o el dictado de la medida (Arts. 176, 275, 317 y 399 CPP). Se suspende por rebeldía o suspensión del proceso.';
  } else if (item.computation === 'corridos') {
    // Medidas cautelares o intervalos corridos (Art. 171 CPP)
    dueDate = new Date(start.getTime());
    dueDate.setDate(dueDate.getDate() + effectiveAmount);
    dueDate.setHours(23, 59, 0, 0);
    const graceDay = nextBusinessDay(dueDate, includeFeria);
    graceDay.setHours(10, 0, 0, 0);
    graceDate = graceDay;
    ruleExplanation =
      'Art. 171 CPP: Al referirse a medidas cautelares o privación de la libertad (o intervalos máximos corridos), se computan días corridos a partir del día siguiente. Vence a las 24:00 hs del último día.';
  } else {
    // Días hábiles (Art. 171 CPP): comienza al día siguiente de la comunicación, solo días hábiles
    let counted = 0;
    const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 12, 0, 0);
    while (counted < effectiveAmount) {
      cursor.setDate(cursor.getDate() + 1);
      const check = isNonWorkingDay(cursor, includeFeria);
      if (check.nonWorking) {
        skippedDays.push({
          date: toISODate(cursor),
          label: formatDateTimeAR(cursor, false),
          reason: check.reason
        });
      } else {
        counted += 1;
      }
    }
    dueDate = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate(), 23, 59, 0, 0);
    const graceDay = nextBusinessDay(dueDate, includeFeria);
    graceDay.setHours(10, 0, 0, 0); // Referencia: 2 primeras horas hábiles del día hábil siguiente (horario judicial 08:00 a 10:00 hs)
    graceDate = graceDay;
    ruleExplanation =
      'Art. 171 CPP: Los plazos por días comienzan a correr al día siguiente de practicada la comunicación, computando únicamente días hábiles (excluyendo sábados, domingos y feriados de Salta). Vencen a las 24:00 hs, con plazo de gracia durante las dos (2) primeras horas del día hábil siguiente.';
  }

  return {
    item,
    start,
    dueDate,
    graceDate,
    effectiveAmount,
    multiplier,
    isComplexApplied: multiplier > 1,
    skippedDays,
    ruleExplanation
  };
}
