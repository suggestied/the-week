import { ISODate } from '@/src/types/week';

/**
 * Get Monday of the current week in local timezone
 */
export function getCurrentWeekStart(): ISODate {
  return getWeekStart(new Date());
}

/**
 * Get Monday for any given date (local timezone)
 */
export function getWeekStart(date: Date): ISODate {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return formatISODate(d);
}

/**
 * Parse ISODate string to Date object (local timezone)
 */
export function parseISODate(dateStr: ISODate): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Format Date to ISODate string (local timezone)
 */
export function formatISODate(date: Date): ISODate {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format week range as "Jan 15 - Jan 21"
 */
export function formatWeekRange(start: ISODate): string {
  const startDate = parseISODate(start);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 6);

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const startMonth = monthNames[startDate.getMonth()];
  const startDay = startDate.getDate();
  const endMonth = monthNames[endDate.getMonth()];
  const endDay = endDate.getDate();

  if (startMonth === endMonth) {
    return `${startMonth} ${startDay} - ${endDay}`;
  }
  return `${startMonth} ${startDay} - ${endMonth} ${endDay}`;
}

/**
 * Add days to an ISODate
 */
export function addDays(dateStr: ISODate, days: number): ISODate {
  const date = parseISODate(dateStr);
  date.setDate(date.getDate() + days);
  return formatISODate(date);
}

