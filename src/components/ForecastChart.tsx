import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Area,
} from 'recharts';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Snowflake,
  TrendingUp,
  BarChart3,
  LineChart as LineChartIcon,
  Layers,
  ChevronRight,
  Droplets,
} from 'lucide-react';
import { DailyData, TemperatureUnit } from '../types/weather';
import {
  convertTemp,
  formatTempUnit,
  getWeatherCondition,
  formatDateLabel,
} from '../utils/weatherUtils';

interface ForecastChartProps {
  daily: DailyData;
  tempUnit: TemperatureUnit;
  onSelectDay?: (dayIndex: number) => void;
  selectedDayIndex?: number;
}

type ChartType = 'line' | 'bar' | 'area';

export const ForecastChart: React.FC<ForecastChartProps> = ({
  daily,
  tempUnit,
  onSelectDay,
  selectedDayIndex = 0,
}) => {
  const [chartType, setChartType] = useState<ChartType>('line');

  if (!daily || !daily.time || daily.time.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-slate-400 text-center">
        No forecast data available.
      </div>
    );
  }

  // Format data for recharts
  const chartData = daily.time.slice(0, 7).map((timeStr, index) => {
    const rawMax = daily.temperature_2m_max[index];
    const rawMin = daily.temperature_2m_min[index];
    const code = daily.weathercode[index];
    const condition = getWeatherCondition(code);
    const { dayOfWeek, formattedDate, isToday } = formatDateLabel(timeStr);

    const maxTemp = convertTemp(rawMax, tempUnit);
    const minTemp = convertTemp(rawMin, tempUnit);
    const precipProb = daily.precipitation_probability_max?.[index] ?? 0;

    return {
      index,
      timeStr,
      dayOfWeek,
      formattedDate,
      isToday,
      label: isToday ? 'Today' : dayOfWeek,
      fullLabel: `${dayOfWeek}, ${formattedDate}`,
      maxTemp,
      minTemp,
      rawMax,
      rawMin,
      weatherCode: code,
      conditionLabel: condition.label,
      conditionCategory: condition.category,
      precipProb,
    };
  });

  // Custom tooltip component for Recharts
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-950/95 border border-slate-800 p-4 rounded-2xl shadow-2xl backdrop-blur-md text-xs space-y-2 min-w-[200px]">
          <div className="font-bold text-white text-sm border-b border-slate-800 pb-1 flex justify-between items-center">
            <span>{data.fullLabel}</span>
            {data.isToday && (
              <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full font-medium">
                Today
              </span>
            )}
          </div>
          <div className="text-slate-300 font-medium">{data.conditionLabel}</div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-2 text-center">
              <span className="text-slate-400 block text-[10px]">High</span>
              <strong className="text-rose-400 text-sm">{data.maxTemp}{formatTempUnit(tempUnit)}</strong>
            </div>
            <div className="bg-sky-500/10 border border-sky-500/20 rounded-lg p-2 text-center">
              <span className="text-slate-400 block text-[10px]">Low</span>
              <strong className="text-sky-300 text-sm">{data.minTemp}{formatTempUnit(tempUnit)}</strong>
            </div>
          </div>
          {data.precipProb > 0 && (
            <div className="text-sky-400 flex items-center justify-between text-[11px] pt-1">
              <span>Precipitation Chance:</span>
              <strong className="font-bold">{data.precipProb}%</strong>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div
      id="forecast-chart-container"
      className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6"
    >
      {/* Header with Title and View Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-sky-400" />
            7-Day Temperature Trend
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Compare daily maximum and minimum temperatures over the next week
          </p>
        </div>

        {/* Chart Type Selector */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 self-start sm:self-auto text-xs">
          <button
            onClick={() => setChartType('line')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              chartType === 'line'
                ? 'bg-sky-500 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Line Chart View"
          >
            <LineChartIcon className="w-3.5 h-3.5" />
            <span>Line</span>
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              chartType === 'bar'
                ? 'bg-sky-500 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Bar Chart View"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Bar</span>
          </button>
          <button
            onClick={() => setChartType('area')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              chartType === 'area'
                ? 'bg-sky-500 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Area Chart View"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Area</span>
          </button>
        </div>
      </div>

      {/* Recharts Container */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="maxGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="minGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} vertical={false} />
            <XAxis
              dataKey="label"
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val}°`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-slate-300 font-medium">{value}</span>
              )}
            />

            {chartType === 'line' && (
              <>
                <Line
                  type="monotone"
                  dataKey="maxTemp"
                  name={`Max Temp (${formatTempUnit(tempUnit)})`}
                  stroke="#f43f5e"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#f43f5e', strokeWidth: 2, stroke: '#0f172a' }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="minTemp"
                  name={`Min Temp (${formatTempUnit(tempUnit)})`}
                  stroke="#38bdf8"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#38bdf8', strokeWidth: 2, stroke: '#0f172a' }}
                  activeDot={{ r: 7 }}
                />
              </>
            )}

            {chartType === 'bar' && (
              <>
                <Bar
                  dataKey="maxTemp"
                  name={`Max Temp (${formatTempUnit(tempUnit)})`}
                  fill="#f43f5e"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={30}
                />
                <Bar
                  dataKey="minTemp"
                  name={`Min Temp (${formatTempUnit(tempUnit)})`}
                  fill="#38bdf8"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={30}
                />
              </>
            )}

            {chartType === 'area' && (
              <>
                <Area
                  type="monotone"
                  dataKey="maxTemp"
                  name={`Max Temp (${formatTempUnit(tempUnit)})`}
                  stroke="#f43f5e"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#maxGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="minTemp"
                  name={`Min Temp (${formatTempUnit(tempUnit)})`}
                  stroke="#38bdf8"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#minGradient)"
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* 7-Day Detailed Card List */}
      <div className="space-y-2 pt-4 border-t border-slate-800">
        <h4 className="text-sm font-semibold text-slate-300">Daily Breakdown</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2">
          {chartData.map((day) => {
            const isSelected = selectedDayIndex === day.index;

            return (
              <button
                key={day.timeStr}
                onClick={() => onSelectDay && onSelectDay(day.index)}
                id={`forecast-day-card-${day.index}`}
                className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-sky-500/15 border-sky-500/60 ring-2 ring-sky-500/30'
                    : 'bg-slate-800/40 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    {day.isToday ? 'Today' : day.dayOfWeek}
                  </span>
                  <span className="text-[10px] text-slate-400">{day.formattedDate}</span>
                </div>

                <div className="flex items-center justify-between my-1">
                  <span className="text-xs text-slate-300 line-clamp-1 truncate max-w-[80px]">
                    {day.conditionLabel}
                  </span>
                  {day.precipProb > 20 && (
                    <span className="text-[10px] text-sky-400 font-semibold flex items-center gap-0.5">
                      <Droplets className="w-2.5 h-2.5" />
                      {day.precipProb}%
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
                  <span className="text-rose-400 font-bold">{day.maxTemp}°</span>
                  <span className="text-slate-500 text-[10px]">/</span>
                  <span className="text-sky-300 font-semibold">{day.minTemp}°</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
