export interface ForecastResponse {
  hourly_units: { time: string; temperature_2m: string };
  hourly: { time: string[]; temperature_2m: number[] };
}

export interface HourlyEntry {
  time: string;
  temperature: number;
}
