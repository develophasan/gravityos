import { ipcMain } from 'electron';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { IPC_CHANNELS, FileEntry, FSResponse } from '../../../shared/src/types/ipc';

const ROOT_DIR = os.homedir();

function resolvePath(userPath: string): string {
    // Normalize and prevent directory traversal
    const normalized = path.normalize(userPath).replace(/^(\.\.(\/|\\|$))+/, '');
    return path.resolve(ROOT_DIR, normalized);
}

function isSafePath(resolvedPath: string): boolean {
    return resolvedPath.startsWith(ROOT_DIR);
}

export function registerFsHandlers() {
    // fs:list
    ipcMain.handle(IPC_CHANNELS.FS_LIST, async (_event, dirPath: string): Promise<FSResponse<FileEntry[]>> => {
        try {
            const target = resolvePath(dirPath);
            if (!isSafePath(target)) throw new Error('Erişim engellendi: Güvenli alan dışı.');

            const entries = await fs.readdir(target, { withFileTypes: true });
            const result: FileEntry[] = await Promise.all(
                entries.map(async (entry) => {
                    const fullPath = path.join(target, entry.name);
                    const stats = await fs.stat(fullPath);
                    const relativePath = path.relative(ROOT_DIR, fullPath);

                    return {
                        name: entry.name,
                        path: relativePath,
                        isDirectory: entry.isDirectory(),
                        size: stats.size,
                        mtime: stats.mtimeMs,
                        extension: entry.isDirectory() ? undefined : path.extname(entry.name).slice(1)
                    };
                })
            );

            return { success: true, data: result };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    });

    // fs:read
    ipcMain.handle(IPC_CHANNELS.FS_READ, async (_event, filePath: string): Promise<FSResponse<string>> => {
        try {
            const target = resolvePath(filePath);
            if (!isSafePath(target)) throw new Error('Erişim engellendi.');

            const content = await fs.readFile(target, 'utf-8');
            return { success: true, data: content };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    });

    // fs:write
    ipcMain.handle(IPC_CHANNELS.FS_WRITE, async (_event, { filePath, content }): Promise<FSResponse<void>> => {
        try {
            const target = resolvePath(filePath);
            if (!isSafePath(target)) throw new Error('Erişim engellendi.');

            await fs.writeFile(target, content, 'utf-8');
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    });

    // fs:delete
    ipcMain.handle(IPC_CHANNELS.FS_DELETE, async (_event, targetPath: string): Promise<FSResponse<void>> => {
        try {
            const target = resolvePath(targetPath);
            if (!isSafePath(target)) throw new Error('Erişim engellendi.');

            await fs.rm(target, { recursive: true, force: true });
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    });

    // fs:mkdir
    ipcMain.handle(IPC_CHANNELS.FS_MKDIR, async (_event, dirPath: string): Promise<FSResponse<void>> => {
        try {
            const target = resolvePath(dirPath);
            if (!isSafePath(target)) throw new Error('Erişim engellendi.');

            await fs.mkdir(target, { recursive: true });
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    });
}
