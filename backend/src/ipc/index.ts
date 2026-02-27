const electron = require('electron');
const { ipcMain } = electron;
import os from 'os';
import type { PingResponse, SystemInfoResponse } from '../../../shared/src/types/ipc';
import { registerTerminalHandlers } from './terminal';
import { registerFsHandlers } from './fs';

// ─── IPC Handler Registration ───────────────────────────────────────────────
// All handler functions that the renderer can call via gravityAPI.*()

export function registerIpcHandlers(): void {
    // Register handlers
    registerTerminalHandlers();
    registerFsHandlers();
    // system:ping — Simple connectivity test
    ipcMain.handle('system:ping', async (): Promise<PingResponse> => {
        return {
            success: true,
            message: 'pong',
            timestamp: Date.now(),
        };
    });

    // system:info — Basic system information
    ipcMain.handle('system:info', async (): Promise<SystemInfoResponse> => {
        return {
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch(),
            cpus: os.cpus().length,
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime(),
        };
    });

    // ─── Real-time Stats Emitter ─────────────────────────────────────────────
    // Emit CPU and Memory info every second to all windows
    setInterval(async () => {
        const cpus = os.cpus();
        const totalMemory = os.totalmem();
        const freeMemory = os.freemem();
        const memoryUsage = ((totalMemory - freeMemory) / totalMemory) * 100;

        // Simple CPU usage calculation (averaging across cores)
        // Note: For more precise per-core usage, we'd need to track deltas between ticks
        // but for a system tray ticker, average load is usually sufficient.
        const load = os.loadavg()[0]; // 1 minute load average
        const cpuUsage = Math.min(100, (load / cpus.length) * 100);

        const stats = {
            cpuUsage: Math.round(cpuUsage),
            memoryUsage: Math.round(memoryUsage),
            totalMemory,
            freeMemory,
        };

        electron.BrowserWindow.getAllWindows().forEach((win: any) => {
            if (!win.isDestroyed()) {
                win.webContents.send('system:stats', stats);
            }
        });
    }, 1000);
}
