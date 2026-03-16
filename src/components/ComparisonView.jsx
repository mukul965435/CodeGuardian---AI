import React from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';

const ComparisonView = ({ original, modified, theme }) => {
    return (
        <div className="h-full w-full overflow-hidden rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0d1117]">
            <div className="p-3 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50 dark:bg-slate-900/50">
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">Side-by-Side Comparison</span>
                <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                        <span className="text-[10px] text-gray-500">Original</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                        <span className="text-[10px] text-gray-500">Optimized</span>
                    </div>
                </div>
            </div>
            <div className="h-[calc(100%-45px)] overflow-auto custom-diff">
                <ReactDiffViewer
                    oldValue={original}
                    newValue={modified}
                    splitView={true}
                    useDarkTheme={theme === 'dark'}
                    styles={{
                        variables: {
                            dark: {
                                diffViewerBackground: '#0d1117',
                                diffViewerColor: '#c9d1d9',
                                addedBackground: '#16412e',
                                addedColor: '#3fb950',
                                removedBackground: '#441d1d',
                                removedColor: '#f85149',
                                wordAddedBackground: 'rgba(46, 160, 67, 0.4)',
                                wordRemovedBackground: 'rgba(248, 81, 73, 0.4)',
                                codeFoldGutterBackground: '#0d1117',
                                codeFoldBackground: '#0d1117',
                                gutterBackground: '#0d1117',
                                gutterColor: '#484f58',
                                lineNumberColor: '#484f58',
                            },
                            light: {
                                diffViewerBackground: '#ffffff',
                                diffViewerColor: '#24292e',
                                addedBackground: '#e6ffec',
                                addedColor: '#22863a',
                                removedBackground: '#ffeef0',
                                removedColor: '#b31d28',
                                wordAddedBackground: '#acf2bd',
                                wordRemovedBackground: '#fdb8c0',
                                codeFoldGutterBackground: '#f6f8fa',
                                codeFoldBackground: '#f6f8fa',
                                gutterBackground: '#ffffff',
                                gutterColor: '#959da5',
                                lineNumberColor: '#959da5',
                            }
                        },
                        contentText: {
                            fontSize: '13px',
                            fontFamily: '"JetBrains Mono", monospace',
                        }
                    }}
                />
            </div>
        </div>
    );
};

export default ComparisonView;
