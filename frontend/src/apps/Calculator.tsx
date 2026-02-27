import React, { useState } from 'react';
import { History, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

export const CalculatorApp: React.FC = () => {
    const [display, setDisplay] = useState('0');
    const [equation, setEquation] = useState('');
    const [isNewNumber, setIsNewNumber] = useState(true);
    const [history, setHistory] = useState<Array<{ eq: string, res: string }>>([]);
    const [showHistory, setShowHistory] = useState(false);

    const handleNumber = (num: string) => {
        if (isNewNumber) {
            setDisplay(num);
            setIsNewNumber(false);
        } else {
            if (display.length < 12) {
                setDisplay(display === '0' ? num : display + num);
            }
        }
    };

    const handleOperator = (op: string) => {
        setEquation(display + ' ' + op + ' ');
        setIsNewNumber(true);
    };

    const calculate = () => {
        try {
            const result = eval(equation + display);
            const resStr = String(Number(result.toFixed(8)));
            setHistory([{ eq: equation + display, res: resStr }, ...history].slice(0, 20));
            setDisplay(resStr);
            setEquation('');
            setIsNewNumber(true);
        } catch (e) {
            setDisplay('Hata');
            setEquation('');
            setIsNewNumber(true);
        }
    };

    const clear = () => {
        setDisplay('0');
        setEquation('');
        setIsNewNumber(true);
    };

    const PadButton = ({ label, action, type = 'number', className }: any) => (
        <button
            onClick={() => action(label)}
            className={cn(
                "h-14 rounded-2xl flex items-center justify-center text-lg font-black transition-all active:scale-90",
                type === 'number' && "bg-white/5 hover:bg-white/10 text-white shadow-sm border border-white/5",
                type === 'operator' && "bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/10",
                type === 'equal' && "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20",
                type === 'clear' && "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10",
                className
            )}
        >
            {label}
        </button>
    );

    return (
        <div className="h-full flex flex-col font-sans select-none bg-[#0a0a1a]/80 backdrop-blur-xl relative overflow-hidden">
            {/* Display Area */}
            <div className="flex-1 flex flex-col justify-end items-end p-6 mb-2 space-y-2 relative z-10">
                <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="absolute top-4 left-4 p-2 text-white/30 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5"
                >
                    <History size={16} />
                </button>
                <div className="text-xs font-bold text-white/40 uppercase tracking-widest min-h-[1rem]">
                    {equation}
                </div>
                <div className="text-6xl font-black text-white overflow-hidden text-right w-full tracking-tighter drop-shadow-lg">
                    {display}
                </div>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-4 gap-3 p-6 bg-white/[0.02] border-t border-white/5 relative z-10">
                <PadButton label="C" action={clear} type="clear" />
                <PadButton label="(" action={() => { }} type="operator" />
                <PadButton label=")" action={() => { }} type="operator" />
                <PadButton label="/" action={handleOperator} type="operator" />

                <PadButton label="7" action={handleNumber} />
                <PadButton label="8" action={handleNumber} />
                <PadButton label="9" action={handleNumber} />
                <PadButton label="*" action={handleOperator} type="operator" />

                <PadButton label="4" action={handleNumber} />
                <PadButton label="5" action={handleNumber} />
                <PadButton label="6" action={handleNumber} />
                <PadButton label="-" action={handleOperator} type="operator" />

                <PadButton label="1" action={handleNumber} />
                <PadButton label="2" action={handleNumber} />
                <PadButton label="3" action={handleNumber} />
                <PadButton label="+" action={handleOperator} type="operator" />

                <PadButton label="0" action={handleNumber} className="col-span-2" />
                <PadButton label="." action={handleNumber} />
                <PadButton label="=" action={calculate} type="equal" />
            </div>

            {/* History Panel Overlay */}
            <div className={cn(
                "absolute inset-y-0 left-0 w-64 bg-[#0a0a1a]/95 backdrop-blur-3xl border-r border-white/5 shadow-2xl transition-transform duration-300 z-20 flex flex-col",
                showHistory ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <History size={16} className="text-indigo-400" />
                        <span className="text-xs font-bold uppercase tracking-widest text-white/80">Geçmiş</span>
                    </div>
                    {history.length > 0 && (
                        <button onClick={() => setHistory([])} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors">
                            <Trash2 size={14} />
                        </button>
                    )}
                </div>
                <div className="flex-1 overflow-auto p-4 space-y-4 custom-scrollbar">
                    {history.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
                            Geçmiş Yok
                        </div>
                    ) : (
                        history.map((h, i) => (
                            <div key={i} className="flex flex-col items-end gap-1 cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors border border-transparent hover:border-white/5" onClick={() => { setDisplay(h.res); setShowHistory(false); setIsNewNumber(true); }}>
                                <span className="text-[10px] text-white/30 font-bold tracking-widest">{h.eq} =</span>
                                <span className="text-lg font-black text-indigo-400">{h.res}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
