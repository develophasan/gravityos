import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Square, Minimize2, Maximize2 } from 'lucide-react';
import { useWindowStore, WindowState } from '../../stores/window-store';
import { cn } from '../../utils/cn';

interface WindowProps {
    window: WindowState;
    children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ window, children }) => {
    const {
        closeWindow,
        focusWindow,
        minimizeWindow,
        maximizeWindow,
        updateWindowPosition,
        updateWindowSize
    } = useWindowStore();

    const windowRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [isResizing, setIsResizing] = useState(false);
    const [resizeDirection, setResizeDirection] = useState<string | null>(null);
    const [initialRect, setInitialRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
    const [initialMouse, setInitialMouse] = useState({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
        focusWindow(window.id);
    };

    const handleHeaderMouseDown = (e: React.MouseEvent) => {
        if (window.isMaximized) return;
        if (e.button !== 0) return;

        setIsDragging(true);
        setDragOffset({
            x: e.clientX - window.position.x,
            y: e.clientY - window.position.y
        });
    };

    const handleResizeMouseDown = (e: React.MouseEvent, direction: string) => {
        if (window.isMaximized) return;
        e.stopPropagation();
        e.preventDefault();

        setIsResizing(true);
        setResizeDirection(direction);
        setInitialRect({
            x: window.position.x,
            y: window.position.y,
            width: window.size.width,
            height: window.size.height
        });
        setInitialMouse({ x: e.clientX, y: e.clientY });
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                updateWindowPosition(window.id, {
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y
                });
            } else if (isResizing && resizeDirection) {
                const dx = e.clientX - initialMouse.x;
                const dy = e.clientY - initialMouse.y;

                let newX = initialRect.x;
                let newY = initialRect.y;
                let newWidth = initialRect.width;
                let newHeight = initialRect.height;

                const minW = 200;
                const minH = 150;

                if (resizeDirection.includes('e')) {
                    newWidth = Math.max(minW, initialRect.width + dx);
                }
                if (resizeDirection.includes('s')) {
                    newHeight = Math.max(minH, initialRect.height + dy);
                }
                if (resizeDirection.includes('w')) {
                    const potentialWidth = initialRect.width - dx;
                    if (potentialWidth >= minW) {
                        newWidth = potentialWidth;
                        newX = initialRect.x + dx;
                    }
                }
                if (resizeDirection.includes('n')) {
                    const potentialHeight = initialRect.height - dy;
                    if (potentialHeight >= minH) {
                        newHeight = potentialHeight;
                        newY = initialRect.y + dy;
                    }
                }

                updateWindowPosition(window.id, { x: newX, y: newY });
                updateWindowSize(window.id, { width: newWidth, height: newHeight });
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            setIsResizing(false);
            setResizeDirection(null);
        };

        if (isDragging || isResizing) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset, isResizing, resizeDirection, initialRect, initialMouse, window.id]);

    if (window.isMinimized) return null;

    return (
        <motion.div
            ref={windowRef}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                top: window.isMaximized ? 0 : window.position.y,
                left: window.isMaximized ? 0 : window.position.x,
                width: window.isMaximized ? '100%' : window.size.width,
                height: window.isMaximized ? 'calc(100% - 48px)' : window.size.height,
                zIndex: window.zIndex
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }}
            onMouseDown={handleMouseDown}
            className={cn(
                "absolute flex flex-col glass-card overflow-hidden shadow-2xl transition-shadow",
                window.isFocused ? "shadow-indigo-500/20 ring-1 ring-white/20" : "shadow-black/40 border-white/5 opacity-90",
                window.isMaximized ? "rounded-none" : "rounded-xl border"
            )}
            style={{
                position: 'absolute',
                pointerEvents: 'auto',
                // Explicitly disable touch action when dragging/resizing to prevent issues
                touchAction: (isDragging || isResizing) ? 'none' : 'auto'
            }}
        >
            {/* Resize Handles */}
            {!window.isMaximized && (
                <>
                    {/* Corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 cursor-nw-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'nw')} />
                    <div className="absolute top-0 right-0 w-2 h-2 cursor-ne-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'ne')} />
                    <div className="absolute bottom-0 left-0 w-2 h-2 cursor-sw-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'sw')} />
                    <div className="absolute bottom-0 right-0 w-2 h-2 cursor-se-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'se')} />
                    {/* Edges */}
                    <div className="absolute top-0 left-2 right-2 h-1 cursor-n-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'n')} />
                    <div className="absolute bottom-0 left-2 right-2 h-1 cursor-s-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 's')} />
                    <div className="absolute left-0 top-2 bottom-2 w-1 cursor-w-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'w')} />
                    <div className="absolute right-0 top-2 bottom-2 w-1 cursor-e-resize z-50" onMouseDown={(e) => handleResizeMouseDown(e, 'e')} />
                </>
            )}

            {/* Title Bar */}
            <div
                onMouseDown={handleHeaderMouseDown}
                className={cn(
                    "h-10 flex items-center justify-between px-3 select-none",
                    window.isFocused ? "bg-white/5" : "bg-transparent grayscale-[0.5]"
                )}
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    {window.icon && <span className="text-sm">{window.icon}</span>}
                    <span className="text-xs font-medium text-white/80 truncate">{window.title}</span>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }}
                        className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/60 hover:text-white"
                    >
                        <Minus size={14} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); maximizeWindow(window.id); }}
                        className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/60 hover:text-white"
                    >
                        {window.isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
                        className="p-1.5 hover:bg-rose-500/20 rounded-md transition-colors text-rose-400 hover:text-rose-300"
                    >
                        <X size={14} />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto bg-[#0a0a1a]/40 relative">
                {children}
            </div>
        </motion.div>
    );
};
