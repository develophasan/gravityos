import React, { useState } from 'react';
import {
    Cloud,
    CloudRain,
    CloudLightning,
    Sun,
    Wind,
    Droplets,
    Thermometer,
    Navigation,
    Search,
    ChevronDown,
    Sunrise,
    Sunset
} from 'lucide-react';
import { cn } from '../utils/cn';

interface Forecast {
    day: string;
    temp: number;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
}

export const WeatherApp: React.FC = () => {
    const [city, setCity] = useState('Yükleniyor...');
    const [searchCity, setSearchCity] = useState('');
    const [weatherData, setWeatherData] = useState<{
        temp: number;
        condition: string;
        humidity: number;
        wind: number;
        pressure: number;
        forecast: Forecast[];
    } | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchWeather = async (lat: number, lon: number, cityName?: string) => {
        try {
            setLoading(true);
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`);
            const data = await response.json();

            // Map weather codes to our conditions
            const getCondition = (code: number) => {
                if (code === 0) return 'sunny';
                if (code <= 3) return 'cloudy';
                if (code >= 51 && code <= 67) return 'rainy';
                if (code >= 95) return 'stormy';
                return 'cloudy';
            };

            const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
            const today = new Date().getDay();

            setWeatherData({
                temp: Math.round(data.current.temperature_2m),
                condition: getCondition(data.current.weather_code),
                humidity: data.current.relative_humidity_2m,
                wind: data.current.wind_speed_10m,
                pressure: Math.round(data.current.pressure_msl),
                forecast: data.daily.time.slice(0, 5).map((t: string, i: number) => ({
                    day: dayNames[(today + i) % 7],
                    temp: Math.round(data.daily.temperature_2m_max[i]),
                    condition: getCondition(data.daily.weather_code[i])
                }))
            });

            if (cityName) {
                setCity(cityName);
            } else {
                // Approximate city from coordinates (simplistic)
                setCity(`${Math.abs(Math.round(lat))}°${lat > 0 ? 'N' : 'S'}, ${Math.abs(Math.round(lon))}°${lon > 0 ? 'E' : 'W'}`);
            }
        } catch (error) {
            console.error('Weather fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
                () => fetchWeather(41.0082, 28.9784, 'İstanbul') // Fallback to Istanbul
            );
        } else {
            fetchWeather(41.0082, 28.9784, 'İstanbul');
        }
    }, []);

    const handleSearch = async () => {
        if (!searchCity) return;
        try {
            // Use geocoding API to find lat/lon for city
            const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchCity}&count=1&language=tr&format=json`);
            const data = await res.json();
            if (data.results?.[0]) {
                const result = data.results[0];
                fetchWeather(result.latitude, result.longitude, result.name);
                setSearchCity('');
            }
        } catch (e) {
            console.error('Geocoding error:', e);
        }
    };

    const WeatherIcon = ({ condition, size = 48, className = "" }: any) => {
        switch (condition) {
            case 'sunny': return <Sun size={size} className={cn("text-amber-400", className)} />;
            case 'rainy': return <CloudRain size={size} className={cn("text-blue-400", className)} />;
            case 'stormy': return <CloudLightning size={size} className={cn("text-indigo-400", className)} />;
            default: return <Cloud size={size} className={cn("text-slate-400", className)} />;
        }
    };

    if (loading || !weatherData) {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-[#0a0a1a] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-500/20 rounded-full animate-ping absolute" />
                    <Cloud size={64} className="text-indigo-400 animate-pulse" />
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-white/30">Hava Durumu Yükleniyor...</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-gradient-to-br from-indigo-900 via-[#0a0a1a] to-[#0a0a1a] font-sans overflow-hidden">
            {/* Search Header */}
            <div className="p-6 flex items-center justify-between">
                <div className="relative group w-48">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={14} />
                    <input
                        type="text"
                        placeholder="Şehir ara..."
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-1.5 pl-9 pr-3 text-[11px] text-white focus:outline-none focus:border-indigo-500/30 transition-all font-bold placeholder:text-white/10"
                    />
                </div>
                <div
                    onClick={() => navigator.geolocation.getCurrentPosition(p => fetchWeather(p.coords.latitude, p.coords.longitude))}
                    className="flex items-center gap-2 text-white/40 cursor-pointer hover:text-white transition-colors"
                >
                    <Navigation size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Yenile</span>
                </div>
            </div>

            {/* Main Weather Card */}
            <div className="flex-1 px-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                    <div className="absolute inset-0 bg-indigo-400/10 blur-[60px] rounded-full" />
                    <WeatherIcon condition={weatherData.condition} size={100} className="relative drop-shadow-[0_0_30px_rgba(129,140,248,0.2)]" />
                </div>
                <div>
                    <h2 className="text-5xl font-black text-white">{city}</h2>
                    <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-7xl font-thin text-white tracking-tighter">{weatherData.temp}°</span>
                        <div className="text-left">
                            <p className="text-sm font-bold text-amber-400 uppercase tracking-widest leading-none">
                                {weatherData.condition === 'sunny' ? 'Güneşli' : weatherData.condition === 'rainy' ? 'Yağmurlu' : 'Bulutlu'}
                            </p>
                            <p className="text-[10px] font-medium text-white/30 uppercase tracking-widest">Gravity App</p>
                        </div>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-3 gap-6 w-full max-w-sm mt-12 bg-white/[0.03] border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
                    <div className="flex flex-col items-center gap-2">
                        <Droplets size={16} className="text-blue-400" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Nem</span>
                        <span className="text-xs font-bold text-white">%{weatherData.humidity}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <Wind size={16} className="text-emerald-400" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Rüzgar</span>
                        <span className="text-xs font-bold text-white">{weatherData.wind} km/s</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <Thermometer size={16} className="text-rose-400" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Basınç</span>
                        <span className="text-xs font-bold text-white">{weatherData.pressure} hPa</span>
                    </div>
                </div>
            </div>

            {/* Forecast Area */}
            <div className="p-8 bg-white/[0.02] border-t border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">5 Günlük Tahmin</h3>
                    <ChevronDown size={14} className="text-white/20" />
                </div>
                <div className="flex justify-between">
                    {weatherData.forecast.map((f, i) => (
                        <div key={i} className="flex flex-col items-center gap-4 group cursor-pointer hover:bg-white/5 p-3 rounded-2xl transition-all">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-indigo-400">{f.day}</span>
                            <WeatherIcon condition={f.condition} size={24} />
                            <span className="text-xs font-black text-white">{f.temp}°</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
