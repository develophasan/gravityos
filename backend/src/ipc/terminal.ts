import * as pty from 'node-pty';
import { ipcMain, BrowserWindow } from 'electron';
import { IPC_CHANNELS } from '../../../shared/src/types/ipc';
import os from 'os';

let ptyProcess: pty.IPty | null = null;

export function registerTerminalHandlers() {
    ipcMain.handle(IPC_CHANNELS.TERMINAL_SPAWN, (event, { rows, cols }) => {
        const shell = os.platform() === 'win32' ? 'powershell.exe' : 'bash';

        if (ptyProcess) {
            ptyProcess.kill();
        }

        ptyProcess = pty.spawn(shell, [], {
            name: 'xterm-color',
            cols: cols || 80,
            rows: rows || 24,
            cwd: process.env.HOME || process.env.USERPROFILE,
            env: process.env as any
        });

        const window = BrowserWindow.fromWebContents(event.sender);

        ptyProcess.onData((data: string) => {
            if (window) {
                window.webContents.send(IPC_CHANNELS.TERMINAL_DATA, data);
            }
        });

        return 'ok';
    });

    ipcMain.on(IPC_CHANNELS.TERMINAL_INPUT, (_event, data) => {
        if (ptyProcess) {
            ptyProcess.write(data);
        }
    });

    ipcMain.on(IPC_CHANNELS.TERMINAL_RESIZE, (_event, { rows, cols }) => {
        if (ptyProcess) {
            ptyProcess.resize(cols, rows);
        }
    });
}
