import React, { useState, useEffect } from 'react';
import { Cpu, Database, Activity, Clock, Palette, Monitor } from 'lucide-react';
import { useSystemStore, wallpapers } from '../stores/system-store';
import { cn } from '../utils/cn';

export const SettingsApp: React.FC = () => {
    const { wallpaper, setWallpaper } = useSystemStore();
    const [stats, setStats] = useState({
        cpu: 0,
        ram: '0 GB / 0 GB',
        uptime: '0s',
        version: '1.0.0-gravity',
        hostname: 'GRAVITY-PC',
        ramPercent: 0
    });

    const api = (window as any).gravityAPI;

    useEffect(() => {
        // Initial info
        if (api?.systemInfo) {
            api.systemInfo().then((info: any) => {
                const totalGB = Math.round(info.totalMemory / (1024 * 1024 * 1024));
                setStats(prev => ({
                    ...prev,
                    hostname: info.hostname,
                    ram: `0 GB / ${totalGB} GB`,
                    version: `Gravity OS ${info.platform} ${info.arch}`
                }));
            });
        }

        // Live stats
        if (api?.onSystemStats) {
            return api.onSystemStats((data: any) => {
                const totalGB = Math.round(data.totalMemory / (1024 * 1024 * 1024));
                const usedGB = ((data.totalMemory - data.freeMemory) / (1024 * 1024 * 1024)).toFixed(1);

                setStats(prev => ({
                    ...prev,
                    cpu: data.cpuUsage,
                    ramPercent: data.memoryUsage,
                    ram: `${usedGB} GB / ${totalGB} GB`
                }));
            });
        }
    }, [api]);

    return (
        <div className="h-full overflow-auto custom-scrollbar flex flex-col font-sans bg-[#0a0a1a]/40">
            {/* Main Content */}
            <div className="p-8 space-y-12 flex-1">
                {/* Section: System Overview */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <div className="flex items-center gap-3">
                            <Monitor size={18} className="text-indigo-400" />
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">Sistem Özeti</h2>
                        </div>
                        <span className="text-[10px] font-black text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full uppercase tracking-widest">{stats.hostname}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatCard
                            icon={<Cpu size={16} />}
                            label="İşlemci"
                            value={`${stats.cpu}%`}
                            color="text-indigo-400"
                            progress={stats.cpu}
                        />
                        <StatCard
                            icon={<Database size={16} />}
                            label="Bellek"
                            value={stats.ram}
                            color="text-purple-400"
                            progress={stats.ramPercent}
                        />
                    </div>
                </section>

                {/* Section: Personalization */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                        <Palette size={18} className="text-purple-400" />
                        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">Kişiselleştirme</h2>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Masaüstü Arkaplanı</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {wallpapers.map((wp) => (
                                <button
                                    key={wp.id}
                                    onClick={() => setWallpaper(wp.id)}
                                    className={cn(
                                        "group relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-300",
                                        wallpaper.id === wp.id
                                            ? "border-indigo-500 shadow-lg shadow-indigo-500/20 scale-95"
                                            : "border-transparent hover:border-white/20 grayscale-[0.3] hover:grayscale-0"
                                    )}
                                >
                                    <div className={cn("absolute inset-0", wp.class)} />
                                    <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-md p-2 text-center transform translate-y-full group-hover:translate-y-0 transition-transform">
                                        <span className="text-[10px] font-bold text-white uppercase tracking-tighter">{wp.name}</span>
                                    </div>
                                    {wallpaper.id === wp.id && (
                                        <div className="absolute top-2 right-2 bg-indigo-500 text-white p-1 rounded-full shadow-lg">
                                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section: About */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                        <Activity size={18} className="text-emerald-400" />
                        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">Hakkında</h2>
                    </div>
                    <div className="glass-panel rounded-2xl border border-white/5 p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <h3 className="text-lg font-black text-white italic">Gravity OS</h3>
                            <p className="text-xs text-white/40 font-medium">{stats.version}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Durum</p>
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-2">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                Sistem Güncel
                            </span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

function StatCard({ icon, label, value, color, progress }: any) {
    return (
        <div className="p-4 glass-panel rounded-2xl border border-white/5 space-y-3 hover:bg-white/5 transition-colors group">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`${color} p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors`}>
                        {icon}
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-white/30 font-bold">{label}</span>
                </div>
                <span className="text-sm font-black text-white/90">{value}</span>
            </div>
            {progress !== undefined && (
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                        className={cn("h-full transition-all duration-500", color.replace('text', 'bg'))}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}
        </div>
    );
}
