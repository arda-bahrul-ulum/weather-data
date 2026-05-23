import type { HourlyEntry } from '../types/weather';

export interface GroupedForecast {
  dateLabel: string;
  items: HourlyEntry[];
}

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const hourFormatter = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function formatDateLabel(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatHourLabel(iso: string): string {
  return hourFormatter.format(new Date(iso));
}

export function groupByDate(entries: HourlyEntry[]): GroupedForecast[] {
  const groups = new Map<string, HourlyEntry[]>();

  for (const entry of entries) {
    const dateKey = entry.time.split('T')[0];
    if (!groups.has(dateKey)) {
      groups.set(dateKey, []);
    }
    groups.get(dateKey)!.push(entry);
  }

  return Array.from(groups.entries()).map(([, items]) => ({
    dateLabel: formatDateLabel(items[0].time),
    items,
  }));
}

export function getTemperatureColor(temperature: number): string {
  if (temperature > 30) return 'warning';
  if (temperature >= 25) return 'primary';
  return 'tertiary';
}
