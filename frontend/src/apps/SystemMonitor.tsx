import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Activity, Monitor } from 'lucide-react';
import { cn } from '../utils/cn';

interface Stats {
    cpuUsage: number;
    memoryUsage: number;
}

export const SystemMonitorApp: React.FC = () => {
    const [history, setHistory] = useState<Stats[]>([]);
    const [current, setCurrent] = useState<Stats>({ cpuUsage: 0, memoryUsage: 0 });
    const api = (window as any).gravityAPI;

    useEffect(() => {
        if (api?.onSystemStats) {
            const removeListener = api.onSystemStats((stats: Stats) => {
                setCurrent(stats);
                setHistory(prev => {
                    const newHistory = [...prev, stats];
                    if (newHistory.length > 50) return newHistory.slice(1);
                    return newHistory;
                });
            });
            return () => {
                if (typeof removeListener === 'function') removeListener();
            };
        }
    }, [api]);

    return (
        <div className="h-full flex flex-col bg-[#0a0a1a]/40 font-sans overflow-hidden">
            {/* Header / Current Stats */}
            <div className="grid grid-cols-2 p-6 gap-4 border-b border-white/5">
                <LiveCard
                    icon={<Cpu size={20} />}
                    label="CPU Kullanımı"
                    value={`${current.cpuUsage}%`}
                    sub="Gerçek Zamanlı"
                    color="text-indigo-400"
                    progress={current.cpuUsage}
                />
                <LiveCard
                    icon={<Database size={20} />}
                    label="Bellek (RAM)"
                    value={`${current.memoryUsage}%`}
                    sub="Kullanılan / Toplam"
                    color="text-purple-400"
                    progress={current.memoryUsage}
                />
            </div>

            {/* Charts Area */}
            <div className="flex-1 p-6 space-y-6 overflow-auto custom-scrollbar">
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                            <Activity size={16} className="text-indigo-400" />
                            <h3 className="text-xs font-bold uppercase tracking-widest text-white/60">CPU Geçmişi</h3>
                        </div>
                        <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">Son 50 Saniye</span>
                    </div>
                    <div className="h-40 glass-panel rounded-2xl border border-white/5 p-4 relative overflow-hidden group">
                        <Chart history={history.map(h => h.cpuUsage)} color="#818cf8" />
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                            <Activity size={16} className="text-purple-400" />
                            <h3 className="text-xs font-bold uppercase tracking-widest text-white/60">Bellek Geçmişi</h3>
                        </div>
                        <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">Son 50 Saniye</span>
                    </div>
                    <div className="h-40 glass-panel rounded-2xl border border-white/5 p-4 relative overflow-hidden">
                        <Chart history={history.map(h => h.memoryUsage)} color="#a855f7" />
                    </div>
                </div>

                {/* System Info Table */}
                <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="bg-white/5 text-white/40 border-b border-white/5">
                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-[9px]">İşlem Kodu</th>
                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-[9px]">Durum</th>
                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-[9px]">Etki</th>
                            </tr>
                        </thead>
                        <tbody className="text-white/70">
                            <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 font-mono">Kernel-X</td>
                                <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">Aktif</span></td>
                                <td className="px-4 py-3 text-white/40 italic">Normal</td>
                            </tr>
                            <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 font-mono">UI-Renderer</td>
                                <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-bold">Yüksek</span></td>
                                <td className="px-4 py-3 text-white/40 italic">GPU Destekli</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 font-mono">IPC-Bridge</td>
                                <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold">Beklemede</span></td>
                                <td className="px-4 py-3 text-white/40 italic">Düşük</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

function LiveCard({ icon, label, value, sub, color, progress }: any) {
    return (
        <div className="p-4 glass-panel rounded-2xl border border-white/5 space-y-3 hover:bg-white/5 transition-all group">
            <div className="flex items-start justify-between">
                <div className={cn("p-2 rounded-xl bg-white/5 group-hover:scale-110 transition-transform", color)}>
                    {icon}
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-xl font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{value}</span>
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">{sub}</span>
                </div>
            </div>
            <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                    <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{label}</span>
                    <span className="text-[9px] font-bold text-white/30">{Math.round(progress)}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className={cn("h-full transition-all duration-1000", color.replace('text', 'bg'))}
                    />
                </div>
            </div>
        </div>
    );
}

function Chart({ history, color }: { history: number[], color: string }) {
    if (history.length < 2) return null;

    const points = history.map((val, i) => {
        const x = (i / 49) * 100;
        const y = 100 - val;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg viewBox="0 0 100 100" className="w-full h-full preserve-3d" preserveAspectRatio="none">
            <defs>
                <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={color} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <path
                d={`M 0,100 L ${points} L 100,100 Z`}
                fill={`url(#grad-${color})`}
                className="transition-all duration-1000 ease-linear"
            />
            <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="transition-all duration-1000 ease-linear"
            />
            {/* Grid Lines */}
            <line x1="0" y1="25" x2="100" y2="25" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
            <line x1="0" y1="75" x2="100" y2="75" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
        </svg>
    );
}
