import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastChart } from './components/ForecastChart';
import { PlanningRecommendations } from './components/PlanningRecommendations';
import { HourlyForecast } from './components/HourlyForecast';
import { ErrorDisplay } from './components/ErrorDisplay';
import { LocationResult, WeatherResponse, TemperatureUnit, WindSpeedUnit } from './types/weather';
import { fetchWeatherData, POPULAR_CITIES, searchLocations } from './services/weatherApi';
import { Loader2, CloudSun, MapPin } from 'lucide-react';

// Default initial city (London)
const DEFAULT_LOCATION: LocationResult = POPULAR_CITIES[1];

export default function App() {
  const [location, setLocation] = useState<LocationResult>(() => {
    try {
      const saved = localStorage.getItem('weather_selected_location');
      return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [isGeolocating, setIsGeolocating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const [tempUnit, setTempUnit] = useState<TemperatureUnit>(() => {
    return (localStorage.getItem('weather_temp_unit') as TemperatureUnit) || 'C';
  });

  const [windUnit, setWindUnit] = useState<WindSpeedUnit>(() => {
    return (localStorage.getItem('weather_wind_unit') as WindSpeedUnit) || 'kmh';
  });

  // Handle Unit Toggles
  const handleToggleTempUnit = (unit: TemperatureUnit) => {
    setTempUnit(unit);
    localStorage.setItem('weather_temp_unit', unit);
  };

  const handleToggleWindUnit = (unit: WindSpeedUnit) => {
    setWindUnit(unit);
    localStorage.setItem('weather_wind_unit', unit);
  };

  // Main Weather Loader
  const loadWeatherForLocation = useCallback(async (loc: LocationResult, isBackground = false) => {
    if (!isBackground) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }
    setError(null);

    try {
      const data = await fetchWeatherData(loc.latitude, loc.longitude, loc.timezone || 'auto');
      setWeather(data);
      setLocation(loc);
      try {
        localStorage.setItem('weather_selected_location', JSON.stringify(loc));
      } catch {
        // ignore
      }
    } catch (err: unknown) {
      console.error('Error fetching weather data:', err);
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Could not fetch weather data. Please check your network connection and try again.';
      setError(errMsg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Fetch initial location weather on load
  useEffect(() => {
    loadWeatherForLocation(location);
  }, []);

  // Handle Location Selection
  const handleSelectLocation = (loc: LocationResult) => {
    loadWeatherForLocation(loc);
  };

  // Handle Geolocation (My Location)
  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsGeolocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Try to reverse geocode city name using search API or location fallback
          const searchResults = await searchLocations(`${latitude.toFixed(2)},${longitude.toFixed(2)}`);
          let geolocatedCity: LocationResult;

          if (searchResults && searchResults.length > 0) {
            geolocatedCity = searchResults[0];
          } else {
            geolocatedCity = {
              id: Date.now(),
              name: 'My Current Location',
              latitude,
              longitude,
              country: 'Local Device GPS',
            };
          }

          await loadWeatherForLocation(geolocatedCity);
        } catch (err) {
          console.error('Geolocation fallback error:', err);
          const geolocatedCity: LocationResult = {
            id: Date.now(),
            name: 'Current Location',
            latitude,
            longitude,
            country: 'GPS Coordinates',
          };
          await loadWeatherForLocation(geolocatedCity);
        } finally {
          setIsGeolocating(false);
        }
      },
      (err) => {
        console.error('Geolocation permission denied or error:', err);
        setIsGeolocating(false);
        setError('Location access was denied or timed out. Please select a city using the search bar.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Fallback search trigger from error card
  const handleFallbackSearch = async (cityName: string) => {
    try {
      const results = await searchLocations(cityName);
      if (results && results.length > 0) {
        handleSelectLocation(results[0]);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Navbar Header */}
      <Header
        tempUnit={tempUnit}
        onToggleTempUnit={handleToggleTempUnit}
        windUnit={windUnit}
        onToggleWindUnit={handleToggleWindUnit}
        onRefresh={() => loadWeatherForLocation(location, true)}
        isRefreshing={refreshing}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* City Search Bar */}
        <section>
          <SearchBar
            onSelectLocation={handleSelectLocation}
            onUseGeolocation={handleUseGeolocation}
            isGeolocating={isGeolocating}
          />
        </section>

        {/* Initial Loading State */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center space-y-4 text-slate-400">
            <div className="p-4 rounded-full bg-slate-900 border border-slate-800 text-sky-400 shadow-xl">
              <Loader2 className="w-10 h-10 animate-spin" />
            </div>
            <p className="text-sm font-medium animate-pulse">Fetching latest weather intelligence...</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <ErrorDisplay
            message={error}
            onRetry={() => loadWeatherForLocation(location)}
            onSearchFallback={handleFallbackSearch}
          />
        )}

        {/* Weather Content View */}
        {!loading && !error && weather && (
          <div className="space-y-6 animate-fade-in">
            {/* 1. Current Weather Card */}
            <CurrentWeatherCard
              weather={weather}
              location={location}
              tempUnit={tempUnit}
              windUnit={windUnit}
            />

            {/* 2. Planning Recommendations (Umbrella, Sunscreen, Clothing advice) */}
            <PlanningRecommendations weather={weather} tempUnit={tempUnit} />

            {/* 3. 7-Day Forecast Chart (Recharts) */}
            <ForecastChart
              daily={weather.daily}
              tempUnit={tempUnit}
              selectedDayIndex={selectedDayIndex}
              onSelectDay={(idx) => setSelectedDayIndex(idx)}
            />

            {/* 4. 24-Hour Hourly Forecast */}
            <HourlyForecast weather={weather} tempUnit={tempUnit} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-sky-400" />
            <span className="font-semibold text-slate-400">Weather Intelligence</span>
            <span>— Powered by Open-Meteo API</span>
          </div>
          <div>
            <span>Geocoding & Forecast Data courtesy of Open-Meteo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
