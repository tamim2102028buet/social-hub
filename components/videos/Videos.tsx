import React, { useState } from 'react';
import { SearchIcon, UploadIcon } from '../icons/Icons';
import UploadVideoModal from './UploadVideoModal';
import VideoDetailView from './VideoDetailView';
import VideoCard from './VideoCard';
import FilePreviewModal from './FilePreviewModal';
import { Video, Attachment, dummyVideos } from './types';

interface VideosProps {
  selectedVideo: Video | null;
  setSelectedVideo: (video: Video | null) => void;
}

const Videos: React.FC<VideosProps> = ({ selectedVideo, setSelectedVideo }) => {
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [fileToPreview, setFileToPreview] = useState<Attachment | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    if (selectedVideo) {
        return <VideoDetailView video={selectedVideo} onGoBack={() => setSelectedVideo(null)} onOpenFile={setFileToPreview} />;
    }

    const filteredVideos = dummyVideos.filter(video => 
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.authorName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            {isUploadModalOpen && <UploadVideoModal onClose={() => setIsUploadModalOpen(false)} />}
            {fileToPreview && <FilePreviewModal file={fileToPreview} onClose={() => setFileToPreview(null)} />}

            <div className="space-y-6">
                <header className="bg-white dark:bg-slate-800 p-1 sm:p-2 rounded-2xl shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 shrink-0">Videos</h2>
                            <div className="relative w-full sm:w-64">
                                <input
                                    type="text"
                                    placeholder="Search videos..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full p-2.5 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-full border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500 transition-colors"
                                    aria-label="Search videos"
                                />
                                <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsUploadModalOpen(true)}
                            className="flex items-center justify-center gap-2 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors shrink-0 w-full sm:w-auto"
                        >
                            <UploadIcon className="w-5 h-5" />
                            <span>Upload Video</span>
                        </button>
                    </div>
                </header>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
                    {filteredVideos.length > 0 ? (
                        filteredVideos.map(video => (
                            <VideoCard key={video.id} video={video} onVideoSelect={setSelectedVideo} />
                        ))
                    ) : (
                        <div className="text-center py-10 col-span-full">
                            <p className="text-slate-500 dark:text-slate-400">No videos found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Videos;
