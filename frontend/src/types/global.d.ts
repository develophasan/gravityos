/// <reference types="vite/client" />

import type { GravityAPI } from '../../shared/src/types/ipc';

declare global {
    interface Window {
        gravityAPI: GravityAPI;
    }
}
