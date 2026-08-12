import {
  WeatherConditionInfo,
  PlanningRecommendation,
  TemperatureUnit,
  WindSpeedUnit,
} from '../types/weather';

export const WMO_WEATHER_CODES: Record<number, WeatherConditionInfo> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    description: 'Completely clear, sunny skies',
    category: 'clear',
    icon: 'Sun',
    bgGradient: 'from-amber-400/20 via-sky-400/10 to-indigo-500/10',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    description: 'Mostly sunny with scattered light clouds',
    category: 'clear',
    icon: 'SunMedium',
    bgGradient: 'from-amber-300/20 via-sky-300/10 to-blue-500/10',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    description: 'Mix of sun and clouds',
    category: 'cloudy',
    icon: 'CloudSun',
    bgGradient: 'from-sky-400/20 via-blue-300/10 to-slate-500/10',
  },
  3: {
    code: 3,
    label: 'Overcast',
    description: 'Fully covered gray cloud layer',
    category: 'cloudy',
    icon: 'Cloud',
    bgGradient: 'from-slate-400/20 via-slate-500/10 to-gray-600/10',
  },
  45: {
    code: 45,
    label: 'Foggy',
    description: 'Reduced visibility due to dense fog',
    category: 'fog',
    icon: 'CloudFog',
    bgGradient: 'from-teal-500/20 via-slate-400/10 to-slate-600/10',
  },
  48: {
    code: 48,
    label: 'Depositing Rime Fog',
    description: 'Freezing fog forming frost on surfaces',
    category: 'fog',
    icon: 'CloudFog',
    bgGradient: 'from-cyan-500/20 via-slate-400/10 to-indigo-600/10',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    description: 'Very fine, light precipitation',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-blue-400/20 via-cyan-400/10 to-slate-600/10',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    description: 'Steady fine misting rain',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-blue-500/20 via-sky-500/10 to-slate-600/10',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    description: 'Heavy fine precipitation, wet conditions',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-blue-600/20 via-indigo-400/10 to-slate-700/10',
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    description: 'Slight freezing drizzle, slippery surfaces',
    category: 'drizzle',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-400/20 via-blue-500/10 to-slate-700/10',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    description: 'Heavy freezing drizzle creating icy paths',
    category: 'drizzle',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-500/20 via-blue-600/10 to-slate-800/10',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    description: 'Light steady rain showers',
    category: 'rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-500/20 via-sky-600/10 to-slate-700/10',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    description: 'Continuous moderate rainfall',
    category: 'rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-600/20 via-indigo-600/10 to-slate-800/10',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    description: 'Torrential downpour and puddles',
    category: 'rain',
    icon: 'CloudRainWind',
    bgGradient: 'from-indigo-600/20 via-blue-700/10 to-slate-900/10',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    description: 'Freezing rain creating black ice hazards',
    category: 'rain',
    icon: 'CloudHail',
    bgGradient: 'from-cyan-600/20 via-blue-700/10 to-slate-900/10',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    description: 'Severe freezing rain hazard',
    category: 'rain',
    icon: 'CloudHail',
    bgGradient: 'from-blue-800/20 via-cyan-700/10 to-slate-900/10',
  },
  71: {
    code: 71,
    label: 'Slight Snow Fall',
    description: 'Light flurries and gentle snowfall',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-sky-200/20 via-indigo-200/10 to-slate-500/10',
  },
  73: {
    code: 73,
    label: 'Moderate Snow Fall',
    description: 'Steady snow accumulation',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-blue-200/20 via-sky-300/10 to-slate-600/10',
  },
  75: {
    code: 75,
    label: 'Heavy Snow Fall',
    description: 'Dense snowfall and winter weather',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-blue-300/20 via-cyan-200/10 to-slate-700/10',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    description: 'Tiny ice crystals falling gently',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-slate-300/20 via-blue-200/10 to-gray-600/10',
  },
  80: {
    code: 80,
    label: 'Slight Rain Showers',
    description: 'Passing brief rain showers',
    category: 'rain',
    icon: 'CloudRain',
    bgGradient: 'from-sky-500/20 via-blue-400/10 to-slate-700/10',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    description: 'Intermittent moderate rain',
    category: 'rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-500/20 via-indigo-500/10 to-slate-800/10',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    description: 'Heavy sudden rain squalls',
    category: 'rain',
    icon: 'CloudRainWind',
    bgGradient: 'from-indigo-700/20 via-blue-800/10 to-slate-900/10',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    description: 'Brief passing snow flurries',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-blue-200/20 via-sky-300/10 to-slate-600/10',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    description: 'Intense snow squalls and gusty winds',
    category: 'snow',
    icon: 'Snowflake',
    bgGradient: 'from-blue-300/20 via-indigo-300/10 to-slate-800/10',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    description: 'Slight or moderate thunderstorm with lightning',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    bgGradient: 'from-purple-600/20 via-amber-500/10 to-slate-900/10',
  },
  96: {
    code: 96,
    label: 'Thunderstorm with Hail',
    description: 'Thunderstorm accompanied by small hail',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    bgGradient: 'from-purple-700/20 via-indigo-800/10 to-slate-900/10',
  },
  99: {
    code: 99,
    label: 'Heavy Thunderstorm with Hail',
    description: 'Severe thunderstorm with heavy hail damage risk',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    bgGradient: 'from-purple-900/20 via-red-900/10 to-slate-900/10',
  },
};

export function getWeatherCondition(code: number): WeatherConditionInfo {
  return (
    WMO_WEATHER_CODES[code] || {
      code,
      label: 'Unknown',
      description: 'Weather conditions currently unavailable',
      category: 'cloudy',
      icon: 'HelpCircle',
      bgGradient: 'from-gray-400/20 via-slate-500/10 to-zinc-600/10',
    }
  );
}

export function convertTemp(celsius: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function convertWindSpeed(kmh: number, unit: WindSpeedUnit): number {
  if (unit === 'mph') {
    return Math.round(kmh * 0.621371);
  }
  return Math.round(kmh);
}

export function formatTempUnit(unit: TemperatureUnit): string {
  return `°${unit}`;
}

export function formatWindUnit(unit: WindSpeedUnit): string {
  return unit === 'mph' ? 'mph' : 'km/h';
}

export function getWindDirectionLabel(degree: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degree % 360) / 22.5) % 16;
  return directions[index];
}

export function generatePlanningRecommendations(
  currentTemp: number, // Celsius
  weatherCode: number,
  uvIndex: number = 0,
  windSpeed: number = 0, // km/h
  humidity: number = 0,
  precipProbability: number = 0
): PlanningRecommendation[] {
  const list: PlanningRecommendation[] = [];
  const condition = getWeatherCondition(weatherCode);

  // 1. Umbrella / Rain advice
  if (
    condition.category === 'rain' ||
    condition.category === 'drizzle' ||
    condition.category === 'thunderstorm' ||
    precipProbability >= 40
  ) {
    list.push({
      id: 'rec-umbrella',
      type: 'umbrella',
      title: 'Pack an Umbrella',
      description: `Rain or showers detected (${precipProbability > 0 ? precipProbability + '% probability' : condition.label.toLowerCase()}). Keep a waterproof jacket or umbrella handy!`,
      severity: condition.category === 'thunderstorm' || precipProbability > 70 ? 'alert' : 'warning',
      iconName: 'Umbrella',
    });
  } else if (precipProbability >= 20) {
    list.push({
      id: 'rec-umbrella-light',
      type: 'umbrella',
      title: 'Slight Chance of Rain',
      description: `About ${precipProbability}% chance of precipitation. Carrying a compact umbrella is a smart backup.`,
      severity: 'info',
      iconName: 'Umbrella',
    });
  }

  // 2. Sunscreen / UV protection advice
  if (uvIndex >= 6 || (condition.category === 'clear' && currentTemp > 24)) {
    const level = uvIndex >= 8 ? 'Very High' : uvIndex >= 6 ? 'High' : 'Moderate';
    list.push({
      id: 'rec-sunscreen',
      type: 'sunscreen',
      title: 'Apply Sunscreen & Wear Shades',
      description: `UV Index is ${uvIndex > 0 ? uvIndex + ' (' + level + ')' : 'elevated'}. Wear SPF 30+ sunscreen, sunglasses, and a wide-brimmed hat if spending time outside.`,
      severity: uvIndex >= 8 ? 'alert' : 'warning',
      iconName: 'Sun',
    });
  }

  // 3. Clothing Suggestions based on Temperature
  if (currentTemp <= 0) {
    list.push({
      id: 'rec-clothing-freezing',
      type: 'clothing',
      title: 'Freezing Temperatures - Heavy Winter Layers',
      description: 'Wear a thick thermal coat, insulated gloves, scarf, and a warm beanie to guard against severe cold.',
      severity: 'warning',
      iconName: 'Shirt',
    });
  } else if (currentTemp <= 12) {
    list.push({
      id: 'rec-clothing-cold',
      type: 'clothing',
      title: 'Chilly Weather - Warm Coat Recommended',
      description: 'Temperatures are brisk. Layer up with a jacket, sweater, and long trousers for comfortable warmth.',
      severity: 'info',
      iconName: 'Shirt',
    });
  } else if (currentTemp <= 20) {
    list.push({
      id: 'rec-clothing-mild',
      type: 'clothing',
      title: 'Mild Weather - Light Jacket or Cardigan',
      description: 'Comfortable weather. A light sweater, long sleeve, or windbreaker will keep you cosy throughout the day.',
      severity: 'success',
      iconName: 'Shirt',
    });
  } else if (currentTemp <= 28) {
    list.push({
      id: 'rec-clothing-warm',
      type: 'clothing',
      title: 'Warm & Pleasant - T-Shirt & Shorts',
      description: 'Great warm weather! Breathable cotton T-shirts and comfortable light attire are ideal.',
      severity: 'success',
      iconName: 'Shirt',
    });
  } else {
    list.push({
      id: 'rec-clothing-hot',
      type: 'clothing',
      title: 'Hot Weather - Lightweight Linen & Air Conditioning',
      description: 'Very warm conditions. Wear loose, light-colored clothing and stay in shaded or air-conditioned environments when possible.',
      severity: 'warning',
      iconName: 'Shirt',
    });
  }

  // 4. Wind Alert
  if (windSpeed >= 35) {
    list.push({
      id: 'rec-wind',
      type: 'wind',
      title: 'Breezy to Gusty Winds',
      description: `Winds reaching ${Math.round(windSpeed)} km/h. Secure loose outdoor objects and exercise caution while driving or cycling.`,
      severity: windSpeed >= 50 ? 'alert' : 'warning',
      iconName: 'Wind',
    });
  }

  // 5. Hydration & Comfort
  if (currentTemp > 28 || humidity > 75) {
    list.push({
      id: 'rec-hydration',
      type: 'hydration',
      title: 'Stay Well Hydrated',
      description: `High heat (${Math.round(currentTemp)}°C) and humidity (${Math.round(humidity)}%). Carry a water bottle and sip fluids regularly.`,
      severity: currentTemp > 33 ? 'alert' : 'info',
      iconName: 'Droplets',
    });
  }

  // 6. Outdoor Activity Suitability
  if (
    condition.category === 'clear' &&
    currentTemp >= 14 &&
    currentTemp <= 26 &&
    windSpeed < 25 &&
    precipProbability < 20
  ) {
    list.push({
      id: 'rec-activity',
      type: 'activity',
      title: 'Ideal for Outdoor Activities',
      description: 'Perfect weather for a walk in the park, jogging, cycling, or outdoor dining with friends.',
      severity: 'success',
      iconName: 'Footprints',
    });
  } else if (condition.category === 'thunderstorm' || condition.category === 'snow') {
    list.push({
      id: 'rec-activity-indoor',
      type: 'activity',
      title: 'Better for Indoor Activities',
      description: 'Challenging weather outside. Great time to catch up on reading, museum visits, or cozy indoor movies.',
      severity: 'info',
      iconName: 'Home',
    });
  }

  return list;
}

export function formatDateLabel(isoString: string): {
  dayOfWeek: string;
  formattedDate: string;
  isToday: boolean;
} {
  const date = new Date(isoString);
  const today = new Date();
  
  const isToday =
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  const dayOfWeek = isToday
    ? 'Today'
    : date.toLocaleDateString('en-US', { weekday: 'short' });

  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return { dayOfWeek, formattedDate, isToday };
}

export function formatTimeLabel(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
