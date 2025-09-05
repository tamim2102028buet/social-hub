import React from 'react';
import { Video } from '../videos/types';

interface RelatedVideosWidgetProps {
  allVideos: Video[];
  currentVideo: Video;
  onVideoSelect: (video: Video) => void;
}

const RelatedVideosWidget: React.FC<RelatedVideosWidgetProps> = ({ allVideos, currentVideo, onVideoSelect }) => {
  // Filter out the current video and take the first 5 as related suggestions
  const relatedVideos = allVideos
    .filter(video => video.id !== currentVideo.id)
    .slice(0, 5);

  return (
    <aside className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm space-y-4 transition-colors duration-300">
      <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-3">
        Related Videos
      </h3>
      {relatedVideos.length > 0 ? (
        <ul className="space-y-4">
          {relatedVideos.map(video => (
            <li 
              key={video.id} 
              onClick={() => onVideoSelect(video)} 
              className="flex items-start space-x-3 cursor-pointer group"
              role="button"
              aria-label={`Play video: ${video.title}`}
            >
              <img 
                src={video.thumbnailUrl} 
                alt={video.title} 
                className="w-28 h-16 rounded-lg object-cover flex-shrink-0 transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="overflow-hidden">
                <p className="font-semibold text-sm text-slate-700 dark:text-slate-200 leading-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  {video.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{video.authorName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{video.views}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No other videos to show.</p>
      )}
    </aside>
  );
};

export default RelatedVideosWidget;