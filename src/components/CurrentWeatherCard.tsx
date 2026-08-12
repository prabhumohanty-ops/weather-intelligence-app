import React from 'react';
import {
  Sun,
  SunMedium,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudHail,
  Snowflake,
  CloudLightning,
  HelpCircle,
  Wind,
  Droplets,
  Gauge,
  Eye,
  Compass,
  Sunrise,
  Sunset,
  MapPin,
  Thermometer,
} from 'lucide-react';
import { WeatherResponse, LocationResult, TemperatureUnit, WindSpeedUnit } from '../types/weather';
import {
  getWeatherCondition,
  convertTemp,
  convertWindSpeed,
  formatTempUnit,
  formatWindUnit,
  getWindDirectionLabel,
  formatTimeLabel,
} from '../utils/weatherUtils';

interface CurrentWeatherCardProps {
  weather: WeatherResponse;
  location: LocationResult;
  tempUnit: TemperatureUnit;
  windUnit: WindSpeedUnit;
}

// Map condition icons
const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sun,
  SunMedium,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudHail,
  Snowflake,
  CloudLightning,
  HelpCircle,
};

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weather,
  location,
  tempUnit,
  windUnit,
}) => {
  const current = weather.current_weather;
  const weatherCode = current?.weathercode ?? 0;
  const condition = getWeatherCondition(weatherCode);
  const IconComponent = iconMap[condition.icon] || HelpCircle;

  // Temperature calculations
  const rawCurrentTemp = current?.temperature ?? 0;
  const displayCurrentTemp = convertTemp(rawCurrentTemp, tempUnit);

  const todayMax = weather.daily?.temperature_2m_max?.[0] ?? rawCurrentTemp;
  const todayMin = weather.daily?.temperature_2m_min?.[0] ?? rawCurrentTemp;
  const displayMax = convertTemp(todayMax, tempUnit);
  const displayMin = convertTemp(todayMin, tempUnit);

  // Apparent / Hourly details for right now
  const rawApparentTemp = weather.hourly?.apparent_temperature?.[0] ?? rawCurrentTemp;
  const displayApparentTemp = convertTemp(rawApparentTemp, tempUnit);

  const rawWindSpeed = current?.windspeed ?? 0;
  const displayWindSpeed = convertWindSpeed(rawWindSpeed, windUnit);
  const windDirDeg = current?.winddirection ?? 0;
  const windDirLabel = getWindDirectionLabel(windDirDeg);

  const humidity = weather.hourly?.relative_humidity_2m?.[0] ?? 0;
  const pressure = weather.hourly?.surface_pressure?.[0] ?? 1013;
  const visibilityMeters = weather.hourly?.visibility?.[0] ?? 10000;
  const visibilityKm = (visibilityMeters / 1000).toFixed(1);
  const uvIndex = weather.daily?.uv_index_max?.[0] ?? weather.hourly?.uv_index?.[0] ?? 0;

  const sunrise = weather.daily?.sunrise?.[0] ? formatTimeLabel(weather.daily.sunrise[0]) : 'N/A';
  const sunset = weather.daily?.sunset?.[0] ? formatTimeLabel(weather.daily.sunset[0]) : 'N/A';

  return (
    <div
      id="current-weather-card"
      className={`relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 sm:p-8 transition-all bg-gradient-to-br ${condition.bgGradient}`}
    >
      {/* Location & Time Info Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-sky-400 shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {location.name}
            </h2>
            {location.country_code && (
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                {location.country_code}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 pl-7">
            {[location.admin1, location.country].filter(Boolean).join(', ')}
            <span className="ml-2 text-slate-500 font-mono text-[11px]">
              ({location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}°)
            </span>
          </p>
        </div>

        {/* Condition Badge */}
        <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-700/60 self-start sm:self-auto">
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">{condition.label}</div>
            <div className="text-xs text-slate-400">{condition.description}</div>
          </div>
        </div>
      </div>

      {/* Primary Weather Readout Grid */}
      <div className="my-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Temperature Main readout */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <div className="flex items-baseline gap-3">
            <span className="text-6xl sm:text-7xl font-black text-white tracking-tighter drop-shadow-md">
              {displayCurrentTemp}
              <span className="text-3xl sm:text-4xl text-sky-400 font-medium">
                {formatTempUnit(tempUnit)}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 mt-3 text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-sky-400" />
              <span>Feels like {displayApparentTemp}{formatTempUnit(tempUnit)}</span>
            </div>
            <span className="text-slate-600">•</span>
            <div className="text-xs text-slate-400">
              H: <strong className="text-amber-400">{displayMax}{formatTempUnit(tempUnit)}</strong> L:{' '}
              <strong className="text-sky-300">{displayMin}{formatTempUnit(tempUnit)}</strong>
            </div>
          </div>
        </div>

        {/* Right: Quick Sun & Wind preview */}
        <div className="md:col-span-6 grid grid-cols-2 gap-3">
          <div className="bg-slate-800/50 rounded-2xl p-3.5 border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Sunrise className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Sunrise</div>
              <div className="text-sm font-semibold text-slate-100">{sunrise}</div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-3.5 border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Sunset className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Sunset</div>
              <div className="text-sm font-semibold text-slate-100">{sunset}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Key Weather Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
        {/* Wind Speed */}
        <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Wind</span>
            <Wind className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-lg font-bold text-white">
            {displayWindSpeed} <span className="text-xs text-slate-400 font-normal">{formatWindUnit(windUnit)}</span>
          </div>
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <Compass className="w-3 h-3 text-slate-500" />
            <span>Direction: {windDirLabel} ({windDirDeg}°)</span>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Humidity</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-lg font-bold text-white">{Math.round(humidity)}%</div>
          <div className="text-xs text-slate-400 mt-1">
            {humidity > 70 ? 'High moisture' : humidity < 30 ? 'Dry air' : 'Optimal comfort'}
          </div>
        </div>

        {/* UV Index */}
        <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">UV Index</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-bold text-white flex items-center gap-2">
            {uvIndex}
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                uvIndex >= 8
                  ? 'bg-rose-500/20 text-rose-300'
                  : uvIndex >= 6
                  ? 'bg-amber-500/20 text-amber-300'
                  : uvIndex >= 3
                  ? 'bg-yellow-500/20 text-yellow-300'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {uvIndex >= 8 ? 'Very High' : uvIndex >= 6 ? 'High' : uvIndex >= 3 ? 'Moderate' : 'Low'}
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {uvIndex >= 6 ? 'Sun protection required' : 'Low skin hazard'}
          </div>
        </div>

        {/* Air Pressure */}
        <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Pressure & Visibility</span>
            <Gauge className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-lg font-bold text-white">
            {Math.round(pressure)} <span className="text-xs text-slate-400 font-normal">hPa</span>
          </div>
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <Eye className="w-3 h-3 text-slate-500" />
            <span>Vis: {visibilityKm} km</span>
          </div>
        </div>
      </div>
    </div>
  );
};
