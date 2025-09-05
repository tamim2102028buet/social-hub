import React, { useState, useRef, ChangeEvent } from 'react';
import { FolderIcon, DocumentTextIcon, ChevronRightIcon, ShareIcon, DownloadIcon } from '../icons/Icons';

// A simple representation of a file system tree
interface File {
    type: 'file';
    size: string;
}
interface Folder {
    type: 'folder';
    children: { [key: string]: File | Folder };
}
type FileSystemNode = File | Folder;

const initialFileSystemData: Folder = {
    type: 'folder',
    children: {
        'My Files': {
            type: 'folder',
            children: {
                'Academics': {
                    type: 'folder',
                    children: {
                        'CSE 101 - Intro to Programming': {
                            type: 'folder',
                            children: {
                                'Lecture 1.pdf': { type: 'file', size: '1.2 MB' },
                                'Assignment 1.docx': { type: 'file', size: '34 KB' },
                            },
                        },
                        'PHY 103 - Mechanics': {
                            type: 'folder',
                            children: {
                                'Lab Report.pdf': { type: 'file', size: '450 KB' },
                            },
                        },
                    },
                },
                'Personal': {
                    type: 'folder',
                    children: {
                        'CV - Tamim Iqbal.pdf': { type: 'file', size: '128 KB' },
                    },
                },
                'Shared with me': {
                    type: 'folder',
                    children: {},
                },
                'profile_picture.jpg': { type: 'file', size: '800 KB' },
            },
        },
    },
};

const ShareModal: React.FC<{ item: { name: string }, onClose: () => void }> = ({ item, onClose }) => (
    <div 
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={onClose}
    >
        <div 
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-sm w-full text-center"
            onClick={e => e.stopPropagation()}
        >
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                Share "{item.name}"
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
                How would you like to share this item?
            </p>
            <div className="mt-6 flex flex-col gap-3">
                <button
                    onClick={() => { alert(`Sharing "${item.name}" as a post is not fully implemented yet.`); onClose(); }}
                    className="w-full bg-blue-500 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                >
                    Share in Post
                </button>
                <button
                    onClick={() => { alert(`Sharing "${item.name}" in a message is not fully implemented yet.`); onClose(); }}
                    className="w-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-2.5 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                    Share in Message
                </button>
            </div>
        </div>
    </div>
);

const NewFolderModal: React.FC<{ onClose: () => void; onCreate: (name: string) => void; }> = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onCreate(name.trim());
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Create New Folder</h3>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Folder name"
                        className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500"
                        autoFocus
                    />
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500">
                            Cancel
                        </button>
                        <button type="submit" disabled={!name.trim()} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-slate-400 dark:disabled:bg-slate-500 disabled:cursor-not-allowed">
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

interface FileManagerProps {
    userName?: string;
    isWidget?: boolean;
}

const FileManager: React.FC<FileManagerProps> = ({ userName, isWidget }) => {
    const [fileSystem, setFileSystem] = useState(initialFileSystemData);
    const [path, setPath] = useState<string[]>(['My Files']);
    const [sharingItem, setSharingItem] = useState<{ name: string; node: FileSystemNode } | null>(null);
    const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const navigateTo = (newPath: string[]) => {
        setPath(newPath);
    };
    
    const handleCreateFolder = (folderName: string) => {
        setFileSystem(currentFS => {
            const newFS = JSON.parse(JSON.stringify(currentFS));
            let currentNodeRef: Folder = newFS.children['My Files'] as Folder;
            for (let i = 1; i < path.length; i++) {
                currentNodeRef = currentNodeRef.children[path[i]] as Folder;
            }

            if (currentNodeRef.children[folderName]) {
                alert("A folder with that name already exists.");
                return currentFS;
            }

            currentNodeRef.children[folderName] = { type: 'folder', children: {} };
            return newFS;
        });
        setIsNewFolderModalOpen(false);
    };
    
    const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        const files = Array.from(e.target.files);
    
        setFileSystem(currentFS => {
            const newFS = JSON.parse(JSON.stringify(currentFS));
            let currentNodeRef: Folder = newFS.children['My Files'] as Folder;
            for (let i = 1; i < path.length; i++) {
                currentNodeRef = currentNodeRef.children[path[i]] as Folder;
            }
    
            files.forEach(file => {
                if (!currentNodeRef.children[file.name]) {
                    currentNodeRef.children[file.name] = {
                        type: 'file',
                        size: `${(file.size / 1024).toFixed(1)} KB`
                    };
                }
            });
    
            return newFS;
        });
        e.target.value = '';
    };

    const handleFileDownload = (fileName: string) => {
        const fileContent = `This is a simulated download for the file: ${fileName}.`;
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName.endsWith('.txt') ? fileName : `${fileName}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const getCurrentNode = (): Folder => {
        let currentNode: FileSystemNode = fileSystem.children['My Files'];
        for (let i = 1; i < path.length; i++) {
            const segment = path[i];
            if (currentNode.type === 'folder' && currentNode.children[segment]) {
                currentNode = currentNode.children[segment];
            } else {
                setPath(['My Files']);
                return fileSystem.children['My Files'] as Folder;
            }
        }
        return currentNode as Folder;
    };

    const currentNode = getCurrentNode();
    const children = currentNode.children ? Object.entries(currentNode.children) : [];
    children.sort(([, a], [, b]) => a.type === 'folder' ? -1 : 1);

    const Breadcrumbs = () => (
        <nav className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap">
            {path.map((segment, index) => (
                <React.Fragment key={index}>
                    <span
                        onClick={() => index < path.length - 1 && navigateTo(path.slice(0, index + 1))}
                        className={`px-1 rounded ${index < path.length - 1 ? 'cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700' : 'text-slate-700 dark:text-slate-200 font-semibold'}`}
                    >
                        {segment}
                    </span>
                    {index < path.length - 1 && <ChevronRightIcon className="w-4 h-4 text-slate-400 shrink-0" />}
                </React.Fragment>
            ))}
        </nav>
    );

    const isInteractive = !userName && !isWidget;

    const containerClasses = isWidget
        ? "bg-white dark:bg-slate-800 px-4 pt-3 pb-4 rounded-2xl shadow-sm space-y-2 transition-colors duration-300 h-full flex flex-col"
        : "bg-white dark:bg-slate-800 px-4 pt-3 pb-4 rounded-2xl shadow-sm space-y-2 transition-colors duration-300";

    const listClasses = isWidget
        ? "flex-grow overflow-y-auto space-y-1 -mr-2 pr-2"
        : "space-y-1";

    return (
        <aside className={containerClasses}>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" multiple />
            {isNewFolderModalOpen && <NewFolderModal onClose={() => setIsNewFolderModalOpen(false)} onCreate={handleCreateFolder} />}
            {sharingItem && <ShareModal item={sharingItem} onClose={() => setSharingItem(null)} />}
            
            <header className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-700 shrink-0">
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{userName ? `${userName}'s Files` : 'My Personal Files'}</h3>
                {isInteractive && (
                    <div className="flex gap-2">
                         <button onClick={() => setIsNewFolderModalOpen(true)} className="text-sm font-semibold bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">
                            New Folder
                        </button>
                        <button onClick={() => fileInputRef.current?.click()} className="text-sm font-semibold bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600">
                            Upload File
                        </button>
                    </div>
                )}
            </header>
            
            <div className="shrink-0">
                <Breadcrumbs />
            </div>

            <ul className={listClasses}>
                {children.map(([name, node]) => (
                    <li
                        key={name}
                        onClick={() => node.type === 'folder' && navigateTo([...path, name])}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors cursor-pointer group"
                    >
                        {node.type === 'folder' ? <FolderIcon className="w-5 h-5 text-yellow-500 shrink-0" /> : <DocumentTextIcon className="w-5 h-5 text-slate-500 shrink-0" />}
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{name}</span>
                        {node.type === 'file' && <span className="ml-auto text-xs text-slate-400 dark:text-slate-500 shrink-0">{node.size}</span>}
                        
                        <div className="ml-auto flex items-center shrink-0 gap-2">
                            {isInteractive && (
                                <button onClick={(e) => { e.stopPropagation(); setSharingItem({ name, node }); }} className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-400">
                                    <ShareIcon className="w-4 h-4" />
                                </button>
                            )}
                            {node.type === 'file' && isInteractive && (
                                <button onClick={(e) => { e.stopPropagation(); handleFileDownload(name); }} className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-400">
                                    <DownloadIcon className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </li>
                ))}
                {children.length === 0 && (
                    <div className="text-center py-10">
                        <FolderIcon className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600" />
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">This folder is empty</p>
                    </div>
                )}
            </ul>
        </aside>
    );
};

export default FileManager;