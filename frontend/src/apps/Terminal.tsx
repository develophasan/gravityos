import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

export const TerminalApp: React.FC = () => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xterm = useRef<XTerm | null>(null);

    useEffect(() => {
        if (!terminalRef.current) return;

        const api = (window as any).gravityAPI;

        const term = new XTerm({
            theme: {
                background: '#0a0a1a00',
                foreground: '#c7d2fe',
                cursor: '#818cf8',
                selectionBackground: '#6366f155',
                black: '#0a0a1a',
                red: '#f43f5e',
                green: '#10b981',
                yellow: '#f59e0b',
                blue: '#3b82f6',
                magenta: '#8b5cf6',
                cyan: '#06b6d4',
                white: '#ffffff',
            },
            fontFamily: 'JetBrains Mono, Fira Code, monospace',
            fontSize: 13,
            cursorBlink: true,
            allowTransparency: true,
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);
        xterm.current = term;

        let isOpened = false;

        const resizeObserver = new ResizeObserver(() => {
            if (!terminalRef.current) return;

            const { width, height } = terminalRef.current.getBoundingClientRect();
            if (width > 0 && height > 0) {
                if (!isOpened) {
                    term.open(terminalRef.current);
                    isOpened = true;

                    // Spawn backend PTY once opened and sized
                    if (api) {
                        try {
                            fitAddon.fit();
                            api.terminalSpawn(term.rows, term.cols).catch((err: any) => {
                                term.writeln(`\r\n\x1b[1;31mHata: Terminal başlatılamadı.\x1b[0m`);
                                term.writeln(`Ayrıntı: ${err.message}`);
                            });
                        } catch (e) {
                            console.warn('Initial fit error:', e);
                        }
                    }
                } else {
                    try {
                        fitAddon.fit();
                        if (api) {
                            api.terminalResize(term.rows, term.cols);
                        }
                    } catch (e) {
                        console.warn('Resize fit error:', e);
                    }
                }
            }
        });

        resizeObserver.observe(terminalRef.current);

        if (api) {
            api.onTerminalData((data: string) => {
                term.write(data);
            });

            term.onData(data => {
                api.terminalInput(data);
            });
        } else {
            term.writeln('\x1b[1;31mHata: Gravity OS API bulunamadı.\x1b[0m');
            term.writeln('Terminal tarayıcı modunda kısıtlı çalışıyor.');
        }

        return () => {
            resizeObserver.disconnect();
            term.dispose();
            xterm.current = null;
        };
    }, []);

    return (
        <div className="w-full h-full bg-[#09090b]/80 backdrop-blur-2xl p-4 overflow-hidden flex flex-col items-center justify-center shadow-inner">
            <div className="w-full h-full border border-white/5 rounded-xl bg-black/40 shadow-2xl overflow-hidden p-2">
                <div ref={terminalRef} className="w-full h-full terminal-container" />
            </div>
        </div>
    );
};
