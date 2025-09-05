import React, { useState, useRef } from 'react';
import { PaperclipIcon, DocumentTextIcon, ChevronRightIcon, EyeIcon, DownloadIcon } from '../icons/Icons';
import { CheckBadgeIcon } from '../icons/Icons2';

type CRPost = {
  id: number;
  crName: string;
  crTitle: string;
  timestamp: string;
  content: string;
  attachment: {
    fileName: string;
    fileSize: string;
  } | null;
  target?: string;
};

const initialCRPosts: CRPost[] = [
  {
    id: 1,
    crName: 'Salman Hossain',
    crTitle: 'CR, CSE L2/T1',
    timestamp: '2 hours ago',
    content: 'Reminder: The submission deadline for Assignment 2 has been extended to this Friday, 11:59 PM. Please make sure to submit through the online portal.',
    attachment: null,
    target: 'All CSE L2/T1',
  },
  {
    id: 2,
    crName: 'Omar Faruk',
    crTitle: 'CR, EEE L3/T2',
    timestamp: '1 day ago',
    content: 'Hi everyone, I have uploaded the class notes for today\'s lecture on Power Systems. You can find the PDF attached to this post. The professor also mentioned there will be a quiz next week on this topic.',
    attachment: {
        fileName: 'Lecture 5 - Power Systems.pdf',
        fileSize: '2.1 MB',
    },
    target: 'All EEE L3/T2',
  },
  {
    id: 3,
    crName: 'Karim Ahmed',
    crTitle: 'CR, ME L1/T1',
    timestamp: '3 days ago',
    content: 'Please note the change in schedule for the Mechanics tutorial class. It will now be held on Wednesday at 10 AM in Room 501 instead of Tuesday.',
    attachment: null,
    target: 'All ME L1/T1',
  }
];

interface CreateAnnouncementProps {
    onAddPost: (content: string, attachment: File | null, target: string) => void;
}

const CreateAnnouncement: React.FC<CreateAnnouncementProps> = ({ onAddPost }) => {
    const [content, setContent] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [target, setTarget] = useState('All CSE L2/T1');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePost = () => {
        if (content.trim()) {
            onAddPost(content, file, target);
            setContent('');
            setFile(null);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm transition-colors duration-300">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Create Announcement</h2>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-24 p-2 bg-slate-50 dark:bg-slate-700/50 dark:text-slate-200 dark:placeholder-slate-400 rounded-lg border border-slate-200 dark:border-slate-600 focus:border-blue-500 focus:ring-0 resize-none transition-colors duration-300"
                placeholder="Write your official announcement here..."
            ></textarea>
            {file && (
                <div className="mt-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300 truncate">{file.name}</span>
                    <button onClick={() => setFile(null)} className="text-red-500 font-bold text-lg">&times;</button>
                </div>
            )}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-3 gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 p-2 rounded-lg transition-colors">
                        <PaperclipIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">Attach File</span>
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                     <select value={target} onChange={(e) => setTarget(e.target.value)} className="text-sm font-semibold bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-0 focus:border-blue-500 p-2">
                        <option>All CSE L2/T1</option>
                        <option>CSE L2/T1 - Section A1</option>
                        <option>CSE L2/T1 - Section A2</option>
                    </select>
                </div>
                <button
                    onClick={handlePost}
                    disabled={!content.trim()}
                    className="bg-blue-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed w-full sm:w-auto"
                >
                    Post
                </button>
            </div>
        </div>
    );
};

const CRPostCard: React.FC<{ post: CRPost }> = ({ post }) => {
    return (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm">
            <header className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 flex-shrink-0 flex items-center justify-center font-bold text-slate-500 dark:text-slate-300">
                        {post.crName.charAt(0)}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-800 dark:text-slate-100">{post.crName}</h4>
                            <CheckBadgeIcon className="w-5 h-5 text-blue-500" />
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{post.crTitle} &bull; {post.timestamp}</p>
                    </div>
                </div>
                 <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full flex items-center gap-1">
                    To: {post.target}
                 </div>
            </header>
            <div className="mt-4">
                <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{post.content}</p>
            </div>
            {post.attachment && (
                <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-between border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <DocumentTextIcon className="w-8 h-8 text-slate-500 dark:text-slate-400 shrink-0" />
                        <div className="overflow-hidden">
                            <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{post.attachment.fileName}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{post.attachment.fileSize}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => alert(`Opening ${post.attachment?.fileName}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                            <EyeIcon className="w-4 h-4" />
                            <span>Open</span>
                        </button>
                        <button onClick={() => alert(`Downloading ${post.attachment?.fileName}`)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                            <DownloadIcon className="w-4 h-4" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

interface CRCornerProps {
    onAddGroupMessage: (groupId: number, text: string) => void;
}

const CRCorner: React.FC<CRCornerProps> = ({ onAddGroupMessage }) => {
    const [crPosts, setCrPosts] = useState<CRPost[]>(initialCRPosts);

    const handleAddPost = (content: string, file: File | null, target: string) => {
        const newPost: CRPost = {
            id: Date.now(),
            crName: 'Tamim Iqbal', // Assuming the logged-in user is a CR
            crTitle: 'CR, CSE L2/T1',
            timestamp: 'Just now',
            content,
            attachment: file ? {
                fileName: file.name,
                fileSize: `${(file.size / 1024).toFixed(1)} KB`
            } : null,
            target,
        };
        setCrPosts([newPost, ...crPosts]);
        
        // Simulate push notification by logging to console
        console.log(`PUSH NOTIFICATION: New announcement from ${newPost.crName}: "${content.substring(0,30)}..."`);
        
        // Send to group chat if target is specific
        if (target === 'CSE L2/T1 - Section A1') {
            onAddGroupMessage(104, content); // 104 is the ID for Section A1 group
        }
    };

    return (
        <div className="space-y-6">
            <CreateAnnouncement onAddPost={handleAddPost} />
            <div className="space-y-4">
                {crPosts.map(post => (
                    <CRPostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default CRCorner;