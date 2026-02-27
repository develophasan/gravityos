import React from 'react';
import { useWindowStore } from '../../stores/window-store';
import { Window } from './Window';
import { AppRegistry } from '../../apps/registry';

export const WindowManager: React.FC = () => {
    const { windows } = useWindowStore();

    return (
        <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
            <div className="relative w-full h-full">
                {windows.map((window) => {
                    const AppComponent = AppRegistry[window.component];

                    return (
                        <Window key={window.id} window={window}>
                            {AppComponent ? (
                                <AppComponent {...window.props} />
                            ) : (
                                <div className="p-6 h-full text-sm text-white/50 leading-relaxed overflow-auto flex items-center justify-center italic">
                                    Uygulama bileşeni yüklenemedi: {window.component}
                                </div>
                            )}
                        </Window>
                    );
                })}
            </div>
        </div>
    );
};
