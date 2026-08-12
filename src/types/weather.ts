export interface LocationResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string;
  admin2?: string;
  country?: string;
  timezone?: string;
  population?: number;
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface HourlyUnits {
  time: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  dew_point_2m: string;
  apparent_temperature: string;
  precipitation_probability: string;
  precipitation: string;
  weathercode: string;
  surface_pressure: string;
  cloud_cover: string;
  visibility: string;
  wind_speed_10m: string;
  uv_index: string;
}

export interface HourlyData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  dew_point_2m: number[];
  apparent_temperature: number[];
  precipitation_probability: number[];
  precipitation: number[];
  weathercode: number[];
  surface_pressure: number[];
  cloud_cover: number[];
  visibility: number[];
  wind_speed_10m: number[];
  uv_index: number[];
}

export interface DailyUnits {
  time: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  weathercode: string;
}

export interface DailyData {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
  apparent_temperature_max?: number[];
  apparent_temperature_min?: number[];
  sunrise?: string[];
  sunset?: string[];
  uv_index_max?: number[];
  precipitation_sum?: number[];
  precipitation_probability_max?: number[];
  windspeed_10m_max?: number[];
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather?: CurrentWeather;
  hourly_units?: HourlyUnits;
  hourly?: HourlyData;
  daily_units?: DailyUnits;
  daily: DailyData;
}

export type TemperatureUnit = 'C' | 'F';
export type WindSpeedUnit = 'kmh' | 'mph';

export interface WeatherConditionInfo {
  code: number;
  label: string;
  description: string;
  category: 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm';
  icon: string;
  bgGradient: string;
}

export interface PlanningRecommendation {
  id: string;
  type: 'umbrella' | 'sunscreen' | 'clothing' | 'activity' | 'wind' | 'hydration' | 'visibility';
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'alert' | 'success';
  iconName: string;
}

export interface FormattedDailyForecast {
  date: string;
  formattedDate: string;
  dayOfWeek: string;
  isToday: boolean;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  conditionLabel: string;
  uvIndexMax?: number;
  precipProbMax?: number;
  precipSum?: number;
  windMax?: number;
  sunrise?: string;
  sunset?: string;
}

export interface FormattedHourlyForecast {
  time: string;
  formattedTime: string;
  temp: number;
  apparentTemp: number;
  humidity: number;
  weatherCode: number;
  precipProb: number;
  windSpeed: number;
  uvIndex: number;
  isDay: boolean;
}
