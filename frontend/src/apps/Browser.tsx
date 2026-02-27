import React, { useState, useRef } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    Home,
    Search,
    Globe,
    ExternalLink,
    Lock,
    Star
} from 'lucide-react';
import { cn } from '../utils/cn';

export const BrowserApp: React.FC = () => {
    // Switch to Google as default Chromium experience
    const [url, setUrl] = useState('https://www.google.com/search?igu=1');
    const [inputUrl, setInputUrl] = useState('google.com');
    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const webviewRef = useRef<any>(null);

    const handleNavigate = (e: React.FormEvent) => {
        e.preventDefault();
        setHasError(false);
        let targetUrl = inputUrl;

        if (!targetUrl.startsWith('http')) {
            if (targetUrl.includes('.') && !targetUrl.includes(' ')) {
                targetUrl = 'https://' + targetUrl;
            } else {
                // Search query
                targetUrl = `https://www.google.com/search?q=${encodeURIComponent(targetUrl)}&igu=1`;
            }
        }

        setUrl(targetUrl);
    };

    const handleRefresh = () => {
        if (webviewRef.current) {
            webviewRef.current.reload();
        }
    };

    const goBack = () => {
        if (webviewRef.current && webviewRef.current.canGoBack()) {
            webviewRef.current.goBack();
        }
    };

    const goForward = () => {
        if (webviewRef.current && webviewRef.current.canGoForward()) {
            webviewRef.current.goForward();
        }
    };

    return (
        <div className="h-full flex flex-col bg-white font-sans overflow-hidden">
            {/* Toolbar */}
            <div className="h-12 bg-slate-100 border-b border-slate-200 flex items-center px-3 gap-3">
                <div className="flex items-center gap-1">
                    <button
                        onClick={goBack}
                        className="p-1.5 hover:bg-slate-200 rounded-md text-slate-600 transition-colors"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={goForward}
                        className="p-1.5 hover:bg-slate-200 rounded-md text-slate-600 transition-colors"
                    >
                        <ChevronRight size={18} />
                    </button>
                    <button
                        onClick={handleRefresh}
                        className={cn("p-1.5 hover:bg-slate-200 rounded-md text-slate-600 transition-colors", isLoading && "animate-spin")}
                    >
                        <RotateCcw size={18} />
                    </button>
                    <button
                        onClick={() => { setUrl('https://www.google.com/search?igu=1'); setInputUrl('google.com'); }}
                        className="p-1.5 hover:bg-slate-200 rounded-md text-slate-600 transition-colors"
                    >
                        <Home size={18} />
                    </button>
                </div>

                <form onSubmit={handleNavigate} className="flex-1 relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <Lock size={12} className={cn(url.startsWith('https') ? "text-emerald-600" : "text-amber-500")} />
                    </div>
                    <input
                        type="text"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-lg py-1.5 pl-8 pr-12 text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        {isLoading ? (
                            <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <Star size={14} className="text-slate-300 hover:text-amber-400 cursor-pointer transition-colors" />
                        )}
                    </div>
                </form>

                <div className="flex items-center">
                    <button
                        onClick={() => window.open(url, '_blank')}
                        className="p-2 hover:bg-slate-200 rounded-md text-slate-600 transition-colors"
                        title="Dış tarayıcıda aç"
                    >
                        <ExternalLink size={18} />
                    </button>
                </div>
            </div>

            {/* Address bar / Status area (Optional details) */}
            <div className="h-8 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-4 overflow-hidden">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="w-4 h-4 rounded bg-indigo-500 flex items-center justify-center">
                        <Globe size={10} className="text-white" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 truncate uppercase tracking-tighter">
                        {url.replace('https://', '').replace('http://', '').split('/')[0]}
                    </span>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        <div className={cn("w-1.5 h-1.5 rounded-full", url.startsWith('https') ? "bg-emerald-500" : "bg-amber-500")} />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            {url.startsWith('https') ? 'Güvenli Bağlantı' : 'Güvensiz Bağlantı'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-slate-200 relative">
                {isLoading && !hasError && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                )}

                {hasError ? (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white p-12 text-center">
                        <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                            <Lock size={40} className="text-amber-500" />
                        </div>
                        <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">Bağlantı Sorunu</h2>
                        <p className="text-sm text-slate-500 max-w-sm mb-8">
                            Bu web sitesine şu anda erişilemiyor veya uygulama içinde görüntülenmesi engelleniyor.
                        </p>
                        <button
                            onClick={() => window.open(url, '_blank')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/20 active:scale-95 flex items-center gap-2"
                        >
                            <ExternalLink size={16} /> Dış Tarayıcıda Aç
                        </button>
                    </div>
                ) : (
                    <webview
                        ref={webviewRef}
                        src={url}
                        className="w-full h-full border-none shadow-inner bg-white"
                        style={{ display: 'flex' }}
                        // @ts-ignore
                        onDidStartLoading={() => setIsLoading(true)}
                        // @ts-ignore
                        onDidStopLoading={() => setIsLoading(false)}
                        // @ts-ignore
                        onDidFailLoad={() => {
                            setHasError(true);
                            setIsLoading(false);
                        }}
                    />
                )}
            </div>

            {/* Footer / Info */}
            <div className="h-6 bg-slate-100 border-t border-slate-200 flex items-center px-4 justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-4">
                    <span>Gravity Web Engine 2.0</span>
                    <span className="text-slate-300">|</span>
                    <span>Chromium Gömülü Mod</span>
                </div>
                <div className="flex items-center gap-2">
                    <ExternalLink size={10} />
                    <span>Sistem Kaynakları Aktif</span>
                </div>
            </div>
        </div>
    );
};
