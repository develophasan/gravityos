import React, { useState } from 'react';
import {
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Volume2,
    Music2,
    Heart,
    Shuffle,
    Repeat,
    MoreHorizontal,
    Disc,
    ChevronLeft
} from 'lucide-react';
import { cn } from '../utils/cn';

interface Track {
    id: string;
    title: string;
    artist: string;
    duration: string;
    cover: string;
    path?: string;
}

export const MusicApp: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [tracks, setTracks] = useState<Track[]>([]);
    const [currentTrack, setCurrentTrack] = useState<Track | null>(null);

    const mockTracks: Track[] = [
        { id: 'm1', title: 'Gravity Horizons (Örnek)', artist: 'Antigravity Ensemble', duration: '3:45', cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=400&q=80' },
        { id: 'm2', title: 'Digital Silence (Örnek)', artist: 'Cortex Wave', duration: '4:12', cover: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&w=400&q=80' },
    ];

    const scanMusic = async () => {
        try {
            setIsLoading(true);
            const gravity = (window as any).gravity;
            if (!gravity) {
                setTracks(mockTracks);
                setCurrentTrack(mockTracks[0]);
                return;
            }

            const musicPath = 'C:/Users/h/Music';
            const files = await gravity.fs.list(musicPath);

            const musicExtensions = ['.mp3', '.wav', '.m4a', '.flac', '.ogg'];
            const foundTracks: Track[] = files
                .filter((file: any) => !file.isDirectory && musicExtensions.some(ext => file.name.toLowerCase().endsWith(ext)))
                .map((file: any, index: number) => ({
                    id: String(index),
                    title: file.name.replace(/\.[^/.]+$/, ""),
                    artist: 'Bilinmeyen Sanatçı',
                    duration: '0:00',
                    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80',
                    path: `music://${musicPath}/${file.name}`
                }));

            if (foundTracks.length > 0) {
                setTracks(foundTracks);
                setCurrentTrack(foundTracks[0]);
            } else {
                setTracks(mockTracks);
                setCurrentTrack(mockTracks[0]);
            }
        } catch (e) {
            console.error('Music scanning error:', e);
            setTracks(mockTracks);
            setCurrentTrack(mockTracks[0]);
        } finally {
            setIsLoading(false);
        }
    };

    React.useEffect(() => {
        scanMusic();
    }, []);

    if (isLoading || !currentTrack) {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-[#0a0a1a]">
                <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Müzikler taranıyor...</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-[#0a0a1a] font-sans overflow-hidden">
            {/* Main Player Display */}
            <div className="flex-1 flex flex-col items-center justify-center relative p-8">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                        src={currentTrack.cover}
                        className="w-full h-full object-cover blur-[80px] opacity-20 scale-150"
                        alt="bg-glow"
                    />
                </div>

                <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
                    <div className="relative group mb-8">
                        <div className={cn(
                            "w-64 h-64 rounded-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] ring-4 ring-white/10 transition-transform duration-1000 ease-in-out",
                            isPlaying ? "animate-[spin_10s_linear_infinite]" : ""
                        )}>
                            <img src={currentTrack.cover} className="w-full h-full object-cover" alt="cover" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-[#0a0a1a] rounded-full ring-4 ring-white/10 shadow-inner flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white/20 rounded-full" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 p-2 bg-indigo-500 rounded-full shadow-lg border-2 border-[#0a0a1a]">
                            <Disc size={16} className="text-white animate-pulse" />
                        </div>
                    </div>

                    <div className="text-center space-y-1">
                        <h2 className="text-2xl font-black text-white tracking-tight truncate max-w-[300px]">{currentTrack.title}</h2>
                        <p className="text-sm font-bold text-indigo-400 uppercase tracking-widest">{currentTrack.artist}</p>
                    </div>

                    <div className="w-full mt-8 space-y-2">
                        <div className="h-1 bg-white/5 rounded-full relative overflow-hidden">
                            <div className={cn("absolute left-0 top-0 h-full bg-indigo-500 rounded-full transition-all duration-1000", isPlaying ? "w-[45%]" : "w-[0%]")} />
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-white/30 tracking-widest">
                            <span>{isPlaying ? '1:42' : '0:00'}</span>
                            <span>{currentTrack.duration}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="h-24 bg-white/[0.02] border-t border-white/5 flex items-center justify-between px-8 z-20">
                <div className="flex items-center gap-4 w-1/3">
                    <button className="text-white/40 hover:text-indigo-400 transition-colors">
                        <Heart size={20} />
                    </button>
                    <button className="text-white/40 hover:text-white transition-colors">
                        <Shuffle size={18} />
                    </button>
                    <button
                        onClick={scanMusic}
                        className="text-white/20 hover:text-indigo-400 transition-colors ml-2"
                        title="Kitaplığı Yenile"
                    >
                        <Repeat size={16} />
                    </button>
                </div>

                <div className="flex items-center gap-6">
                    <button className="text-white/60 hover:text-white transition-all active:scale-90">
                        <SkipBack size={24} fill="currentColor" />
                    </button>
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-14 h-14 bg-white text-[#0a0a1a] rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-90 transition-all"
                    >
                        {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="translate-x-0.5" fill="currentColor" />}
                    </button>
                    <button className="text-white/60 hover:text-white transition-all active:scale-90">
                        <SkipForward size={24} fill="currentColor" />
                    </button>
                </div>

                <div className="flex items-center gap-4 w-1/3 justify-end">
                    <div className="flex items-center gap-2 group">
                        <Volume2 size={18} className="text-white/40 group-hover:text-white" />
                        <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full w-[70%] bg-white group-hover:bg-indigo-400 transition-colors" />
                        </div>
                    </div>
                    <button className="text-white/40 hover:text-white transition-colors">
                        <Music2 size={18} />
                    </button>
                </div>
            </div>

            {/* Sidebar / Tracklist */}
            <div className="absolute right-0 top-0 bottom-24 w-72 bg-[#0a0a1a]/80 backdrop-blur-xl border-l border-white/5 translate-x-full lg:translate-x-0 hover:translate-x-0 transition-transform p-6 flex flex-col gap-6 group">
                <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">Çalma Listesi ({tracks.length})</h3>
                <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
                    {tracks.map(track => (
                        <button
                            key={track.id}
                            onClick={() => {
                                setCurrentTrack(track);
                                setIsPlaying(true);
                            }}
                            className={cn(
                                "w-full flex items-center gap-3 p-2 rounded-xl transition-all group/item",
                                currentTrack.id === track.id ? "bg-indigo-500/10" : "hover:bg-white/5"
                            )}
                        >
                            <div className="relative">
                                <img src={track.cover} className="w-10 h-10 rounded-lg object-cover" alt="track" />
                                {currentTrack.id === track.id && isPlaying && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
                                        <div className="flex items-end gap-0.5 h-3">
                                            <div className="w-0.5 bg-white animate-[bounce_1s_infinite]" />
                                            <div className="w-0.5 bg-white animate-[bounce_1.2s_infinite]" />
                                            <div className="w-0.5 bg-white animate-[bounce_0.8s_infinite]" />
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 text-left truncate">
                                <h4 className={cn("text-xs font-bold truncate", currentTrack.id === track.id ? "text-indigo-400" : "text-white/80")}>{track.title}</h4>
                                <p className="text-[10px] text-white/30 truncate">{track.artist}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
