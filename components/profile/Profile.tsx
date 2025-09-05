import React, { useState, useMemo } from 'react';
import Post from '../home-feed/Post';
import { ArrowLeftIcon, BookmarkIcon } from '../icons/Icons';
import MyPosts from './MyPosts';
import SavedPostsTab from './SavedPostsTab';

// --- Type Definitions (can be moved to a types file) ---
interface User {
  id: number;
  name: string;
  username: string;
  avatar: string;
  bg: string;
}

interface Friendships {
  friends: number[];
  requests: number[];
  sentRequests: number[];
}

interface Handlers {
  onAddFriend: (userId: number) => void;
  onCancelRequest: (userId: number) => void;
  onAcceptRequest: (userId: number) => void;
  onDeclineRequest: (userId: number) => void;
  onRemoveFriend: (userId: number) => void;
}
// --- End Type Definitions ---


const userPosts = [
  {
    id: 1,
    name: 'Tamim Iqbal',
    username: '2102028',
    avatarInitial: 'T',
    avatarBg: 'bg-blue-500',
    timestamp: '2 hours ago',
    content: 'Just witnessed an amazing sunset today. Life is beautiful! 🌅',
    likes: 24,
    dislikes: 2,
    comments: 5,
    shares: 3,
    reposts: 8,
    isLiked: false,
    edited: false,
  },
  {
    id: 7,
    name: 'Tamim Iqbal',
    username: '2102028',
    avatarInitial: 'T',
    avatarBg: 'bg-blue-500',
    timestamp: '5 days ago',
    content: 'Exploring the new Marketplace feature. Some great deals on textbooks!',
    likes: 45,
    dislikes: 1,
    comments: 9,
    shares: 2,
    reposts: 4,
    isLiked: false,
    edited: false,
  },
  {
    id: 9,
    name: 'Tamim Iqbal',
    username: '2102028',
    avatarInitial: 'T',
    avatarBg: 'bg-blue-500',
    timestamp: '1 week ago',
    content: 'That math competition game is surprisingly addictive. Managed to get a 15-streak in hard mode!',
    likes: 62,
    dislikes: 0,
    comments: 18,
    shares: 6,
    reposts: 10,
    isLiked: true,
    edited: false,
  }
];

interface ProfileProps {
    user?: { name: string; username: string; };
    onGoBack?: () => void;
    goBackText?: string;
    currentUser: { id: number, name: string, username: string, avatar: string, bg: string };
    friendships: Friendships;
    handlers: Handlers;
    viewedUser?: User;
    allPosts: any[];
    savedPostIds: Set<number>;
    onToggleSave: (postId: number) => void;
}


const EditProfileModal: React.FC<{
    formData: { name: string; bio: string; };
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSave: (e: React.FormEvent) => void;
    onClose: () => void;
}> = ({ formData, onFormChange, onSave, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-lg w-full">
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-100">Edit Profile</h2>
                <form onSubmit={onSave}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                            <input type="text" name="name" id="name" value={formData.name} onChange={onFormChange} className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-0 focus:border-blue-500" required />
                        </div>
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Bio</label>
                            <textarea name="bio" id="bio" value={formData.bio} onChange={onFormChange} rows={5} className="w-full p-2 bg-slate-50 dark:bg-slate-700 dark:text-slate-200 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-0 focus:border-blue-500 resize-none" placeholder="Tell us about yourself..." />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500">Cancel</button>
                        <button type="submit" disabled={!formData.name.trim()} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-slate-400 dark:disabled:bg-slate-500">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Profile: React.FC<ProfileProps> = ({ user, onGoBack, goBackText, currentUser, friendships, handlers, viewedUser, allPosts, savedPostIds, onToggleSave }) => {
    const [activeTab, setActiveTab] = useState('posts');
    const isMyProfile = !user || user.username === currentUser.username;

    const myProfileDefaultData = {
        name: currentUser.name,
        username: currentUser.username,
        avatarInitial: currentUser.avatar,
        avatarBg: currentUser.bg,
        bio: 'Chemical Engineering student at BUET. Cricket enthusiast, passionate about technology and coding. Always up for a good discussion or a challenging problem.',
        posts: userPosts,
    };

    const [myProfileData, setMyProfileData] = useState(myProfileDefaultData);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '', bio: '' });
    const [pinnedPostId, setPinnedPostId] = useState<number | null>(9); // Pin a post by default

    const profileData = isMyProfile ? myProfileData : {
        name: user?.name || '',
        username: user?.username || '',
        avatarInitial: user?.name.charAt(0).toUpperCase() || '?',
        avatarBg: viewedUser?.bg || 'bg-indigo-500',
        bio: `${user?.name} is a student at BUET. This is their profile.`,
        posts: [],
    };

    const handleOpenEditModal = () => {
        setFormData({ name: myProfileData.name, bio: myProfileData.bio });
        setIsEditing(true);
    };

    const handleSaveChanges = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) return;
        setMyProfileData(prev => ({
            ...prev,
            name: formData.name,
            bio: formData.bio,
            avatarInitial: formData.name.charAt(0).toUpperCase(),
        }));
        setIsEditing(false);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handlePinPost = (postId: number) => {
      setPinnedPostId(prevId => (prevId === postId ? null : postId));
    };

    const handleHidePost = (postId: number) => {
        if (!isMyProfile) return;
        setMyProfileData(prev => ({...prev, posts: prev.posts.filter(p => p.id !== postId)}));
    };
    
    const handleDeletePost = (postId: number) => {
        if (!isMyProfile) return;
        setMyProfileData(prev => ({...prev, posts: prev.posts.filter(p => p.id !== postId)}));
    };

    const handleEditPost = (postId: number, newContent: string) => {
        if (!isMyProfile) return;
        setMyProfileData(prev => ({
            ...prev,
            posts: prev.posts.map(p => p.id === postId ? { ...p, content: newContent, edited: true, timestamp: 'Just now' } : p)
        }));
    };
    
    const pinnedPost = pinnedPostId ? profileData.posts.find(p => p.id === pinnedPostId) : null;
    const regularPosts = profileData.posts.filter(p => p.id !== pinnedPostId);
    const savedPosts = allPosts.filter(post => savedPostIds.has(post.id));

    const FriendshipButton = () => {
        if (!viewedUser) return null;

        const { friends, requests, sentRequests } = friendships;
        const { onAddFriend, onCancelRequest, onAcceptRequest, onDeclineRequest, onRemoveFriend } = handlers;
        
        const status = useMemo(() => {
            if (friends.includes(viewedUser.id)) return 'FRIENDS';
            if (sentRequests.includes(viewedUser.id)) return 'SENT';
            if (requests.includes(viewedUser.id)) return 'REQUESTED_YOU';
            return 'NONE';
        }, [viewedUser.id, friends, requests, sentRequests]);

        switch (status) {
            case 'FRIENDS':
                return <button onClick={() => onRemoveFriend(viewedUser.id)} className="ml-auto self-end bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 font-semibold px-4 py-2 rounded-lg hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 transition-colors">Friends</button>;
            case 'SENT':
                return <button onClick={() => onCancelRequest(viewedUser.id)} className="ml-auto self-end bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 font-semibold px-4 py-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Request Sent</button>;
            case 'REQUESTED_YOU':
                return (
                    <div className="ml-auto self-end flex gap-2">
                        <button onClick={() => onAcceptRequest(viewedUser.id)} className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600">Accept</button>
                        <button onClick={() => onDeclineRequest(viewedUser.id)} className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 font-semibold px-4 py-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600">Decline</button>
                    </div>
                );
            default:
                return <button onClick={() => onAddFriend(viewedUser.id)} className="ml-auto self-end bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">Add Friend</button>;
        }
    };

  return (
    <div className="space-y-6">
      {isEditing && (
        <EditProfileModal 
            formData={formData}
            onFormChange={handleFormChange}
            onSave={handleSaveChanges}
            onClose={() => setIsEditing(false)}
        />
      )}
      {onGoBack && (
        <button onClick={onGoBack} className="flex items-center gap-2 text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            <ArrowLeftIcon className="w-6 h-6" />
            <span>{goBackText || 'Back'}</span>
        </button>
      )}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm transition-colors duration-300">
          <div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-t-2xl"></div>
          <div className="p-6">
              <div className="flex items-end -mt-16">
                  <div className={`w-24 h-24 rounded-full ${profileData.avatarBg} flex-shrink-0 flex items-center justify-center text-white font-bold text-4xl border-4 border-white dark:border-slate-800`}>
                      {profileData.avatarInitial}
                  </div>
                  <div className="ml-4 flex-grow">
                      <h2 className="text-2xl font-bold">{profileData.name}</h2>
                      <p className="text-slate-500 dark:text-slate-400">@{profileData.username}</p>
                  </div>
                  {isMyProfile ? (
                      <button onClick={handleOpenEditModal} className="ml-auto self-end bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 font-semibold px-4 py-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        Edit Profile
                      </button>
                  ) : (
                      <FriendshipButton />
                  )}
              </div>
              <div className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-6">
                  <h3 className="text-lg font-semibold">About</h3>
                  <p className="text-slate-600 dark:text-slate-300 mt-2">{profileData.bio}</p>
              </div>
          </div>
           {isMyProfile && (
                <div className="border-t border-slate-200 dark:border-slate-700 px-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`py-3 font-semibold border-b-2 ${activeTab === 'posts' ? 'border-blue-500 text-blue-500' : 'border-transparent text-slate-500 hover:border-slate-300 dark:hover:border-slate-600'}`}
                        >
                            My Posts
                        </button>
                        <button
                            onClick={() => setActiveTab('saved')}
                            className={`py-3 font-semibold border-b-2 ${activeTab === 'saved' ? 'border-blue-500 text-blue-500' : 'border-transparent text-slate-500 hover:border-slate-300 dark:hover:border-slate-600'}`}
                        >
                            Saved Posts
                        </button>
                    </div>
                </div>
            )}
      </div>

      <div className="space-y-6">
        {activeTab === 'posts' && isMyProfile && (
          <MyPosts
            profileData={myProfileData}
            pinnedPost={pinnedPost}
            regularPosts={regularPosts}
            onHidePost={handleHidePost}
            onDeletePost={handleDeletePost}
            onEditPost={handleEditPost}
            currentUserUsername={currentUser.username}
            savedPostIds={savedPostIds}
            onToggleSave={onToggleSave}
            onPinPost={handlePinPost}
          />
        )}
        {activeTab === 'saved' && isMyProfile && (
          <SavedPostsTab
            savedPosts={savedPosts}
            currentUserUsername={currentUser.username}
            onToggleSave={onToggleSave}
          />
        )}
      </div>
    </div>
  );
};

export default Profile;
