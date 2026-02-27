import React, { useState, useEffect } from 'react';
import {
    Plus,
    Save,
    Trash2,
    FileText,
    Search,
    ChevronRight,
    StickyNote,
    AlertCircle
} from 'lucide-react';
import { cn } from '../utils/cn';

interface Note {
    name: string;
    path: string;
    content: string;
}

export const NotesApp: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNote, setSelectedNote] = useState<Note | null>(null);
    const [content, setContent] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isRenaming, setIsRenaming] = useState(false);
    const [renameValue, setRenameValue] = useState('');

    const api = (window as any).gravityAPI;
    const NOTES_DIR = 'C:/Users/h/Documents/GravityNotes';

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        setIsLoading(true);
        try {
            // Ensure directory exists
            await api.fsMkdir(NOTES_DIR);
            const res = await api.fsList(NOTES_DIR);
            if (res.success && res.data) {
                const noteFiles = res.data.filter((f: any) => !f.isDirectory && f.name.endsWith('.txt'));
                const notesData = await Promise.all(
                    noteFiles.map(async (f: any) => {
                        const contentRes = await api.fsRead(f.path);
                        return {
                            name: f.name.replace('.txt', ''),
                            path: f.path,
                            content: contentRes.success ? contentRes.data : ''
                        };
                    })
                );
                setNotes(notesData);
            }
        } catch (e) {
            setError('Notlar yüklenemedi.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectNote = (note: Note) => {
        setSelectedNote(note);
        setContent(note.content);
    };

    const createNote = async () => {
        const name = `Yeni Not ${notes.length + 1}`;
        const path = `${NOTES_DIR}/${name}.txt`;
        const initialContent = '# ' + name + '\n\nBuraya yazmaya başlayın...';

        const res = await api.fsWrite(path, initialContent);
        if (res.success) {
            const newNote = { name, path, content: initialContent };
            setNotes([newNote, ...notes]);
            setSelectedNote(newNote);
            setContent(initialContent);
        }
    };

    const saveNote = async () => {
        if (!selectedNote) return;
        const res = await api.fsWrite(selectedNote.path, content);
        if (res.success) {
            setNotes(notes.map(n => n.path === selectedNote.path ? { ...n, content } : n));
            // Show a subtle success toast or animation here
        }
    };

    const deleteNote = async (note: Note) => {
        const res = await api.fsDelete(note.path);
        if (res.success) {
            const newNotes = notes.filter(n => n.path !== note.path);
            setNotes(newNotes);
            if (selectedNote?.path === note.path) {
                setSelectedNote(null);
                setContent('');
            }
        }
    };

    const renameNote = async (note: Note, newName: string) => {
        if (!newName || newName === note.name) return;

        const newPath = `${NOTES_DIR}/${newName}.txt`;
        // Check if file already exists might be needed, but we'll try a write
        const writeRes = await api.fsWrite(newPath, note.content);
        if (writeRes.success) {
            const deleteRes = await api.fsDelete(note.path);
            if (deleteRes.success) {
                const refreshedNotes = notes.map(n =>
                    n.path === note.path ? { ...n, name: newName, path: newPath } : n
                );
                setNotes(refreshedNotes);
                if (selectedNote?.path === note.path) {
                    setSelectedNote({ ...selectedNote, name: newName, path: newPath });
                }
            }
        }
    };

    const filteredNotes = notes.filter(n =>
        n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="h-full flex bg-[#0a0a1a]/40 font-sans overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 border-r border-white/5 flex flex-col bg-white/[0.02]">
                <div className="p-4 space-y-4">
                    <button
                        onClick={createNote}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl py-2.5 text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <Plus size={16} /> Yeni Not
                    </button>
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={14} />
                        <input
                            type="text"
                            placeholder="Notlarda ara..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-9 pr-3 text-[11px] text-white focus:outline-none focus:border-indigo-500/30 transition-all"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
                    {isLoading ? (
                        <div className="p-4 text-center text-white/20 text-[10px] animate-pulse">Yükleniyor...</div>
                    ) : filteredNotes.length > 0 ? (
                        filteredNotes.map(note => (
                            <button
                                key={note.path}
                                onClick={() => handleSelectNote(note)}
                                className={cn(
                                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all group",
                                    selectedNote?.path === note.path
                                        ? "bg-indigo-500/10 border border-indigo-500/20"
                                        : "hover:bg-white/5 border border-transparent"
                                )}
                            >
                                <div className={cn(
                                    "p-2 rounded-lg transition-colors",
                                    selectedNote?.path === note.path ? "bg-indigo-500 text-white" : "bg-white/5 text-white/20 group-hover:text-white/40"
                                )}>
                                    <FileText size={14} />
                                </div>
                                <div className="flex-1 text-left truncate">
                                    <h4 className={cn(
                                        "text-xs font-bold truncate transition-colors",
                                        selectedNote?.path === note.path ? "text-indigo-400" : "text-white/70"
                                    )}>{note.name}</h4>
                                    <p className="text-[9px] text-white/20 truncate">Son düzenleme: az önce</p>
                                </div>
                            </button>
                        ))
                    ) : (
                        <div className="py-12 flex flex-col items-center justify-center opacity-10 grayscale">
                            <StickyNote size={32} />
                            <span className="text-[10px] mt-4 font-bold uppercase tracking-widest text-center px-4">Not bulunamadı</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col relative overflow-hidden">
                {selectedNote ? (
                    <>
                        <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-white/[0.01]">
                            <div className="flex items-center gap-3 flex-1 mr-4">
                                <StickyNote size={18} className="text-indigo-400" />
                                {isRenaming ? (
                                    <input
                                        type="text"
                                        value={renameValue}
                                        onChange={(e) => setRenameValue(e.target.value)}
                                        onBlur={() => {
                                            renameNote(selectedNote, renameValue);
                                            setIsRenaming(false);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                renameNote(selectedNote, renameValue);
                                                setIsRenaming(false);
                                            }
                                            if (e.key === 'Escape') setIsRenaming(false);
                                        }}
                                        autoFocus
                                        className="bg-white/5 border border-indigo-500/30 rounded px-2 py-1 text-sm text-white focus:outline-none w-full max-w-sm font-bold"
                                    />
                                ) : (
                                    <h2
                                        className="text-sm font-bold text-white/80 cursor-pointer hover:text-white transition-colors flex items-center gap-2 group"
                                        onClick={() => {
                                            setIsRenaming(true);
                                            setRenameValue(selectedNote.name);
                                        }}
                                    >
                                        {selectedNote.name}
                                        <span className="text-[10px] text-white/10 group-hover:text-indigo-400 font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-all">Yeniden Adlandır</span>
                                    </h2>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={saveNote}
                                    className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-indigo-400 transition-all"
                                    title="Kaydet"
                                >
                                    <Save size={18} />
                                </button>
                                <button
                                    onClick={() => deleteNote(selectedNote)}
                                    className="p-2 hover:bg-rose-500/10 rounded-lg text-white/40 hover:text-rose-400 transition-all"
                                    title="Sil"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.ctrlKey && e.key === 's') {
                                    e.preventDefault();
                                    saveNote();
                                }
                            }}
                            autoFocus
                            className="flex-1 bg-transparent p-8 text-sm text-white/80 leading-relaxed focus:outline-none resize-none custom-scrollbar placeholder:text-white/10"
                            placeholder="Notlarınızı buraya yazın... (Kaydetmek için Ctrl + S)"
                        />
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-in fade-in zoom-in duration-700">
                        <div className="relative">
                            <div className="absolute inset-0 bg-indigo-500/20 blur-[60px] rounded-full" />
                            <StickyNote size={64} className="text-indigo-500/30 relative" />
                        </div>
                        <div className="text-center space-y-2 relative">
                            <h3 className="text-lg font-black text-white/20 uppercase tracking-[0.2em]">Not Defteri</h3>
                            <p className="text-[10px] font-bold text-white/10 uppercase tracking-widest leading-loose">
                                Düzenlemek için bir not seçin<br />veya yeni bir tane oluşturun.
                            </p>
                        </div>
                        <button
                            onClick={createNote}
                            className="bg-white/5 hover:bg-white/10 border border-white/5 text-white/60 hover:text-white px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
                        >
                            İlk Notunu Yaz
                        </button>
                    </div>
                )}

                {error && (
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-rose-500/90 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg animate-in slide-in-from-right">
                        <AlertCircle size={14} /> {error}
                    </div>
                )}
            </div>
        </div>
    );
};
