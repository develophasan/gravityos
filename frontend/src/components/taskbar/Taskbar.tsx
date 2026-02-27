import React from 'react';
import { useWindowStore } from '../../stores/window-store';
import { useUIStore } from '../../stores/ui-store';
import { cn } from '../../utils/cn';
import { Terminal, Folder, Settings, Monitor, Cpu, Bell } from 'lucide-react';

import { SystemTrayPopup } from './SystemTrayPopup';
import { NotificationCenter } from './NotificationCenter';
import { StartMenu } from './StartMenu';

export const Taskbar: React.FC = () => {
    const { windows, focusWindow, openWindow } = useWindowStore();
    const {
        isStartOpen, toggleStart, setStartOpen,
        isNotificationsOpen, toggleNotifications,
        isTrayOpen, toggleTray
    } = useUIStore();

    const [stats, setStats] = React.useState<any>({ cpuUsage: 0, memoryUsage: 0 });

    const api = (window as any).gravityAPI;

    React.useEffect(() => {
        if (api?.onSystemStats) {
            api.onSystemStats((newStats: any) => {
                setStats(newStats);
            });
        }
    }, [api]);

    const launcherItems = [
        { icon: <Terminal size={18} />, title: 'Terminal', app: 'terminal' },
        { icon: <Folder size={18} />, title: 'Dosyalar', app: 'files' },
        { icon: <Monitor size={18} />, title: 'Sistem Monitörü', app: 'monitor' },
        { icon: <Settings size={18} />, title: 'Ayarlar', app: 'settings' },
    ];

    const handleLaunch = (item: any) => {
        openWindow({
            title: item.title,
            icon: item.icon,
            component: item.app,
            position: { x: 100 + Math.random() * 50, y: 100 + Math.random() * 50 },
            size: { width: 600, height: 400 },
        });
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 h-12 glass-panel z-[100] flex items-center px-2 gap-2 justify-center">
            <StartMenu
                isOpen={isStartOpen}
                onClose={() => setStartOpen(false)}
            />

            <SystemTrayPopup
                isOpen={isTrayOpen}
                onClose={() => toggleTray()}
                stats={stats}
            />

            <NotificationCenter
                isOpen={isNotificationsOpen}
                onClose={() => toggleNotifications()}
            />

            {/* Start Button & Launchers */}
            <div className="flex items-center gap-1 px-1 border-r border-white/10 mr-1 h-8">
                <button
                    onClick={toggleStart}
                    className={cn(
                        "p-2 rounded-lg transition-all hover:scale-110 active:scale-95 group relative",
                        isStartOpen ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" : "text-indigo-400 hover:bg-white/10 hover:text-indigo-300"
                    )}
                    title="Başlat"
                >
                    <Monitor size={20} strokeWidth={2.5} />
                    {!isStartOpen && (
                        <div className="absolute inset-0 rounded-lg bg-indigo-500/0 group-hover:bg-indigo-500/10 blur-md transition-all" />
                    )}
                </button>

                <div className="w-px h-4 bg-white/5 mx-1" />

                {launcherItems.map((item) => (
                    <button
                        key={item.app}
                        onClick={() => handleLaunch(item)}
                        className="p-1.5 hover:bg-white/10 rounded-md transition-all hover:scale-110 active:scale-95 text-white/80 hover:text-white"
                        title={item.title}
                    >
                        {item.icon}
                    </button>
                ))}
            </div>

            {/* Active Windows */}
            <div className="flex-1 flex items-center gap-2 justify-center max-w-4xl overflow-x-auto no-scrollbar">
                {windows.map((win) => (
                    <button
                        key={win.id}
                        onClick={() => focusWindow(win.id)}
                        className={cn(
                            "relative flex items-center gap-2 px-3 h-8 rounded-md transition-all text-sm min-w-[120px] max-w-[180px] truncate border",
                            win.isFocused
                                ? "bg-white/15 border-white/20 text-white shadow-sm ring-1 ring-white/10"
                                : "bg-white/5 border-transparent text-white/50 hover:bg-white/10"
                        )}
                    >
                        <span className="scale-75 opacity-70 flex-shrink-0">{win.icon}</span>
                        <span className="truncate">{win.title}</span>
                        {win.isFocused && (
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 absolute bottom-0.5 left-1/2 -translate-x-1/2 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
                        )}
                    </button>
                ))}
            </div>

            {/* System Tray Area */}
            <div className="flex items-center gap-2 px-4 border-l border-white/10 ml-2 h-8 text-[11px] font-medium text-white/60">
                <button
                    onClick={toggleNotifications}
                    className={cn(
                        "p-1.5 rounded-md transition-all relative group",
                        isNotificationsOpen ? "bg-indigo-500/20 text-indigo-400" : "hover:bg-white/5"
                    )}
                >
                    <Bell size={16} className={cn("transition-colors", isNotificationsOpen ? "text-indigo-400" : "text-white/40 group-hover:text-white")} />
                    <div className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full border border-[#0a0a1a] shadow-sm" />
                </button>

                <div
                    className={cn(
                        "flex items-center gap-3 cursor-pointer px-2 py-1 rounded-md transition-all active:scale-95 group",
                        isTrayOpen ? "bg-indigo-500/10" : "hover:bg-white/5"
                    )}
                    onClick={toggleTray}
                >
                    <div className="flex items-center gap-1.5 border-r border-white/10 pr-3">
                        <Cpu size={12} className={cn("transition-colors", isTrayOpen ? "text-indigo-400" : "text-indigo-400/60 group-hover:text-indigo-400")} />
                        <span className="w-16">CPU {stats.cpuUsage}%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Monitor size={12} className={cn("transition-colors", isTrayOpen ? "text-purple-400" : "text-purple-400/60 group-hover:text-purple-400")} />
                        <span className="w-16">MEM {stats.memoryUsage}%</span>
                    </div>
                </div>

                <div
                    className="cursor-pointer hover:text-white transition-colors py-1 px-3 rounded-md hover:bg-white/5 active:scale-95 font-bold"
                    onClick={() => openWindow({
                        title: 'Tarih ve Saat Ayarları',
                        icon: '📅',
                        component: 'datetime',
                        position: { x: window.innerWidth - 450, y: window.innerHeight - 600 },
                        size: { width: 400, height: 500 },
                    })}
                >
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
};
