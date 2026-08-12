import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2, History, Compass } from 'lucide-react';
import { LocationResult } from '../types/weather';
import { searchLocations, POPULAR_CITIES } from '../services/weatherApi';

interface SearchBarProps {
  onSelectLocation: (location: LocationResult) => void;
  onUseGeolocation: () => void;
  isGeolocating?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  onUseGeolocation,
  isGeolocating,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<LocationResult[]>(() => {
    try {
      const saved = localStorage.getItem('weather_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search for geocoding API
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(async () => {
      try {
        const locations = await searchLocations(query);
        setResults(locations);
        setIsOpen(true);
      } catch (err) {
        console.error('Failed to search locations:', err);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (location: LocationResult) => {
    onSelectLocation(location);
    setQuery(`${location.name}${location.country ? `, ${location.country}` : ''}`);
    setIsOpen(false);

    // Update recent searches
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.id !== location.id);
      const updated = [location, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  const clearRecentHistory = () => {
    setRecentSearches([]);
    localStorage.removeItem('weather_recent_searches');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3">
      {/* Search Bar Container */}
      <div ref={searchContainerRef} className="relative z-20">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-slate-400">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-sky-400" />
            ) : (
              <Search className="w-5 h-5 text-slate-400" />
            )}
          </div>

          <input
            type="text"
            id="city-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search city name (e.g. London, Tokyo, New York, Paris)..."
            className="w-full pl-12 pr-28 py-3.5 bg-slate-800/90 hover:bg-slate-800 text-white placeholder-slate-400 text-sm sm:text-base rounded-2xl border border-slate-700/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 outline-none transition-all shadow-lg"
          />

          <div className="absolute right-3 flex items-center gap-1.5">
            {query && (
              <button
                type="button"
                onClick={handleClear}
                id="clear-search-btn"
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/60 transition-all"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Current Location Button */}
            <button
              type="button"
              onClick={onUseGeolocation}
              disabled={isGeolocating}
              id="geo-location-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 hover:text-sky-200 text-xs font-medium rounded-xl border border-sky-500/40 transition-all disabled:opacity-50"
              title="Use current location"
            >
              {isGeolocating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Compass className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">My Location</span>
            </button>
          </div>
        </div>

        {/* Autocomplete Dropdown */}
        {isOpen && (
          <div className="absolute left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto divide-y divide-slate-800/60 z-30">
            {/* Live API Results */}
            {results.length > 0 && (
              <div className="p-2">
                <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Matching Locations
                </div>
                {results.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => handleSelect(loc)}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-800/80 flex items-center justify-between text-slate-200 hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform shrink-0" />
                      <div>
                        <span className="font-semibold text-sm">{loc.name}</span>
                        <span className="text-xs text-slate-400 ml-2">
                          {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                        </span>
                      </div>
                    </div>
                    {loc.country_code && (
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {loc.country_code}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* No Results Found */}
            {query.trim().length >= 2 && !isLoading && results.length === 0 && (
              <div className="p-6 text-center text-slate-400 text-sm">
                No cities found matching &quot;{query}&quot;. Try checking spelling or search another city.
              </div>
            )}

            {/* Recent Searches */}
            {results.length === 0 && recentSearches.length > 0 && (
              <div className="p-2">
                <div className="px-3 py-1.5 flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5 text-slate-400" />
                    Recent Searches
                  </span>
                  <button
                    onClick={clearRecentHistory}
                    className="text-slate-500 hover:text-slate-300 normal-case underline text-[11px]"
                  >
                    Clear History
                  </button>
                </div>
                {recentSearches.map((loc) => (
                  <button
                    key={`recent-${loc.id}`}
                    onClick={() => handleSelect(loc)}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800/60 flex items-center justify-between text-slate-300 hover:text-white transition-all"
                  >
                    <span className="text-sm">
                      {loc.name}
                      <span className="text-xs text-slate-500 ml-1.5">
                        {loc.country}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Pick Popular Cities */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
        <span className="text-slate-400 font-medium whitespace-nowrap shrink-0 flex items-center gap-1">
          <MapPin className="w-3 h-3 text-sky-400" />
          Popular Cities:
        </span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSelect(city)}
              id={`popular-city-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="px-3 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/50 transition-all whitespace-nowrap font-medium"
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
