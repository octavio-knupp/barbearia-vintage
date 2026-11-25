export const BOOKING_TIME_ZONE = "America/Sao_Paulo";
export const BOOKING_WINDOW_DAYS = 60;
export const BOOKING_SLOTS = [
  "09:00", "09:45", "10:30", "11:15", "13:30",
  "14:15", "15:00", "15:45", "16:30", "17:15",
] as const;
export const CLOSED_WEEKDAYS: readonly number[] = [0];

const saoPauloClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: BOOKING_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function getBookingWindow(now: Date) {
  const parts = Object.fromEntries(saoPauloClock.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  const lastDay = new Date(`${today}T00:00:00Z`);
  lastDay.setUTCDate(lastDay.getUTCDate() + BOOKING_WINDOW_DAYS);
  return { today, maxDate: lastDay.toISOString().slice(0, 10), time: `${parts.hour}:${parts.minute}` };
}

export function getAvailableBookingSlots(date: string, now: Date) {
  const { today, maxDate, time } = getBookingWindow(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > maxDate) return [];

  const calendarDate = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(calendarDate.getTime()) || calendarDate.toISOString().slice(0, 10) !== date) return [];
  if (CLOSED_WEEKDAYS.includes(calendarDate.getUTCDay())) return [];

  return BOOKING_SLOTS.filter((slot) => date > today || slot > time);
}

export function isBookableSlot(date: string, time: string, now: Date) {
  return getAvailableBookingSlots(date, now).some((slot) => slot === time);
}