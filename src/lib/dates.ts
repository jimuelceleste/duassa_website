import { settings } from './settings';

const LOCALE = 'en-CA';

/** Format a calendar date (blog post dates). Stored as midnight UTC, so format in UTC. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString(LOCALE, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Format a calendar date as month and year only, e.g. "August 2026". */
export function formatMonth(date: Date): string {
  return date.toLocaleDateString(LOCALE, { timeZone: 'UTC', year: 'numeric', month: 'long' });
}

const dayFormat: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};
const timeFormat: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };

function inZone(date: Date, options: Intl.DateTimeFormatOptions) {
  return date.toLocaleString(LOCALE, { timeZone: settings.timezone, ...options });
}

/** Format an event's date and time range in the organization's time zone. */
export function formatEventRange(start: Date, end?: Date): string {
  const startDay = inZone(start, dayFormat);
  const startTime = inZone(start, timeFormat);
  if (!end) return `${startDay}, ${startTime}`;
  const endDay = inZone(end, dayFormat);
  const endTime = inZone(end, timeFormat);
  if (startDay === endDay) return `${startDay}, ${startTime} – ${endTime}`;
  return `${startDay}, ${startTime} – ${endDay}, ${endTime}`;
}

/** Short pieces for an event's date badge. */
export function eventBadge(start: Date) {
  return {
    month: inZone(start, { month: 'short' }),
    day: inZone(start, { day: 'numeric' }),
  };
}
