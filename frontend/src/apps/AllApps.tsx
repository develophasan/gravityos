import React, { useState, useMemo } from 'react';
import {
    Search,
    Star,
    LayoutGrid,
    Settings,
    Terminal,
    Folder,
    Monitor,
    Clock,
    Zap,
    Calculator,
    StickyNote,
    Globe,
    Image as ImageIcon,
    Music,
    Cloud,
    ChevronRight,
    Heart
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useWindowStore } from '../stores/window-store';

interface AppInfo {
    id: string;
    name: string;
    icon: React.ReactNode;
    desc: string;
    color: string;
    category: 'System' | 'Productivity' | 'Multimedia' | 'Utility';
}

export const AllAppsApp: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const { openWindow } = useWindowStore();

    const apps: AppInfo[] = [
        { id: 'terminal', name: 'Terminal', icon: <Terminal size={32} />, desc: 'Komut satırı arayüzü', color: 'text-indigo-400', category: 'System' },
        { id: 'files', name: 'Dosyalar', icon: <Folder size={32} />, desc: 'Dosya yöneticisi', color: 'text-amber-400', category: 'System' },
        { id: 'settings', name: 'Ayarlar', icon: <Settings size={32} />, desc: 'Sistem yapılandırması', color: 'text-slate-400', category: 'System' },
        { id: 'monitor', name: 'Sistem Monitörü', icon: <Monitor size={32} />, desc: 'Performans izleme', color: 'text-rose-400', category: 'System' },
        { id: 'datetime', name: 'Saat & Tarih', icon: <Clock size={32} />, desc: 'Bölgesel ayarlar', color: 'text-emerald-400', category: 'System' },
        { id: 'browser', name: 'Web Tarayıcı', icon: <Globe size={32} />, desc: 'İnternette gezinin', color: 'text-blue-400', category: 'Utility' },
        { id: 'gallery', name: 'Galeri', icon: <ImageIcon size={32} />, desc: 'Fotoğraflar ve resimler', color: 'text-emerald-400', category: 'Multimedia' },
        { id: 'music', name: 'Müzik Çalar', icon: <Music size={32} />, desc: 'En sevdiğiniz parçalar', color: 'text-purple-400', category: 'Multimedia' },
        { id: 'weather', name: 'Hava Durumu', icon: <Cloud size={32} />, desc: 'Hava tahminlerini görün', color: 'text-sky-400', category: 'Utility' },
        { id: 'calculator', name: 'Hesap Makinesi', icon: <Calculator size={32} />, desc: 'Hızlı matematik işlemleri', color: 'text-rose-400', category: 'Productivity' },
        { id: 'notes', name: 'Not Defteri', icon: <StickyNote size={32} />, desc: 'Not al ve kaydet', color: 'text-yellow-400', category: 'Productivity' },
        { id: 'welcome', name: 'Hoşgeldiniz', icon: <Zap size={32} />, desc: 'Sistem turu', color: 'text-yellow-400', category: 'System' },
    ];

    const categories = ['All', 'System', 'Productivity', 'Multimedia', 'Utility'];

    const filteredApps = useMemo(() => {
        return apps.filter(app => {
            const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                app.desc.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory === 'All' || app.category === activeCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    const handleLaunch = (app: AppInfo) => {
        openWindow({
            title: app.name,
            icon: app.icon,
            component: app.id,
            position: { x: 100 + Math.random() * 50, y: 100 + Math.random() * 50 },
            size: { width: 800, height: 600 },
        });
    };

    return (
        <div className="h-full flex flex-col bg-[#0a0a1a] font-sans overflow-hidden select-none">
            {/* Header */}
            <div className="p-8 pb-4 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <LayoutGrid size={24} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-white tracking-tight uppercase">Uygulama Merkezi</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Uygulama ara..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-80 bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/10 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                                activeCategory === cat
                                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                    : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid Area */}
            <div className="flex-1 p-8 pt-2 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {filteredApps.map(app => (
                        <button
                            key={app.id}
                            onClick={() => handleLaunch(app)}
                            className="group relative flex flex-col items-center p-6 rounded-[2.5rem] bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 transition-all hover:scale-105 active:scale-95 duration-300"
                        >
                            <div className={cn(
                                "w-20 h-20 rounded-3xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:rotate-6",
                                "bg-white/[0.03] group-hover:bg-white/[0.08] shadow-inner",
                                app.color
                            )}>
                                {app.icon}
                            </div>
                            <h3 className="text-sm font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{app.name}</h3>
                            <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1 text-center line-clamp-1">{app.desc}</p>

                            {/* Hover info */}
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Heart size={14} className="text-white/20 hover:text-rose-500 cursor-pointer" />
                            </div>
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 transition-transform">
                                <ChevronRight size={16} className="text-indigo-500" />
                            </div>
                        </button>
                    ))}
                </div>

                {filteredApps.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 opacity-20">
                        <Search size={64} strokeWidth={1} />
                        <h3 className="text-xl font-black mt-4 uppercase tracking-widest text-center">Uygulama Bulunamadı</h3>
                        <p className="text-sm font-bold mt-2 uppercase tracking-widest">Aramanıza uygun bir sonuç bulunamadı.</p>
                    </div>
                )}
            </div>

            {/* Footer / Stats */}
            <div className="p-6 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Toplam Uygulama</span>
                        <span className="text-sm font-black text-indigo-400">{apps.length}</span>
                    </div>
                    <div className="w-px h-8 bg-white/5" />
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Sistem Durumu</span>
                        <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">Stabil</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-white/10">
                    <Star size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Gravity Ecosystem v1.2</span>
                </div>
            </div>
        </div>
    );
};
