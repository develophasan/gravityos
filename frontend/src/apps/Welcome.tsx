import React from 'react';
import { Monitor, Shield, Zap, Heart } from 'lucide-react';

export const WelcomeApp: React.FC = () => {
    return (
        <div className="p-8 flex flex-col items-center justify-center text-center h-full space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl animate-bounce-slow">
                <Monitor size={40} className="text-white" />
            </div>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Gravity OS'e Hoşgeldiniz</h1>
                <p className="text-white/50 max-w-md mx-auto leading-relaxed">
                    Modern, hızlı ve güvenli web tabanlı işletim sistemi deneyimine ilk adımınızı attınız.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-4">
                <div className="p-4 glass-panel rounded-xl border border-white/5 flex flex-col items-center gap-2">
                    <Zap size={20} className="text-amber-400" />
                    <span className="text-xs font-semibold text-white/80">Hızlı Başlangıç</span>
                </div>
                <div className="p-4 glass-panel rounded-xl border border-white/5 flex flex-col items-center gap-2">
                    <Shield size={20} className="text-emerald-400" />
                    <span className="text-xs font-semibold text-white/80">Güvenli Mod</span>
                </div>
            </div>

            <div className="pt-4 flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-widest font-bold">
                <span>Google Deepmind Tech</span>
                <Heart size={10} className="text-rose-500 fill-rose-500" />
                <span>Antigravity</span>
            </div>
        </div>
    );
};
