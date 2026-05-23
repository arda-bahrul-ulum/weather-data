import type { ForecastResponse, HourlyEntry } from '@/types/weather';

const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m';

export async function fetchHourlyForecast(): Promise<HourlyEntry[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: ForecastResponse = await res.json();
  return data.hourly.time.map((t, i) => ({
    time: t,
    temperature: data.hourly.temperature_2m[i],
  }));
}
