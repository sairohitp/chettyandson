/**
 * NYSE full-day holidays, computed from the exchange's published rules (NYSE Rule 7.2).
 * A holiday on Saturday is observed on the Friday before and one on Sunday on the Monday after,
 * except New Year's Day: when January 1 is a Saturday, no day is observed.
 * Early closes and any extraordinary closures are not included.
 */

export type Holiday = { name: string; date: string };

const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const weekday = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();

/** The nth given weekday (0 = Sunday) of a month; n = -1 for the last. */
function nthWeekday(y: number, m: number, dow: number, n: number) {
  if (n > 0) {
    const first = weekday(y, m, 1);
    return 1 + ((dow - first + 7) % 7) + (n - 1) * 7;
  }
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const last = weekday(y, m, lastDay);
  return lastDay - ((last - dow + 7) % 7);
}

/** Gregorian Easter Sunday (anonymous Gregorian algorithm). */
export function easter(y: number) {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

function observed(y: number, m: number, d: number) {
  const date = new Date(Date.UTC(y, m - 1, d));
  const dow = date.getUTCDay();
  if (dow === 6) date.setUTCDate(d - 1);
  if (dow === 0) date.setUTCDate(d + 1);
  return date.toISOString().slice(0, 10);
}

export function nyseHolidays(y: number): Holiday[] {
  const list: Holiday[] = [];
  if (weekday(y, 1, 1) !== 6) list.push({ name: "New Year's Day", date: observed(y, 1, 1) });
  list.push({ name: "Martin Luther King Jr. Day", date: iso(y, 1, nthWeekday(y, 1, 1, 3)) });
  list.push({ name: "Washington's Birthday", date: iso(y, 2, nthWeekday(y, 2, 1, 3)) });
  const e = easter(y);
  const goodFriday = new Date(Date.UTC(y, e.month - 1, e.day - 2));
  list.push({ name: "Good Friday", date: goodFriday.toISOString().slice(0, 10) });
  list.push({ name: "Memorial Day", date: iso(y, 5, nthWeekday(y, 5, 1, -1)) });
  if (y >= 2022) list.push({ name: "Juneteenth National Independence Day", date: observed(y, 6, 19) });
  list.push({ name: "Independence Day", date: observed(y, 7, 4) });
  list.push({ name: "Labor Day", date: iso(y, 9, nthWeekday(y, 9, 1, 1)) });
  list.push({ name: "Thanksgiving Day", date: iso(y, 11, nthWeekday(y, 11, 4, 4)) });
  list.push({ name: "Christmas Day", date: observed(y, 12, 25) });
  return list;
}
