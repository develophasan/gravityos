import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Wifi,
    Bluetooth,
    Plane,
    Moon,
    Sun,
    Volume2,
    Battery,
    Settings,
    User,
    Power,
    Shield
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SystemTrayPopupProps {
    isOpen: boolean;
    onClose: () => void;
    stats: { cpuUsage: number; memoryUsage: number };
}

export const SystemTrayPopup: React.FC<SystemTrayPopupProps> = ({ isOpen, onClose, stats }) => {
    const [volume, setVolume] = useState(80);
    const [brightness, setBrightness] = useState(90);

    const quickActions = [
        { id: 'wifi', icon: <Wifi size={18} />, label: 'WiFi', enabled: true },
        { id: 'bluetooth', icon: <Bluetooth size={18} />, label: 'Bluetooth', enabled: true },
        { id: 'airplane', icon: <Plane size={18} />, label: 'Uçak Modu', enabled: false },
        { id: 'night', icon: <Moon size={18} />, label: 'Gece Işığı', enabled: false },
        { id: 'battery', icon: <Battery size={18} />, label: 'Pil Tasarrufu', enabled: false },
        { id: 'security', icon: <Shield size={18} />, label: 'Güvenlik', enabled: true },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-[140]"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-14 right-4 w-[360px] glass-panel z-[150] rounded-3xl p-6 shadow-2xl border border-white/10 flex flex-col gap-6"
                    >
                        {/* Header: User Profile */}
                        <div className="flex items-center justify-between pb-2">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border border-white/20">
                                    <User size={20} className="text-white" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">Lantana User</h4>
                                    <p className="text-[10px] text-white/40 font-medium tracking-wide uppercase">Yönetici</p>
                                </div>
                            </div>
                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white">
                                <Power size={18} />
                            </button>
                        </div>

                        {/* Quick Actions Grid */}
                        <div className="grid grid-cols-2 gap-2">
                            {quickActions.map((action) => (
                                <button
                                    key={action.id}
                                    className={cn(
                                        "flex flex-col items-start gap-2 p-3 rounded-2xl border transition-all duration-300 group",
                                        action.enabled
                                            ? "bg-indigo-500 border-indigo-400/50 text-white shadow-lg shadow-indigo-500/20"
                                            : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10"
                                    )}
                                >
                                    <span className={cn(
                                        "p-2 rounded-xl transition-colors",
                                        action.enabled ? "bg-white/20" : "bg-white/5 group-hover:bg-white/10"
                                    )}>
                                        {action.icon}
                                    </span>
                                    <span className="text-[11px] font-bold tracking-tight">{action.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Sliders */}
                        <div className="space-y-4 pt-2">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-bold text-white/40 px-1 uppercase tracking-widest">
                                    <span>Ses</span>
                                    <span>{volume}%</span>
                                </div>
                                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <Volume2 size={16} className="text-white/40" />
                                    <input
                                        type="range"
                                        min="0" max="100"
                                        value={volume}
                                        onChange={(e) => setVolume(Number(e.target.value))}
                                        className="flex-1 accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-bold text-white/40 px-1 uppercase tracking-widest">
                                    <span>Parlaklık</span>
                                    <span>{brightness}%</span>
                                </div>
                                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <Sun size={16} className="text-white/40" />
                                    <input
                                        type="range"
                                        min="0" max="100"
                                        value={brightness}
                                        onChange={(e) => setBrightness(Number(e.target.value))}
                                        className="flex-1 accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Footer: Stats & Settings */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-2">
                            <div className="flex gap-4">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">CPU</span>
                                    <span className="text-xs font-bold text-indigo-400">{stats.cpuUsage}%</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">RAM</span>
                                    <span className="text-xs font-bold text-purple-400">{stats.memoryUsage}%</span>
                                </div>
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-bold text-white/80">
                                <Settings size={14} />
                                Ayarlar
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
