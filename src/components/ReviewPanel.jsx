import React from 'react';
import { CheckCircle, AlertTriangle, Info, Zap, Shield, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, colorClass }) => (
    <div className="bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${colorClass}`}>
                <Icon size={18} />
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</span>
        </div>
        <div className="text-2xl font-bold">{value}%</div>
    </div>
);

const ReviewPanel = ({ result, isLoading }) => {
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 text-center">
                <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-500 animate-pulse">CodeGuardian is analyzing your code...</p>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center opacity-50">
                <BookOpen size={48} className="mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-1">No Review Yet</h3>
                <p className="text-sm max-w-[200px]">Click the "Review Code" button to start the AI analysis.</p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    AI Review Summary
                    <span className="px-2 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs rounded-full uppercase tracking-wider">
                        Score: {result?.rating || 'N/A'}
                    </span>
                </h2>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed italic">
                "{result?.summary || 'No summary provided.'}"
            </p>

            <div className="grid grid-cols-2 gap-4">
                {(result?.categories || []).map((cat, i) => (
                    <StatCard
                        key={i}
                        icon={cat.name === "Performance" ? Zap : cat.name === "Security" ? Shield : cat.name === "Code Quality" ? CheckCircle : AlertTriangle}
                        label={cat.name}
                        value={cat.score || 0}
                        colorClass={(cat.score || 0) > 85 ? "bg-green-100 text-green-600 dark:bg-green-900/20" : "bg-blue-100 text-blue-600 dark:bg-blue-900/20"}
                    />
                ))}
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Suggestions</h3>
                <div className="space-y-3">
                    {(result?.suggestions || []).length > 0 ? (
                        result.suggestions.map((sug, i) => (
                            <div key={i} className="flex gap-3 p-3 rounded-lg bg-white dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800">
                                <div className={`mt-1 bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 p-1 rounded h-fit`}>
                                    <Info size={14} />
                                </div>
                                <div>
                                    <div className="text-xs font-mono text-gray-400 mb-1">Line {sug.line || '?'} • {sug.type || 'info'}</div>
                                    <div className="text-sm dark:text-gray-300">{sug.message}</div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-sm text-gray-500 italic">No specific suggestions.</div>
                    )}
                </div>
            </div>

            {result?.testCoverage && (
                <div className="p-4 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100 dark:border-primary-900/20">
                    <h4 className="text-sm font-semibold text-primary-700 dark:text-primary-400 mb-1">Test Coverage Insights</h4>
                    <p className="text-sm text-primary-600/80 dark:text-primary-400/80">{result.testCoverage}</p>
                </div>
            )}
        </motion.div>
    );
};

export default ReviewPanel;
