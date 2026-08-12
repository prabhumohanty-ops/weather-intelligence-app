import React from 'react';
import { AlertCircle, RefreshCw, Search, WifiOff } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
  onSearchFallback?: (cityName: string) => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  message,
  onRetry,
  onSearchFallback,
}) => {
  return (
    <div
      id="weather-error-state"
      className="bg-slate-900/90 border border-rose-900/50 rounded-3xl p-8 max-w-2xl mx-auto my-8 shadow-2xl text-center space-y-5"
    >
      <div className="w-16 h-16 mx-auto rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
        <AlertCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">Weather Data Unavailable</h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto">{message}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold rounded-xl shadow-lg shadow-sky-500/25 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        )}

        {onSearchFallback && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Or try searching for:</span>
            {['London', 'New York', 'Tokyo'].map((city) => (
              <button
                key={city}
                onClick={() => onSearchFallback(city)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-sky-300 hover:bg-slate-700 underline font-medium"
              >
                {city}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
