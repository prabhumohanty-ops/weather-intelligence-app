import React from 'react';
import {
  Umbrella,
  Sun,
  Shirt,
  Wind,
  Droplets,
  Footprints,
  Home,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { WeatherResponse, TemperatureUnit } from '../types/weather';
import { generatePlanningRecommendations } from '../utils/weatherUtils';

interface PlanningRecommendationsProps {
  weather: WeatherResponse;
  tempUnit: TemperatureUnit;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Umbrella,
  Sun,
  Shirt,
  Wind,
  Droplets,
  Footprints,
  Home,
};

export const PlanningRecommendations: React.FC<PlanningRecommendationsProps> = ({
  weather,
}) => {
  const current = weather.current_weather;
  if (!current) return null;

  const currentTempC = current.temperature;
  const weatherCode = current.weathercode;
  const uvIndex = weather.daily?.uv_index_max?.[0] ?? weather.hourly?.uv_index?.[0] ?? 0;
  const windSpeed = current.windspeed;
  const humidity = weather.hourly?.relative_humidity_2m?.[0] ?? 0;
  const precipProb = weather.daily?.precipitation_probability_max?.[0] ?? 0;

  const recommendations = generatePlanningRecommendations(
    currentTempC,
    weatherCode,
    uvIndex,
    windSpeed,
    humidity,
    precipProb
  );

  if (recommendations.length === 0) return null;

  return (
    <div
      id="planning-recommendations-section"
      className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-bounce" />
            Smart Planning Recommendations
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Tailored advice based on current weather conditions, UV exposure, and wind levels
          </p>
        </div>
      </div>

      {/* Grid of Recommendation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((rec) => {
          const IconComponent = iconMap[rec.iconName] || Info;

          let severityStyle = 'bg-slate-800/60 border-slate-700/60 text-slate-200';
          let badgeStyle = 'bg-sky-500/20 text-sky-300 border-sky-500/30';
          let badgeIcon = <Info className="w-3.5 h-3.5" />;

          if (rec.severity === 'alert') {
            severityStyle = 'bg-rose-950/30 border-rose-800/60 text-rose-100';
            badgeStyle = 'bg-rose-500/20 text-rose-300 border-rose-500/30';
            badgeIcon = <ShieldAlert className="w-3.5 h-3.5" />;
          } else if (rec.severity === 'warning') {
            severityStyle = 'bg-amber-950/30 border-amber-800/60 text-amber-100';
            badgeStyle = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
            badgeIcon = <AlertTriangle className="w-3.5 h-3.5" />;
          } else if (rec.severity === 'success') {
            severityStyle = 'bg-emerald-950/30 border-emerald-800/60 text-emerald-100';
            badgeStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
            badgeIcon = <CheckCircle2 className="w-3.5 h-3.5" />;
          }

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${severityStyle}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/60 text-sky-400 shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <span
                  className={`text-[11px] px-2.5 py-1 rounded-full border font-semibold flex items-center gap-1 ${badgeStyle}`}
                >
                  {badgeIcon}
                  {rec.severity.toUpperCase()}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-white mb-1">{rec.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{rec.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
