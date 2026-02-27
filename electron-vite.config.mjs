import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineConfig({
    main: {
        plugins: [externalizeDepsPlugin()],
        build: {
            lib: {
                entry: resolve(__dirname, 'backend/src/main.ts')
            },
            rollupOptions: {
                external: ['node-pty', 'electron']
            }
        }
    },
    preload: {
        plugins: [externalizeDepsPlugin()],
        build: {
            lib: {
                entry: resolve(__dirname, 'backend/src/preload.ts')
            },
            rollupOptions: {
                external: ['node-pty', 'electron']
            }
        }
    },
    renderer: {
        root: resolve(__dirname, 'frontend'),
        build: {
            rollupOptions: {
                input: {
                    index: resolve(__dirname, 'frontend/index.html')
                }
            }
        }
    }
})
