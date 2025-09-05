
import React from 'react';
import CreatePost from './CreatePost';
import Post, { AttachmentData } from './Post';

interface FeedProps {
  onViewProfile: (user: { name: string; username: string; path?: string[] }) => void;
  posts: any[];
  setPosts: React.Dispatch<React.SetStateAction<any[]>>;
  savedPostIds: Set<number>;
  onToggleSave: (postId: number) => void;
}

const Feed: React.FC<FeedProps> = ({ onViewProfile, posts, setPosts, savedPostIds, onToggleSave }) => {
  const currentUserUsername = '2102028'; // Tamim Iqbal

  const handleAddPost = (content: string, poll?: { question: string; options: string[] }, commentPermission: 'Everyone' | 'Friends' | 'No one' = 'Everyone', attachment?: File) => {
    let postAttachment: AttachmentData | undefined = undefined;
    if (attachment) {
        postAttachment = {
            name: attachment.name,
            type: attachment.type.startsWith('image/') ? 'image' : 'file',
            previewUrl: attachment.type.startsWith('image/') ? URL.createObjectURL(attachment) : undefined,
            size: `${(attachment.size / 1024).toFixed(1)} KB`
        };
    }

    const newPost: any = {
      id: Date.now(),
      name: 'Tamim Iqbal',
      username: '2102028',
      avatarInitial: 'T',
      avatarBg: 'bg-blue-500',
      timestamp: 'Just now',
      content,
      likes: 0,
      dislikes: 0,
      comments: 0,
      shares: 0,
      reposts: 0,
      isLiked: false,
      edited: false,
      commentPermission,
      poll: poll ? {
          question: poll.question,
          options: poll.options.map(opt => ({ text: opt, votes: 0 })),
          totalVotes: 0,
      } : undefined,
      attachment: postAttachment,
    };
    setPosts([newPost, ...posts]);
  };
  
  const handleHidePost = (postId: number) => {
    setPosts(posts => posts.filter(post => post.id !== postId));
  };

  const handleDeletePost = (postId: number) => {
    setPosts(posts => posts.filter(post => post.id !== postId));
  };
  
  const handleEditPost = (postId: number, newContent: string) => {
    setPosts(posts => posts.map(post => 
      post.id === postId ? { ...post, content: newContent, edited: true, timestamp: 'Just now' } : post
    ));
  };

  return (
    <div className="space-y-1">
      <CreatePost onAddPost={handleAddPost} />
      {posts.map((post) => (
        <Post 
          key={post.id} 
          {...post} 
          onViewProfile={onViewProfile} 
          onHidePost={handleHidePost}
          onDeletePost={handleDeletePost}
          onEditPost={handleEditPost}
          currentUserUsername={currentUserUsername}
          isSaved={savedPostIds.has(post.id)}
          onToggleSave={onToggleSave}
        />
      ))}
    </div>
  );
};

export default Feed;
