const shortMonthFormat = new Intl.DateTimeFormat('en-GB', { month: '2-digit', year: 'numeric', timeZone: 'UTC' });
const dayFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const TO_BE_ANNOUNCED = 'TBA';

/** 12/2026 */
export const formatMonth = (date?: Date) => (date ? shortMonthFormat.format(date) : TO_BE_ANNOUNCED);

/** Dec 17, 2026 */
export const formatDay = (date?: Date) => (date ? dayFormat.format(date) : TO_BE_ANNOUNCED);

/** Checked when the site is built. */
export const isReleased = (date?: Date, now = new Date()) => date !== undefined && date <= now;
