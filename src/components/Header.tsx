import React from 'react';
import { CloudSun, RefreshCw } from 'lucide-react';
import { TemperatureUnit, WindSpeedUnit } from '../types/weather';

interface HeaderProps {
  tempUnit: TemperatureUnit;
  onToggleTempUnit: (unit: TemperatureUnit) => void;
  windUnit: WindSpeedUnit;
  onToggleWindUnit: (unit: WindSpeedUnit) => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  tempUnit,
  onToggleTempUnit,
  windUnit,
  onToggleWindUnit,
  onRefresh,
  isRefreshing,
}) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20">
            <CloudSun className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Weather Intelligence
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-medium border border-sky-500/30">
                Live
              </span>
            </h1>
            <p className="text-xs text-slate-400">{currentDate}</p>
          </div>
        </div>

        {/* Controls & Unit Toggles */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh current weather"
            id="refresh-weather-btn"
            className="p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-lg transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
          </button>

          {/* Temp Unit Selector */}
          <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs font-semibold">
            <button
              onClick={() => onToggleTempUnit('C')}
              id="unit-c-btn"
              className={`px-2.5 py-1 rounded-md transition-all ${
                tempUnit === 'C'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => onToggleTempUnit('F')}
              id="unit-f-btn"
              className={`px-2.5 py-1 rounded-md transition-all ${
                tempUnit === 'F'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °F
            </button>
          </div>

          {/* Wind Speed Unit Selector */}
          <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs font-semibold">
            <button
              onClick={() => onToggleWindUnit('kmh')}
              id="wind-kmh-btn"
              className={`px-2.5 py-1 rounded-md transition-all ${
                windUnit === 'kmh'
                  ? 'bg-slate-700 text-sky-300 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              km/h
            </button>
            <button
              onClick={() => onToggleWindUnit('mph')}
              id="wind-mph-btn"
              className={`px-2.5 py-1 rounded-md transition-all ${
                windUnit === 'mph'
                  ? 'bg-slate-700 text-sky-300 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              mph
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
