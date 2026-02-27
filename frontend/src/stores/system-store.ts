import { create } from 'zustand';

export interface Wallpaper {
    id: string;
    name: string;
    class: string; // Tailwind bg class or CSS gradient
}

interface SystemStore {
    wallpaper: Wallpaper;
    wallpapers: Wallpaper[];
    setWallpaper: (id: string) => void;
}

export const wallpapers: Wallpaper[] = [
    { id: 'gravity-dark', name: 'Gravity Dark', class: 'bg-[#0a0a1a]' },
    { id: 'midnight-purple', name: 'Midnight Purple', class: 'bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]' },
    { id: 'oceanic-drift', name: 'Oceanic Drift', class: 'bg-gradient-to-br from-[#000428] to-[#004e92]' },
    { id: 'emerald-aurora', name: 'Emerald Aurora', class: 'bg-gradient-to-br from-[#000000] via-[#09203f] to-[#537895]' },
    { id: 'sunset-blur', name: 'Sunset Blur', class: 'bg-gradient-to-br from-[#200122] to-[#6f0000]' },
];

export const useSystemStore = create<SystemStore>((set) => ({
    wallpaper: wallpapers[0],
    wallpapers: wallpapers,
    setWallpaper: (id: string) => {
        const wp = wallpapers.find(w => w.id === id);
        if (wp) set({ wallpaper: wp });
    },
}));
