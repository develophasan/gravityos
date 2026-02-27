import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Trash2, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success';
    time: string;
}

interface NotificationCenterProps {
    isOpen: boolean;
    onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ isOpen, onClose }) => {
    // Mock notifications
    const [notifications, setNotifications] = React.useState<Notification[]>([
        { id: '1', title: 'Sistem Güncellemesi', message: 'Gravity OS v0.1.0 başarıyla yüklendi.', type: 'success', time: '5 dk önce' },
        { id: '2', title: 'Düşük Bellek', message: 'Sistem belleği %90 doluluk oranına ulaştı.', type: 'warning', time: '12 dk önce' },
        { id: '3', title: 'Yeni Cihaz', message: 'USB Veri Yolu üzerinden bir klavye bağlandı.', type: 'info', time: '1 saat önce' },
    ]);

    const clearAll = () => setNotifications([]);
    const removeOne = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-[190]"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ x: 400, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 400, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 bottom-12 w-[380px] glass-panel z-[200] shadow-2xl border-l border-white/10 flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 flex items-center justify-between border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <Bell size={20} className="text-indigo-400" />
                                <h3 className="text-lg font-bold text-white">Bildirim Merkezi</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                {notifications.length > 0 && (
                                    <button
                                        onClick={clearAll}
                                        className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-rose-400 transition-all"
                                        title="Tümünü Temizle"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="flex-1 overflow-auto p-4 space-y-3 custom-scrollbar">
                            {notifications.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center opacity-20 space-y-4">
                                    <Bell size={48} strokeWidth={1} />
                                    <span className="text-sm font-medium italic">Yeni bildirim yok.</span>
                                </div>
                            ) : (
                                notifications.map((n) => (
                                    <div
                                        key={n.id}
                                        className="group relative bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all"
                                    >
                                        <div className="flex gap-3">
                                            <div className={cn(
                                                "mt-1",
                                                n.type === 'success' ? "text-emerald-400" :
                                                    n.type === 'warning' ? "text-amber-400" : "text-indigo-400"
                                            )}>
                                                {n.type === 'success' ? <CheckCircle size={16} /> :
                                                    n.type === 'warning' ? <AlertTriangle size={16} /> : <Info size={16} />}
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-bold text-white/90">{n.title}</span>
                                                    <span className="text-[10px] font-medium text-white/20 whitespace-nowrap">{n.time}</span>
                                                </div>
                                                <p className="text-xs text-white/50 leading-relaxed font-medium">
                                                    {n.message}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeOne(n.id)}
                                            className="absolute top-2 right-2 p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white text-white/20"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer / Quick Stats */}
                        <div className="p-6 bg-white/5 border-t border-white/5">
                            <div className="flex items-center justify-between text-[11px] font-bold text-white/20 uppercase tracking-[0.2em]">
                                <span>Odaklanma Yardımı</span>
                                <span className="text-indigo-400/60">Açık</span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
