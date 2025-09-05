
import React from 'react';
import { Attachment } from './types';
import { DocumentTextIcon } from '../icons/Icons';

const FilePreviewModal: React.FC<{ file: Attachment; onClose: () => void; }> = ({ file, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            aria-labelledby="file-preview-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-3xl flex flex-col max-h-[90vh]">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center shrink-0">
                    <h2 id="file-preview-title" className="text-xl font-bold text-slate-800 dark:text-slate-100 truncate pr-4">
                        {file.name}
                    </h2>
                    <button onClick={onClose} className="text-3xl font-light text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">&times;</button>
                </header>
                <main className="p-6 flex-grow overflow-y-auto text-center flex items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                    <div className="text-slate-600 dark:text-slate-300">
                        <DocumentTextIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500 mb-4" />
                        <p className="font-semibold">File preview would be shown here.</p>
                        <p className="text-sm">This is a simulation. In a real app, PDF or image content would be rendered.</p>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default FilePreviewModal;
