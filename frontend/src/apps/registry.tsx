import React from 'react';
import { WelcomeApp } from './Welcome';
import { SettingsApp } from './Settings';
import { TerminalApp } from './Terminal';
import { FileExplorerApp } from './FileExplorer';
import { DateTimeSettingsApp } from './DateTimeSettings';
import { SystemMonitorApp } from './SystemMonitor';
import { CalculatorApp } from './Calculator';
import { NotesApp } from './Notes';
import { BrowserApp } from './Browser';
import { GalleryApp } from './Gallery';
import { MusicApp } from './MusicPlayer';
import { WeatherApp } from './Weather';
import { AllAppsApp } from './AllApps';

export interface AppConfig {
    id: string;
    component: React.ComponentType;
}

export const AppRegistry: Record<string, React.ComponentType<any>> = {
    'welcome': WelcomeApp,
    'settings': SettingsApp,
    'terminal': TerminalApp,
    'files': FileExplorerApp,
    'datetime': DateTimeSettingsApp,
    'monitor': SystemMonitorApp,
    'calculator': CalculatorApp,
    'notes': NotesApp,
    'browser': BrowserApp,
    'gallery': GalleryApp,
    'music': MusicApp,
    'weather': WeatherApp,
    'all-apps': AllAppsApp,
};

export const getAppComponent = (appId: string): React.ComponentType<any> | null => {
    return AppRegistry[appId] || null;
};
