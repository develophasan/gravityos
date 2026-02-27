import { create } from 'zustand';

export interface WindowPosition {
    x: number;
    y: number;
}

export interface WindowSize {
    width: number;
    height: number;
}

export interface WindowState {
    id: string;
    title: string;
    icon?: any;
    component: string; // Uygulama adı veya bileşen anahtarı
    props?: any;
    position: WindowPosition;
    size: WindowSize;
    zIndex: number;
    isMinimized: boolean;
    isMaximized: boolean;
    isFocused: boolean;
}

interface WindowStore {
    windows: WindowState[];
    activeWindowId: string | null;
    maxZIndex: number;

    openWindow: (config: Omit<WindowState, 'id' | 'zIndex' | 'isMinimized' | 'isMaximized' | 'isFocused'>) => void;
    closeWindow: (id: string) => void;
    focusWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    maximizeWindow: (id: string) => void;
    updateWindowPosition: (id: string, position: WindowPosition) => void;
    updateWindowSize: (id: string, size: WindowSize) => void;
}

export const useWindowStore = create<WindowStore>((set, get) => ({
    windows: [],
    activeWindowId: null,
    maxZIndex: 10,

    openWindow: (config) => {
        const { windows, maxZIndex } = get();
        const id = Math.random().toString(36).substring(7);
        const newZIndex = maxZIndex + 1;

        const newWindow: WindowState = {
            ...config,
            id,
            zIndex: newZIndex,
            isMinimized: false,
            isMaximized: false,
            isFocused: true,
        };

        set({
            windows: [...windows.map(w => ({ ...w, isFocused: false })), newWindow],
            activeWindowId: id,
            maxZIndex: newZIndex,
        });
    },

    closeWindow: (id) => {
        set((state) => ({
            windows: state.windows.filter((w) => w.id !== id),
            activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
        }));
    },

    focusWindow: (id) => {
        set((state) => {
            const newZIndex = state.maxZIndex + 1;
            return {
                windows: state.windows.map((w) =>
                    w.id === id
                        ? { ...w, zIndex: newZIndex, isFocused: true, isMinimized: false }
                        : { ...w, isFocused: false }
                ),
                activeWindowId: id,
                maxZIndex: newZIndex,
            };
        });
    },

    minimizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, isMinimized: true, isFocused: false } : w
            ),
            activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
        }));
    },

    maximizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
            ),
        }));
    },

    updateWindowPosition: (id, position) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, position } : w
            ),
        }));
    },

    updateWindowSize: (id, size) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, size } : w
            ),
        }));
    },
}));
