#!/usr/bin/env node
/**
 * Patches the `electron` npm package so that require('electron') in
 * application code resolves to Electron's built-in module instead of 
 * returning the path string to electron.exe.
 * 
 * Strategy:
 * 1. Backup index.js → _get-electron-path.js
 * 2. Remove "main" from electron/package.json
 * 3. Delete index.js so require('electron') won't find it
 * 4. Update cli.js to use './_get-electron-path' instead of './'
 * 
 * Without index.js and without "main", Node.js can't resolve
 * require('electron') to this npm package, so Electron's native
 * module loader (c._load) handles it → returns the real API.
 */
const fs = require('fs');
const path = require('path');

const electronDir = path.resolve(__dirname, '..', 'node_modules', 'electron');
const indexPath = path.join(electronDir, 'index.js');
const backupPath = path.join(electronDir, '_get-electron-path.js');
const cliPath = path.join(electronDir, 'cli.js');
const pkgPath = path.join(electronDir, 'package.json');

if (!fs.existsSync(electronDir)) {
  console.log('[patch-electron] electron package not found, skipping.');
  process.exit(0);
}

// 1. Backup index.js → _get-electron-path.js (if not already done)
if (fs.existsSync(indexPath)) {
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(indexPath, backupPath);
  }
  fs.unlinkSync(indexPath);
  console.log('[patch-electron] Backed up and removed index.js');
} else if (!fs.existsSync(backupPath)) {
  console.log('[patch-electron] Neither index.js nor backup found. Already patched or broken install.');
  process.exit(0);
}

// 2. Remove "main" from package.json so require('electron') can't find this package
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
delete pkg.main;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf-8');
console.log('[patch-electron] Removed "main" from electron/package.json');

// 3. Update cli.js to use './_get-electron-path' instead of './'
let cliContent = fs.readFileSync(cliPath, 'utf-8');
if (cliContent.includes("require('./')")) {
  cliContent = cliContent.replace("require('./')", "require('./_get-electron-path')");
  fs.writeFileSync(cliPath, cliContent, 'utf-8');
  console.log('[patch-electron] Updated cli.js require path');
} else {
  console.log('[patch-electron] cli.js already patched or has different format');
}

console.log('[patch-electron] Done! require("electron") will now use Electron built-in module.');
