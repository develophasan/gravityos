const { spawn } = require('child_process');

// The ultimate fix: DELETE the environment variable that is sabotaging Electron
delete process.env.ELECTRON_RUN_AS_NODE;

console.log('[dev-launcher] Unset ELECTRON_RUN_AS_NODE');

const child = spawn('npx', ['electron-vite', 'dev', '--config', 'electron-vite.config.mjs'], {
    stdio: 'inherit',
    shell: true,
    env: process.env
});

child.on('close', (code) => {
    process.exit(code);
});
