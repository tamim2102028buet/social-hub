
import React from 'react';
import { Video, Attachment } from './types';
import { DocumentTextIcon, DownloadIcon, ArrowLeftIcon, EyeIcon } from '../icons/Icons';

const VideoDetailView: React.FC<{ video: Video; onGoBack: () => void; onOpenFile: (file: Attachment) => void; }> = ({ video, onGoBack, onOpenFile }) => {
    return (
      <div className="space-y-4">
        <button 
          onClick={onGoBack} 
          className="flex items-center gap-2 text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeftIcon className="w-6 h-6" />
          <span>Back to all videos</span>
        </button>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="relative aspect-video bg-black flex items-center justify-center">
            <img 
              src={video.thumbnailUrl.replace('/400/225', '/1280/720')} 
              alt={video.title} 
              className="w-full h-full object-contain" 
            />
          </div>
          <div className="p-6">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{video.title}</h1>
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full ${video.authorAvatarBg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>
                  {video.authorAvatarInitial}
                </div>
                <div>
                  <p className="font-semibold text-slate-700 dark:text-slate-200">{video.authorName}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {video.views} &bull; {video.uploadedAt}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
               <h2 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">Description</h2>
               <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{video.description}</p>
            </div>
  
            {video.attachments && video.attachments.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-100">Attachments</h2>
                <ul className="space-y-2">
                  {video.attachments.map((file, index) => (
                    <li key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <DocumentTextIcon className="w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0"/>
                            <span className="truncate font-medium text-slate-700 dark:text-slate-200">{file.name}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <button onClick={() => onOpenFile(file)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                                <EyeIcon className="w-4 h-4" />
                                <span>Open</span>
                            </button>
                            <a href={file.url} download={file.name} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                                <DownloadIcon className="w-4 h-4" />
                                <span>Download</span>
                            </a>
                        </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    );
};

export default VideoDetailView;
