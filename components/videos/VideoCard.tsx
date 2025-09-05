
import React from 'react';
import { Video } from './types';

interface VideoCardProps {
    video: Video;
    onVideoSelect: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onVideoSelect }) => {
  return (
    <div onClick={() => onVideoSelect(video)} className="flex flex-col space-y-3 cursor-pointer group">
      <div className="relative overflow-hidden rounded-xl">
        <img src={video.thumbnailUrl} alt={video.title} className="w-full object-cover aspect-video transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute bottom-2 right-2 bg-black/75 text-white text-xs font-semibold px-2 py-1 rounded-md">
          {video.duration}
        </span>
      </div>
      <div className="flex items-start space-x-3">
        <div className={`w-9 h-9 rounded-full ${video.authorAvatarBg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>
          {video.authorAvatarInitial}
        </div>
        <div className="flex-grow">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
            {video.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{video.authorName}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {video.views} &bull; {video.uploadedAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
