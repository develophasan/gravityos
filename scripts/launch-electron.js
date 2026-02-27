#!/usr/bin/env node
// Custom Electron launcher that temporarily patches electron/index.js
// to return the built-in module when running inside Electron's process.
const fs = require('fs');
const path = require('path');
const proc = require('child_process');

const electronPkg = path.join(__dirname, '..', 'node_modules', 'electron');
const indexPath = path.join(electronPkg, 'index.js');
const backupPath = path.join(electronPkg, 'index.js.launcher-backup');
const pathFile = path.join(electronPkg, 'path.txt');

// Read the electron binary path from the original index.js
const electronExe = path.join(electronPkg, 'dist', fs.readFileSync(pathFile, 'utf-8').trim());

// Inject: when inside Electron process, return built-in; otherwise return path
const patchedIndex = `
const path = require('path');
const fs = require('fs');
function getElectronPath() {
  const pathFile = path.join(__dirname, 'path.txt');
  const executablePath = fs.readFileSync(pathFile, 'utf-8').trim();
  return path.join(__dirname, 'dist', executablePath);
}
// If running inside Electron, process.versions.electron exists
// AND process.type can be 'browser' or 'renderer'
// In main process during init, process.type might not be set yet,
// but the internal electron module is available through the module system
if (process.versions && process.versions.electron) {
  // We're inside Electron - try to access the built-in module
  try {
    const Module = require('module');
    // Temporarily remove this package from the resolve chain
    const origResolve = Module._resolveFilename;
    Module._resolveFilename = function(request) {
      if (request === 'electron') {
        // This prevents infinite recursion
        throw new Error('SKIP_TO_BUILTIN');
      }
      return origResolve.apply(this, arguments);
    };
    module.exports = getElectronPath();
    Module._resolveFilename = origResolve;
  } catch(e) {
    module.exports = getElectronPath();
  }
} else {
  module.exports = getElectronPath();
}
`;

// Actually, the approach above is complex. Let's use a simpler method:
// Spawn electron.exe directly (bypassing cli.js) with args
const args = process.argv.slice(2);
if (args.length === 0) {
    args.push('.');
}

console.log(`[launcher] Starting Electron: ${electronExe}`);
console.log(`[launcher] Args: ${args.join(' ')}`);

const child = proc.spawn(electronExe, args, {
    stdio: 'inherit',
    windowsHide: false,
    env: { ...process.env },
});

child.on('close', (code, signal) => {
    if (code === null) {
        console.error('[launcher] Electron exited with signal', signal);
        process.exit(1);
    }
    process.exit(code);
});

process.on('SIGINT', () => { if (!child.killed) child.kill('SIGINT'); });
process.on('SIGTERM', () => { if (!child.killed) child.kill('SIGTERM'); });
