import type { NashikEvent } from '@/data/nashik/types';

function formatIcsDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

export function downloadEventIcs(ev: NashikEvent): void {
  const start = new Date(ev.dateISO);
  if (Number.isNaN(start.getTime())) return;

  const isAllDay = ev.dateISO.includes('T00:00:00');
  const dtStamp = formatIcsDate(new Date());

  let dtStartLine: string;
  let dtEndLine: string;

  if (isAllDay) {
    const ymd = ev.dateISO.slice(0, 10).replace(/-/g, '');
    const nextDay = new Date(start.getTime() + 24 * 60 * 60 * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const nextYmd = `${nextDay.getUTCFullYear()}${pad(nextDay.getUTCMonth() + 1)}${pad(nextDay.getUTCDate())}`;
    dtStartLine = `DTSTART;VALUE=DATE:${ymd}`;
    dtEndLine = `DTEND;VALUE=DATE:${nextYmd}`;
  } else {
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    dtStartLine = `DTSTART:${formatIcsDate(start)}`;
    dtEndLine = `DTEND:${formatIcsDate(end)}`;
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rudraksh Safar//Nashik Simhastha Kumbh 2027//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${ev.id}@rudrakshsafar.com`,
    `DTSTAMP:${dtStamp}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${ev.nameEn} — Nashik Simhastha Kumbh 2027`,
    `LOCATION:${ev.locationEn}`,
    `DESCRIPTION:${ev.timeNoteEn}. Source: ${ev.source}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}-nashik-kumbh-2027.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
