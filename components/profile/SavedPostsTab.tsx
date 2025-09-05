import React from 'react';
import Post from '../home-feed/Post';
import { BookmarkIcon } from '../icons/Icons';

interface SavedPostsTabProps {
  savedPosts: any[];
  currentUserUsername: string;
  onToggleSave: (id: number) => void;
}

const SavedPostsTab: React.FC<SavedPostsTabProps> = ({
  savedPosts,
  currentUserUsername,
  onToggleSave,
}) => {
  return (
    <div className="space-y-1">
      {savedPosts.length > 0 ? (
        savedPosts.map((post) => (
          <Post
            key={post.id}
            {...post}
            onViewProfile={() => {}}
            onHidePost={onToggleSave}
            onDeletePost={() => {}}
            onEditPost={() => {}}
            currentUserUsername={currentUserUsername}
            isSaved={true}
            onToggleSave={onToggleSave}
          />
        ))
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl">
          <BookmarkIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" />
          <h3 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">
            No Saved Posts
          </h3>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            You haven't saved any posts yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default SavedPostsTab;
