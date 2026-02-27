import { useState, useEffect, useCallback, useMemo } from 'react';
import type { GravityAPI, SystemInfoResponse } from '../../shared/src/types/ipc';
import { WindowManager } from './components/window-manager/WindowManager';
import { Taskbar } from './components/taskbar/Taskbar';
import { useWindowStore } from './stores/window-store';
import { Monitor, Cpu, Terminal, Shield, Folder, File, Globe, Image as ImageIcon } from 'lucide-react';

import { useSystemStore } from './stores/system-store';
import { useUIStore } from './stores/ui-store';

// Access the API exposed by preload.ts
const api: GravityAPI = (window as any).gravityAPI;

function App() {
    const [ipcStatus, setIpcStatus] = useState<'idle' | 'testing' | 'connected' | 'error'>('idle');
    const [bootStep, setBootStep] = useState(0);
    const [isDesktopReady, setIsDesktopReady] = useState(false);
    const { openWindow, windows, minimizeWindow } = useWindowStore();
    const { wallpaper } = useSystemStore();
    const { toggleStart, toggleNotifications, toggleTray, closeAllPanels } = useUIStore();

    // System Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Win + S or Alt + S: Start Menu
            if ((e.metaKey || e.altKey) && e.key === 's') {
                e.preventDefault();
                toggleStart();
            }
            // Alt + N: Notifications
            if (e.altKey && e.key === 'n') {
                e.preventDefault();
                toggleNotifications();
            }
            // Alt + C: Control Center (Tray)
            if (e.altKey && e.key === 'c') {
                e.preventDefault();
                toggleTray();
            }
            // Win + D: Minimize All (Show Desktop)
            if (e.metaKey && e.key === 'd') {
                e.preventDefault();
                windows.forEach(win => {
                    if (!win.isMinimized) minimizeWindow(win.id);
                });
            }
            // Win + R: Run (Open Terminal)
            if (e.metaKey && e.key === 'r') {
                e.preventDefault();
                openWindow({
                    title: 'Terminal',
                    icon: <Terminal size={18} />,
                    component: 'terminal',
                    position: { x: 150, y: 150 },
                    size: { width: 600, height: 400 },
                });
            }
            // Escape: Close All Panels
            if (e.key === 'Escape') {
                closeAllPanels();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggleStart, toggleNotifications, toggleTray, closeAllPanels, windows, openWindow, minimizeWindow]);

    const testConnection = useCallback(async () => {
        if (!api) {
            console.warn('IPC API not found. Running in browser mode?');
            setIpcStatus('idle');
            return;
        }
        setIpcStatus('testing');
        try {
            await api.ping();
            setIpcStatus('connected');
        } catch (err) {
            console.error('IPC Error:', err);
            setIpcStatus('error');
        }
    }, []);

    // Boot sequence animation
    useEffect(() => {
        const timers = [
            setTimeout(() => setBootStep(1), 300),
            setTimeout(() => setBootStep(2), 800),
            setTimeout(() => setBootStep(3), 1300),
            setTimeout(() => {
                setBootStep(4);
                testConnection();
            }, 1800),
            // Transition to desktop
            setTimeout(() => {
                setIsDesktopReady(true);
                // Open initial welcome window
                openWindow({
                    title: 'Sistem Hoşgeldiniz',
                    icon: '👋',
                    component: 'welcome',
                    position: { x: window.innerWidth / 2 - 300, y: 150 },
                    size: { width: 600, height: 400 },
                });
            }, 3000),
        ];
        return () => timers.forEach(clearTimeout);
    }, [testConnection, openWindow]);

    if (isDesktopReady) {
        return (
            <div className="h-screen w-screen overflow-hidden relative font-sans select-none">
                {/* Desktop Wallpaper/Background */}
                <div className={`absolute inset-0 z-0 transition-all duration-1000 ${wallpaper.class}`}>
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]" />
                </div>

                {/* Window Manager Layer */}
                <WindowManager />

                {/* Taskbar Layer */}
                <Taskbar />

                {/* Desktop Icons */}
                <div className="absolute top-8 left-8 flex flex-col gap-8 z-10">
                    <DesktopIcon
                        icon={<Folder size={24} />}
                        label="Dosyalar"
                        onClick={() => openWindow({
                            title: 'Dosya Yöneticisi',
                            icon: '📁',
                            component: 'files',
                            position: { x: 80, y: 80 },
                            size: { width: 800, height: 500 },
                        })}
                    />
                    <DesktopIcon
                        icon={<Terminal size={24} />}
                        label="Terminal"
                        onClick={() => openWindow({
                            title: 'Terminal',
                            icon: '>_',
                            component: 'terminal',
                            position: { x: 100, y: 100 },
                            size: { width: 700, height: 450 },
                        })}
                    />
                    <DesktopIcon
                        icon={<Globe size={24} />}
                        label="İnternet"
                        onClick={() => openWindow({
                            title: 'Web Tarayıcı',
                            icon: '🌐',
                            component: 'browser',
                            position: { x: 120, y: 120 },
                            size: { width: 900, height: 600 },
                        })}
                    />
                    <DesktopIcon
                        icon={<ImageIcon size={24} />}
                        label="Galeri"
                        onClick={() => openWindow({
                            title: 'Galeri',
                            icon: '🖼️',
                            component: 'gallery',
                            position: { x: 140, y: 140 },
                            size: { width: 800, height: 550 },
                        })}
                    />
                    <DesktopIcon
                        icon={<Shield size={24} />}
                        label="Ayarlar"
                        onClick={() => openWindow({
                            title: 'Sistem Ayarları',
                            icon: '⚙️',
                            component: 'settings',
                            position: { x: 150, y: 150 },
                            size: { width: 500, height: 600 },
                        })}
                    />
                </div>
            </div>
        );
    }

    // --- Boot Diagnostic Screen ---
    return (
        <div className="min-h-screen bg-[#07070f] text-white font-sans flex items-center justify-center p-8 overflow-hidden relative">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-md w-full space-y-12 relative z-10 text-center">
                <div className={`space-y-4 transition-all duration-1000 ${bootStep >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex justify-center">
                        <div className="relative group">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl">
                                <Monitor size={40} className="text-white" />
                            </div>
                            <div className="absolute -inset-2 rounded-3xl bg-indigo-500/20 blur-xl group-hover:bg-indigo-500/40 transition-all duration-500" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold tracking-tighter bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                            GRAVITY OS
                        </h1>
                        <p className="text-xs font-medium text-white/30 tracking-[0.2em] uppercase mt-2">v0.1.0 ALFA</p>
                    </div>
                </div>

                <div className={`space-y-3 transition-all duration-700 delay-300 font-mono text-[11px] ${bootStep >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex flex-col items-center gap-1 text-white/40">
                        <BootLine show={bootStep >= 2} text="Kernel initialization" status="ok" />
                        <BootLine show={bootStep >= 3} text="Loading core services" status="ok" />
                        <BootLine show={bootStep >= 4} text="Establishing IPC bridge" status={ipcStatus === 'connected' ? 'ok' : 'loading'} />
                    </div>

                    {bootStep >= 4 && (
                        <div className="mt-8 flex justify-center">
                            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 animate-[loading_2s_ease-in-out_infinite]" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// --- Internal Components ---

function DesktopIcon({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
    return (
        <div
            className="flex flex-col items-center gap-2 group cursor-pointer w-20"
            onClick={onClick}
        >
            <div className="w-12 h-12 glass-panel rounded-xl flex items-center justify-center text-white/70 group-hover:text-white group-hover:bg-white/20 transition-all group-hover:scale-110 shadow-lg">
                {icon}
            </div>
            <span className="text-[10px] font-medium text-white/60 group-hover:text-white drop-shadow-md text-center">
                {label}
            </span>
        </div>
    );
}

function BootLine({ show, text, status }: { show: boolean; text: string; status: 'ok' | 'fail' | 'loading' }) {
    if (!show) return null;
    return (
        <div className="flex items-center gap-3">
            <span className="text-white/20 uppercase tracking-widest">{text}</span>
            {status === 'ok' && <span className="text-indigo-400 font-bold">[ OK ]</span>}
            {status === 'loading' && <span className="text-amber-500/50 animate-pulse">...</span>}
        </div>
    );
}

export default App;
