import React, { useState } from 'react';
import {
    Image as ImageIcon,
    Maximize2,
    ChevronLeft,
    ChevronRight,
    X,
    FolderOpen,
    Upload,
    MoreVertical
} from 'lucide-react';
import { cn } from '../utils/cn';

interface Photo {
    id: string;
    url: string;
    title: string;
    date: string;
}

export const GalleryApp: React.FC = () => {
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'album'>('grid');
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const mockPhotos: Photo[] = [
        { id: 'm1', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', title: 'Mountain Drift (Örnek)', date: '24 Şub 2026' },
        { id: 'm2', url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80', title: 'Forest Path (Örnek)', date: '22 Şub 2026' },
    ];

    const scanPictures = async () => {
        try {
            setIsLoading(true);
            const gravity = (window as any).gravity;
            if (!gravity) {
                setPhotos(mockPhotos);
                return;
            }

            const picturesPath = 'C:/Users/h/Pictures';
            const files = await gravity.fs.list(picturesPath);

            const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
            const foundPhotos: Photo[] = files
                .filter((file: any) => !file.isDirectory && imageExtensions.some(ext => file.name.toLowerCase().endsWith(ext)))
                .map((file: any, index: number) => ({
                    id: String(index),
                    url: `gravity-file://${picturesPath}/${file.name}`, // Assume a protocol or absolute path
                    title: file.name,
                    date: new Date(file.stats.mtime || Date.now()).toLocaleDateString('tr-TR')
                }));

            if (foundPhotos.length > 0) {
                setPhotos(foundPhotos);
            } else {
                setPhotos(mockPhotos);
            }
        } catch (e) {
            console.error('Gallery scanning error:', e);
            setPhotos(mockPhotos);
        } finally {
            setIsLoading(false);
        }
    };

    React.useEffect(() => {
        scanPictures();
    }, []);

    return (
        <div className="h-full flex flex-col bg-[#0a0a1a]/60 font-sans overflow-hidden">
            {/* Header / Tabs */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-white/[0.02]">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                        <ImageIcon size={20} className="text-indigo-400" />
                        <h2 className="text-sm font-black text-white uppercase tracking-widest leading-none">Galeri</h2>
                    </div>
                    <nav className="flex items-center gap-6">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={cn(
                                "text-[10px] font-bold uppercase tracking-widest transition-all",
                                viewMode === 'grid' ? "text-indigo-400" : "text-white/30 hover:text-white"
                            )}
                        >
                            Fotoğraflar
                        </button>
                        <button
                            onClick={() => setViewMode('album')}
                            className={cn(
                                "text-[10px] font-bold uppercase tracking-widest transition-all",
                                viewMode === 'album' ? "text-indigo-400" : "text-white/30 hover:text-white"
                            )}
                        >
                            Albümler
                        </button>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={scanPictures}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white/60 px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all"
                    >
                        <Upload size={14} /> Yenile
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-lg text-white/30 hover:text-white">
                        <MoreVertical size={16} />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Resimler taranıyor...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {photos.map((photo) => (
                            <div
                                key={photo.id}
                                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer ring-1 ring-white/5 hover:ring-indigo-500/50 transition-all shadow-xl"
                                onClick={() => setSelectedPhoto(photo)}
                            >
                                <img
                                    src={photo.url}
                                    alt={photo.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => {
                                        (e.target as any).src = 'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?w=400&q=80';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                                    <span className="text-xs font-bold text-white leading-tight truncate">{photo.title}</span>
                                    <span className="text-[9px] font-medium text-white/50">{photo.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Viewer Overlay */}
            {selectedPhoto && (
                <div className="absolute inset-0 z-50 bg-[#07070f]/95 backdrop-blur-2xl flex flex-col animate-in fade-in duration-300">
                    <div className="h-16 flex items-center justify-between px-8">
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white truncate max-w-md">{selectedPhoto.title}</span>
                            <span className="text-[10px] font-medium text-white/40 uppercase tracking-widest">{selectedPhoto.date}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-all">
                                <Maximize2 size={20} />
                            </button>
                            <button
                                onClick={() => setSelectedPhoto(null)}
                                className="p-2 bg-white/5 hover:bg-rose-500/80 rounded-full text-white/60 hover:text-white transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 relative flex items-center justify-center p-12">
                        <button className="absolute left-8 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-all scale-100 hover:scale-110 active:scale-90">
                            <ChevronLeft size={32} strokeWidth={1.5} />
                        </button>

                        <img
                            src={selectedPhoto.url}
                            alt={selectedPhoto.title}
                            className="max-w-full max-h-full object-contain shadow-[0_0_100px_rgba(129,140,248,0.2)] rounded-lg"
                        />

                        <button className="absolute right-8 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-all scale-100 hover:scale-110 active:scale-90">
                            <ChevronRight size={32} strokeWidth={1.5} />
                        </button>
                    </div>

                    <div className="h-24 border-t border-white/5 flex items-center justify-center gap-3 px-8 overflow-x-auto no-scrollbar">
                        {photos.slice(0, 10).map(p => (
                            <div
                                key={p.id}
                                onClick={() => setSelectedPhoto(p)}
                                className={cn(
                                    "w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer transition-all",
                                    selectedPhoto.id === p.id
                                        ? "ring-2 ring-indigo-500 scale-110 shadow-lg shadow-indigo-500/20"
                                        : "opacity-40 hover:opacity-100"
                                )}
                            >
                                <img src={p.url} alt={p.title} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
