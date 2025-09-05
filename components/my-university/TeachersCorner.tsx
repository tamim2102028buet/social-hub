import React, { useState } from 'react';
import { DocumentTextIcon, EyeIcon, DownloadIcon } from '../icons/Icons';
import { CheckBadgeIcon } from '../icons/Icons2';

type TeacherPost = {
  id: number;
  teacherName: string;
  teacherTitle: string;
  timestamp: string;
  content: string;
  attachment: {
    fileName: string;
    fileSize: string;
  } | null;
};

const initialTeacherPosts: TeacherPost[] = [
  {
    id: 1,
    teacherName: 'Dr. Sohel Rahman',
    teacherTitle: 'Professor, CSE Dept.',
    timestamp: '4 hours ago',
    content: 'The marks for Mid-term examination of CSE 207 (Algorithms) have been published. Please check the notice board for the detailed result sheet. There will be a review session next Tuesday.',
    attachment: null,
  },
  {
    id: 2,
    teacherName: 'Dr. Anisul Haque',
    teacherTitle: 'Professor, EEE Dept.',
    timestamp: '2 days ago',
    content: 'Reminder for all L3/T2 students: The final project proposal submission deadline is this Friday. No further extensions will be granted. The required format is attached.',
    attachment: {
        fileName: 'Project_Proposal_Format.pdf',
        fileSize: '150 KB',
    },
  },
];

const TeacherPostCard: React.FC<{ post: TeacherPost }> = ({ post }) => {
    return (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm">
            <header className="flex items-center space-x-3 pb-3 border-b border-slate-100 dark:border-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 flex-shrink-0 flex items-center justify-center font-bold text-slate-500 dark:text-slate-300">
                    {post.teacherName.split(' ').pop()?.charAt(0)}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-800 dark:text-slate-100">{post.teacherName}</h4>
                        <CheckBadgeIcon className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{post.teacherTitle} &bull; {post.timestamp}</p>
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

const TeachersCorner: React.FC = () => {
    const [teacherPosts, setTeacherPosts] = useState<TeacherPost[]>(initialTeacherPosts);

    return (
        <div className="space-y-4">
             <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Teachers' Corner</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Official announcements and updates from faculty members.</p>
            </div>
            {teacherPosts.map(post => (
                <TeacherPostCard key={post.id} post={post} />
            ))}
        </div>
    );
};

export default TeachersCorner;