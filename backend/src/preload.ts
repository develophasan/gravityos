// Preload script for Gravity OS - Rebuild Trigger
// Use require to avoid ESM/CJS interop issues with Electron
const electron = require('electron');
const { contextBridge, ipcRenderer } = electron;

// ─── Expose a safe API to the renderer process via contextBridge ────────────
// The renderer CANNOT access Node.js or Electron APIs directly.
// All system calls go through this bridge → IPC → main process.

const gravityAPI = {
    // IPC calls
    ping: () => ipcRenderer.invoke('system:ping'),
    getSystemInfo: () => ipcRenderer.invoke('system:info'),

    // Terminal
    terminalSpawn: (rows: number, cols: number) => ipcRenderer.invoke('terminal:spawn', { rows, cols }),
    terminalInput: (data: string) => ipcRenderer.send('terminal:input', data),
    terminalResize: (rows: number, cols: number) => ipcRenderer.send('terminal:resize', { rows, cols }),
    onTerminalData: (callback: (data: string) => void) => {
        ipcRenderer.on('terminal:data', (_event: any, data: string) => callback(data));
    },

    // File System
    fsList: (dirPath: string) => ipcRenderer.invoke('fs:list', dirPath),
    fsRead: (filePath: string) => ipcRenderer.invoke('fs:read', filePath),
    fsWrite: (filePath: string, content: string) => ipcRenderer.invoke('fs:write', { filePath, content }),
    fsDelete: (path: string) => ipcRenderer.invoke('fs:delete', path),
    fsMkdir: (path: string) => ipcRenderer.invoke('fs:mkdir', path),

    // System
    onSystemStats: (callback: (stats: any) => void) => {
        ipcRenderer.on('system:stats', (_event: any, stats: any) => callback(stats));
    },

    // Static info (available immediately, no IPC needed)
    platform: process.platform,
    versions: {
        node: process.versions.node,
        chrome: process.versions.chrome,
        electron: process.versions.electron,
    },
};

contextBridge.exposeInMainWorld('gravityAPI', gravityAPI);
