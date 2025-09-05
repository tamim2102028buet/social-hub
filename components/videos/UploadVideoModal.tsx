import React, { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { UploadIcon, DocumentTextIcon, VideoIcon } from '../icons/Icons';

interface UploadVideoModalProps {
    onClose: () => void;
}

const UploadVideoModal: React.FC<UploadVideoModalProps> = ({ onClose }) => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [attachmentFiles, setAttachmentFiles] = useState<File[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isDragging, setIsDragging] = useState(false);

    const videoInputRef = useRef<HTMLInputElement>(null);
    const attachmentInputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            if (e.dataTransfer.files[0].type.startsWith('video/')) {
                setVideoFile(e.dataTransfer.files[0]);
            }
        }
    };

    const handleVideoFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setVideoFile(e.target.files[0]);
        }
    };
    
    const handleAttachmentFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setAttachmentFiles(prev => [...prev, ...Array.from(e.target.files)]);
        }
    };
    
    const removeAttachment = (fileToRemove: File) => {
        setAttachmentFiles(prev => prev.filter(file => file !== fileToRemove));
    };

    const handleUpload = () => {
        // This is a placeholder for the actual upload logic
        console.log({
            title,
            description,
            videoFile,
            attachmentFiles,
        });
        alert('Video upload initiated! Check the console for details. (This is a demo)');
        onClose(); // Close modal after "upload"
    };


    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            aria-labelledby="upload-video-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 id="upload-video-title" className="text-xl font-bold text-slate-800 dark:text-slate-100">
                        Upload Video
                    </h2>
                    <button onClick={onClose} className="text-3xl font-light text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">&times;</button>
                </header>

                <main className="p-6 space-y-4 overflow-y-auto">
                    {!videoFile ? (
                        <div
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onClick={() => videoInputRef.current?.click()}
                            className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                                isDragging 
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' 
                                : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                            }`}
                        >
                            <input
                                type="file"
                                accept="video/*"
                                ref={videoInputRef}
                                onChange={handleVideoFileSelect}
                                className="hidden"
                            />
                            <UploadIcon className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-2" />
                            <p className="font-semibold text-slate-700 dark:text-slate-200">Drag & drop video file here</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">or click to browse</p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 p-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                            <VideoIcon className="w-8 h-8 text-blue-500 shrink-0" />
                            <div className="overflow-hidden">
                                <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{videoFile.name}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{(videoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <button onClick={() => setVideoFile(null)} className="ml-auto text-sm font-semibold text-red-500 hover:underline shrink-0">
                                Replace
                            </button>
                        </div>
                    )}

                    <div>
                        <label htmlFor="video-title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                        <input
                            type="text"
                            id="video-title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-0 focus:border-blue-500"
                            placeholder="e.g., My Awesome Lecture Video"
                        />
                    </div>

                    <div>
                        <label htmlFor="video-description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                        <textarea
                            id="video-description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                            className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-0 focus:border-blue-500 resize-none"
                            placeholder="Tell viewers about your video..."
                        />
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Attachments</h4>
                        <div className="space-y-2">
                             {attachmentFiles.map((file, index) => (
                                <div key={index} className="flex items-center gap-3 p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                                    <DocumentTextIcon className="w-5 h-5 text-slate-500 shrink-0"/>
                                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate flex-grow">{file.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 shrink-0">{(file.size / 1024).toFixed(1)} KB</p>
                                    <button onClick={() => removeAttachment(file)} className="text-red-500 text-lg leading-none shrink-0">&times;</button>
                                </div>
                            ))}
                        </div>
                        <button 
                            onClick={() => attachmentInputRef.current?.click()}
                            className="mt-2 w-full text-center text-sm font-semibold text-blue-600 dark:text-blue-400 p-2 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                        >
                            + Add Files
                        </button>
                        <input
                            type="file"
                            multiple
                            ref={attachmentInputRef}
                            onChange={handleAttachmentFileSelect}
                            className="hidden"
                        />
                    </div>

                </main>

                <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-5 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors">
                        Cancel
                    </button>
                    <button 
                        onClick={handleUpload}
                        disabled={!videoFile || !title.trim()}
                        className="bg-blue-500 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-slate-400 dark:disabled:bg-slate-500 disabled:cursor-not-allowed"
                    >
                        Upload
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default UploadVideoModal;
