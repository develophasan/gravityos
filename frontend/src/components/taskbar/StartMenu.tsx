import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    User,
    Power,
    Settings,
    LayoutGrid,
    Clock,
    ChevronRight,
    Monitor,
    Terminal,
    Folder,
    Zap,
    Calculator,
    StickyNote,
    Globe,
    Image,
    Music,
    Cloud
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useWindowStore } from '../../stores/window-store';

interface StartMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const { openWindow } = useWindowStore();

    const allApps = [
        { id: 'terminal', name: 'Terminal', icon: <Terminal size={18} />, desc: 'Komut satırı arayüzü', color: 'text-indigo-400' },
        { id: 'files', name: 'Dosyalar', icon: <Folder size={18} />, desc: 'Dosya yöneticisi', color: 'text-amber-400' },
        { id: 'browser', name: 'Web Tarayıcı', icon: <Globe size={18} />, desc: 'İnternette gezinin', color: 'text-blue-400' },
        { id: 'gallery', name: 'Galeri', icon: <Image size={18} />, desc: 'Fotoğraflar ve resimler', color: 'text-emerald-400' },
        { id: 'music', name: 'Müzik Çalar', icon: <Music size={18} />, desc: 'En sevdiğiniz parçalar', color: 'text-purple-400' },
        { id: 'weather', name: 'Hava Durumu', icon: <Cloud size={18} />, desc: 'Hava tahminlerini görün', color: 'text-sky-400' },
        { id: 'calculator', name: 'Hesap Makinesi', icon: <Calculator size={18} />, desc: 'Hızlı matematik işlemleri', color: 'text-rose-400' },
        { id: 'notes', name: 'Not Defteri', icon: <StickyNote size={18} />, desc: 'Not al ve kaydet', color: 'text-yellow-400' },
        { id: 'settings', name: 'Ayarlar', icon: <Settings size={18} />, desc: 'Sistem yapılandırması', color: 'text-slate-400' },
        { id: 'monitor', name: 'Sistem Monitörü', icon: <Monitor size={18} />, desc: 'Performans izleme', color: 'text-rose-400' },
        { id: 'datetime', name: 'Saat & Tarih', icon: <Clock size={18} />, desc: 'Bölgesel ayarlar', color: 'text-emerald-400' },
        { id: 'welcome', name: 'Hoşgeldiniz', icon: <Zap size={18} />, desc: 'Sistem turu', color: 'text-yellow-400' },
    ];

    const filteredApps = useMemo(() => {
        if (!searchQuery) return allApps;
        return allApps.filter(app =>
            app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.desc.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleLaunch = (app: any) => {
        openWindow({
            title: app.name,
            icon: app.icon,
            component: app.id,
            position: { x: 100 + Math.random() * 50, y: 100 + Math.random() * 50 },
            size: { width: 600, height: 400 },
        });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-[140]" onClick={onClose} />
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed bottom-14 left-4 w-[640px] h-[520px] glass-panel z-[150] rounded-[2rem] shadow-2xl border border-white/10 flex flex-col overflow-hidden"
                    >
                        {/* Search Bar */}
                        <div className="p-6 pb-2">
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={18} />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Uygulama veya dosya ara..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/10 focus:border-indigo-500/50 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="flex-1 flex overflow-hidden">
                            {/* Main Content Area */}
                            <div className="flex-1 p-6 space-y-8 overflow-y-auto custom-scrollbar">
                                {/* Pinned / Suggested */}
                                {!searchQuery && (
                                    <section className="space-y-4">
                                        <div className="flex items-center justify-between px-2">
                                            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">Sabitlenenler</h3>
                                            <button className="text-[10px] font-bold text-indigo-400/60 hover:text-indigo-400 uppercase tracking-widest transition-colors flex items-center gap-1">
                                                Tümü <ChevronRight size={10} />
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-4 gap-2">
                                            {allApps.slice(0, 4).map(app => (
                                                <button
                                                    key={app.id}
                                                    onClick={() => handleLaunch(app)}
                                                    className="flex flex-col items-center gap-3 p-4 rounded-3xl hover:bg-white/5 transition-all group scale-100 active:scale-90"
                                                >
                                                    <div className={cn("p-4 rounded-[1.25rem] bg-white/5 group-hover:bg-white/10 transition-colors shadow-sm ring-1 ring-white/5", app.color)}>
                                                        {React.cloneElement(app.icon as React.ReactElement, { size: 24 })}
                                                    </div>
                                                    <span className="text-[11px] font-bold text-white/60 group-hover:text-white transition-colors">{app.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                {/* Search Results / All Apps */}
                                <section className="space-y-4">
                                    <div className="flex items-center gap-2 px-2">
                                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
                                            {searchQuery ? 'Arama Sonuçları' : 'Önerilenler'}
                                        </h3>
                                    </div>
                                    <div className="space-y-1">
                                        {filteredApps.map(app => (
                                            <button
                                                key={app.id}
                                                onClick={() => handleLaunch(app)}
                                                className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all group group-hover:pl-4"
                                            >
                                                <div className={cn("p-2.5 rounded-xl bg-white/5 transition-colors", app.color)}>
                                                    {app.icon}
                                                </div>
                                                <div className="flex-1 text-left">
                                                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{app.name}</h4>
                                                    <p className="text-[10px] text-white/30 font-medium">{app.desc}</p>
                                                </div>
                                                <ChevronRight size={14} className="text-white/10 group-hover:text-white/40 group-hover:translate-x-1 transition-all" />
                                            </button>
                                        ))}
                                        {filteredApps.length === 0 && (
                                            <div className="py-12 flex flex-col items-center justify-center opacity-20 italic">
                                                <Search size={32} strokeWidth={1} />
                                                <span className="text-xs mt-4">Sonuç bulunamadı</span>
                                            </div>
                                        )}
                                    </div>
                                </section>
                            </div>

                            {/* Sidebar Area (Recent files / Power) */}
                            <div className="w-[180px] bg-white/[0.02] border-l border-white/5 flex flex-col p-6 space-y-8">
                                <section className="flex-1 space-y-4">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/20">Son Kullanılan</h3>
                                    <div className="space-y-3">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex flex-col gap-1 opacity-40 grayscale group cursor-not-allowed">
                                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                                    <Clock size={14} />
                                                </div>
                                                <span className="text-[9px] font-bold">Belge {i}.pdf</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <div className="space-y-4 pt-4 border-t border-white/5">
                                    <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 text-white/40 hover:text-white transition-all group">
                                        <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                                            <User size={14} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Profil</span>
                                    </button>
                                    <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-rose-500/10 text-white/40 hover:text-rose-400 transition-all group">
                                        <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-rose-500/20 transition-colors">
                                            <Power size={14} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Kapat</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
