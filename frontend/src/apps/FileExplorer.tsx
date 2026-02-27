import React, { useState, useEffect, useCallback } from 'react';
import {
    Folder,
    File,
    ChevronRight,
    Home,
    Monitor,
    FileText,
    Download,
    ArrowLeft,
    RefreshCw,
    MoreVertical,
    Search,
    LayoutGrid,
    List,
    Image as ImageIcon,
    Music,
    Play
} from 'lucide-react';
import { cn } from '../utils/cn';
import { FileEntry, FSResponse } from '../../../shared/src/types/ipc';
import { useWindowStore } from '../stores/window-store';

export const FileExplorerApp: React.FC = () => {
    const [currentPath, setCurrentPath] = useState('');
    const [entries, setEntries] = useState<FileEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const api = (window as any).gravityAPI;
    const { openWindow } = useWindowStore();

    const loadDirectory = useCallback(async (path: string) => {
        if (!api) return;
        setLoading(true);
        setError(null);
        try {
            const response: FSResponse<FileEntry[]> = await api.fsList(path);
            if (response.success && response.data) {
                setEntries(response.data);
                setCurrentPath(path);
            } else {
                setError(response.error || 'Dizin okunamadı.');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [api]);

    useEffect(() => {
        loadDirectory('');
    }, [loadDirectory]);

    const handleEntryClick = (entry: FileEntry) => {
        if (entry.isDirectory) {
            loadDirectory(entry.path);
        } else {
            setSelectedEntry(entry.path);
            openFile(entry);
        }
    };

    const openFile = (entry: FileEntry) => {
        const ext = entry.name.split('.').pop()?.toLowerCase();

        if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) {
            openWindow({
                title: 'Galeri',
                component: 'gallery',
                icon: <ImageIcon size={16} />,
                position: { x: 100 + Math.random() * 50, y: 100 + Math.random() * 50 },
                size: { width: 900, height: 700 }
            });
        } else if (['mp3', 'wav', 'ogg', 'm4a'].includes(ext || '')) {
            openWindow({
                title: 'Müzik Çalar',
                component: 'music',
                icon: <Music size={16} />,
                position: { x: 150 + Math.random() * 50, y: 150 + Math.random() * 50 },
                size: { width: 800, height: 600 }
            });
        } else {
            // Default fallback to Notes for text or unknown files
            openWindow({
                title: 'Not Defteri',
                component: 'notes',
                icon: <FileText size={16} />,
                position: { x: 200 + Math.random() * 50, y: 200 + Math.random() * 50 },
                size: { width: 800, height: 600 }
            });
        }
    };

    const navigateUp = () => {
        if (!currentPath) return;
        const parts = currentPath.split(/[/\\]/);
        parts.pop();
        loadDirectory(parts.join('/'));
    };

    const breadcrumbs = currentPath.split(/[/\\]/).filter(Boolean);

    return (
        <div className="flex h-full bg-[#0a0a1a]/40 text-white/90 font-sans overflow-hidden">
            {/* Sidebar */}
            <div className="w-48 border-r border-white/5 bg-white/5 flex flex-col p-3 space-y-6">
                <section className="space-y-1">
                    <h3 className="px-3 text-[10px] font-bold text-white/20 uppercase tracking-widest">Favoriler</h3>
                    <SidebarItem icon={<Home size={14} />} label="Ana Dizin" active={currentPath === ''} onClick={() => loadDirectory('')} />
                    <SidebarItem icon={<Monitor size={14} />} label="Masaüstü" onClick={() => loadDirectory('Desktop')} />
                    <SidebarItem icon={<Download size={14} />} label="İndirilenler" onClick={() => loadDirectory('Downloads')} />
                    <SidebarItem icon={<FileText size={14} />} label="Belgeler" onClick={() => loadDirectory('Documents')} />
                </section>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Toolbar */}
                <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4 bg-white/5">
                    <div className="flex items-center gap-1">
                        <button
                            onClick={navigateUp}
                            disabled={!currentPath}
                            className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition-colors"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            onClick={() => loadDirectory(currentPath)}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            <RefreshCw size={14} className={cn(loading && "animate-spin")} />
                        </button>
                    </div>

                    {/* Breadcrumbs */}
                    <div className="flex-1 flex items-center gap-1 text-xs text-white/40 overflow-hidden font-medium">
                        <Home size={12} className="shrink-0" />
                        <ChevronRight size={12} className="shrink-0" />
                        <span className="cursor-pointer hover:text-white transition-colors shrink-0" onClick={() => loadDirectory('')}>root</span>
                        {breadcrumbs.map((part, i) => (
                            <React.Fragment key={i}>
                                <ChevronRight size={12} className="shrink-0" />
                                <span
                                    className="cursor-pointer hover:text-white transition-colors truncate max-w-[100px]"
                                    onClick={() => loadDirectory(breadcrumbs.slice(0, i + 1).join('/'))}
                                >
                                    {part}
                                </span>
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/5">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={cn(
                                "p-1.5 rounded-md transition-all",
                                viewMode === 'grid' ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                            )}
                        >
                            <LayoutGrid size={14} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={cn(
                                "p-1.5 rounded-md transition-all",
                                viewMode === 'list' ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                            )}
                        >
                            <List size={14} />
                        </button>
                    </div>

                    <div className="relative w-48 group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={14} />
                        <input
                            type="text"
                            placeholder="Ara..."
                            className="w-full bg-white/5 border border-white/5 rounded-lg py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all placeholder:text-white/10"
                        />
                    </div>
                </div>

                {/* File Grid */}
                <div className="flex-1 overflow-auto p-4 relative">
                    {loading && entries.length === 0 ? (
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <RefreshCw className="animate-spin" size={32} />
                        </div>
                    ) : error ? (
                        <div className="h-full flex flex-col items-center justify-center text-rose-400 gap-2 opacity-80">
                            <span className="text-sm font-medium">{error}</span>
                            <button onClick={() => loadDirectory('')} className="text-xs text-indigo-400 hover:underline">Ana dizine dön</button>
                        </div>
                    ) : entries.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-white/20 gap-2 italic">
                            <Folder size={32} strokeWidth={1} />
                            <span className="text-sm">Bu klasör boş.</span>
                        </div>
                    ) : (
                        viewMode === 'grid' ? (
                            <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-2">
                                {entries.map((entry) => (
                                    <FileIcon
                                        key={entry.path}
                                        entry={entry}
                                        onClick={() => handleEntryClick(entry)}
                                        selected={selectedEntry === entry.path}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col border border-white/5 rounded-xl overflow-hidden bg-white/5">
                                <div className="grid grid-cols-[1fr,120px,150px] gap-4 px-4 py-2 border-b border-white/10 text-[10px] font-bold text-white/20 uppercase tracking-widest bg-white/5">
                                    <span>Ad</span>
                                    <span>Boyut</span>
                                    <span>Değiştirilme</span>
                                </div>
                                <div className="flex flex-col divide-y divide-white/5">
                                    {entries.map((entry) => (
                                        <FileListRow
                                            key={entry.path}
                                            entry={entry}
                                            onClick={() => handleEntryClick(entry)}
                                            selected={selectedEntry === entry.path}
                                        />
                                    ))}
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

function SidebarItem({ icon, label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group",
                active ? "bg-indigo-500/20 text-indigo-300 shadow-inner" : "text-white/50 hover:bg-white/5 hover:text-white"
            )}
        >
            <span className={cn(active ? "text-indigo-400" : "text-white/20 group-hover:text-white/40")}>{icon}</span>
            {label}
        </button>
    );
}

function FileListRow({ entry, onClick, selected }: { entry: FileEntry, onClick: () => void, selected: boolean }) {
    const isFolder = entry.isDirectory;
    const formatSize = (bytes: number) => {
        if (bytes === 0) return '-';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    };

    const formatDate = (mtime: number) => {
        return new Date(mtime).toLocaleString();
    };

    return (
        <div
            onClick={onClick}
            className={cn(
                "grid grid-cols-[1fr,120px,150px] gap-4 px-4 py-2.5 text-xs transition-colors cursor-default items-center",
                selected ? "bg-indigo-500/20 text-white" : "hover:bg-white/5 text-white/70"
            )}
        >
            <div className="flex items-center gap-3 min-w-0">
                <span className={cn(isFolder ? "text-amber-400/80" : "text-indigo-400/80")}>
                    {isFolder ? <Folder size={16} fill="currentColor" fillOpacity={0.2} /> : <File size={16} />}
                </span>
                <span className="truncate">{entry.name}</span>
            </div>
            <span className="text-white/40">{isFolder ? '--' : formatSize(entry.size)}</span>
            <span className="text-white/40">{formatDate(entry.mtime)}</span>
        </div>
    );
}

function FileIcon({ entry, onClick, selected }: { entry: FileEntry, onClick: () => void, selected: boolean }) {
    const isFolder = entry.isDirectory;

    return (
        <div
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-xl cursor-default transition-all group border border-transparent",
                selected ? "bg-indigo-500/20 border-indigo-500/30" : "hover:bg-white/5"
            )}
        >
            <div className={cn(
                "w-12 h-12 flex items-center justify-center rounded-xl transition-all shadow-lg",
                isFolder ? "text-amber-400/80 bg-amber-400/5 group-hover:bg-amber-400/10" : "text-indigo-400/80 bg-indigo-400/5 group-hover:bg-indigo-400/10"
            )}>
                {isFolder ? <Folder size={32} fill="currentColor" fillOpacity={0.2} /> : <File size={32} />}
            </div>
            <span className="text-[10px] text-center font-medium line-clamp-2 break-all px-1 max-w-full leading-tight">
                {entry.name}
            </span>
        </div>
    );
}
