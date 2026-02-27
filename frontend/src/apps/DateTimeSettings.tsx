import React, { useState, useEffect } from 'react';
import { Clock, Globe, Calendar, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

export const DateTimeSettingsApp: React.FC = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const worldTimes = [
        { city: 'Londra', offset: -3, flag: '🇬🇧' },
        { city: 'New York', offset: -8, flag: '🇺🇸' },
        { city: 'Tokyo', offset: +6, flag: '🇯🇵' },
        { city: 'Berlin', offset: -2, flag: '🇩🇪' },
    ];

    const formatWorldTime = (offset: number) => {
        const d = new Date();
        const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
        const nd = new Date(utc + (3600000 * offset));
        return nd.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex flex-col h-full bg-[#0a0a1a]/40 text-white/90 overflow-hidden font-sans p-6 space-y-8">
            {/* Header / Current Time */}
            <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 border border-white/10 flex items-center justify-center mb-2 shadow-2xl">
                    <Clock size={40} className="text-indigo-400 animate-pulse" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </h1>
                <p className="text-indigo-300/60 font-medium tracking-wide flex items-center gap-2">
                    <Calendar size={14} />
                    {time.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>

            {/* Quick Settings */}
            <section className="space-y-3">
                <h3 className="text-[10px] font-bold text-white/20 uppercase tracking-widest px-2">Hızlı Ayarlar</h3>
                <div className="grid grid-cols-1 gap-2">
                    <SettingToggle label="Saati otomatik ayarla" defaultEnabled={true} />
                    <SettingToggle label="Saat dilimini otomatik ayarla" defaultEnabled={true} />
                    <SettingToggle label="24 saat formatı kullan" defaultEnabled={true} />
                </div>
            </section>

            {/* World Clock */}
            <section className="space-y-3 flex-1 overflow-hidden flex flex-col">
                <h3 className="text-[10px] font-bold text-white/20 uppercase tracking-widest px-2">Dünya Saatleri</h3>
                <div className="flex-1 overflow-auto space-y-1 pr-1 custom-scrollbar">
                    {worldTimes.map((item) => (
                        <div key={item.city} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{item.flag}</span>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{item.city}</span>
                                    <span className="text-[10px] text-white/30">UTC{item.offset >= 0 ? '+' : ''}{item.offset}</span>
                                </div>
                            </div>
                            <span className="text-lg font-bold text-indigo-400/80 group-hover:text-indigo-400 transition-colors">
                                {formatWorldTime(item.offset)}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

function SettingToggle({ label, defaultEnabled }: { label: string, defaultEnabled: boolean }) {
    const [enabled, setEnabled] = useState(defaultEnabled);
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-xs font-medium text-white/70">{label}</span>
            <button
                onClick={() => setEnabled(!enabled)}
                className={cn(
                    "w-10 h-5 rounded-full p-1 transition-all duration-300",
                    enabled ? "bg-indigo-500" : "bg-white/10"
                )}
            >
                <div className={cn(
                    "w-3 h-3 rounded-full bg-white transition-all transform duration-300",
                    enabled ? "translate-x-5" : "translate-x-0"
                )} />
            </button>
        </div>
    );
}
