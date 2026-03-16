import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import {
    Menu, Moon, Sun, Play, FileCode, Save, History,
    Settings, ChevronRight, Minimize2, Maximize2, Sparkles, Send, Check
} from 'lucide-react';
import ReviewPanel from './components/ReviewPanel';
import ComparisonView from './components/ComparisonView';
import { useAI } from './hooks/useAI';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_SNIPPETS } from './utils/constants';
import AuthLayout from './components/AuthPages';

const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'typescript', label: 'TypeScript' },
];

const CodeGuardianShell = () => {
    const [theme, setTheme] = useState('dark');
    const [code, setCode] = useState(DEFAULT_SNIPPETS.javascript);
    const [language, setLanguage] = useState('javascript');
    const [view, setView] = useState('review'); // 'review' or 'comparison'
    const [fontSize, setFontSize] = useState(14);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [showSavedMsg, setShowSavedMsg] = useState(false);
    const [editorRef, setEditorRef] = useState(null);
    const [activeTab, setActiveTab] = useState('editor'); // 'editor', 'history', 'settings'
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('codeGuardian_history');
        return saved ? JSON.parse(saved) : [];
    });

    const handleEditorDidMount = (editor, monaco) => {
        setEditorRef(editor);
    };

    const {
        isReviewing, isFixing, reviewResult, fixedCode, reviewCode, fixCode, setFixedCode, setReviewResult, modelName
    } = useAI();

    useEffect(() => {
        localStorage.setItem('codeGuardian_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const handleReview = () => {
        console.log("Review button clicked. Current view:", view);
        setReviewResult(null);
        setFixedCode(null);
        setView('review');
        reviewCode(code, language);
    };

    const handleFix = () => {
        fixCode(code, language);
        setView('comparison');
    };

    const handleLanguageChange = (newLang) => {
        setLanguage(newLang);
        const newCode = DEFAULT_SNIPPETS[newLang] || '';
        setCode(newCode);
        if (editorRef) {
            editorRef.setValue(newCode);
        }
        setReviewResult(null);
        setFixedCode(null);
        setView('review');
    };

    const handleSave = () => {
        const historyItem = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            code,
            language,
            reviewResult: reviewResult,
            rating: reviewResult?.rating || 'N/A'
        };
        setHistory([historyItem, ...history]);
        setShowSavedMsg(true);
        setTimeout(() => setShowSavedMsg(false), 2000);
    };

    const loadHistoryItem = (item) => {
        setCode(item.code);
        setLanguage(item.language);
        setReviewResult(item.reviewResult);
        setActiveTab('editor');
        if (editorRef) {
            editorRef.setValue(item.code);
        }
    };

    const deleteHistoryItem = (id) => {
        setHistory(history.filter(item => item.id !== id));
    };

    return (
        <div className="relative flex h-screen overflow-hidden bg-[#050816] text-slate-100 font-sans">
            {/* Background grid / glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -top-40 -right-32 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute bottom-[-180px] -left-20 w-[420px] h-[420px] rounded-full bg-indigo-600/25 blur-3xl" />
                <div className="absolute inset-0 opacity-[0.12]">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>
            </div>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 260 : 64 }}
                className="relative z-20 flex flex-col border-r border-slate-800/70 bg-slate-950/80 backdrop-blur-2xl"
            >
                <div className="flex h-[64px] items-center gap-3 border-b border-slate-800/80 px-4">
                    <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-200 shrink-0 shadow-[0_0_22px_rgba(6,182,212,0.6)]">
                        <Sparkles size={20} />
                    </div>
                    {isSidebarOpen && (
                        <div className="flex flex-col">
                            <span className="font-semibold text-sm tracking-tight">CodeGuardian</span>
                            <span className="text-[11px] text-slate-400">
                                Secure code workspace
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    <NavItem
                        icon={FileCode}
                        label="Code Editor"
                        active={activeTab === 'editor'}
                        isOpen={isSidebarOpen}
                        onClick={() => setActiveTab('editor')}
                    />
                    <NavItem
                        icon={History}
                        label="History"
                        active={activeTab === 'history'}
                        isOpen={isSidebarOpen}
                        onClick={() => setActiveTab('history')}
                    />
                    <NavItem
                        icon={Settings}
                        label="Settings"
                        active={activeTab === 'settings'}
                        isOpen={isSidebarOpen}
                        onClick={() => setActiveTab('settings')}
                    />
                </div>

                <div className="p-4 border-t border-slate-800/80 space-y-4">
                    {isSidebarOpen && (
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-semibold text-slate-500 tracking-[0.16em]">
                                Customization
                            </label>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-300">Font size</span>
                                <input
                                    type="range" min="12" max="24" value={fontSize}
                                    onChange={(e) => setFontSize(parseInt(e.target.value))}
                                    className="w-24 accent-cyan-400"
                                />
                            </div>
                        </div>
                    )}
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-xs text-slate-200 hover:border-cyan-400/70 hover:bg-slate-900 transition-colors"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        {isSidebarOpen && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="relative z-10 flex flex-1 flex-col min-w-0">
                <header className="h-[64px] border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-2xl flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 rounded-lg text-slate-300 hover:bg-slate-800/80 transition-colors"
                        >
                            <Menu size={20} />
                        </button>
                        <select
                            value={language}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                            className="bg-slate-900/80 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-200 focus:ring-2 focus:ring-cyan-400 cursor-pointer"
                        >
                            {languages.map(lang => (
                                <option key={lang.value} value={lang.value}>{lang.label}</option>
                            ))}
                        </select>

                        <button
                            onClick={handleSave}
                            className="p-2 text-gray-500 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-all relative"
                        >
                            <Save size={18} />
                            <AnimatePresence>
                                {showSavedMsg && (
                                    <motion.span
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded shadow-lg whitespace-nowrap"
                                    >
                                        Saved to History
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleReview}
                            disabled={isReviewing}
                            className="min-w-[150px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-[0_10px_40px_rgba(14,165,233,0.7)] disabled:opacity-70 disabled:cursor-not-allowed transition-transform hover:-translate-y-0.5"
                        >
                            {isReviewing ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <Play size={16} fill="currentColor" />
                            )}
                            <span>{isReviewing ? 'Analyzing...' : 'Review Code'}</span>
                        </button>
                        <button
                            onClick={handleFix}
                            disabled={isFixing || !reviewResult}
                            className="px-4 py-2 border border-cyan-400/60 hover:bg-cyan-500/10 text-cyan-300 rounded-xl transition-all flex items-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            <span>Fix Code</span>
                        </button>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {activeTab === 'editor' ? (
                        <>
                            {/* Editor Area */}
                            <div className={`flex-1 flex flex-col relative ${view === 'comparison' ? 'hidden' : 'flex'}`}>
                                <Editor
                                    height="100%"
                                    theme={theme === 'dark' ? 'vs-dark' : 'light'}
                                    language={language}
                                    defaultValue={code}
                                    onChange={(value) => setCode(value || '')}
                                    onMount={handleEditorDidMount}
                                    options={{
                                        fontSize: fontSize,
                                        fontFamily: '"JetBrains Mono", monospace',
                                        minimap: { enabled: false },
                                        scrollBeyondLastLine: false,
                                        automaticLayout: true,
                                        padding: { top: 20 },
                                        lineNumbersMinChars: 3,
                                        glyphMargin: true,
                                        renderLineHighlight: 'all',
                                    }}
                                />
                            </div>

                            {/* Comparison View */}
                            {view === 'comparison' && fixedCode && (
                                <div className="flex-1 p-6 overflow-hidden">
                                    <div className="h-full rounded-2xl border border-slate-800/80 bg-slate-950/60 backdrop-blur-xl">
                                        <ComparisonView original={code} modified={fixedCode} theme={theme} />
                                    </div>
                                </div>
                            )}

                            {/* Right Panel (Review Results) */}
                            {console.log("Review Panel States - isReviewing:", isReviewing, "reviewResult:", !!reviewResult, "view:", view)}
                            <AnimatePresence>
                                {(reviewResult || isReviewing) && view !== 'comparison' && (
                                    <motion.div
                                        initial={{ x: 300, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: 300, opacity: 0 }}
                                        className="w-[400px] border-l border-slate-800/80 bg-slate-950/70 backdrop-blur-2xl overflow-y-auto p-6"
                                    >
                                        <ReviewPanel result={reviewResult} isLoading={isReviewing} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </>
                    ) : activeTab === 'history' ? (
                        <div className="flex-1 p-8 overflow-y-auto">
                            <div className="max-w-4xl mx-auto space-y-8">
                                <div>
                                    <h2 className="text-3xl font-semibold mb-2 text-slate-50">History</h2>
                                    <p className="text-sm text-slate-400">View and manage your previous code reviews.</p>
                                </div>

                                {history.length === 0 ? (
                                    <div className="text-center py-20 bg-slate-950/70 rounded-2xl border border-dashed border-slate-700/80">
                                        <History size={48} className="mx-auto mb-4 text-slate-600" />
                                        <p className="text-sm text-slate-400">No saved reviews yet. Click the save icon in the editor to keep track of your reviews.</p>
                                    </div>
                                ) : (
                                    <div className="grid gap-4">
                                        {history.map((item) => (
                                            <div key={item.id} className="group bg-slate-950/70 p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-400/70 transition-all flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-300">
                                                        <FileCode size={24} />
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-base mb-0.5 flex items-center gap-2 text-slate-100">
                                                            {item.language.toUpperCase()} Snippet
                                                            <span className="text-[10px] px-2 py-0.5 bg-slate-900 rounded uppercase tracking-wider text-slate-300">
                                                                Score: {item.rating}
                                                            </span>
                                                        </div>
                                                        <div className="text-[11px] text-slate-500 font-mono italic">{item.date}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => loadHistoryItem(item)}
                                                        className="px-4 py-2 rounded-xl bg-cyan-500/90 hover:bg-cyan-400 text-slate-950 transition-all text-xs font-semibold shadow-[0_10px_30px_rgba(34,211,238,0.4)]"
                                                    >
                                                        Restore
                                                    </button>
                                                    <button
                                                        onClick={() => deleteHistoryItem(item.id)}
                                                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all"
                                                    >
                                                        <Minimize2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 p-8 flex items-center justify-center text-center">
                            <div className="max-w-md space-y-4">
                                <div className="w-16 h-16 bg-slate-950/70 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-800/80">
                                    <Settings size={32} className="text-slate-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-50">Settings Dashboard</h3>
                                <p className="text-sm text-slate-400">Settings are automatically managed via your .env file and theme preferences in the sidebar.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer info */}
                <footer className="h-10 border-t border-slate-800/80 bg-slate-950/90 flex items-center px-6 justify-between text-[11px] text-slate-500 shrink-0">
                    <div className="flex gap-4">
                        <span>Lines: {code.split('\n').length}</span>
                        <span>Characters: {code.length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[10px] text-emerald-300">
                                AI Model: {modelName || 'Groq Llama-3'}
                            </span>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
};

const NavItem = ({ icon: Icon, label, active, isOpen, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs transition-all ${
            active
                ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/50 shadow-[0_0_22px_rgba(6,182,212,0.35)]'
                : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-100 border border-transparent'
        }`}
    >
        <Icon size={18} className={active ? 'text-cyan-300' : 'text-slate-500'} />
        {isOpen && <span>{label}</span>}
    </button>
);

const App = () => {
    const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    if (!isAuthenticated) {
        return (
            <AuthLayout
                mode={authMode}
                onToggleMode={(mode) => setAuthMode(mode)}
                onAuthenticated={() => setIsAuthenticated(true)}
            />
        );
    }

    return <CodeGuardianShell />;
};

export default App;
