import React from 'react';
import { Clock, Droplets, HelpCircle, Sun, Cloud, CloudRain, Snowflake } from 'lucide-react';
import { WeatherResponse, TemperatureUnit } from '../types/weather';
import {
  convertTemp,
  formatTempUnit,
  getWeatherCondition,
  formatTimeLabel,
} from '../utils/weatherUtils';

interface HourlyForecastProps {
  weather: WeatherResponse;
  tempUnit: TemperatureUnit;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ weather, tempUnit }) => {
  const hourly = weather.hourly;
  if (!hourly || !hourly.time || hourly.time.length === 0) return null;

  // Take the next 24 hours of data starting from current hour
  const now = new Date();
  const currentHourISO = new Date(now.setMinutes(0, 0, 0)).toISOString();

  let startIndex = hourly.time.findIndex((t) => new Date(t) >= new Date(currentHourISO));
  if (startIndex < 0) startIndex = 0;

  const hourlySlice = hourly.time.slice(startIndex, startIndex + 24).map((timeStr, idx) => {
    const realIdx = startIndex + idx;
    const rawTemp = hourly.temperature_2m[realIdx];
    const temp = convertTemp(rawTemp, tempUnit);
    const code = hourly.weathercode[realIdx];
    const precipProb = hourly.precipitation_probability?.[realIdx] ?? 0;
    const humidity = hourly.relative_humidity_2m?.[realIdx] ?? 0;
    const condition = getWeatherCondition(code);

    return {
      timeStr,
      formattedTime: formatTimeLabel(timeStr),
      temp,
      code,
      precipProb,
      humidity,
      condition,
      isNow: idx === 0,
    };
  });

  return (
    <div
      id="hourly-forecast-slider"
      className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-400" />
            24-Hour Hourly Forecast
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Hourly temperature changes, rain probabilities, and humidity levels
          </p>
        </div>
      </div>

      {/* Horizontal Scrollable Slider */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
        {hourlySlice.map((item) => (
          <div
            key={item.timeStr}
            className={`min-w-[100px] sm:min-w-[110px] p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 shrink-0 transition-all ${
              item.isNow
                ? 'bg-sky-500/20 border-sky-500/60 ring-2 ring-sky-500/30'
                : 'bg-slate-800/40 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <span className="text-xs font-bold text-slate-300">
              {item.isNow ? 'Now' : item.formattedTime}
            </span>

            <div className="my-1 text-sky-300 font-medium text-xs truncate max-w-[90px]">
              {item.condition.label}
            </div>

            <div className="text-lg font-black text-white">
              {item.temp}
              <span className="text-xs font-normal text-sky-400">{formatTempUnit(tempUnit)}</span>
            </div>

            {item.precipProb > 10 ? (
              <div className="text-[11px] font-bold text-sky-400 flex items-center gap-0.5">
                <Droplets className="w-3 h-3" />
                {item.precipProb}%
              </div>
            ) : (
              <div className="text-[10px] text-slate-500">Hum: {Math.round(item.humidity)}%</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
