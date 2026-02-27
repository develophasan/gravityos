// ─── IPC Channel Definitions ────────────────────────────────────────────────

export const IPC_CHANNELS = {
    SYSTEM_PING: 'system:ping',
    SYSTEM_INFO: 'system:info',
    TERMINAL_SPAWN: 'terminal:spawn',
    TERMINAL_DATA: 'terminal:data',
    TERMINAL_INPUT: 'terminal:input',
    TERMINAL_RESIZE: 'terminal:resize',
    FS_LIST: 'fs:list',
    FS_READ: 'fs:read',
    FS_WRITE: 'fs:write',
    FS_DELETE: 'fs:delete',
    FS_MKDIR: 'fs:mkdir',
    SYSTEM_STATS: 'system:stats',
} as const;

export type IpcChannel = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS];

// ─── IPC Response Types ─────────────────────────────────────────────────────

export interface PingResponse {
    success: boolean;
    message: string;
    timestamp: number;
}

export interface SystemInfoResponse {
    hostname: string;
    platform: string;
    arch: string;
    cpus: number;
    totalMemory: number;
    freeMemory: number;
    uptime: number;
}

export interface FileEntry {
    name: string;
    path: string;
    isDirectory: boolean;
    size: number;
    mtime: number;
    extension?: string;
}

export interface FSResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface SystemStats {
    cpuUsage: number;
    memoryUsage: number; // Percentage
    totalMemory: number;
    freeMemory: number;
}

// ─── Gravity API (exposed to renderer via contextBridge) ────────────────────

export interface GravityVersions {
    node: string;
    chrome: string;
    electron: string;
}

export interface GravityAPI {
    ping: () => Promise<PingResponse>;
    getSystemInfo: () => Promise<SystemInfoResponse>;
    platform: string;
    versions: GravityVersions;
    // Terminal
    terminalSpawn: (rows: number, cols: number) => Promise<string>;
    terminalInput: (data: string) => void;
    terminalResize: (rows: number, cols: number) => void;
    onTerminalData: (callback: (data: string) => void) => void;
    // File System
    fsList: (dirPath: string) => Promise<FSResponse<FileEntry[]>>;
    fsRead: (filePath: string) => Promise<FSResponse<string>>;
    fsWrite: (filePath: string, content: string) => Promise<FSResponse<void>>;
    fsDelete: (path: string) => Promise<FSResponse<void>>;
    fsMkdir: (path: string) => Promise<FSResponse<void>>;
    // System
    onSystemStats: (callback: (stats: SystemStats) => void) => void;
}
