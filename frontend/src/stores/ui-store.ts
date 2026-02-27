import { create } from 'zustand';

interface UIStore {
    isStartOpen: boolean;
    isNotificationsOpen: boolean;
    isTrayOpen: boolean;

    toggleStart: () => void;
    setStartOpen: (open: boolean) => void;

    toggleNotifications: () => void;
    setNotificationsOpen: (open: boolean) => void;

    toggleTray: () => void;
    setTrayOpen: (open: boolean) => void;

    closeAllPanels: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
    isStartOpen: false,
    isNotificationsOpen: false,
    isTrayOpen: false,

    toggleStart: () => set((state) => ({
        isStartOpen: !state.isStartOpen,
        isNotificationsOpen: false,
        isTrayOpen: false
    })),
    setStartOpen: (open) => set({ isStartOpen: open }),

    toggleNotifications: () => set((state) => ({
        isNotificationsOpen: !state.isNotificationsOpen,
        isStartOpen: false,
        isTrayOpen: false
    })),
    setNotificationsOpen: (open) => set({ isNotificationsOpen: open }),

    toggleTray: () => set((state) => ({
        isTrayOpen: !state.isTrayOpen,
        isStartOpen: false,
        isNotificationsOpen: false
    })),
    setTrayOpen: (open) => set({ isTrayOpen: open }),

    closeAllPanels: () => set({
        isStartOpen: false,
        isNotificationsOpen: false,
        isTrayOpen: false
    }),
}));
