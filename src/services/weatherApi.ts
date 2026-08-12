import { LocationResult, WeatherResponse } from '../types/weather';

export async function searchLocations(query: string): Promise<LocationResult[]> {
  if (!query || query.trim().length < 2) {
    return [];
  }

  const encodedQuery = encodeURIComponent(query.trim());
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedQuery}&count=10&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding search failed with status ${response.status}`);
  }

  const data = await response.json();
  return data.results || [];
}

export async function fetchWeatherData(
  lat: number,
  lon: number,
  timezone: string = 'auto'
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current_weather: 'true',
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'weathercode',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'windspeed_10m_max',
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weathercode',
      'surface_pressure',
      'cloud_cover',
      'visibility',
      'wind_speed_10m',
      'uv_index',
    ].join(','),
    timezone: timezone || 'auto',
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather forecast fetch failed with status ${response.status}`);
  }

  const data: WeatherResponse = await response.json();
  return data;
}

export const POPULAR_CITIES: LocationResult[] = [
  {
    id: 5128581,
    name: 'New York',
    latitude: 40.71427,
    longitude: -74.00597,
    country: 'United States',
    admin1: 'New York',
    country_code: 'US',
  },
  {
    id: 2643743,
    name: 'London',
    latitude: 51.50853,
    longitude: -0.12574,
    country: 'United Kingdom',
    admin1: 'England',
    country_code: 'GB',
  },
  {
    id: 1850147,
    name: 'Tokyo',
    latitude: 35.6895,
    longitude: 139.69171,
    country: 'Japan',
    admin1: 'Tokyo',
    country_code: 'JP',
  },
  {
    id: 2988507,
    name: 'Paris',
    latitude: 48.85341,
    longitude: 2.3488,
    country: 'France',
    admin1: 'Île-de-France',
    country_code: 'FR',
  },
  {
    id: 2147714,
    name: 'Sydney',
    latitude: -33.86785,
    longitude: 151.20732,
    country: 'Australia',
    admin1: 'New South Wales',
    country_code: 'AU',
  },
  {
    id: 1275339,
    name: 'Mumbai',
    latitude: 19.07283,
    longitude: 72.88261,
    country: 'India',
    admin1: 'Maharashtra',
    country_code: 'IN',
  },
  {
    id: 5368361,
    name: 'Los Angeles',
    latitude: 34.05223,
    longitude: -118.24368,
    country: 'United States',
    admin1: 'California',
    country_code: 'US',
  },
];
