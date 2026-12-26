export function beijingDayKey(input: number | Date | string = Date.now()): string {
  const ms = input instanceof Date ? input.getTime() : typeof input === 'number' ? input : Date.parse(input);
  const shifted = new Date(ms + 8 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
}

export function addDays(dayKey: string, days: number): string {
  const [year, month, day] = dayKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function beijingWeekStart(input: number | Date | string = Date.now()): string {
  const dayKey = beijingDayKey(input);
  const [year, month, day] = dayKey.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return addDays(dayKey, weekday === 0 ? -6 : 1 - weekday);
}
