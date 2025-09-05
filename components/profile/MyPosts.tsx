import React from 'react';
import Post from '../home-feed/Post';

interface MyPostsProps {
  profileData: { name: string; avatarInitial: string; };
  pinnedPost: any;
  regularPosts: any[];
  onHidePost: (id: number) => void;
  onDeletePost: (id: number) => void;
  onEditPost: (id: number, content: string) => void;
  currentUserUsername: string;
  savedPostIds: Set<number>;
  onToggleSave: (id: number) => void;
  onPinPost: (id: number) => void;
}

const MyPosts: React.FC<MyPostsProps> = ({
  profileData,
  pinnedPost,
  regularPosts,
  onHidePost,
  onDeletePost,
  onEditPost,
  currentUserUsername,
  savedPostIds,
  onToggleSave,
  onPinPost,
}) => {
  return (
    <>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">My Posts</h2>
      {pinnedPost && (
        <Post
          key={pinnedPost.id}
          {...pinnedPost}
          name={profileData.name}
          avatarInitial={profileData.avatarInitial}
          onViewProfile={() => {}}
          onHidePost={onHidePost}
          onDeletePost={onDeletePost}
          onEditPost={onEditPost}
          currentUserUsername={currentUserUsername}
          isSaved={savedPostIds.has(pinnedPost.id)}
          onToggleSave={onToggleSave}
          isPinned={true}
          onPinPost={onPinPost}
        />
      )}
      {regularPosts.length > 0 ? (
        regularPosts.map((post) => (
          <Post
            key={post.id}
            {...post}
            name={profileData.name}
            avatarInitial={profileData.avatarInitial}
            onViewProfile={() => {}}
            onHidePost={onHidePost}
            onDeletePost={onDeletePost}
            onEditPost={onEditPost}
            currentUserUsername={currentUserUsername}
            isSaved={savedPostIds.has(post.id)}
            onToggleSave={onToggleSave}
            isPinned={false}
            onPinPost={onPinPost}
          />
        ))
      ) : !pinnedPost ? (
        <div className="text-center py-10 bg-white dark:bg-slate-800 rounded-2xl">
          <p className="text-slate-500 dark:text-slate-400">No posts to show.</p>
        </div>
      ) : null}
    </>
  );
};

export default MyPosts;
