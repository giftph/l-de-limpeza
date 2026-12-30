// Opening hours in Brasília time. Weekday: 0 = Sunday ... 6 = Saturday.
// Minutes since midnight. Keep in sync with company.hours.
const schedule: Record<number, { open: number; close: number }> = {
  1: { open: 7 * 60, close: 18 * 60 },
  2: { open: 7 * 60, close: 18 * 60 },
  3: { open: 7 * 60, close: 18 * 60 },
  4: { open: 7 * 60, close: 18 * 60 },
  5: { open: 7 * 60, close: 18 * 60 },
  6: { open: 7 * 60, close: 12 * 60 },
};

const weekdayNames = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const weekdayIndex: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatTime(minutes: number): string {
  const h = String(Math.floor(minutes / 60)).padStart(2, '0');
  const m = String(minutes % 60).padStart(2, '0');
  return `${h}:${m}`;
}

function nowInBrasilia(date: Date): { weekday: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    weekday: weekdayIndex[get('weekday')] ?? 0,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export type OpenStatus = { open: boolean; message: string };

export function getOpenStatus(date: Date): OpenStatus {
  const { weekday, minutes } = nowInBrasilia(date);
  const today = schedule[weekday];

  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, message: `Aberto agora, até ${formatTime(today.close)}` };
  }

  for (let offset = 0; offset < 7; offset++) {
    const day = (weekday + offset) % 7;
    const slot = schedule[day];
    if (!slot || (offset === 0 && minutes >= slot.open)) continue;
    const when = offset === 0 ? 'hoje' : offset === 1 ? 'amanhã' : weekdayNames[day];
    return { open: false, message: `Fechado agora. Abre ${when} às ${formatTime(slot.open)}` };
  }

  return { open: false, message: 'Fechado agora' };
}
